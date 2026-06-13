from sqlalchemy import Column, Integer, String
from app.core.database import Base

class Driver(Base):
    __tablename__ = "drivers"

    id = Column(Integer, primary_key=True, index=True)
    driver_id = Column(String, unique=True, index=True)
    full_name = Column(String)
    abbreviation = Column(String)
    team_name = Column(String)
    nationality = Column(String)
    number = Column(Integer)