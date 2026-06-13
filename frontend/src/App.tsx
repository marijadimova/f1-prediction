import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { createTheme, ThemeProvider, CssBaseline, Box, Drawer, List, ListItem, ListItemIcon, ListItemText, Typography } from '@mui/material';
import DashboardIcon from '@mui/icons-material/Dashboard';
import SportsMotorsportsIcon from '@mui/icons-material/SportsMotorsports';
import AnalyticsIcon from '@mui/icons-material/Analytics';
import CompareArrowsIcon from '@mui/icons-material/CompareArrows';
import Dashboard from './pages/Dashboard';
import RaceAnalysis from './pages/RaceAnalysis';
import RacePredictor from './pages/RacePredictor';
import DriverComparison from './pages/DriverComparison';

const darkTheme = createTheme({
  palette: {
    mode: 'dark',
    primary: { main: '#E8002D' },
    background: { default: '#0A0A0F', paper: '#0F0F1A' },
  },
  typography: {
    fontFamily: 'Barlow Condensed, sans-serif',
  },
});

const DRAWER_WIDTH = 240;

const navItems = [
  { text: 'Dashboard', icon: <DashboardIcon />, path: '/' },
  { text: 'Race Analysis', icon: <AnalyticsIcon />, path: '/analysis' },
  { text: 'Race Predictor', icon: <SportsMotorsportsIcon />, path: '/predictor' },
  { text: 'Driver Comparison', icon: <CompareArrowsIcon />, path: '/comparison' },
];

function App() {
  return (
    <ThemeProvider theme={darkTheme}>
      <CssBaseline />
      <Router>
        <Box sx={{ display: 'flex' }}>
          <Drawer
            variant="permanent"
            sx={{
              width: DRAWER_WIDTH,
              '& .MuiDrawer-paper': {
                width: DRAWER_WIDTH,
                backgroundColor: '#0F0F1A',
                borderRight: '1px solid #E8002D33',
              },
            }}
          >
            <Box sx={{ p: 2, borderBottom: '1px solid #E8002D33' }}>
              <Typography variant="h6" sx={{ color: '#E8002D', fontWeight: 700, letterSpacing: 2 }}>
                🏎️ F1 PREDICT
              </Typography>
            </Box>
            <List>
              {navItems.map((item) => (
                <ListItem key={item.text} component={Link} to={item.path} sx={{
                  color: 'white',
                  '&:hover': { backgroundColor: '#E8002D22' },
                }}>
                  <ListItemIcon sx={{ color: '#E8002D' }}>{item.icon}</ListItemIcon>
                  <ListItemText primary={item.text} />
                </ListItem>
              ))}
            </List>
          </Drawer>
          <Box component="main" sx={{ flexGrow: 1, p: 3, minHeight: '100vh', backgroundColor: '#0A0A0F' }}>
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/analysis" element={<RaceAnalysis />} />
              <Route path="/predictor" element={<RacePredictor />} />
              <Route path="/comparison" element={<DriverComparison />} />
            </Routes>
          </Box>
        </Box>
      </Router>
    </ThemeProvider>
  );
}

export default App;