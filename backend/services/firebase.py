import firebase_admin
from firebase_admin import credentials, firestore
import os
import json
import base64
from dotenv import load_dotenv

load_dotenv()

def init_firebase():
    if not firebase_admin._apps:
        # Check if we have the credentials encoded in an environment variable (for Vercel)
        base64_creds = os.getenv("FIREBASE_CREDENTIALS_BASE64")
        if base64_creds:
            decoded_creds = base64.b64decode(base64_creds).decode('utf-8')
            cred_dict = json.loads(decoded_creds)
            cred = credentials.Certificate(cred_dict)
        else:
            # Fallback to local file path
            cred_path = os.getenv("FIREBASE_CREDENTIALS_PATH", "./firebase-credentials.json")
            cred = credentials.Certificate(cred_path)
            
        firebase_admin.initialize_app(cred)
    return firestore.client()

db = init_firebase()
