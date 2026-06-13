import axios from 'axios';
import { Race, QualifyingResult, RaceResult, Prediction } from '../types';

const API_BASE = 'http://127.0.0.1:8000/api';

const api = axios.create({
  baseURL: API_BASE,
});

export const getSeasons = async (): Promise<number[]> => {
  const response = await api.get('/seasons');
  return response.data.seasons;
};

export const getRaces = async (year: number): Promise<Race[]> => {
  const response = await api.get(`/seasons/${year}/races`);
  return response.data.races;
};

export const getRace = async (raceId: number): Promise<Race> => {
  const response = await api.get(`/races/${raceId}`);
  return response.data;
};

export const getQualifying = async (raceId: number): Promise<QualifyingResult[]> => {
  const response = await api.get(`/races/${raceId}/qualifying`);
  return response.data.qualifying;
};

export const getRaceResults = async (raceId: number): Promise<RaceResult[]> => {
  const response = await api.get(`/races/${raceId}/results`);
  return response.data.results;
};

export const getDriverResults = async (driverId: string) => {
  const response = await api.get(`/drivers/${driverId}/results`);
  return response.data.results;
};

export const getDrivers = async () => {
  const response = await api.get('/drivers');
  return response.data.drivers;
};

export const compareDrivers = async (driver1: string, driver2: string, season?: number) => {
  const params: any = { driver1, driver2 };
  if (season) params.season = season;
  const response = await api.get('/drivers/compare', { params });
  return response.data.comparison;
};

export const getPredictions = async (raceId: number): Promise<Prediction[]> => {
  const response = await api.get(`/predictions/${raceId}/summary`);
  return response.data.predictions;
};