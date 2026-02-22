import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import { DarkModeProvider } from './context/DarkModeContext';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Subjects from './pages/Subjects';
import Courses from './pages/Courses';
import Batches from './pages/Batches';
import Students from './pages/Students';
import Dashboard from './pages/Dashboard';
// additional pages will be added later
import './App.css';

function App() {
  return (
    <AppProvider>
      <DarkModeProvider>
        <Router>
          <Navbar />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/subjects" element={<Subjects />} />
            <Route path="/courses" element={<Courses />} />
            <Route path="/batches" element={<Batches />} />
            <Route path="/students" element={<Students />} />
            <Route path="/dashboard" element={<Dashboard />} />
          </Routes>
        </Router>
      </DarkModeProvider>
    </AppProvider>
  );
}

export default App;
