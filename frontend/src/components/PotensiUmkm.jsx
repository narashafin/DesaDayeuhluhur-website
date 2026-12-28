import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import data from '../data/umkm.json';

export default function PotensiUmkm() {
  return (
    <section className="potential-section" aria-labelledby="potential-title">
      <div className="potential-banner">
        <h2 id="potential-title">Potensi &amp; UMKM</h2>
      </div>

      <ul className="potential-categories">
        {data.kategori.slice(0, 3).map((category) => (
            <li key={category.id}>
              <Link to={`/pesona?${new URLSearchParams({ kategori: category.id })}#daftar-usaha`}>
                <div>
                  <h3>{category.nama}</h3>
                  <p>{category.deskripsi}</p>
                </div>
                <ArrowRight className="category-arrow" size={18} aria-hidden="true" />
              </Link>
            </li>
        ))}
      </ul>

      <div className="potential-directory">
        <div className="directory-count">
          <strong>{data.usaha.length.toLocaleString('id-ID')}</strong>
          <span>UMKM dalam direktori</span>
        </div>
        <div>
          <h3>Temukan usaha lokal di Dayeuhluhur</h3>
          <p>Jelajahi produk dan usaha berdasarkan kategori.</p>
        </div>
        <Link className="directory-link" to="/pesona#daftar-usaha">
          Lihat data lengkap UMKM <ArrowRight size={17} aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
