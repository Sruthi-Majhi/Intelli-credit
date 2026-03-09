import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/layout/Layout';
import Home from './pages/Home';
import Login from './pages/Login';
import Profile from './pages/Profile';
import Dashboard from './pages/Dashboard';
import NewApplication from './pages/NewApplication';
import UploadDocuments from './pages/UploadDocuments';
import Analysis from './pages/Analysis';
import ResearchAgent from './pages/ResearchAgent';
import DueDiligence from './pages/DueDiligence';
import RiskAssessment from './pages/RiskAssessment';
import CAMReport from './pages/CAMReport';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route element={<Layout />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/apply" element={<NewApplication />} />
          <Route path="/upload" element={<UploadDocuments />} />
          <Route path="/analysis" element={<Analysis />} />
          <Route path="/research" element={<ResearchAgent />} />
          <Route path="/diligence" element={<DueDiligence />} />
          <Route path="/risk" element={<RiskAssessment />} />
          <Route path="/cam" element={<CAMReport />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
