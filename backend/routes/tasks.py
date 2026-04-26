from fastapi import APIRouter, Depends, HTTPException
from typing import List
from models.task import TaskCreate, TaskUpdate, TaskResponse
from services.firebase import db
from middleware.auth import verify_token
from datetime import datetime, timezone

router = APIRouter()
collection_name = "tasks"

@router.get("/", response_model=List[TaskResponse])
def get_tasks(user_id: str = Depends(verify_token)):
    try:
        docs = db.collection(collection_name).where(filter=("userId", "==", user_id)).stream()
        tasks = []
        for doc in docs:
            task_data = doc.to_dict()
            task_data['id'] = doc.id
            tasks.append(task_data)
        return tasks
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.post("/", response_model=TaskResponse)
def create_task(task: TaskCreate, user_id: str = Depends(verify_token)):
    try:
        now = datetime.now(timezone.utc)
        task_data = task.model_dump()
        task_data.update({
            "userId": user_id,
            "completed": False,
            "createdAt": now,
            "updatedAt": now
        })
        
        _, doc_ref = db.collection(collection_name).add(task_data)
        task_data['id'] = doc_ref.id
        return task_data
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.patch("/{task_id}", response_model=TaskResponse)
def update_task(task_id: str, task: TaskUpdate, user_id: str = Depends(verify_token)):
    try:
        doc_ref = db.collection(collection_name).document(task_id)
        doc = doc_ref.get()
        if not doc.exists:
            raise HTTPException(status_code=404, detail="Task not found")
            
        doc_data = doc.to_dict()
        if doc_data.get("userId") != user_id:
            raise HTTPException(status_code=403, detail="Not authorized to update this task")
            
        update_data = {k: v for k, v in task.model_dump().items() if v is not None}
        update_data["updatedAt"] = datetime.now(timezone.utc)
        
        doc_ref.update(update_data)
        
        updated_doc = doc_ref.get().to_dict()
        updated_doc['id'] = task_id
        return updated_doc
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.delete("/{task_id}")
def delete_task(task_id: str, user_id: str = Depends(verify_token)):
    try:
        doc_ref = db.collection(collection_name).document(task_id)
        doc = doc_ref.get()
        if not doc.exists:
            raise HTTPException(status_code=404, detail="Task not found")
            
        if doc.to_dict().get("userId") != user_id:
            raise HTTPException(status_code=403, detail="Not authorized to delete this task")
            
        doc_ref.delete()
        return {"status": "success", "message": "Task deleted"}
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
