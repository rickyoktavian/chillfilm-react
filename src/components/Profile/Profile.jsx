// src/components/Profile/Profile.jsx

import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import './Profile.css';

// Data Dummy untuk Kartu Film (untuk bagian Daftar Saya di Profil)
const movieData = [
    { id: 1, img: "/images/allofus.png", tag: "Episode Baru", top: 10 },
    { id: 2, img: "/images/bighero.png", tag: "Top 10", top: 10 },
    { id: 3, img: "/images/myhero.png", tag: "Episode Baru", top: 10 },
    { id: 4, img: "/images/bluelock.png", tag: "Episode Baru", top: 10 },
    { id: 5, img: "/images/tedlasso.png", tag: "Episode Baru", top: 10 },
    { id: 6, img: "/images/dutyafterschool.png", tag: "Episode Baru", top: 10 },
];

const MovieCard = ({ movie }) => (
    <div className="movie-card">
        <img src={movie.img} alt={`Film ${movie.id}`} />
        {movie.tag && <div className={`tag ${movie.tag.includes('Baru') ? 'new' : 'top'}`}>{movie.tag}</div>}
        {movie.top > 0 && <div className="top-badge">Top {movie.top}</div>}
    </div>
);

// Komponen Input Field
const ProfileInput = ({ label, value, type = 'text', readOnly = false }) => (
    <div className="profile-input-group">
        <label>{label}</label>
        <div className="input-with-icon">
            <input 
                type={type} 
                value={value} 
                readOnly={readOnly}
                // Di aplikasi nyata: Anda akan menambahkan state dan onChange handler di sini
            />
            {!readOnly && (
                <span className="edit-icon">
                    <img src="/images/edit-icon.png" alt="Edit" style={{ width: '20px', height: '20px' }}/> 
                </span>
            )}
        </div>
    </div>
);

function Profile() {
    const navigate = useNavigate();
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);

    const toggleDropdown = () => {
        setIsDropdownOpen(prevState => !prevState);
    };

    const handleLogout = () => {
        setIsDropdownOpen(false);
        navigate('/');
    };
    
    // Logika navigasi ke halaman profile saat di dropdown menu
    const handleProfileClick = () => {
        setIsDropdownOpen(false);
        navigate('/profile');
    };
    // Logika navigasi ke halaman Home saat di dropdown menu
    const handleHomeClick = () => {
        setIsDropdownOpen(false);
        navigate('/home');
    };

    const handleSubscriptionClick = () => {
        setIsDropdownOpen(false);
        navigate('/subscribe'); // 👈 Navigasi ke halaman Langganan
    };

    // Data Dummy Profil
    const userData = {
        name: "William",
        email: "william1980@gmail.com",
        password: "••••••••••••",
        profileImg: "/images/profil.png" // Asumsi ada gambar ini di public/images
    };


    return (
        <div className="profile-page">
            
            {/* 1. HEADER (Menggunakan Link untuk navigasi) */}
            <header className="header">
                <div className="header-left">
                    <img className="header-logo-chill" src="/images/logo-chill.png" alt="logo-chill" />
                    <img className="header-logo-kecil" src="/images/logo-kecil.png" alt="logo-kecil" />
                    <nav className="navbar">
                        <ul>
                            <li><Link className="nav-item" to="/home">Series</Link></li>
                            <li><Link className="nav-item" to="/home">Film</Link></li>
                            <li><Link className="nav-item" to="/daftar-saya">Daftar Saya</Link></li>
                        </ul>
                    </nav>
                </div>
                <div className="account" onClick={toggleDropdown}>
                    <img src={userData.profileImg} alt="profil" />
                    <img src="/images/KeyboardArrowDown.png" alt="arrowdown" />
                    {isDropdownOpen && (
                        <div className="dropdown-menu">
                            <ul>
                                <li onClick={handleProfileClick}><a href="#"><span className="icon">👤</span> Profil Saya</a></li>
                                <li onClick={handleSubscriptionClick}><a href="#"><span className="icon">⭐</span> Ubah Premium</a></li>
                                <li onClick={handleLogout}><a href="#"><span className="icon">➡️</span> Keluar</a></li>
                            </ul>
                        </div>
                    )}
                </div>
            </header>

            {/* 2. MAIN CONTENT (PROFIL SAYA) */}
            <main className="profile-main-content">
                <h1 className="main-title">Profil Saya</h1>

                <div className="profile-grid">
                    {/* BAGIAN KIRI: FOTO & INPUT PROFIL */}
                    <div className="profile-form-area">
                        <div className="profile-avatar-section">
                            <img src={userData.profileImg} alt="Avatar" className="profile-avatar" />
                            <div className="profile-photo-controls">
                                <button className="btn-ubah-foto">Ubah Foto</button>
                                <p className="max-size">Maksimal 2MB</p>
                            </div>
                        </div>

                        <ProfileInput label="Nama Pengguna" value={userData.name} />
                        <ProfileInput label="Email" value={userData.email} readOnly={true} />
                        <ProfileInput label="Kata Sandi" value={userData.password} type="password" />

                        <button className="btn-simpan">Simpan</button>
                    </div>

                    {/* BAGIAN KANAN: BANNER BERLANGGANAN */}
                    <div className="profile-subscription-banner">
                        <div className="banner-content">
                            <span className="banner-icon">🚀</span>
                            <div className="banner-text">
                                <h2>Saat ini anda belum berlangganan</h2>
                                <p>Dapatkan Akses Tak Terbatas ke Ribuan Film dan Series Kesukaan Kamu!</p>
                            </div>
                            <button 
                                className="btn-mulai-berlangganan" 
                                onClick={handleSubscriptionClick}>
                                Mulai Berlangganan
                            </button>
                        </div>
                    </div>
                </div>

                {/* BAGIAN DAFTAR SAYA DI PROFIL */}
                <div className="profile-my-list">
                    <div className="my-list-header">
                        <h2>Daftar Saya</h2>
                        <Link to="/daftar-saya" className="lihat-semua-link">Lihat Semua</Link>
                    </div>
                    <section className="movie-grid-profile">
                        {movieData.map(movie => (
                            <MovieCard key={movie.id} movie={movie} />
                        ))}
                    </section>
                </div>

            </main>

            {/* 3. FOOTER */}
            <footer className="site-footer">
                <div className="footer-container">
                    <div className="footer-column footer-left">
                        <img className="footer-logo" src="/images/logo-chill.png" alt="footer-logo" />
                        <p className="copyright">&copy;2023 Chill All Rights Reserved.</p>
                    </div>
                    <div className="footer-column footer-middle">
                        <h4>Genre</h4>
                        <ul className="genre-list">
                            <li><a href="#">Aksi</a></li><li><a href="#">Drama</a></li><li><a href="#">Komedi</a></li><li><a href="#">Sains & Alam</a></li><li><a href="#">Anak-anak</a></li><li><a href="#">Fantasi Ilmiah & Fantasi</a></li><li><a href="#">Petualangan</a></li><li><a href="#">Thriller</a></li><li><a href="#">Anime</a></li><li><a href="#">Kejahatan</a></li><li><a href="#">Perang</a></li><li><a href="#">Britania</a></li><li><a href="#">KDrama</a></li><li><a href="#">Romantis</a></li>
                        </ul>
                    </div>
                    <div className="footer-column footer-right">
                        <h3>Bantuan</h3>
                        <ul className="help-list">
                            <li><a href="#">FAQ</a></li><li><a href="#">Kontak Kami</a></li><li><a href="#">Privasi</a></li><li><a href="#">Syarat & Ketentuan</a></li>
                        </ul>
                    </div>
                </div>
            </footer>
        </div>
    );
}

export default Profile;