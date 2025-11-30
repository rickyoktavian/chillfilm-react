// src/components/film/Film.jsx

import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import './Film.css'; // Import file CSS baru

function Film() {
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
    <div className="film-page"> {/* Ubah className root */}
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
              {/* Gunakan Link untuk navigasi internal */}
              <li><Link className="nav-item" to="/series">Series</Link></li>
              {/* Aktifkan kelas .active pada "Film" */}
              <li><Link className="nav-item active" to="/film">Film</Link></li> 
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
        <section className="herosect-film"> {/* Kelas khusus untuk Hero Film */}
          <div>
            <div className="headline-content">
              <h1>The Creator</h1>
              <p>
                Di tengah perang antara umat manusia dan kekuatan AI, mantan agen pasukan khusus menemukan bahwa senjata yang harus dihancurkannya adalah AI berbentuk anak kecil.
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
                  <span className="eighteen">13+</span>
                </div>
                <div className="mute">
                  <img src="/images/mute.png" alt="mute" />
                </div>
              </div>
            </div>
          </div>
        </section>
        
        {/* --- Bagian Konten Film yang Mirip dengan Home --- */}
        <h3 className="lanjut-nonton">Melanjutkan Tonton Film</h3>
        <section className="section-continue"> {/* Gunakan section-continue yang sama */}
          <div className="film-continue-first"> 
            <p>Dont Look Up</p>
            <div>
              <img src="/images/star.png" style={{ height: '16px' }} alt="star" />
              <span>4.8/5</span>
            </div>
          </div>
          <div className="film-continue-second">
            <p>Bluelock</p>
            <div>
              <img src="/images/star.png" style={{ height: '16px' }} alt="star" />
              <span>4.6/5</span>
            </div>
          </div>
          <div className="film-continue-third">
            <p>The Batman</p>
            <div>
              <img src="/images/star.png" style={{ height: '16px' }} alt="star" />
              <span>4.9/5</span>
            </div>
          </div>
          <div className="film-continue-fourth">
            <p>A Man Called Otto</p>
            <div>
              <img src="/images/star.png" style={{ height: '16px' }} alt="star" />
              <span>4.5/5</span>
            </div>
          </div>
        </section>
        
        <h3 className="lanjut-nonton">Film Aksi Terbaru</h3>
        <section className="top-rating"> {/* Gunakan .top-rating agar styling sama */}
          <img src="/images/film-aksi-1.png" alt="film-aksi-1" />
          <img src="/images/film-aksi-2.png" alt="film-aksi-2" />
          <img src="/images/film-aksi-3.png" alt="film-aksi-3" />
          <img src="/images/film-aksi-4.png" alt="film-aksi-4" />
          <img src="/images/film-aksi-5.png" alt="film-aksi-5" />
        </section>
        
        <h3 className="lanjut-nonton">Rilisan Film Tahun Ini</h3>
        <section className="top-rating">
          <img src="/images/film-rilis-1.png" alt="film-rilis-1" />
          <img src="/images/film-rilis-2.png" alt="film-rilis-2" />
          <img src="/images/film-rilis-3.png" alt="film-rilis-3" />
          <img src="/images/film-rilis-4.png" alt="film-rilis-4" />
          <img src="/images/film-rilis-5.png" alt="film-rilis-5" />
        </section>

        <h3 className="lanjut-nonton">Film Sci-Fi Terbaik</h3>
        <section className="top-rating">
          <img src="/images/film-scifi-1.png" alt="film-scifi-1" />
          <img src="/images/film-scifi-2.png" alt="film-scifi-2" />
          <img src="/images/film-scifi-3.png" alt="film-scifi-3" />
          <img src="/images/film-scifi-4.png" alt="film-scifi-4" />
          <img src="/images/film-scifi-5.png" alt="film-scifi-5" />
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

export default Film;