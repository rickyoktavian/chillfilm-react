// src/components/Home/Home.jsx

import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom'; 
import './Home.css';

function Home() {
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
const handleSubscriptionClick = () => {
        setIsDropdownOpen(false);
        navigate('/subscribe'); // 👈 Navigasi ke halaman Langganan
    };
  
  // Fungsi dummy untuk item menu lainnya
  const handleMenuClick = (item) => {
    console.log(`Navigasi ke: ${item}`);
    setIsDropdownOpen(false); 
  };

  return (
    <div className="home">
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
              <li><Link className="nav-item" to="/series">Series</Link></li>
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
                <li onClick={() => handleMenuClick('Ubah Premium')}>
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
        <section className="herosect">
          <div>
            <div className="headline-content">
              <h1>Duty After School</h1>
              <p>
                Sebuah benda tak dikenal mengambil alih dunia. Dalam keputusasaan,
                Departemen Pertahanan mulai merekrut lebih banyak tentara,
                termasuk siswa sekolah menengah. Mereka pun segera menjadi pejuang
                garis depan dalam perang.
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
        <h3 className="lanjut-nonton">Melanjutkan Tonton Film</h3>
        <section className="section-continue">
          <div className="continue-first">
            <p>Dont Look Up</p>
            <div>
              <img src="/images/star.png" style={{ height: '16px' }} alt="star" />
              <span>4.5/5</span>
            </div>
          </div>
          <div className="continue-second">
            <p>The Batman</p>
            <div>
              <img src="/images/star.png" style={{ height: '16px' }} alt="star" />
              <span>4.2/5</span>
            </div>
          </div>
          <div className="continue-third">
            <p>Blue Lock</p>
            <div>
              <img src="/images/star.png" style={{ height: '16px' }} alt="star" />
              <span>4.6/5</span>
            </div>
          </div>
          <div className="continue-fourth">
            <p>A Man Called Otto</p>
            <div>
              <img src="/images/star.png" style={{ height: '16px' }} alt="star" />
              <span>4.4/5</span>
            </div>
          </div>
        </section>
        <h3 className="lanjut-nonton">Top Rating dan Series Hari ini</h3>
        <section className="top-rating">
          <img src="/images/suzume.png" alt="suzume" />
          <img src="/images/jurrasic.png" alt="jurrasic" />
          <img src="/images/sonic.png" alt="sonic" />
          <img src="/images/allofus.png" alt="allofus" />
          <img src="/images/bighero.png" alt="bighero" />
        </section>
        <h3 className="lanjut-nonton">Film Trending</h3>
        <section className="top-rating">
          <img src="/images/trend1.png" alt="trend1" />
          <img src="/images/trend2.png" alt="trend2" />
          <img src="/images/trend3.png" alt="trend3" />
          <img src="/images/trend4.png" alt="trend4" />
          <img src="/images/trend5.png" alt="trend5" />
        </section>
        <h3 className="lanjut-nonton">Rilis Baru</h3>
        <section className="top-rating">
          <img src="/images/rilis1.png" alt="rilis1" />
          <img src="/images/rilis2.png" alt="rilis2" />
          <img src="/images/rilis3.png" alt="rilis3" />
          <img src="/images/rilis4.png" alt="rilis4" />
          <img src="/images/rilis5.png" alt="rilis5" />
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

export default Home;