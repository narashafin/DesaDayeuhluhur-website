import { useLayoutEffect } from 'react';
import { HashRouter, Navigate, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import BackLink from './components/BackLink';
import Beranda from './pages/public/Beranda';
import DirektoriUmkm from './pages/public/DirektoriUmkm';
import Informasi from './pages/public/Informasi';

function PlaceholderPage({ title, desc }) {
  return (
    <div className="container">
      <div className="page-header">
        <BackLink />
        <h1>{title}</h1>
        <p>{desc}</p>
      </div>
    </div>
  );
}

function ScrollToPage() {
  const { hash, key } = useLocation();

  useLayoutEffect(() => {
    const section = hash && document.getElementById(hash.slice(1));

    if (section) {
      section.focus({ preventScroll: true });
      section.scrollIntoView();
      return;
    }

    window.scrollTo(0, 0);
  }, [hash, key]);

  return null;
}

export default function App() {
  return (
    <HashRouter>
      <ScrollToPage />
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Beranda />} />
          <Route path="/profil-desa" element={<PlaceholderPage title="Profil Desa Dayeuhluhur" desc="Sejarah singkat, visi & misi, struktur aparatur, dan data demografi warga." />} />
          <Route path="/informasi" element={<Informasi />} />
          <Route path="/informasi/:slug" element={<Informasi />} />
          <Route path="/pesona" element={<DirektoriUmkm />} />
          <Route path="/pelayanan" element={<PlaceholderPage title="Pelayanan Desa" desc="Alamat kantor desa, jam pelayanan, dan persyaratan administrasi." />} />
          <Route path="/statistik" element={<Navigate to="/#statistik" replace />} />
          <Route path="/kontak" element={<Navigate to="/pelayanan" replace />} />
        </Routes>
      </main>
      <Footer />
    </HashRouter>
  );
}
