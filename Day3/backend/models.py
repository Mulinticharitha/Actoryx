from pydantic import BaseModel
from typing import Optional
from datetime import datetime

class Employee(BaseModel):
    name: str
    role: str
    department: str
    email: str
    status: str = "active"
    joined: Optional[datetime] = None

class EmployeeUpdate(BaseModel):
    name: Optional[str] = None
    role: Optional[str] = None
    department: Optional[str] = None
    email: Optional[str] = None
    status: Optional[str] = None