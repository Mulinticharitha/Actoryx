from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from routes.employees import router as employees_router
from routes.auth import router as auth_router
from dotenv import load_dotenv

load_dotenv()

app = FastAPI(title="ACTORYX EMS API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth_router, prefix="/auth")
app.include_router(employees_router, prefix="/employees")

@app.get("/")
async def root():
    return {"message": "ACTORYX EMS API", "port": 8011}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("main:app", host="0.0.0.0", port=8011, reload=True)