import firebase_admin
from firebase_admin import credentials, firestore
import os
import json
import base64
from dotenv import load_dotenv

load_dotenv()

def init_firebase():
    if not firebase_admin._apps:
        base64_creds = os.getenv("FIREBASE_CREDENTIALS_BASE64")
        if base64_creds:
            try:
                # Fix padding issues caused by copy/pasting
                base64_creds = base64_creds.strip()
                base64_creds += "=" * ((4 - len(base64_creds) % 4) % 4)
                
                decoded_creds = base64.b64decode(base64_creds).decode('utf-8')
                cred_dict = json.loads(decoded_creds)
                cred = credentials.Certificate(cred_dict)
            except Exception as e:
                print(f"Failed to decode Firebase Base64 Env Var: {e}")
                raise e
        else:
            cred_path = os.getenv("FIREBASE_CREDENTIALS_PATH", "./firebase-credentials.json")
            cred = credentials.Certificate(cred_path)
            
        firebase_admin.initialize_app(cred)
    return firestore.client()

db = init_firebase()
