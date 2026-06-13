from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from sqlalchemy import text
from app.core.database import get_db

router = APIRouter()

@router.get("/predictions/{race_id}")
def get_predictions(race_id: int, db: Session = Depends(get_db)):
    result = db.execute(
        text("""
            SELECT driver_id, predicted_position, top10_probability, 
                   podium_probability, position_gain_loss, confidence_score
            FROM predictions 
            WHERE race_id = :race_id
            ORDER BY predicted_position
        """),
        {"race_id": race_id}
    )
    predictions = []
    for row in result.fetchall():
        predictions.append({
            "driver_id": row[0],
            "predicted_position": row[1],
            "top10_probability": row[2],
            "podium_probability": row[3],
            "position_gain_loss": row[4],
            "confidence_score": row[5]
        })
    
    if not predictions:
        raise HTTPException(status_code=404, detail="No predictions found for this race")
    
    return {"race_id": race_id, "predictions": predictions}

@router.get("/predictions/{race_id}/summary")
def get_prediction_summary(race_id: int, db: Session = Depends(get_db)):
    result = db.execute(
        text("""
            SELECT p.driver_id, p.predicted_position, p.podium_probability,
                   p.top10_probability, p.position_gain_loss,
                   qr.position as grid_position, rr.team_name
            FROM predictions p
            LEFT JOIN qualifying_results qr ON qr.race_id = p.race_id AND qr.driver_id = p.driver_id
            LEFT JOIN race_results rr ON rr.race_id = p.race_id AND rr.driver_id = p.driver_id
            WHERE p.race_id = :race_id
            ORDER BY p.predicted_position
        """),
        {"race_id": race_id}
    )
    predictions = []
    for row in result.fetchall():
        predictions.append({
            "driver_id": row[0],
            "predicted_position": row[1],
            "podium_probability": row[2],
            "top10_probability": row[3],
            "position_gain_loss": row[4],
            "grid_position": row[5],
            "team_name": row[6]
        })
    
    return {"race_id": race_id, "predictions": predictions}