from sqlalchemy import Column, Integer, String, Float, Date, Boolean
from app.core.database import Base

class Season(Base):
    __tablename__ = "seasons"

    id = Column(Integer, primary_key=True, index=True)
    year = Column(Integer, unique=True, index=True)

class Race(Base):
    __tablename__ = "races"

    id = Column(Integer, primary_key=True, index=True)
    season_year = Column(Integer, index=True)
    round_number = Column(Integer)
    race_name = Column(String)
    circuit_name = Column(String)
    country = Column(String)
    race_date = Column(Date)
    is_completed = Column(Boolean, default=False)