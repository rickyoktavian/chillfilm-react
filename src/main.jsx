// src/main.jsx

import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
// Pastikan path ini benar (misal: './styles/global.css' atau './global.css')
import './styles/global.css'; 
import { BrowserRouter } from 'react-router-dom'; // 👈 Import ini

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter> {/* 👈 Bungkus App dengan BrowserRouter */}
      <App />
    </BrowserRouter>
  </React.StrictMode>,
);