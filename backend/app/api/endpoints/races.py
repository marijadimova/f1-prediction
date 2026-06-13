from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from sqlalchemy import text
from app.core.database import get_db

router = APIRouter()

@router.get("/seasons")
def get_seasons(db: Session = Depends(get_db)):
    result = db.execute(text("SELECT year FROM seasons ORDER BY year DESC"))
    return {"seasons": [row[0] for row in result.fetchall()]}

@router.get("/seasons/{year}/races")
def get_races(year: int, db: Session = Depends(get_db)):
    result = db.execute(
        text("SELECT id, round_number, race_name, circuit_name, country, race_date FROM races WHERE season_year = :year ORDER BY round_number"),
        {"year": year}
    )
    races = []
    for row in result.fetchall():
        races.append({
            "id": row[0],
            "round_number": row[1],
            "race_name": row[2],
            "circuit_name": row[3],
            "country": row[4],
            "race_date": str(row[5])
        })
    return {"races": races}

@router.get("/races/{race_id}")
def get_race(race_id: int, db: Session = Depends(get_db)):
    result = db.execute(
        text("SELECT id, season_year, round_number, race_name, circuit_name, country, race_date FROM races WHERE id = :id"),
        {"id": race_id}
    ).fetchone()
    if not result:
        raise HTTPException(status_code=404, detail="Race not found")
    return {
        "id": result[0],
        "season_year": result[1],
        "round_number": result[2],
        "race_name": result[3],
        "circuit_name": result[4],
        "country": result[5],
        "race_date": str(result[6])
    }

@router.get("/races/{race_id}/qualifying")
def get_qualifying(race_id: int, db: Session = Depends(get_db)):
    result = db.execute(
        text("SELECT driver_id, team_name, position, q1_time, q2_time, q3_time, gap_to_pole FROM qualifying_results WHERE race_id = :id ORDER BY position"),
        {"id": race_id}
    )
    qualifying = []
    for row in result.fetchall():
        qualifying.append({
            "driver_id": row[0],
            "team_name": row[1],
            "position": row[2],
            "q1_time": row[3],
            "q2_time": row[4],
            "q3_time": row[5],
            "gap_to_pole": row[6]
        })
    return {"qualifying": qualifying}

@router.get("/races/{race_id}/results")
def get_race_results(race_id: int, db: Session = Depends(get_db)):
    result = db.execute(
        text("SELECT driver_id, team_name, grid_position, finish_position, status, points, laps_completed, position_change FROM race_results WHERE race_id = :id ORDER BY finish_position"),
        {"id": race_id}
    )
    results = []
    for row in result.fetchall():
        results.append({
            "driver_id": row[0],
            "team_name": row[1],
            "grid_position": row[2],
            "finish_position": row[3],
            "status": row[4],
            "points": row[5],
            "laps_completed": row[6],
            "position_change": row[7]
        })
    return {"results": results}