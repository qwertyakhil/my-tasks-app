# My Tasks App

## How to Run Locally

### BACKEND:
```bash
cd backend
python -m venv venv
source venv/bin/activate
pip install -r requirements.txt
uvicorn main:app --reload --port 8000
```

### FRONTEND:
```bash
cd frontend
npm install
npm run dev
```
Opens at http://localhost:3000

## DEPLOYMENT

### BACKEND → Railway:
- Connect GitHub repo
- Set root directory to `/backend`
- Add env variables in Railway dashboard
- Upload `firebase-credentials.json` as env variable (base64 encoded)
- Railway gives URL: https://backend.railway.app

### FRONTEND → Vercel:
- Connect GitHub repo
- Set root directory to `/frontend`
- Add all `NEXT_PUBLIC_` env variables
- Set `NEXT_PUBLIC_API_URL` to Railway backend URL
- Vercel gives URL: https://mytasks.vercel.app

### POST DEPLOYMENT:
- Firebase Console → Authentication → Authorized domains → add your Vercel URL
