import { useParams } from 'react-router-dom';
import BackLink from '../../components/BackLink';
import { KartuArtikel } from '../../components/Artikel';
import artikel from '../../data/artikel.json';

export default function Informasi() {
  const { slug } = useParams();

  if (!slug) {
    return (
      <div className="container">
        <div className="page-header">
          <BackLink />
          <h1>Informasi &amp; Berita Desa</h1>
          <p>Artikel, panduan, dan pengumuman Desa Dayeuhluhur.</p>
        </div>
        <div className="article-list">
          {artikel.map((item) => <KartuArtikel key={item.slug} item={item} heading="h2" />)}
          {!artikel.length && <p>Artikel belum tersedia.</p>}
        </div>
      </div>
    );
  }

  const item = artikel.find((entry) => entry.slug === slug);

  return (
    <div className="container">
      <article className="article-detail">
        <BackLink to="/informasi">Semua artikel</BackLink>
        <div className="page-header">
          {item && <p className="article-category">{item.kategori}</p>}
          <h1>{item?.judul ?? 'Artikel tidak ditemukan'}</h1>
          {item && <p>{item.ringkasan}</p>}
        </div>
        {item?.gambar && <img src={`${import.meta.env.BASE_URL}assets/${item.gambar}`} alt="" />}
        {item?.isi.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
      </article>
    </div>
  );
}
