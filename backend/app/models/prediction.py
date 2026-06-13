from sqlalchemy import Column, Integer, String, Float, ForeignKey, DateTime
from sqlalchemy.sql import func
from app.core.database import Base

class MLFeatures(Base):
    __tablename__ = "ml_features"

    id = Column(Integer, primary_key=True, index=True)
    race_id = Column(Integer, ForeignKey("races.id"), index=True)
    driver_id = Column(String, index=True)
    grid_position = Column(Integer, nullable=True)
    qualifying_position = Column(Integer, nullable=True)
    gap_to_pole = Column(Float, nullable=True)
    avg_race_pace = Column(Float, nullable=True)
    driver_recent_form = Column(Float, nullable=True)
    team_recent_form = Column(Float, nullable=True)
    circuit_history = Column(Float, nullable=True)
    recent_dnfs = Column(Integer, nullable=True)
    avg_finish_position = Column(Float, nullable=True)
    track_temp = Column(Float, nullable=True)
    rainfall = Column(Integer, nullable=True)

class Prediction(Base):
    __tablename__ = "predictions"

    id = Column(Integer, primary_key=True, index=True)
    race_id = Column(Integer, ForeignKey("races.id"), index=True)
    driver_id = Column(String, index=True)
    predicted_position = Column(Float, nullable=True)
    top10_probability = Column(Float, nullable=True)
    podium_probability = Column(Float, nullable=True)
    position_gain_loss = Column(Float, nullable=True)
    confidence_score = Column(Float, nullable=True)
    created_at = Column(DateTime, server_default=func.now())