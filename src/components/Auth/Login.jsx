// src/components/Auth/Login.jsx
import React, { useState } from 'react'; // 👈 Import useState
import './Auth.css';
import { Link, useNavigate } from 'react-router-dom';

function Login() {
  const navigate = useNavigate();
  
  // 1. Definisikan State untuk menyimpan input formulir
  const [formData, setFormData] = useState({
    username: '',
    password: '',
  });

  // 2. Event handler untuk memperbarui State saat input berubah
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prevState => ({
      ...prevState,
      [name]: value,
    }));
  };

  // Fungsi saat tombol Masuk diklik (Logika Gimmick)
  const handleLogin = (e) => {
    e.preventDefault();
    console.log('Data yang dimasukkan (Gimmick):', formData); 
    // Di sini, kita tetap langsung navigasi ke Home
    navigate('/home'); 
  };

  // Fungsi saat tombol Masuk dengan Google diklik
  const handleGoogleLogin = () => {
    navigate('/home'); 
  };

  return (
    <div className="auth-page">
      <div className="login-container">
        <form className="login-form" onSubmit={handleLogin}> 
          <div className="logo">
            <img src="/images/logo-chill.png" alt="Chill Logo" />
          </div>
          <h1>Masuk</h1>
          <p className="subtitle">Selamat datang kembali!</p>

          <div className="input-group">
            <label htmlFor="username">Username</label>
            <input
              type="text"
              id="username"
              name="username" // 👈 Name harus cocok dengan state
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
              name="password" // 👈 Name harus cocok dengan state
              placeholder="Masukkan kata sandi"
              value={formData.password} // 👈 Kaitkan value dengan state
              onChange={handleChange}    // 👈 Tambahkan event handler
            />
          </div>

          <div className="form-helpers">
            <Link to="/register" className="signup-link">
              Belum punya akun? <strong>Daftar</strong>
            </Link>
            <a href="#" className="forgot-password" style={{ color: '#fff' }}>
              Lupa kata sandi?
            </a>
          </div>

          <button type="submit" className="btn btn-primary"> 
            Masuk
          </button>

          <div className="separator">
            <span>Atau</span>
          </div>

          <button type="button" className="btn btn-google" onClick={handleGoogleLogin}> 
            <img
              src="https://upload.wikimedia.org/wikipedia/commons/c/c1/Google_%22G%22_logo.svg"
              alt="Google Icon"
            />
            Masuk dengan Google
          </button>
        </form>
      </div>
    </div>
  );
}

export default Login;