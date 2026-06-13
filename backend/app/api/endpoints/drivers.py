from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from sqlalchemy import text
from app.core.database import get_db

router = APIRouter()

@router.get("/drivers")
def get_drivers(db: Session = Depends(get_db)):
    result = db.execute(
        text("SELECT DISTINCT driver_id, team_name FROM race_results ORDER BY driver_id")
    )
    drivers = []
    for row in result.fetchall():
        drivers.append({
            "driver_id": row[0],
            "team_name": row[1]
        })
    return {"drivers": drivers}

@router.get("/drivers/{driver_id}/results")
def get_driver_results(driver_id: str, db: Session = Depends(get_db)):
    result = db.execute(
        text("""
            SELECT r.season_year, r.round_number, r.race_name, 
                   rr.grid_position, rr.finish_position, rr.points, 
                   rr.status, rr.position_change
            FROM race_results rr
            JOIN races r ON r.id = rr.race_id
            WHERE rr.driver_id = :driver_id
            ORDER BY r.season_year, r.round_number
        """),
        {"driver_id": driver_id}
    )
    results = []
    for row in result.fetchall():
        results.append({
            "season_year": row[0],
            "round_number": row[1],
            "race_name": row[2],
            "grid_position": row[3],
            "finish_position": row[4],
            "points": row[5],
            "status": row[6],
            "position_change": row[7]
        })
    return {"driver_id": driver_id, "results": results}

@router.get("/drivers/{driver_id}/qualifying")
def get_driver_qualifying(driver_id: str, db: Session = Depends(get_db)):
    result = db.execute(
        text("""
            SELECT r.season_year, r.round_number, r.race_name,
                   qr.position, qr.q1_time, qr.q2_time, qr.q3_time
            FROM qualifying_results qr
            JOIN races r ON r.id = qr.race_id
            WHERE qr.driver_id = :driver_id
            ORDER BY r.season_year, r.round_number
        """),
        {"driver_id": driver_id}
    )
    results = []
    for row in result.fetchall():
        results.append({
            "season_year": row[0],
            "round_number": row[1],
            "race_name": row[2],
            "position": row[3],
            "q1_time": row[4],
            "q2_time": row[5],
            "q3_time": row[6]
        })
    return {"driver_id": driver_id, "qualifying": results}

@router.get("/drivers/compare")
def compare_drivers(
    driver1: str,
    driver2: str,
    season: int = None,
    db: Session = Depends(get_db)
):
    query = """
        SELECT rr.driver_id, r.race_name, rr.grid_position, 
               rr.finish_position, rr.points, rr.position_change
        FROM race_results rr
        JOIN races r ON r.id = rr.race_id
        WHERE rr.driver_id IN (:d1, :d2)
    """
    params = {"d1": driver1, "d2": driver2}
    if season:
        query += " AND r.season_year = :season"
        params["season"] = season
    query += " ORDER BY r.season_year, r.round_number"

    result = db.execute(text(query), params)
    data = {}
    for row in result.fetchall():
        did = row[0]
        if did not in data:
            data[did] = []
        data[did].append({
            "race_name": row[1],
            "grid_position": row[2],
            "finish_position": row[3],
            "points": row[4],
            "position_change": row[5]
        })
    return {"comparison": data}