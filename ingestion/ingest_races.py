import fastf1
import pandas as pd
import time
from sqlalchemy import text
from db import get_session
from config import FASTF1_CACHE_DIR, SEASONS

fastf1.Cache.enable_cache(FASTF1_CACHE_DIR)

def ingest_qualifying(race_id: int, year: int, round_number: int, session):
    print(f"    Loading qualifying for round {round_number}...")
    try:
        quali = fastf1.get_session(year, round_number, 'Q')
        quali.load(telemetry=False, weather=False, messages=False)
        time.sleep(3)

        results = quali.results
        if results is None or results.empty:
            print(f"    No qualifying data found.")
            return

        for _, row in results.iterrows():
            driver_id = str(row.get("DriverId", ""))
            team = str(row.get("TeamName", ""))
            position = row.get("Position")
            q1 = row.get("Q1")
            q2 = row.get("Q2")
            q3 = row.get("Q3")

            def to_seconds(t):
                if pd.isna(t):
                    return None
                try:
                    return t.total_seconds()
                except:
                    return None

            q1_sec = to_seconds(q1)
            q2_sec = to_seconds(q2)
            q3_sec = to_seconds(q3)

            existing = session.execute(
                text("SELECT id FROM qualifying_results WHERE race_id = :rid AND driver_id = :did"),
                {"rid": race_id, "did": driver_id}
            ).fetchone()

            if not existing:
                session.execute(
                    text("""
                        INSERT INTO qualifying_results 
                        (race_id, driver_id, team_name, position, q1_time, q2_time, q3_time, gap_to_pole)
                        VALUES (:race_id, :driver_id, :team, :pos, :q1, :q2, :q3, :gap)
                    """),
                    {
                        "race_id": race_id,
                        "driver_id": driver_id,
                        "team": team,
                        "pos": int(position) if not pd.isna(position) else None,
                        "q1": q1_sec,
                        "q2": q2_sec,
                        "q3": q3_sec,
                        "gap": None
                    }
                )

        session.commit()
        print(f"    Qualifying data saved!")

    except Exception as e:
        session.rollback()
        print(f"    Error loading qualifying: {e}")


def ingest_race_results(race_id: int, year: int, round_number: int, session):
    print(f"    Loading race results for round {round_number}...")
    try:
        race = fastf1.get_session(year, round_number, 'R')
        race.load(telemetry=False, weather=True, messages=False)
        time.sleep(3)

        results = race.results
        if results is None or results.empty:
            print(f"    No race results found.")
            return

        for _, row in results.iterrows():
            driver_id = str(row.get("DriverId", ""))
            team = str(row.get("TeamName", ""))
            grid = row.get("GridPosition")
            position = row.get("Position")
            status = str(row.get("Status", ""))
            points = row.get("Points", 0)
            laps = row.get("NumberOfLaps", 0)

            grid_int = int(grid) if not pd.isna(grid) else None
            pos_int = int(position) if not pd.isna(position) else None
            pos_change = (grid_int - pos_int) if grid_int and pos_int else None

            existing = session.execute(
                text("SELECT id FROM race_results WHERE race_id = :rid AND driver_id = :did"),
                {"rid": race_id, "did": driver_id}
            ).fetchone()

            if not existing:
                session.execute(
                    text("""
                        INSERT INTO race_results
                        (race_id, driver_id, team_name, grid_position, finish_position, status, points, laps_completed, position_change)
                        VALUES (:race_id, :driver_id, :team, :grid, :finish, :status, :points, :laps, :change)
                    """),
                    {
                        "race_id": race_id,
                        "driver_id": driver_id,
                        "team": team,
                        "grid": grid_int,
                        "finish": pos_int,
                        "status": status,
                        "points": float(points) if not pd.isna(points) else 0,
                        "laps": int(laps) if not pd.isna(laps) else 0,
                        "change": pos_change
                    }
                )

        session.commit()
        print(f"    Race results saved!")

    except Exception as e:
        session.rollback()
        print(f"    Error loading race results: {e}")


def ingest_all(seasons=SEASONS):
    for year in seasons:
        print(f"\nProcessing season {year}...")
        db = get_session()

        races = db.execute(
            text("SELECT id, round_number, race_name FROM races WHERE season_year = :year ORDER BY round_number"),
            {"year": year}
        ).fetchall()

        for race in races:
            race_id, round_number, race_name = race
            print(f"\n  Race: {race_name} (Round {round_number})")
            ingest_qualifying(race_id, year, round_number, db)
            time.sleep(5)
            ingest_race_results(race_id, year, round_number, db)
            time.sleep(5)

        db.close()
        print(f"\nSeason {year} completed!")


if __name__ == "__main__":
    ingest_all()