import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import artikel from '../data/artikel.json';

export function KartuArtikel({ item, heading: Heading = 'h3' }) {
  return (
    <article className={item.gambar ? 'article-card' : 'article-card article-card--text'}>
      <Link to={`/informasi/${item.slug}`}>
        {item.gambar && <img className="article-media" src={`${import.meta.env.BASE_URL}assets/${item.gambar}`} alt="" loading="lazy" />}
        <div className="article-body">
          <p className="article-category">{item.kategori}</p>
          <Heading>{item.judul}</Heading>
          <p className="article-summary">{item.ringkasan}</p>
          <span className="article-read" aria-hidden="true">Baca artikel <ArrowRight size={16} /></span>
        </div>
      </Link>
    </article>
  );
}

export default function DeretArtikel() {
  const listRef = useRef(null);
  const [edges, setEdges] = useState({ start: true, end: false });

  useEffect(() => {
    const list = listRef.current;
    if (!list) return;

    const updateEdges = () => {
      const start = list.scrollLeft <= 2;
      const end = list.scrollLeft + list.clientWidth >= list.scrollWidth - 2;
      setEdges((previous) => previous.start === start && previous.end === end ? previous : { start, end });
    };
    const resize = new ResizeObserver(updateEdges);
    resize.observe(list);
    list.addEventListener('scroll', updateEdges, { passive: true });
    updateEdges();

    return () => {
      resize.disconnect();
      list.removeEventListener('scroll', updateEdges);
    };
  }, []);

  function scrollCards(direction) {
    const list = listRef.current;
    const firstCard = list.firstElementChild;
    if (!firstCard) return;

    const gap = parseFloat(getComputedStyle(list).columnGap);
    const step = firstCard.getBoundingClientRect().width + gap;
    list.scrollBy({ left: direction * step });
  }

  return (
    <section className="articles-section" aria-labelledby="articles-title">
      <div className="section-heading">
        <h2 id="articles-title">Artikel Desa</h2>
        {artikel.length > 0 && <div className="article-controls">
          <button type="button" onClick={() => scrollCards(-1)} disabled={edges.start} aria-label="Geser artikel ke kiri" aria-controls="article-track">
            <ChevronLeft size={21} aria-hidden="true" />
          </button>
          <button type="button" onClick={() => scrollCards(1)} disabled={edges.end} aria-label="Geser artikel ke kanan" aria-controls="article-track">
            <ChevronRight size={21} aria-hidden="true" />
          </button>
        </div>}
      </div>
      {artikel.length ? (
        <ul id="article-track" className="article-track" ref={listRef} aria-labelledby="articles-title" tabIndex={0}>
          {artikel.map((item) => <li key={item.slug}><KartuArtikel item={item} /></li>)}
        </ul>
      ) : <p>Artikel belum tersedia.</p>}
      <Link className="all-articles-link" to="/informasi">
        Lihat semua artikel <ArrowRight size={17} aria-hidden="true" />
      </Link>
    </section>
  );
}
