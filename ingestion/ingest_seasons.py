import fastf1
import pandas as pd
from sqlalchemy import text
from db import get_session, engine
from config import FASTF1_CACHE_DIR, SEASONS

fastf1.Cache.enable_cache(FASTF1_CACHE_DIR)

def ingest_season(year: int):
    print(f"Ingesting season {year}...")
    session = get_session()

    try:
        schedule = fastf1.get_event_schedule(year, include_testing=False)

        for _, event in schedule.iterrows():
            round_number = event.get("RoundNumber")
            race_name = event.get("EventName")
            circuit_name = event.get("Location")
            country = event.get("Country")
            race_date = event.get("EventDate")

            if pd.isna(round_number):
                continue

            existing = session.execute(
                text("SELECT id FROM races WHERE season_year = :year AND round_number = :round"),
                {"year": year, "round": int(round_number)}
            ).fetchone()

            if not existing:
                session.execute(
                    text("""
                        INSERT INTO races (season_year, round_number, race_name, circuit_name, country, race_date, is_completed)
                        VALUES (:year, :round, :name, :circuit, :country, :date, :completed)
                    """),
                    {
                        "year": year,
                        "round": int(round_number),
                        "name": str(race_name),
                        "circuit": str(circuit_name),
                        "country": str(country),
                        "date": race_date.date() if hasattr(race_date, 'date') else race_date,
                        "completed": True
                    }
                )
                print(f"  Added race: {race_name}")

        existing_season = session.execute(
            text("SELECT id FROM seasons WHERE year = :year"),
            {"year": year}
        ).fetchone()

        if not existing_season:
            session.execute(
                text("INSERT INTO seasons (year) VALUES (:year)"),
                {"year": year}
            )

        session.commit()
        print(f"Season {year} ingested successfully!")

    except Exception as e:
        session.rollback()
        print(f"Error ingesting season {year}: {e}")
    finally:
        session.close()

if __name__ == "__main__":
    for year in SEASONS:
        ingest_season(year)