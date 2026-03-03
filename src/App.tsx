
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Database from './pages/Database';
import Builder from './pages/Builder';
import Header from './components/Header';


const App: React.FC = () => {
  return (
    <Router>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/database" element={<Database />} />
        <Route path="/builder" element={<Builder />} />
      </Routes>
    </Router>
  );
};

export default App;