from motor.motor_asyncio import AsyncIOMotorClient
from dotenv import load_dotenv
import os

load_dotenv()

MONGO_URL = os.getenv("MONGO_URL", "mongodb://localhost:27017")
DB_NAME = os.getenv("DB_NAME", "actoryx_ems")

client = AsyncIOMotorClient(MONGO_URL)
db = client[DB_NAME]

employees_collection = db["employees"]