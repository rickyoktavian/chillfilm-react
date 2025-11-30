import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import './Subscription.css'; 

// Data Dummy Paket
const packages = [
    {
        name: "Individual",
        price: "Rp49.990/bulan",
        accounts: "1 Akun",
        features: ["Tidak ada iklan", "Kualitas 720p", "Download konten pilihan"]
    },
    {
        name: "Berdua",
        price: "Rp79.990/bulan",
        accounts: "2 Akun",
        features: ["Tidak ada iklan", "Kualitas 1080p", "Download konten pilihan"]
    },
    {
        name: "Keluarga",
        price: "Rp159.990/bulan",
        accounts: "5-7 Akun",
        features: ["Tidak ada iklan", "Kualitas 4K", "Download konten pilihan"]
    },
];

const PackageCard = ({ data }) => (
    <div className={`package-card package-${data.name.toLowerCase()}`}>
        <h3>{data.name}</h3>
        <p className="price">Mulai dari {data.price}</p>
        <p className="accounts">{data.accounts}</p>
        <ul className="features">
            {data.features.map((feature, index) => (
                <li key={index}><span className="check-icon">✓</span> {feature}</li>
            ))}
        </ul>
        <button className="btn-langganan">Langganan</button>
        <p className="syarat-ketentuan">Syarat dan Ketentuan Berlaku</p>
    </div>
);


function Subscription() {
    const navigate = useNavigate();
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);

    const toggleDropdown = () => {
        setIsDropdownOpen(prevState => !prevState);
    };

    const handleLogout = () => {
        setIsDropdownOpen(false);
        navigate('/');
    };
    
    // Logika navigasi ke halaman profile/subscribe
    const handleProfileClick = () => {
        setIsDropdownOpen(false);
        navigate('/profile');
    };
    const handleSubscribeClick = () => {
        setIsDropdownOpen(false);
        navigate('/subscribe');
    };

    return (
        <div className="subscription-page">
            
            {/* 1. HEADER (Disalin dari Home/Profile) */}
            <header className="header">
                <div className="header-left">
                    <img className="header-logo-chill" src="/images/logo-chill.png" alt="logo-chill" />
                    <img className="header-logo-kecil" src="/images/logo-kecil.png" alt="logo-kecil" />
                    <nav className="navbar">
                        <ul>
                            <li><Link className="nav-item nav-item-icon" to="/home">Series</Link></li>
                            <li><Link className="nav-item" to="/home">Film</Link></li>
                            <li><Link className="nav-item" to="/daftar-saya">Daftar Saya</Link></li>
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
                                <li onClick={handleSubscribeClick}><Link to="/subscribe"><span className="icon">⭐</span> Ubah Premium</Link></li>
                                <li onClick={handleLogout}><a href="#"><span className="icon">➡️</span> Keluar</a></li>
                            </ul>
                        </div>
                    )}
                </div>
            </header>

            {/* 2. MAIN CONTENT */}
            <main className="subscription-main">
                <h1 className="main-title">Kenapa Harus Berlangganan?</h1>
                
                {/* --- SEKSI KEUNTUNGAN --- */}
                <section className="benefit-section">
                    <div className="benefit-item">
                        <span className="benefit-icon">💾</span>
                        <h2>Download Konten Pilihan</h2>
                        <p>Kualitas Maksimal Sampai dengan 4K</p>
                    </div>
                    <div className="benefit-item">
                        <span className="benefit-icon">🚫</span>
                        <h2>Tidak Ada Iklan</h2>
                        <p>Tonton di TV, Tablet, Mobile, dan Laptop</p>
                    </div>
                    <div className="benefit-item">
                        <span className="benefit-icon">💬</span>
                        <h2>Tonton Semua Konten</h2>
                        <p>Subtitle Untuk Konten Pilihan</p>
                    </div>
                </section>
                
                <h1 className="package-title">Pilih Paketmu</h1>
                <p className="package-subtitle">Temukan paket sesuai kebutuhanmu!</p>

                {/* --- SEKSI PAKET HARGA --- */}
                <section className="package-section">
                    {packages.map((pkg, index) => (
                        <PackageCard key={index} data={pkg} />
                    ))}
                </section>
            </main>

            {/* 3. FOOTER (Disalin dari Home/Profile) */}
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

export default Subscription;