import os
import sys
from datetime import datetime, timezone
import numpy as np
from pymongo import MongoClient
from sentence_transformers import SentenceTransformer
from dotenv import load_dotenv

# Load environment variables
load_dotenv()

MONGO_URI = os.getenv("MONGO_URI")
if not MONGO_URI:
    print("Error: MONGO_URI not found in .env file.")
    sys.exit(1)

# Connect to MongoDB
try:
    client = MongoClient(MONGO_URI)
    db = client["caremate"]
    users_collection = db["users"]
    print("Connected to MongoDB.")
except Exception as e:
    print(f"Error connecting to MongoDB: {e}")
    sys.exit(1)

# Load embedding model
print("Loading embedding model...")
embedder = SentenceTransformer("paraphrase-multilingual-MiniLM-L12-v2")

def get_embedding(text):
    return embedder.encode(text, normalize_embeddings=True)

# Dummy doctor data
doctors = [
    {
        "name": "Dr. Sarah Johnson",
        "email": "sarah.johnson@example.com",
        "role": "doctor",
        "doctorProfile": {
            "specialization": "Cardiologist",
            "qualifications": ["MD", "FACC"],
            "yearsExperience": 15,
            "bio": "Expert in cardiovascular health and preventative care.",
            "clinic": "Heart Health Center",
            "languages": ["English", "Spanish"]
        }
    },
    {
        "name": "Dr. Amit Patel",
        "email": "amit.patel@example.com",
        "role": "doctor",
        "doctorProfile": {
            "specialization": "Dermatologist",
            "qualifications": ["MD", "PhD"],
            "yearsExperience": 10,
            "bio": "Specializing in skin conditions, acne, and cosmetic dermatology.",
            "clinic": "Skin & Glow Clinic",
            "languages": ["English", "Hindi", "Gujarati"]
        }
    },
    {
        "name": "Dr. Emily Chen",
        "email": "emily.chen@example.com",
        "role": "doctor",
        "doctorProfile": {
            "specialization": "Pediatrician",
            "qualifications": ["MD", "FAAP"],
            "yearsExperience": 8,
            "bio": "Compassionate care for infants, children, and adolescents.",
            "clinic": "Little Steps Pediatrics",
            "languages": ["English", "Mandarin"]
        }
    },
    {
        "name": "Dr. Michael Brown",
        "email": "michael.brown@example.com",
        "role": "doctor",
        "doctorProfile": {
            "specialization": "Orthopedist",
            "qualifications": ["MD", "FAAOS"],
            "yearsExperience": 20,
            "bio": "Specialist in joint replacement and sports medicine.",
            "clinic": "Joint & Bone Institute",
            "languages": ["English"]
        }
    },
     {
        "name": "Dr. Lisa Wong",
        "email": "lisa.wong@example.com",
        "role": "doctor",
        "doctorProfile": {
             "specialization": "Ophthalmologist",
             "qualifications": ["MD"],
             "yearsExperience": 12,
             "bio": "Expert in cataract surgery and retinal diseases.",
             "clinic": "Vision Care Associates",
             "languages": ["English", "Cantonese"]
        }
     }
]

print("Seeding doctors...")

for doc in doctors:
    # Check if doctor exists
    existing = users_collection.find_one({"email": doc["email"]})
    if existing:
        print(f"Skipping {doc['name']} (already exists)")
        continue

    # Generate embedding
    profile = doc["doctorProfile"]
    text_parts = [
        profile["specialization"],
        " ".join(profile["qualifications"]),
        f"{profile['yearsExperience']} years experience",
        profile["bio"],
        profile["clinic"],
        " ".join(profile["languages"])
    ]
    text = " ".join(text_parts)
    embedding = get_embedding(text)

    # Add embedding to document
    doc["embedding"] = embedding.tolist()
    doc["createdAt"] = datetime.now(timezone.utc)
    
    # Insert
    users_collection.insert_one(doc)
    print(f"Inserted {doc['name']}")

print("Seeding complete.")
