from fastapi import APIRouter, HTTPException
from bson import ObjectId
from database import employees_collection
from models import Employee, EmployeeUpdate
from datetime import datetime

router = APIRouter()

def serialize(emp) -> dict:
    return {
        "id": str(emp["_id"]),
        "name": emp["name"],
        "role": emp["role"],
        "department": emp["department"],
        "email": emp["email"],
        "status": emp.get("status", "active"),
        "joined": emp.get("joined", datetime.utcnow()).strftime("%b %Y")
    }

@router.get("/")
async def get_employees():
    emps = await employees_collection.find().to_list(1000)
    return [serialize(e) for e in emps]

@router.get("/{emp_id}")
async def get_employee(emp_id: str):
    emp = await employees_collection.find_one({"_id": ObjectId(emp_id)})
    if not emp:
        raise HTTPException(status_code=404, detail="Employee not found")
    return serialize(emp)

@router.post("/")
async def create_employee(emp: Employee):
    emp_dict = emp.dict()
    emp_dict["joined"] = datetime.utcnow()
    result = await employees_collection.insert_one(emp_dict)
    created = await employees_collection.find_one({"_id": result.inserted_id})
    return serialize(created)

@router.put("/{emp_id}")
async def update_employee(emp_id: str, emp: EmployeeUpdate):
    update_data = {k: v for k, v in emp.dict().items() if v is not None}
    await employees_collection.update_one(
        {"_id": ObjectId(emp_id)}, {"$set": update_data}
    )
    updated = await employees_collection.find_one({"_id": ObjectId(emp_id)})
    return serialize(updated)

# Archive endpoint — sets status to inactive
@router.patch("/{emp_id}/archive")
async def archive_employee(emp_id: str):
    await employees_collection.update_one(
        {"_id": ObjectId(emp_id)},
        {"$set": {"status": "inactive"}}
    )
    updated = await employees_collection.find_one({"_id": ObjectId(emp_id)})
    return serialize(updated)

@router.delete("/{emp_id}")
async def delete_employee(emp_id: str):
    await employees_collection.delete_one({"_id": ObjectId(emp_id)})
    return {"message": "Employee deleted"}