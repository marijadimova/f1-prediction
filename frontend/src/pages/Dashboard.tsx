import React, { useEffect, useState } from 'react';
import { Box, Typography, Grid, Card, CardContent, Select, MenuItem, FormControl, InputLabel, CircularProgress } from '@mui/material';
import { getSeasons, getRaces } from '../services/api';
import { Race } from '../types';

function Dashboard() {
  const [seasons, setSeasons] = useState<number[]>([]);
  const [selectedSeason, setSelectedSeason] = useState<number>(2023);
  const [races, setRaces] = useState<Race[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    getSeasons().then(setSeasons);
  }, []);

  useEffect(() => {
    setLoading(true);
    getRaces(selectedSeason)
      .then(setRaces)
      .finally(() => setLoading(false));
  }, [selectedSeason]);

  return (
    <Box>
      <Typography variant="h4" sx={{ color: '#E8002D', fontWeight: 700, mb: 3, letterSpacing: 2 }}>
        🏁 SEASON OVERVIEW
      </Typography>

      <FormControl sx={{ mb: 4, minWidth: 200 }}>
        <InputLabel>Season</InputLabel>
        <Select value={selectedSeason} onChange={(e) => setSelectedSeason(Number(e.target.value))}>
          {seasons.map((year) => (
            <MenuItem key={year} value={year}>{year}</MenuItem>
          ))}
        </Select>
      </FormControl>

      {loading ? (
        <CircularProgress sx={{ color: '#E8002D' }} />
      ) : (
        <>
          <Grid container spacing={2} sx={{ mb: 4 }}>
            <Grid item xs={12} md={4}>
              <Card sx={{ backgroundColor: '#0F0F1A', border: '1px solid #E8002D33' }}>
                <CardContent>
                  <Typography variant="h6" sx={{ color: '#888' }}>Total Races</Typography>
                  <Typography variant="h3" sx={{ color: '#E8002D', fontWeight: 700 }}>{races.length}</Typography>
                </CardContent>
              </Card>
            </Grid>
            <Grid item xs={12} md={4}>
              <Card sx={{ backgroundColor: '#0F0F1A', border: '1px solid #E8002D33' }}>
                <CardContent>
                  <Typography variant="h6" sx={{ color: '#888' }}>Season</Typography>
                  <Typography variant="h3" sx={{ color: '#E8002D', fontWeight: 700 }}>{selectedSeason}</Typography>
                </CardContent>
              </Card>
            </Grid>
            <Grid item xs={12} md={4}>
              <Card sx={{ backgroundColor: '#0F0F1A', border: '1px solid #E8002D33' }}>
                <CardContent>
                  <Typography variant="h6" sx={{ color: '#888' }}>Countries</Typography>
                  <Typography variant="h3" sx={{ color: '#E8002D', fontWeight: 700 }}>
                    {new Set(races.map(r => r.country)).size}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          </Grid>

          <Typography variant="h5" sx={{ color: 'white', mb: 2, fontWeight: 600 }}>Race Calendar</Typography>
          <Grid container spacing={2}>
            {races.map((race) => (
              <Grid item xs={12} md={6} lg={4} key={race.id}>
                <Card sx={{
                  backgroundColor: '#0F0F1A',
                  border: '1px solid #E8002D22',
                  '&:hover': { border: '1px solid #E8002D', cursor: 'pointer' }
                }}>
                  <CardContent>
                    <Typography variant="caption" sx={{ color: '#E8002D' }}>
                      ROUND {race.round_number}
                    </Typography>
                    <Typography variant="h6" sx={{ color: 'white', fontWeight: 600 }}>
                      {race.race_name}
                    </Typography>
                    <Typography variant="body2" sx={{ color: '#888' }}>
                      📍 {race.circuit_name}, {race.country}
                    </Typography>
                    <Typography variant="body2" sx={{ color: '#888' }}>
                      📅 {race.race_date}
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </>
      )}
    </Box>
  );
}

export default Dashboard;