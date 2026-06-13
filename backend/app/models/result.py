from sqlalchemy import Column, Integer, String, Float, ForeignKey
from app.core.database import Base

class QualifyingResult(Base):
    __tablename__ = "qualifying_results"

    id = Column(Integer, primary_key=True, index=True)
    race_id = Column(Integer, ForeignKey("races.id"), index=True)
    driver_id = Column(String, index=True)
    team_name = Column(String)
    position = Column(Integer)
    q1_time = Column(Float, nullable=True)
    q2_time = Column(Float, nullable=True)
    q3_time = Column(Float, nullable=True)
    gap_to_pole = Column(Float, nullable=True)

class RaceResult(Base):
    __tablename__ = "race_results"

    id = Column(Integer, primary_key=True, index=True)
    race_id = Column(Integer, ForeignKey("races.id"), index=True)
    driver_id = Column(String, index=True)
    team_name = Column(String)
    grid_position = Column(Integer)
    finish_position = Column(Integer, nullable=True)
    status = Column(String)
    points = Column(Float)
    laps_completed = Column(Integer)
    position_change = Column(Integer, nullable=True)