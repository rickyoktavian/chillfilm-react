// src/components/series/Series.jsx

import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import './Series.css'; // Import file CSS baru

function Series() {
  const navigate = useNavigate();
  // State untuk mengontrol visibility dropdown
  const [isDropdownOpen, setIsDropdownOpen] = useState(false); 

  // Fungsi untuk membalikkan state (toggle)
  const toggleDropdown = () => {
    setIsDropdownOpen(prevState => !prevState);
  };
  
  // Fungsi untuk menangani klik 'Keluar' dan kembali ke halaman Login (root)
  const handleLogout = () => {
    setIsDropdownOpen(false); 
    navigate('/'); // Kembali ke halaman Login
  };
  
  // Fungsi navigasi ke halaman Profil
  const handleProfileClick = () => {
    setIsDropdownOpen(false); 
    navigate('/profile'); // Navigasi ke halaman Profil
  };
  
  // Fungsi navigasi ke halaman Langganan
  const handleSubscriptionClick = () => {
    setIsDropdownOpen(false);
    navigate('/subscribe'); // Navigasi ke halaman Langganan
  };
  
  // Fungsi dummy untuk item menu lainnya
  const handleMenuClick = (item) => {
    console.log(`Navigasi ke: ${item}`);
    setIsDropdownOpen(false); 
  };

  return (
    <div className="series-page"> {/* Ubah className dari 'home' menjadi 'series-page' */}
      <header className="header">
        <div className="header-left">
          <img
            className="header-logo-chill"
            src="/images/logo-chill.png"
            alt="logo-chill"
          />
          <img
            className="header-logo-kecil"
            src="/images/logo-kecil.png"
            alt="logo-kecil"
          />
          <nav className="navbar">
            <ul>
              {/* Menggunakan Link untuk navigasi internal */}
              {/* Aktifkan kelas .active pada "Series" (ini hanya dummy, belum fungsional) */}
              <li><Link className="nav-item active" to="/series">Series</Link></li> 
              <li><Link className="nav-item" to="/film">Film</Link></li>
              <li><Link className="nav-item" to="/daftar-saya">Daftar Saya</Link></li>
            </ul>
          </nav>
        </div>
        
        {/* === HEADER ACCOUNT & DROPDOWN === */}
        <div className="account" onClick={toggleDropdown}> 
          <img src="/images/profil.png" alt="profil" />
          <img src="/images/KeyboardArrowDown.png" alt="arrowdown" />
          
          {isDropdownOpen && (
            <div className="dropdown-menu"> 
              <ul>
                <li onClick={handleProfileClick}>
                  <Link to="/profile"> 
                    <span className="icon">👤</span> Profil Saya
                  </Link>
                </li>
                <li onClick={handleSubscriptionClick}>
                  <Link to="/subscribe"> 
                    <span className="icon">⭐</span> Ubah Premium
                  </Link>
                </li>
                <li onClick={handleLogout}> 
                  <a href="#">
                    <span className="icon">➡️</span> Keluar 
                  </a>
                </li>
              </ul>
            </div>
          )}
          {/* === END DROPDOWN === */}
          
        </div>
      </header>
      <main className="main-content">
        <section className="herosect-series"> {/* Ubah className untuk Hero Section */}
          <div>
            <div className="headline-content">
              <h1>The Last of Us</h1>
              <p>
                Dua puluh tahun setelah peradaban modern hancur, Joel direkrut untuk menyelundupkan Ellie, seorang gadis 14 tahun, keluar dari zona karantina yang menindas.
              </p>
              <div className="mulai-selengkapnya">
                <div className="mulai-selengkapnya-left">
                  <div className="mulai"><span>Mulai</span></div>
                  <div className="selengkapnya">
                    <img
                      src="/images/information-outline.png"
                      alt="information-outline"
                    />
                    <span>Selengkapnya</span>
                  </div>
                  <span className="eighteen">18+</span>
                </div>
                <div className="mute">
                  <img src="/images/mute.png" alt="mute" />
                </div>
              </div>
            </div>
          </div>
        </section>
        
        {/* --- Bagian Konten Series yang Mirip dengan Home --- */}
        <h3 className="lanjut-nonton">Melanjutkan Tonton Series</h3>
        <section className="section-continue">
          <div className="series-continue-first"> 
            <p>House of the Dragon</p>
            <div>
              <img src="/images/star.png" style={{ height: '16px' }} alt="star" />
              <span>4.7/5</span>
            </div>
          </div>
          <div className="series-continue-second">
            <p>Alice in Borderland</p>
            <div>
              <img src="/images/star.png" style={{ height: '16px' }} alt="star" />
              <span>4.3/5</span>
            </div>
          </div>
          <div className="series-continue-third">
            <p>One Piece</p>
            <div>
              <img src="/images/star.png" style={{ height: '16px' }} alt="star" />
              <span>4.8/5</span>
            </div>
          </div>
          <div className="series-continue-fourth">
            <p>Wednesday</p>
            <div>
              <img src="/images/star.png" style={{ height: '16px' }} alt="star" />
              <span>4.1/5</span>
            </div>
          </div>
        </section>
        
        <h3 className="lanjut-nonton">Series Trending</h3>
        <section className="top-rating"> {/* Gunakan .top-rating agar styling sama */}
          {/* Anda akan mengedit path gambar ini secara manual nanti */}
          <img src="/images/series-trend-1.png" alt="series-trend-1" />
          <img src="/images/series-trend-2.png" alt="series-trend-2" />
          <img src="/images/series-trend-3.png" alt="series-trend-3" />
          <img src="/images/series-trend-4.png" alt="series-trend-4" />
          <img src="/images/series-trend-5.png" alt="series-trend-5" />
        </section>
        
        <h3 className="lanjut-nonton">Series Original Chill</h3>
        <section className="top-rating">
          <img src="/images/series-trend-6.png" alt="series-chill-1" />
          <img src="/images/series-trend-7.png" alt="series-chill-2" />
          <img src="/images/series-trend-8.png" alt="series-chill-3" />
          <img src="/images/series-trend-9.png" alt="series-chill-4" />
          <img src="/images/series-trend-10.png" alt="series-chill-5" />
        </section>

        <h3 className="lanjut-nonton">Series Rating Tertinggi</h3>
        <section className="top-rating">
          <img src="/images/series-trend-6.png" alt="series-rating-1" />
          <img src="/images/series-trend-3.png" alt="series-rating-2" />
          <img src="/images/series-trend-5.png" alt="series-rating-3" />
          <img src="/images/series-trend-8.png" alt="series-rating-4" />
          <img src="/images/series-trend-4.png" alt="series-rating-5" />
        </section>
      </main>
      
      {/* --- Footer yang Sama dengan Home --- */}
      <footer className="site-footer">
        <div className="footer-container">
          <div className="footer-column footer-left">
            <img className="footer-logo" src="/images/logo-chill.png" alt="footer-logo" />
            <p className="copyright">&copy;2023 Chill All Rights Reserved.</p>
          </div>
          <div className="footer-column footer-middle">
            <h4>Genre</h4>
            <ul className="genre-list">
              <li><a href="#">Aksi</a></li>
              <li><a href="#">Drama</a></li>
              <li><a href="#">Komedi</a></li>
              <li><a href="#">Sains & Alam</a></li>
              <li><a href="#">Anak-anak</a></li>
              <li><a href="#">Fantasi Ilmiah & Fantasi</a></li>
              <li><a href="#">Petualangan</a></li>
              <li><a href="#">Thriller</a></li>
              <li><a href="#">Anime</a></li>
              <li><a href="#">Kejahatan</a></li>
              <li><a href="#">Perang</a></li>
              <li><a href="#">Britania</a></li>
              <li><a href="#">KDrama</a></li>
              <li><a href="#">Romantis</a></li>
            </ul>
          </div>
          <div className="footer-column footer-right">
            <h3>Bantuan</h3>
            <ul className="help-list">
              <li><a href="#">FAQ</a></li>
              <li><a href="#">Kontak Kami</a></li>
              <li><a href="#">Privasi</a></li>
              <li><a href="#">Syarat & Ketentuan</a></li>
            </ul>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default Series;