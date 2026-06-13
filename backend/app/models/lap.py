from sqlalchemy import Column, Integer, String, Float, Boolean, ForeignKey
from app.core.database import Base

class LapTime(Base):
    __tablename__ = "lap_times"

    id = Column(Integer, primary_key=True, index=True)
    race_id = Column(Integer, ForeignKey("races.id"), index=True)
    driver_id = Column(String, index=True)
    lap_number = Column(Integer)
    lap_time = Column(Float, nullable=True)
    sector1_time = Column(Float, nullable=True)
    sector2_time = Column(Float, nullable=True)
    sector3_time = Column(Float, nullable=True)
    tyre_compound = Column(String, nullable=True)
    tyre_age = Column(Integer, nullable=True)
    stint_number = Column(Integer, nullable=True)
    is_pit_lap = Column(Boolean, default=False)

class WeatherData(Base):
    __tablename__ = "weather_data"

    id = Column(Integer, primary_key=True, index=True)
    race_id = Column(Integer, ForeignKey("races.id"), index=True)
    air_temp = Column(Float, nullable=True)
    track_temp = Column(Float, nullable=True)
    humidity = Column(Float, nullable=True)
    rainfall = Column(Boolean, default=False)
    wind_speed = Column(Float, nullable=True)