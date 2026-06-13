from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.core.database import engine, Base
import app.models
from app.api.endpoints import races, drivers, predictions

Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="F1 Prediction API",
    description="Formula 1 Analytics and Prediction Platform",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://localhost:3001"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(races.router, prefix="/api", tags=["Races"])
app.include_router(drivers.router, prefix="/api", tags=["Drivers"])
app.include_router(predictions.router, prefix="/api", tags=["Predictions"])

@app.get("/")
def root():
    return {"message": "F1 Prediction API is running!"}

@app.get("/health")
def health():
    return {"status": "ok"}