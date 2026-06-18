from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import Optional
from pymongo import MongoClient
from bson import ObjectId

app = FastAPI(title="Actoryx Employee API")

# ---------- CORS ----------
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_methods=["*"],
    allow_headers=["*"],
)

# ---------- Models ----------
class EmployeeCreate(BaseModel):
    name: str
    role: str
    department: str
    email: str


class EmployeeUpdate(BaseModel):
    name: Optional[str] = None
    role: Optional[str] = None
    department: Optional[str] = None
    email: Optional[str] = None


# ---------- MongoDB Connection ----------
MONGO_URL = "mongodb+srv://Punni:Punni9391@cluster0.utc0wq3.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0"

client = MongoClient(MONGO_URL)

try:
    client.admin.command("ping")
    print("✅ MongoDB Connected Successfully")
except Exception as e:
    print("❌ MongoDB Connection Failed:", e)

db = client["employee_db"]
employees_collection = db["employees"]


# ---------- Routes ----------
@app.get("/")
def root():
    return {"message": "Actoryx Employee API"}


# GET Active Employees
@app.get("/employees")
def get_employees():
    result = []

    for emp in employees_collection.find({"is_active": True}):
        emp["id"] = str(emp["_id"])
        del emp["_id"]
        result.append(emp)

    return result


# GET Archived Employees
@app.get("/employees/archived")
def get_archived():
    result = []

    for emp in employees_collection.find({"is_active": False}):
        emp["id"] = str(emp["_id"])
        del emp["_id"]
        result.append(emp)

    return result


# CREATE Employee
@app.post("/employees", status_code=201)
def create_employee(emp: EmployeeCreate):
    employee = emp.dict()

    employee["is_active"] = True

    result = employees_collection.insert_one(employee)

    return {
        "id": str(result.inserted_id),
        "name": employee["name"],
        "role": employee["role"],
        "department": employee["department"],
        "email": employee["email"],
        "is_active": employee["is_active"]
    }


# GET Employee by ID
@app.get("/employees/{emp_id}")
def get_employee(emp_id: str):
    try:
        employee = employees_collection.find_one(
            {"_id": ObjectId(emp_id)}
        )

        if not employee:
            raise HTTPException(
                status_code=404,
                detail="Employee not found"
            )

        employee["id"] = str(employee["_id"])
        del employee["_id"]

        return employee

    except:
        raise HTTPException(
            status_code=400,
            detail="Invalid employee ID"
        )


# UPDATE Employee
@app.put("/employees/{emp_id}")
def update_employee(emp_id: str, emp: EmployeeUpdate):
    try:
        result = employees_collection.update_one(
            {"_id": ObjectId(emp_id)},
            {"$set": emp.dict(exclude_none=True)}
        )

        if result.matched_count == 0:
            raise HTTPException(
                status_code=404,
                detail="Employee not found"
            )

        updated = employees_collection.find_one(
            {"_id": ObjectId(emp_id)}
        )

        updated["id"] = str(updated["_id"])
        del updated["_id"]

        return updated

    except:
        raise HTTPException(
            status_code=400,
            detail="Invalid employee ID"
        )


# ARCHIVE Employee (Soft Delete)
@app.delete("/employees/{emp_id}")
def soft_delete_employee(emp_id: str):
    try:
        result = employees_collection.update_one(
            {"_id": ObjectId(emp_id)},
            {"$set": {"is_active": False}}
        )

        if result.matched_count == 0:
            raise HTTPException(
                status_code=404,
                detail="Employee not found"
            )

        return {"message": "Employee archived"}

    except:
        raise HTTPException(
            status_code=400,
            detail="Invalid employee ID"
        )


# RESTORE Employee
@app.put("/employees/{emp_id}/restore")
def restore_employee(emp_id: str):
    try:
        result = employees_collection.update_one(
            {"_id": ObjectId(emp_id)},
            {"$set": {"is_active": True}}
        )

        if result.matched_count == 0:
            raise HTTPException(
                status_code=404,
                detail="Employee not found"
            )

        return {"message": "Employee restored"}

    except:
        raise HTTPException(
            status_code=400,
            detail="Invalid employee ID"
        )