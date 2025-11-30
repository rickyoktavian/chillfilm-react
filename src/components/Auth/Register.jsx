// src/components/Auth/Register.jsx

import React, { useState } from 'react'; // 👈 Import useState
import './Auth.css';
import { Link, useNavigate } from 'react-router-dom';

function Register() {
  const navigate = useNavigate();
  
  // 1. Definisikan State untuk input formulir Register
  const [formData, setFormData] = useState({
    username: '',
    password: '',
    confirmPassword: '', // State baru
  });

  // 2. Event handler untuk memperbarui State saat input berubah
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prevState => ({
      ...prevState,
      [name]: value,
    }));
  };

  // Fungsi saat tombol Daftar diklik (Logika Gimmick)
  const handleRegister = (e) => {
    e.preventDefault();
    console.log('Data yang dimasukkan (Gimmick):', formData); 
    // Di sini, kita tetap langsung navigasi ke Home
    navigate('/home'); 
  };

  // Fungsi saat tombol Daftar dengan Google diklik
  const handleGoogleRegister = () => {
    navigate('/home'); 
  };

  return (
    <div className="auth-page">
      <div className="login-container">
        <form className="login-form" onSubmit={handleRegister}>
          <div className="logo">
            <img src="/images/logo-chill.png" alt="Chill Logo" />
          </div>
          <h1>Daftar</h1>
          <p className="subtitle">Selamat datang!</p>

          <div className="input-group">
            <label htmlFor="username">Username</label>
            <input
              type="text"
              id="username"
              name="username" 
              placeholder="Masukkan username"
              value={formData.username} // 👈 Kaitkan value dengan state
              onChange={handleChange}    // 👈 Tambahkan event handler
            />
          </div>

          <div className="input-group">
            <label htmlFor="password">Kata Sandi</label>
            <input
              type="password"
              id="password"
              name="password" 
              placeholder="Masukkan kata sandi"
              value={formData.password} // 👈 Kaitkan value dengan state
              onChange={handleChange}    // 👈 Tambahkan event handler
            />
          </div>

          <div className="input-group">
            <label htmlFor="confirm-password">Konfirmasi Kata Sandi</label>
            <input
              type="password"
              id="confirm-password"
              name="confirmPassword" // 👈 Name harus cocok dengan state
              placeholder="Masukkan kata sandi"
              value={formData.confirmPassword} // 👈 Kaitkan value dengan state
              onChange={handleChange}          // 👈 Tambahkan event handler
            />
          </div>

          <div className="form-helpers">
            <Link to="/" className="signup-link"> 
              Sudah punya akun? <strong>Masuk</strong>
            </Link>
          </div>

          <button type="submit" className="btn btn-primary"> 
            Daftar
          </button>

          <div className="separator">
            <span>Atau</span>
          </div>

          <button type="button" className="btn btn-google" onClick={handleGoogleRegister}> 
            <img
              src="https://upload.wikimedia.org/wikipedia/commons/c/c1/Google_%22G%22_logo.svg"
              alt="Google Icon"
            />
            Daftar dengan Google
          </button>
        </form>
      </div>
    </div>
  );
}

export default Register;