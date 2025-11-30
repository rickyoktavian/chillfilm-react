// src/components/DaftarSaya/DaftarSaya.jsx

import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import './DaftarSaya.css'; 

// Data Dummy untuk Kartu Film (Ganti path dan judul sesuai kebutuhan)
const movieData = [
    { id: 1, title: "All of Us Are Dead", img: "/images/allofus.png", tag: "Episode Baru", top: 10 },
    { id: 2, title: "Baymax!", img: "/images/bighero.png", tag: "Top 10", top: 10 },
    { id: 3, title: "My Hero Academia", img: "/images/myhero.png", tag: "Episode Baru", top: 10 },
    { id: 4, title: "Blue Lock", img: "/images/blueL.png", tag: "Episode Baru", top: 10 },
    { id: 5, title: "Ted Lasso", img: "/images/tedlasso.png", tag: "Episode Baru", top: 10 },
    { id: 6, title: "Duty After School", img: "/images/dutyafterschool.png", tag: "Episode Baru", top: 10 },
    { id: 7, title: "Suzume", img: "/images/suzume.png", tag: "Top 10", top: 10 },
    { id: 8, title: "Guardians of the Galaxy 2", img: "/images/guardians.png", tag: "Top 10", top: 10 },
    { id: 9, title: "Spider-Man", img: "/images/spiderman.png", tag: "Top 10", top: 10 },
    { id: 10, title: "Sonic", img: "/images/sonic.png", tag: "Top 10", top: 10 },
    { id: 11, title: "M3GAN", img: "/images/megan.png", tag: "Top 10", top: 10 },
    { id: 12, title: "Dilan", img: "/images/dilan.png", tag: "", top: 0 },
];

// Komponen Reusable Card Film
const MovieCard = ({ movie }) => (
    <div className="movie-card">
        <img src={movie.img} alt={movie.title} />
        {movie.tag && <div className={`tag ${movie.tag.includes('Baru') ? 'new' : 'top'}`}>{movie.tag}</div>}
        {movie.top > 0 && <div className="top-badge">Top {movie.top}</div>}
    </div>
);


function DaftarSaya() {
    const navigate = useNavigate();
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);

    const toggleDropdown = () => {
        setIsDropdownOpen(prevState => !prevState);
    };

    const handleLogout = () => {
        setIsDropdownOpen(false);
        navigate('/');
    };

    const handleProfileClick = () => {
        setIsDropdownOpen(false); 
        navigate('/profile'); // Navigasi ke halaman Profil
    };

    return (
        <div className="daftar-saya-page">
            
            <header className="header">
                <div className="header-left">
                    <img className="header-logo-chill" src="/images/logo-chill.png" alt="logo-chill" />
                    <img className="header-logo-kecil" src="/images/logo-kecil.png" alt="logo-kecil" />
                    <nav className="navbar">
                        <ul>
                            {/* Link ke halaman lain */}
                            <li><Link className="nav-item" to="/series">Series</Link></li>
                            <li><Link className="nav-item" to="/film">Film</Link></li>
                            <li><Link className="nav-item active" to="/daftar-saya">Daftar Saya</Link></li> 
                        </ul>
                    </nav>
                </div>
                <div className="account" onClick={toggleDropdown}>
                    <img src="/images/profil.png" alt="profil" />
                    <img src="/images/KeyboardArrowDown.png" alt="arrowdown" />
                    {isDropdownOpen && (
                        <div className="dropdown-menu">
                            <ul>
                                <li onClick={handleProfileClick}><Link to="/profile"><span className="icon">👤</span> Profil Saya</Link></li>
                                <li onClick={() => {/* logic */}}><a href="#"><span className="icon">⭐</span> Ubah Premium</a></li>
                                <li onClick={handleLogout}><a href="#"><span className="icon">➡️</span> Keluar</a></li>
                            </ul>
                        </div>
                    )}
                </div>
            </header>

            <main className="daftar-saya-main">
                <h1 className="main-title">Daftar Saya</h1>
                <section className="movie-grid">
                    {movieData.map(movie => (
                        <MovieCard key={movie.id} movie={movie} />
                    ))}
                </section>
            </main>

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

export default DaftarSaya;