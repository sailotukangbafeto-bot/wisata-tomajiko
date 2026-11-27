import { tomajikoImages } from './tomajikoImages';
import AdminPanel from './AdminPanel';
import BukuTamu from './BukuTamu';
import {
  FaWhatsapp,
  FaFacebookF,
  FaYoutube,
  FaUser
} from 'react-icons/fa';
import { useState } from 'react';
import './App.css';
import {
  MapPin,
  Waves,
  Tent,
  ArrowRight,
  Menu,
  Utensils,
  BedDouble,
  Car,
  ChevronRight,
  X,
  Phone,
  MessageCircle,
  PlayCircle,
  Share2
} from 'lucide-react';

const destinations = [
  {
    name: 'Baru Ma Adu',
    category: 'Sunset & Camping',
    description:
      'Nikmati panorama matahari terbenam, padang rumput, dan pengalaman berkemah di pesisir Pulau Hiri.',
    image: tomajikoImages.destinations.baruMaAdu,
    icon: <Tent size={20} />
  },
  {
    name: 'Batu Balubang Gurabala',
    category: 'Geowisata',
    description:
      'Keunikan formasi batu berlubang alami akibat proses abrasi laut yang menjadi daya tarik fotografi.',
    image: tomajikoImages.destinations.batuBalubang,
    icon: <Waves size={20} />
  }
];


const features = [
  {
    icon: <Tent />,
    title: 'Camping Ground',
    image: tomajikoImages.activities.camping,
    text: 'Nikmati pengalaman berkemah di kawasan pesisir dengan panorama laut, suasana alam terbuka, dan keindahan matahari terbenam.'
  },
  {
    icon: <BedDouble />,
    title: 'Homestay Lokal',
    image: tomajikoImages.activities.community,
    text: 'Rasakan pengalaman menginap bersama masyarakat lokal. Ketersediaan tempat menginap masih terbatas dan perlu dikonfirmasi sebelum kunjungan.'
  },
  {
    icon: <Utensils />,
    title: 'Kuliner Lokal',
    image: tomajikoImages.activities.culinary,
    text: 'Nikmati sajian kuliner khas masyarakat setempat yang dapat disiapkan berdasarkan pesanan.'
  },
  {
    icon: <Car />,
    title: 'Akses dan Info Wisata',
    image: tomajikoImages.activities.panorama,
    text: 'Dapatkan informasi perjalanan menuju Pulau Hiri, transportasi lokal, serta panduan kunjungan ke destinasi wisata Tomajiko.'
  }
];

function App() {
 const [showGuestbook, setShowGuestbook] = useState(() => {
  const params = new URLSearchParams(window.location.search);
  return params.get('form') === 'bukutamu';
});
  const [menuOpen, setMenuOpen] = useState(false);
  const [showAdmin, setShowAdmin] = useState(false);

  if (showGuestbook) {
    return (
      <BukuTamu
        onBack={() => setShowGuestbook(false)}
      />
    );
  }

  const closeMenu = () => setMenuOpen(false);

const navItems = [
  { label: 'Beranda', href: '#home' },
  { label: 'Profil', href: '#profil' },
  { label: 'Destinasi', href: '#destinasi' },
  { label: 'Paket Wisata', href: '#paket' },
  { label: 'Fasilitas', href: '#fasilitas' },
  { label: 'Kontak', href: '#kontak' },
  { label: 'Buku Tamu Digital', href: '#buku-tamu' }
];
if (showAdmin) {
  return (
    <AdminPanel
      onBack={() => setShowAdmin(false)}
    />
  );
}
  return (
    <div className="website">

      {/* NAVIGASI */}
      <header className="navbar">
        <a href="#home" className="brand" onClick={closeMenu}>
          <span className="brand-symbol">◈</span>
          <span>
            <strong>WISATA TOMAJIKO</strong>
            <small>PULAU HIRI · KOTA TERNATE</small>
          </span>
        </a>

<nav className={`nav-links ${menuOpen ? 'open' : ''}`}>

  {/* ADMIN DI POSISI PALING KIRI MENU */}
  <a
    href="#admin"
    onClick={(e) => {
      e.preventDefault();
      setShowAdmin(true);
      setMenuOpen(false);
    }}
  >
    Admin
  </a>

  <a href="#home" onClick={closeMenu}>Beranda</a>
  <a href="#profil" onClick={closeMenu}>Profil</a>
  <a href="#destinasi" onClick={closeMenu}>Destinasi</a>
  <a href="#paket" onClick={closeMenu}>Paket Wisata</a>
  <a href="#fasilitas" onClick={closeMenu}>Fasilitas</a>

  <a
    href="#buku-tamu"
    onClick={(e) => {
      e.preventDefault();
      setShowGuestbook(true);
      closeMenu();
    }}
  >
    Buku Tamu Digital
  </a>

</nav>

        <a
          className="nav-button"
          href="#kontak"
          onClick={closeMenu}
        >
          Hubungi Kami <ArrowRight size={16} />
        </a>

        <button
  className="mobile-menu"
  onClick={() => setMenuOpen(!menuOpen)}
  aria-label="Buka atau tutup menu"
>
  {menuOpen ? <X size={27} /> : <Menu size={27} />}
</button>
      </header>

      <main>

        {/* BERANDA */}
        <section className="hero" id="home">
          <div className="hero-overlay"></div>

          <div className="hero-content">
            <span className="eyebrow">
              <Waves size={16} />
              DESTINASI WISATA PULAU HIRI
            </span>

            <h1 className="hero-title">
              <span className="hero-title-small">
                Kampung Wisata
              </span>
              <span className="hero-title-main">
                TOMAJIKO
              </span>
            </h1>

            <h2>Syukur Dofu Ni Kado Ino</h2>

            <p>
              Pesona alam pesisir, Camping Ground,
              Kuliner dan keindahan matahari terbenam
              di Pulau Hiri, Kota Ternate.
            </p>

            <div className="hero-actions">
              <a href="#destinasi" className="primary-button">
                Jelajahi Destinasi <ArrowRight size={18} />
              </a>

              <a href="#profil" className="secondary-button">
                Tentang Tomajiko
              </a>
            </div>

            <div className="hero-location">
              <MapPin size={18} />
              Tomajiko, Pulau Hiri, Kota Ternate
            </div>
          </div>

          <div className="hero-bottom">
            <span>EXPLORE</span>
            <span className="hero-line"></span>
            <span>EXPERIENCE</span>
            <span className="hero-line"></span>
            <span>ENJOY NATURE</span>
          </div>
        </section>

        {/* PROFIL */}
        <section className="intro section" id="profil">
          <div className="intro-heading">
            <span className="section-label">
              MENGENAL TOMAJIKO
            </span>
            <h2>
              Pesona Alam dalam
              <br />
              Harmoni Kehidupan Lokal
            </h2>
          </div>

          <div className="intro-text">
            <p>
              Tomajiko merupakan kawasan pesisir di Pulau Hiri,
              Kota Ternate, yang menawarkan pengalaman wisata
              alam, geowisata, dan perkemahan dengan panorama
              laut yang memukau.
            </p>

            <p>
              Jelajahi keindahan Baru Ma Adu dan formasi batu
              alami Batu Balubang Gurabala, serta kenali
              kehidupan dan kearifan masyarakat setempat.
            </p>

            <a href="#destinasi" className="text-link">
              Temukan keindahannya <ArrowRight size={17} />
            </a>
          </div>
        </section>

        {/* DESTINASI */}
        <section className="destinations section" id="destinasi">
          <div className="section-heading">
            <div>
              <span className="section-label">
                EXPLORE TOMAJIKO
              </span>
              <h2>Destinasi Unggulan</h2>
              <p>
                Dua pesona utama yang menanti untuk Anda jelajahi.
              </p>
            </div>

            <span className="destination-count">
              02 DESTINASI
            </span>
          </div>

          <div className="destination-grid">
            {destinations.map((item, index) => (
              <article
                className="destination-card"
                key={item.name}
              >
                <div className="destination-image">
                  <img src={item.image} alt={item.name} />

                  <span className="destination-number">
                    0{index + 1}
                  </span>
                </div>

                <div className="destination-info">
                  <span className="destination-category">
                    {item.icon} {item.category}
                  </span>

                  <h3>{item.name}</h3>
                  <p>{item.description}</p>

                  <a href="#kontak" className="text-link">
                    Informasi selengkapnya
                    <ChevronRight size={17} />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* PAKET WISATA */}
<section className="experience section" id="paket">
  <div className="experience-content">
    <span className="section-label">
      YOUR EXPERIENCE
    </span>

    <h2>
      Lebih dari Sekadar
      <br />
      Perjalanan Wisata
    </h2>

    <p>
      Nikmati pengalaman camping, menikmati sunset,
      fotografi alam, dan menjelajahi keunikan
      pesisir Tomajiko.
    </p>

    <a href="#kontak" className="primary-button">
      Rencanakan Kunjungan
      <ArrowRight size={18} />
    </a>
  </div>

  <div className="experience-image">
    <img
      src={tomajikoImages.activities.panorama}
      alt="Panorama Pulau Hiri dan Gunung Gamalama"
    />
  </div>
</section>

        {/* FASILITAS */}
        <section className="facilities section" id="fasilitas">
          <div className="section-heading">
            <div>
              <span className="section-label">
                WISATA LEBIH NYAMAN
              </span>
              <h2>Fasilitas & Pengalaman</h2>
            </div>
          </div>

<div className="feature-grid">
  {features.map((item) => (
    <div className="feature-card" key={item.title}>
      <div className="feature-icon">
        {item.icon}
      </div>

      <h3>{item.title}</h3>

      <img
        src={item.image}
        alt={item.title}
        className="feature-image"
      />

      <p>{item.text}</p>
    </div>
  ))}
</div>
</section>
       
{/* KONTAK DAN LOKASI */}
<section className="contact-section" id="kontak">
  <span className="section-label">
    LET'S EXPLORE TOMAJIKO
  </span>

  <h2>
    Petualangan Anda
    <br />
    Dimulai dari Sini.
  </h2>

  <p>
    Rencanakan kunjungan dan nikmati pengalaman wisata
    alam bersama masyarakat Kampung Wisata TOMAJIKO.
  </p>

  <div className="contact-manager">
    <span className="manager-label">PENGELOLA WISATA</span>
    <h3>Mr. Yadi</h3>
    <p>Pengelola Kampung Wisata TOMAJIKO</p>
  </div>

  <div className="contact-actions">
    <a
      href="https://wa.me/6285804645866"
      target="_blank"
      rel="noreferrer"
      className="contact-link whatsapp"
    >
      <MessageCircle size={19} />
      WhatsApp Pengelola
    </a>

    <a
      href="https://www.facebook.com/profile.php?id=61560821818658"
      target="_blank"
      rel="noreferrer"
      className="contact-link facebook"
    >
     <Share2 size={20} />
      Facebook
    </a>

    <a
      href="https://www.youtube.com/@wisatatomajiko"
      target="_blank"
      rel="noreferrer"
      className="contact-link youtube"
    >
    <PlayCircle size={20} />
      YouTube
    </a>
  </div>

  <a
    href="https://www.google.com/maps/search/?api=1&query=Tomajiko+Pulau+Hiri+Ternate"
    target="_blank"
    rel="noreferrer"
    className="primary-button"
  >
    <MapPin size={18} />
    Lihat Lokasi TOMAJIKO
  </a>
</section>

      </main>

      {/* FOOTER */}
      <footer className="footer">
        <div>
          <strong>WISATA TOMAJIKO</strong>
          <p>
            Tomajiko Ma Ngara · Pulau Hiri · Kota Ternate
          </p>
        </div>

        <span>
          © 2026 Wisata Tomajiko. All Rights Reserved.
        </span>
      </footer>

    </div>
  );
}

export default App;
