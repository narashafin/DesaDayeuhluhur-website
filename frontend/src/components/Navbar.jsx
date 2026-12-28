import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import villageLogo from '../assets/logo-desa-dayeuhluhur.png';

export default function Navbar() {
  const { pathname, hash } = useLocation();
  const onStatistics = pathname === '/' && hash === '#statistik';
  const [menuOpen, setMenuOpen] = useState(false);
  const headerRef = useRef(null);
  const toggleRef = useRef(null);

  useEffect(() => {
    if (!menuOpen) return;

    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        toggleRef.current.focus();
      }
    }

    function handlePointerDown(event) {
      if (!headerRef.current.contains(event.target)) setMenuOpen(false);
    }

    function handleResize() {
      if (toggleRef.current.offsetWidth === 0) setMenuOpen(false);
    }

    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('pointerdown', handlePointerDown);
    window.addEventListener('resize', handleResize);

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('resize', handleResize);
    };
  }, [menuOpen]);

  function closeMenu() {
    if (menuOpen) {
      setMenuOpen(false);
      toggleRef.current.focus({ preventScroll: true });
    }
  }

  return (
    <header className="navbar" ref={headerRef}>
      <div className="container nav-inner">
        <button
          type="button"
          className="nav-toggle"
          ref={toggleRef}
          aria-label={menuOpen ? 'Tutup menu utama' : 'Buka menu utama'}
          aria-expanded={menuOpen}
          aria-controls="main-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X size={23} aria-hidden="true" /> : <Menu size={23} aria-hidden="true" />}
        </button>
        <Link to="/" className="nav-brand" onClick={closeMenu}>
          <img className="nav-brand-mark" src={villageLogo} alt="" />
          <span className="nav-brand-name">
            Desa Dayeuhluhur
            <small>Kec. Tempuran, Karawang</small>
          </span>
        </Link>

        <nav id="main-navigation" className={`nav-links${menuOpen ? ' nav-links--open' : ''}`} aria-label="Navigasi utama">
          <div className="nav-primary">
            <Link to="/" onClick={closeMenu} aria-current={pathname === '/' && !onStatistics ? 'page' : undefined}>Beranda</Link>
            <NavLink to="/profil-desa" onClick={closeMenu}>Profil Desa</NavLink>
            <NavLink to="/informasi" onClick={closeMenu}>Informasi</NavLink>
            <NavLink to="/pesona" onClick={closeMenu}>Potensi & UMKM</NavLink>
            <Link to="/#statistik" onClick={closeMenu} aria-current={onStatistics ? 'location' : undefined}>Statistik Desa</Link>
          </div>
          <NavLink className="nav-service" to="/pelayanan" onClick={closeMenu}>Pelayanan</NavLink>
        </nav>
      </div>
    </header>
  );
}
