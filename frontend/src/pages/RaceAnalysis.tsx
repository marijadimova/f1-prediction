import React, { useEffect, useState } from 'react';
import { Box, Typography, Grid, Card, CardContent, Select, MenuItem, FormControl, InputLabel, CircularProgress, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper } from '@mui/material';
import { getSeasons, getRaces, getQualifying, getRaceResults } from '../services/api';
import { Race, QualifyingResult, RaceResult } from '../types';

function RaceAnalysis() {
  const [seasons, setSeasons] = useState<number[]>([]);
  const [selectedSeason, setSelectedSeason] = useState<number>(2023);
  const [races, setRaces] = useState<Race[]>([]);
  const [selectedRace, setSelectedRace] = useState<number | null>(null);
  const [qualifying, setQualifying] = useState<QualifyingResult[]>([]);
  const [results, setResults] = useState<RaceResult[]>([]);
  const [loading, setLoading] = useState(false);
  const [tab, setTab] = useState<'qualifying' | 'results'>('results');

  useEffect(() => {
    getSeasons().then(setSeasons);
  }, []);

  useEffect(() => {
    getRaces(selectedSeason).then((data) => {
      setRaces(data);
      setSelectedRace(null);
    });
  }, [selectedSeason]);

  useEffect(() => {
    if (!selectedRace) return;
    setLoading(true);
    Promise.all([
      getQualifying(selectedRace),
      getRaceResults(selectedRace),
    ]).then(([q, r]) => {
      setQualifying(q);
      setResults(r);
    }).finally(() => setLoading(false));
  }, [selectedRace]);

  return (
    <Box>
      <Typography variant="h4" sx={{ color: '#E8002D', fontWeight: 700, mb: 3, letterSpacing: 2 }}>
        📊 RACE ANALYSIS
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

      {selectedRace && (
        <Box sx={{ display: 'flex', gap: 2, mb: 3 }}>
          {(['results', 'qualifying'] as const).map((t) => (
            <Box key={t} onClick={() => setTab(t)} sx={{
              px: 3, py: 1, cursor: 'pointer', borderRadius: 1,
              backgroundColor: tab === t ? '#E8002D' : '#0F0F1A',
              border: '1px solid #E8002D',
              color: 'white', fontWeight: 600, textTransform: 'uppercase'
            }}>
              {t}
            </Box>
          ))}
        </Box>
      )}

      {loading && <CircularProgress sx={{ color: '#E8002D' }} />}

      {!loading && selectedRace && tab === 'results' && (
        <TableContainer component={Paper} sx={{ backgroundColor: '#0F0F1A' }}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell sx={{ color: '#E8002D', fontWeight: 700 }}>POS</TableCell>
                <TableCell sx={{ color: '#E8002D', fontWeight: 700 }}>DRIVER</TableCell>
                <TableCell sx={{ color: '#E8002D', fontWeight: 700 }}>TEAM</TableCell>
                <TableCell sx={{ color: '#E8002D', fontWeight: 700 }}>GRID</TableCell>
                <TableCell sx={{ color: '#E8002D', fontWeight: 700 }}>CHANGE</TableCell>
                <TableCell sx={{ color: '#E8002D', fontWeight: 700 }}>POINTS</TableCell>
                <TableCell sx={{ color: '#E8002D', fontWeight: 700 }}>STATUS</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {results.map((r, i) => (
                <TableRow key={i} sx={{ '&:hover': { backgroundColor: '#E8002D11' } }}>
                  <TableCell sx={{ color: 'white', fontWeight: 700 }}>{r.finish_position}</TableCell>
                  <TableCell sx={{ color: 'white' }}>{r.driver_id}</TableCell>
                  <TableCell sx={{ color: '#888' }}>{r.team_name}</TableCell>
                  <TableCell sx={{ color: '#888' }}>{r.grid_position}</TableCell>
                  <TableCell sx={{ color: r.position_change > 0 ? '#00FF88' : r.position_change < 0 ? '#FF4444' : '#888' }}>
                    {r.position_change > 0 ? `+${r.position_change}` : r.position_change}
                  </TableCell>
                  <TableCell sx={{ color: '#E8002D', fontWeight: 700 }}>{r.points}</TableCell>
                  <TableCell sx={{ color: '#888' }}>{r.status}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      )}

      {!loading && selectedRace && tab === 'qualifying' && (
        <TableContainer component={Paper} sx={{ backgroundColor: '#0F0F1A' }}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell sx={{ color: '#E8002D', fontWeight: 700 }}>POS</TableCell>
                <TableCell sx={{ color: '#E8002D', fontWeight: 700 }}>DRIVER</TableCell>
                <TableCell sx={{ color: '#E8002D', fontWeight: 700 }}>TEAM</TableCell>
                <TableCell sx={{ color: '#E8002D', fontWeight: 700 }}>Q1</TableCell>
                <TableCell sx={{ color: '#E8002D', fontWeight: 700 }}>Q2</TableCell>
                <TableCell sx={{ color: '#E8002D', fontWeight: 700 }}>Q3</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {qualifying.map((q, i) => (
                <TableRow key={i} sx={{ '&:hover': { backgroundColor: '#E8002D11' } }}>
                  <TableCell sx={{ color: 'white', fontWeight: 700 }}>{q.position}</TableCell>
                  <TableCell sx={{ color: 'white' }}>{q.driver_id}</TableCell>
                  <TableCell sx={{ color: '#888' }}>{q.team_name}</TableCell>
                  <TableCell sx={{ color: '#888' }}>{q.q1_time?.toFixed(3) ?? '-'}</TableCell>
                  <TableCell sx={{ color: '#888' }}>{q.q2_time?.toFixed(3) ?? '-'}</TableCell>
                  <TableCell sx={{ color: '#00D2FF', fontWeight: 700 }}>{q.q3_time?.toFixed(3) ?? '-'}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      )}

      {!selectedRace && (
        <Typography sx={{ color: '#888', mt: 4 }}>← Избери сезона и трка за да видиш анализа</Typography>
      )}
    </Box>
  );
}

export default RaceAnalysis;