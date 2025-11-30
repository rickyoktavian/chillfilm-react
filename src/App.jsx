// src/App.jsx

import React from 'react';
import { Routes, Route } from 'react-router-dom';

import Home from './components/Home/Home.jsx';
import Login from './components/Auth/Login.jsx';
import Register from './components/Auth/Register.jsx';
import DaftarSaya from './components/DaftarSaya/DaftarSaya.jsx';
import Profile from './components/Profile/Profile.jsx';
import Subscription from './components/subscribe/Subscription.jsx';
import Series from './components/series/Series.jsx';
import Film from './components/film/Film.jsx';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Login />} /> 
      <Route path="/register" element={<Register />} /> 
      <Route path="/home" element={<Home />} /> 
      <Route path="/daftar-saya" element={<DaftarSaya />} /> 
      <Route path="/profile" element={<Profile />} />
      <Route path="/subscribe" element={<Subscription />} />
      <Route path="/series" element={<Series />} />
      <Route path="/film" element={<Film />} />
    </Routes>
  );
}

export default App;