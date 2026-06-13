export interface Season {
  year: number;
}

export interface Race {
  id: number;
  season_year: number;
  round_number: number;
  race_name: string;
  circuit_name: string;
  country: string;
  race_date: string;
}

export interface QualifyingResult {
  driver_id: string;
  team_name: string;
  position: number;
  q1_time: number | null;
  q2_time: number | null;
  q3_time: number | null;
  gap_to_pole: number | null;
}

export interface RaceResult {
  driver_id: string;
  team_name: string;
  grid_position: number;
  finish_position: number;
  status: string;
  points: number;
  laps_completed: number;
  position_change: number;
}

export interface Prediction {
  driver_id: string;
  team_name: string;
  predicted_position: number;
  top10_probability: number;
  podium_probability: number;
  position_gain_loss: number;
  confidence_score: number;
  grid_position: number;
}