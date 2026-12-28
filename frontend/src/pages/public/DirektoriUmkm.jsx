import { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowDown } from 'lucide-react';
import BackLink from '../../components/BackLink';
import data from '../../data/umkm.json';
import './DirektoriUmkm.css';

const categories = new Map(data.kategori.map((item) => [item.id, item.nama]));
const activities = [
  {
    title: 'Hajat Bumi dan pagelaran Topeng Pendul',
    date: 'Desember 2022',
    description: 'Warga menggelar syukuran panen di lapangan bola Dayeuhluhur. Kegiatannya mencakup makan bersama dan pertunjukan Topeng Pendul pada malam hari.',
    source: 'https://www.mediasinfo.net/2022/12/pemerintahan-desa-dayeuhluhur-adakan.html',
  },
  {
    title: 'Pendampingan usaha kue kering',
    date: 'Juli 2022',
    description: 'Mahasiswa KKN Universitas Buana Perjuangan Karawang mendampingi usaha oleh-oleh kue kering di Dayeuhluhur untuk memanfaatkan media sosial sebagai sarana pemasaran.',
    source: 'https://journal.ubpkarawang.ac.id/AJPM/en/article/view/3784',
  },
];

function PotensiDesa() {
  return (
    <>
      <section className="umkm-feature" aria-labelledby="harvest-title">
        <div className="umkm-feature-copy">
          <h2 id="harvest-title">Pertanian dan musim panen</h2>
          <p>
            Persawahan menjadi bagian dari kehidupan warga Dayeuhluhur. Data Kecamatan Tempuran
            mencatat lahan sawah dan hasil panen padi desa. Sesudah dipanen, gabah dikeringkan
            sebelum disimpan atau digiling menjadi beras.
          </p>
          <p>
            Waktu panen bisa berbeda antarpetak karena waktu tanam, curah hujan, dan ketersediaan
            air. Untuk jadwal panen setempat, warga bisa mengecek informasi dari kelompok tani
            atau penyuluh pertanian.
          </p>
          <ul className="umkm-sources" aria-label="Rujukan pertanian">
            <li><a href="https://karawangkab.go.id/sites/default/files/pdf/KECAMATAN%20TEMPURAN.pdf#page=9">Data Kecamatan Tempuran</a></li>
            <li><a href="https://brmp.pertanian.go.id/layanan/layanan-elektronik/siap-tanam">Rujukan musim tanam</a></li>
          </ul>
        </div>
        <figure>
          <img src={`${import.meta.env.BASE_URL}assets/padi-dayeuhluhur.jpg`} alt="Bulir padi yang menguning dengan permukiman di kejauhan" />
          <figcaption>Persawahan Dayeuhluhur</figcaption>
        </figure>
      </section>

      <section className="umkm-culture" aria-labelledby="culture-title">
        <div className="umkm-culture-intro">
          <h2 id="culture-title">Budaya dan kegiatan warga</h2>
          <p>
            Hajat Bumi, yang juga disebut Babaritan, menjadi ungkapan syukur atas panen
            sekaligus kesempatan bagi warga untuk berkumpul. Di samping tradisi desa, kegiatan
            pendampingan usaha ikut membantu warga mengenalkan produk rumahan mereka.
          </p>
        </div>
        <ul className="umkm-activities" aria-label="Kegiatan yang pernah berlangsung">
          {activities.map((activity) => (
            <li key={activity.title}>
              <p className="umkm-activity-date">{activity.date}</p>
              <h3>{activity.title}</h3>
              <p>{activity.description}</p>
              <a href={activity.source} aria-label={`Baca dokumentasi ${activity.title}`}>Baca dokumentasi</a>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}

function CategoryBadge({ category }) {
  return <span className={`umkm-category umkm-category--${category}`}>{categories.get(category) ?? 'Lainnya'}</span>;
}

function BusinessResults({ businesses }) {
  return (
    <>
      <div className="umkm-table-wrap">
        <table className="umkm-table" aria-labelledby="directory-title">
          <thead>
            <tr>
              <th scope="col">Nama usaha</th>
              <th scope="col">Kategori</th>
              <th scope="col">Produk / jasa</th>
              <th scope="col">Wilayah</th>
              <th scope="col">Cara membeli</th>
            </tr>
          </thead>
          <tbody>
            {businesses.map((item) => (
              <tr key={item.id}>
                <th scope="row">{item.nama}</th>
                <td><CategoryBadge category={item.kategori} /></td>
                <td>{item.deskripsi || '—'}</td>
                <td>{item.wilayah || item.alamat || '—'}</td>
                <td>{item.caraMembeli || '—'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <ul className="umkm-mobile-list">
        {businesses.map((item) => (
          <li key={item.id}>
            <CategoryBadge category={item.kategori} />
            <h3>{item.nama}</h3>
            <dl>
              <div><dt>Produk / jasa</dt><dd>{item.deskripsi || '—'}</dd></div>
              <div><dt>Wilayah</dt><dd>{item.wilayah || item.alamat || '—'}</dd></div>
              <div><dt>Cara membeli</dt><dd>{item.caraMembeli || '—'}</dd></div>
            </dl>
          </li>
        ))}
      </ul>
    </>
  );
}

function DaftarUsaha({ initialCategory }) {
  const [category, setCategory] = useState(initialCategory);
  const [query, setQuery] = useState('');
  const isExample = data.usaha.length === 0 && data.contoh.length > 0;
  const source = isExample ? data.contoh : data.usaha;
  const term = query.trim().toLocaleLowerCase('id-ID');
  const businesses = source.filter((item) => {
    const matchesCategory = !category || item.kategori === category;
    const searchable = [item.nama, item.deskripsi, item.wilayah, item.alamat].join(' ').toLocaleLowerCase('id-ID');
    return matchesCategory && searchable.includes(term);
  });

  return (
    <section id="daftar-usaha" className="umkm-directory" aria-labelledby="directory-title" tabIndex={-1}>
      <div className="umkm-list-heading">
        <h2 id="directory-title">Daftar usaha</h2>
        <p className="umkm-result-count" role="status">{businesses.length} {isExample ? 'contoh entri' : 'usaha'}</p>
      </div>
      {isExample && <p className="umkm-example-note">Data resmi belum tersedia. Entri berikut adalah contoh untuk memperlihatkan cara membaca direktori.</p>}

      <div className="umkm-filters">
        <label>
          Cari usaha
          <input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Nama, produk, atau wilayah" />
        </label>
        <label>
          Kategori usaha
          <select value={category} onChange={(event) => setCategory(event.target.value)}>
            <option value="">Semua kategori</option>
            {data.kategori.map((item) => <option key={item.id} value={item.id}>{item.nama}</option>)}
          </select>
        </label>
      </div>

      {businesses.length ? <BusinessResults businesses={businesses} /> : (
        <p className="umkm-no-results">{source.length ? 'Tidak ada usaha yang cocok dengan pencarian atau kategori.' : 'Belum ada data usaha yang dipublikasikan.'}</p>
      )}
      <p className="umkm-publication-note"><strong>Catatan publikasi</strong> Kontak usaha ditampilkan setelah mendapat izin dari pelaku usaha.</p>
    </section>
  );
}

export default function DirektoriUmkm() {
  const [search] = useSearchParams();
  const requestedCategory = search.get('kategori');
  const category = categories.has(requestedCategory) ? requestedCategory : '';

  return (
    <div className="container umkm-page">
      <header className="page-header umkm-page-header">
        <BackLink />
        <h1>Potensi &amp; UMKM Desa</h1>
        <p>Kenali pertanian, tradisi, dan usaha warga Desa Dayeuhluhur.</p>
        <Link to={{ search: search.toString(), hash: '#daftar-usaha' }} className="umkm-jump-link">
          Lihat daftar usaha <ArrowDown size={17} aria-hidden="true" />
        </Link>
      </header>
      <PotensiDesa />
      <DaftarUsaha key={category} initialCategory={category} />
    </div>
  );
}
