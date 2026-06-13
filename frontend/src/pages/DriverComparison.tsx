import React, { useEffect, useState } from 'react';
import { Box, Typography, Grid, Card, CardContent, Select, MenuItem, FormControl, InputLabel, CircularProgress, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper } from '@mui/material';
import { getDrivers, getSeasons, compareDrivers } from '../services/api';

function DriverComparison() {
  const [drivers, setDrivers] = useState<any[]>([]);
  const [seasons, setSeasons] = useState<number[]>([]);
  const [driver1, setDriver1] = useState<string>('');
  const [driver2, setDriver2] = useState<string>('');
  const [selectedSeason, setSelectedSeason] = useState<number>(2023);
  const [comparison, setComparison] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    getDrivers().then(setDrivers);
    getSeasons().then(setSeasons);
  }, []);

  useEffect(() => {
    if (!driver1 || !driver2) return;
    setLoading(true);
    compareDrivers(driver1, driver2, selectedSeason)
      .then(setComparison)
      .finally(() => setLoading(false));
  }, [driver1, driver2, selectedSeason]);

  const getAvg = (results: any[], field: string) => {
    const vals = results.map((r: any) => r[field]).filter((v: any) => v !== null);
    return vals.length ? (vals.reduce((a: number, b: number) => a + b, 0) / vals.length).toFixed(1) : '-';
  };

  return (
    <Box>
      <Typography variant="h4" sx={{ color: '#E8002D', fontWeight: 700, mb: 3, letterSpacing: 2 }}>
        ⚔️ DRIVER COMPARISON
      </Typography>

      <Box sx={{ display: 'flex', gap: 2, mb: 4, flexWrap: 'wrap' }}>
        <FormControl sx={{ minWidth: 150 }}>
          <InputLabel>Season</InputLabel>
          <Select value={selectedSeason} onChange={(e) => setSelectedSeason(Number(e.target.value))}>
            {seasons.map((year) => (
              <MenuItem key={year} value={year}>{year}</MenuItem>
            ))}
          </Select>
        </FormControl>

        <FormControl sx={{ minWidth: 200 }}>
          <InputLabel>Driver 1</InputLabel>
          <Select value={driver1} onChange={(e) => setDriver1(e.target.value)}>
            {drivers.map((d) => (
              <MenuItem key={d.driver_id} value={d.driver_id}>{d.driver_id}</MenuItem>
            ))}
          </Select>
        </FormControl>

        <FormControl sx={{ minWidth: 200 }}>
          <InputLabel>Driver 2</InputLabel>
          <Select value={driver2} onChange={(e) => setDriver2(e.target.value)}>
            {drivers.filter(d => d.driver_id !== driver1).map((d) => (
              <MenuItem key={d.driver_id} value={d.driver_id}>{d.driver_id}</MenuItem>
            ))}
          </Select>
        </FormControl>
      </Box>

      {loading && <CircularProgress sx={{ color: '#E8002D' }} />}

      {!loading && comparison && driver1 && driver2 && (
        <>
          <Grid container spacing={3} sx={{ mb: 4 }}>
            {[driver1, driver2].map((driverId, idx) => {
              const data = comparison[driverId] || [];
              return (
                <Grid item xs={12} md={6} key={driverId}>
                  <Card sx={{
                    backgroundColor: '#0F0F1A',
                    border: `1px solid ${idx === 0 ? '#E8002D' : '#00D2FF'}`,
                  }}>
                    <CardContent>
                      <Typography variant="h5" sx={{ color: idx === 0 ? '#E8002D' : '#00D2FF', fontWeight: 700, mb: 2 }}>
                        {driverId}
                      </Typography>
                      <Grid container spacing={2}>
                        <Grid item xs={6}>
                          <Typography variant="caption" sx={{ color: '#888' }}>Avg Finish</Typography>
                          <Typography variant="h6" sx={{ color: 'white' }}>{getAvg(data, 'finish_position')}</Typography>
                        </Grid>
                        <Grid item xs={6}>
                          <Typography variant="caption" sx={{ color: '#888' }}>Avg Grid</Typography>
                          <Typography variant="h6" sx={{ color: 'white' }}>{getAvg(data, 'grid_position')}</Typography>
                        </Grid>
                        <Grid item xs={6}>
                          <Typography variant="caption" sx={{ color: '#888' }}>Total Points</Typography>
                          <Typography variant="h6" sx={{ color: 'white' }}>
                            {data.reduce((a: number, b: any) => a + (b.points || 0), 0)}
                          </Typography>
                        </Grid>
                        <Grid item xs={6}>
                          <Typography variant="caption" sx={{ color: '#888' }}>Races</Typography>
                          <Typography variant="h6" sx={{ color: 'white' }}>{data.length}</Typography>
                        </Grid>
                      </Grid>
                    </CardContent>
                  </Card>
                </Grid>
              );
            })}
          </Grid>

          <Typography variant="h5" sx={{ color: 'white', mb: 2, fontWeight: 600 }}>Race by Race</Typography>
          <TableContainer component={Paper} sx={{ backgroundColor: '#0F0F1A' }}>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell sx={{ color: '#E8002D', fontWeight: 700 }}>RACE</TableCell>
                  <TableCell sx={{ color: '#E8002D', fontWeight: 700 }}>{driver1} POS</TableCell>
                  <TableCell sx={{ color: '#00D2FF', fontWeight: 700 }}>{driver2} POS</TableCell>
                  <TableCell sx={{ color: '#E8002D', fontWeight: 700 }}>{driver1} PTS</TableCell>
                  <TableCell sx={{ color: '#00D2FF', fontWeight: 700 }}>{driver2} PTS</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {(comparison[driver1] || []).map((r: any, i: number) => {
                  const r2 = (comparison[driver2] || [])[i];
                  return (
                    <TableRow key={i} sx={{ '&:hover': { backgroundColor: '#E8002D11' } }}>
                      <TableCell sx={{ color: 'white' }}>{r.race_name}</TableCell>
                      <TableCell sx={{ color: '#E8002D', fontWeight: 700 }}>{r.finish_position ?? 'DNF'}</TableCell>
                      <TableCell sx={{ color: '#00D2FF', fontWeight: 700 }}>{r2?.finish_position ?? 'DNF'}</TableCell>
                      <TableCell sx={{ color: '#E8002D' }}>{r.points}</TableCell>
                      <TableCell sx={{ color: '#00D2FF' }}>{r2?.points ?? 0}</TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </TableContainer>
        </>
      )}

      {(!driver1 || !driver2) && (
        <Typography sx={{ color: '#888', mt: 4 }}>← Избери два возачи за споредба</Typography>
      )}
    </Box>
  );
}

export default DriverComparison;