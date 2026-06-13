import React, { useEffect, useState } from 'react';
import { Box, Typography, Grid, Card, CardContent, Select, MenuItem, FormControl, InputLabel, CircularProgress, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, LinearProgress } from '@mui/material';
import { getSeasons, getRaces, getPredictions } from '../services/api';
import { Race, Prediction } from '../types';

function RacePredictor() {
  const [seasons, setSeasons] = useState<number[]>([]);
  const [selectedSeason, setSelectedSeason] = useState<number>(2023);
  const [races, setRaces] = useState<Race[]>([]);
  const [selectedRace, setSelectedRace] = useState<number | null>(null);
  const [predictions, setPredictions] = useState<Prediction[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    getSeasons().then(setSeasons);
  }, []);

  useEffect(() => {
    getRaces(selectedSeason).then((data) => {
      setRaces(data);
      setSelectedRace(null);
      setPredictions([]);
    });
  }, [selectedSeason]);

  useEffect(() => {
    if (!selectedRace) return;
    setLoading(true);
    setError(null);
    getPredictions(selectedRace)
      .then(setPredictions)
      .catch(() => setError('No predictions available for this race yet. Train the ML model first.'))
      .finally(() => setLoading(false));
  }, [selectedRace]);

  return (
    <Box>
      <Typography variant="h4" sx={{ color: '#E8002D', fontWeight: 700, mb: 3, letterSpacing: 2 }}>
        🤖 RACE PREDICTOR
      </Typography>

      <Box sx={{ display: 'flex', gap: 2, mb: 4 }}>
        <FormControl sx={{ minWidth: 150 }}>
          <InputLabel>Season</InputLabel>
          <Select value={selectedSeason} onChange={(e) => setSelectedSeason(Number(e.target.value))}>
            {seasons.map((year) => (
              <MenuItem key={year} value={year}>{year}</MenuItem>
            ))}
          </Select>
        </FormControl>

        <FormControl sx={{ minWidth: 250 }}>
          <InputLabel>Race</InputLabel>
          <Select value={selectedRace || ''} onChange={(e) => setSelectedRace(Number(e.target.value))}>
            {races.map((race) => (
              <MenuItem key={race.id} value={race.id}>R{race.round_number} — {race.race_name}</MenuItem>
            ))}
          </Select>
        </FormControl>
      </Box>

      {loading && <CircularProgress sx={{ color: '#E8002D' }} />}

      {error && (
        <Card sx={{ backgroundColor: '#1A0A0A', border: '1px solid #E8002D', p: 2 }}>
          <Typography sx={{ color: '#E8002D' }}>⚠️ {error}</Typography>
        </Card>
      )}

      {!loading && predictions.length > 0 && (
        <>
          <Grid container spacing={2} sx={{ mb: 4 }}>
            {predictions.slice(0, 3).map((p, i) => (
              <Grid item xs={12} md={4} key={i}>
                <Card sx={{
                  backgroundColor: '#0F0F1A',
                  border: `1px solid ${i === 0 ? '#FFD700' : i === 1 ? '#C0C0C0' : '#CD7F32'}`,
                }}>
                  <CardContent>
                    <Typography variant="caption" sx={{ color: '#888' }}>
                      {i === 0 ? '🥇 PREDICTED WINNER' : i === 1 ? '🥈 P2' : '🥉 P3'}
                    </Typography>
                    <Typography variant="h5" sx={{ color: 'white', fontWeight: 700 }}>
                      {p.driver_id}
                    </Typography>
                    <Typography variant="body2" sx={{ color: '#888' }}>{p.team_name}</Typography>
                    <Typography variant="body2" sx={{ color: '#00D2FF', mt: 1 }}>
                      Podium: {((p.podium_probability || 0) * 100).toFixed(1)}%
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>

          <TableContainer component={Paper} sx={{ backgroundColor: '#0F0F1A' }}>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell sx={{ color: '#E8002D', fontWeight: 700 }}>PRED POS</TableCell>
                  <TableCell sx={{ color: '#E8002D', fontWeight: 700 }}>DRIVER</TableCell>
                  <TableCell sx={{ color: '#E8002D', fontWeight: 700 }}>TEAM</TableCell>
                  <TableCell sx={{ color: '#E8002D', fontWeight: 700 }}>GRID</TableCell>
                  <TableCell sx={{ color: '#E8002D', fontWeight: 700 }}>TOP 10 %</TableCell>
                  <TableCell sx={{ color: '#E8002D', fontWeight: 700 }}>PODIUM %</TableCell>
                  <TableCell sx={{ color: '#E8002D', fontWeight: 700 }}>CHANGE</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {predictions.map((p, i) => (
                  <TableRow key={i} sx={{ '&:hover': { backgroundColor: '#E8002D11' } }}>
                    <TableCell sx={{ color: 'white', fontWeight: 700 }}>{Math.round(p.predicted_position)}</TableCell>
                    <TableCell sx={{ color: 'white' }}>{p.driver_id}</TableCell>
                    <TableCell sx={{ color: '#888' }}>{p.team_name}</TableCell>
                    <TableCell sx={{ color: '#888' }}>{p.grid_position}</TableCell>
                    <TableCell>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <LinearProgress
                          variant="determinate"
                          value={(p.top10_probability || 0) * 100}
                          sx={{ width: 60, backgroundColor: '#333', '& .MuiLinearProgress-bar': { backgroundColor: '#00D2FF' } }}
                        />
                        <Typography sx={{ color: '#00D2FF', fontSize: 12 }}>
                          {((p.top10_probability || 0) * 100).toFixed(0)}%
                        </Typography>
                      </Box>
                    </TableCell>
                    <TableCell>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <LinearProgress
                          variant="determinate"
                          value={(p.podium_probability || 0) * 100}
                          sx={{ width: 60, backgroundColor: '#333', '& .MuiLinearProgress-bar': { backgroundColor: '#FFD700' } }}
                        />
                        <Typography sx={{ color: '#FFD700', fontSize: 12 }}>
                          {((p.podium_probability || 0) * 100).toFixed(0)}%
                        </Typography>
                      </Box>
                    </TableCell>
                    <TableCell sx={{ color: (p.position_gain_loss || 0) > 0 ? '#00FF88' : (p.position_gain_loss || 0) < 0 ? '#FF4444' : '#888' }}>
                      {(p.position_gain_loss || 0) > 0 ? `+${p.position_gain_loss}` : p.position_gain_loss}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </>
      )}

      {!selectedRace && (
        <Typography sx={{ color: '#888', mt: 4 }}>← Избери сезона и трка за предвидување</Typography>
      )}
    </Box>
  );
}

export default RacePredictor;