import { Link } from 'react-router-dom';
import artikel from '../data/artikel.json';
import data from '../data/statistik.json';
import umkm from '../data/umkm.json';

const formatter = new Intl.NumberFormat('id-ID');
const chartColors = ['#397db5', '#2aa49a', '#eeb34b', '#8169b5', '#db7758'];

const indicators = [
  { label: 'Penduduk', value: data.penduduk, unit: 'jiwa' },
  { label: 'Luas Wilayah', value: data.luasWilayahKm2, unit: 'km²' },
  { label: 'Kepala Keluarga', value: data.kepalaKeluarga, unit: 'KK' },
  { label: 'Balita Stunting', value: data.balitaStunting, unit: 'balita' },
  { label: 'UMKM di Direktori', value: umkm.usaha.length, unit: 'usaha' },
];

function DataPanel({ id, title, entries }) {
  return (
    <section className="stats-panel" aria-labelledby={id}>
      <h3 id={id}>{title}</h3>
      <dl className="stats-details">
        {entries.map(([label, value]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{value ?? '—'}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

function Demografi() {
  const total = data.kelompokUmur.reduce((sum, group) => sum + group.jumlah, 0);
  if (!total) {
    return <p className="stats-empty">Data kelompok umur belum tersedia.</p>;
  }

  const groups = [];
  let start = 0;
  for (const [index, group] of data.kelompokUmur.entries()) {
    const percentage = group.jumlah / total * 100;
    const color = chartColors[index % chartColors.length];
    const stop = `${color} ${start}% ${start + percentage}%`;
    start += percentage;
    groups.push({ ...group, color, percentage, stop });
  }

  return (
    <div className="demographic-chart">
      <div className="demographic-ring" style={{ background: `conic-gradient(${groups.map((group) => group.stop).join(', ')})` }} aria-hidden="true" />
      <dl>
        {groups.map((group) => (
          <div key={group.label}>
            <dt><span style={{ backgroundColor: group.color }} aria-hidden="true" />{group.label}</dt>
            <dd>{formatter.format(Math.round(group.percentage * 10) / 10)}%</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

export default function StatistikDesa() {
  return (
    <section id="statistik" className="statistics" aria-labelledby="statistics-title" tabIndex={-1}>
      <h2 id="statistics-title">Statistik Desa</h2>
      <dl className="stats-indicators">
        {indicators.map(({ label, value, unit }) => (
          <div key={label} className="statistic-card">
            <dt>{label}</dt>
            <dd aria-label={value == null ? 'Data belum tersedia' : undefined}>
              {value == null ? '—' : formatter.format(value)}
              {value != null && <small>{unit}</small>}
            </dd>
          </div>
        ))}
      </dl>

      <div className="stats-dashboard">
        <div className="stats-region">
          <section className="stats-panel" aria-labelledby="village-map-title">
            <h3 id="village-map-title">Peta Wilayah Desa</h3>
            {data.peta ? (
              <img className="stats-map" src={`${import.meta.env.BASE_URL}assets/${data.peta}`} alt="Peta wilayah Desa Dayeuhluhur" loading="lazy" />
            ) : (
              <p className="stats-empty stats-map">Peta wilayah belum tersedia.</p>
            )}
          </section>
          <div className="stats-details-grid">
            <DataPanel id="environment-title" title="Iklim & Lingkungan" entries={[
              ['Suhu', data.lingkungan.suhu],
              ['Kelembapan', data.lingkungan.kelembapan],
              ['Curah Hujan', data.lingkungan.curahHujan],
              ['Musim', data.lingkungan.musim],
            ]} />
            <DataPanel id="infrastructure-title" title="Infrastruktur Desa" entries={[
              ['Jalan Desa', data.infrastruktur.jalanDesa],
              ['Fasilitas Kesehatan', data.infrastruktur.kesehatan],
              ['Tempat Ibadah', data.infrastruktur.tempatIbadah],
              ['Jaringan Internet', data.infrastruktur.jaringanInternet],
            ]} />
          </div>
        </div>

        <div className="stats-side">
          <section className="stats-panel" aria-labelledby="demographics-title">
            <h3 id="demographics-title">Demografi Menurut Kelompok Umur</h3>
            <Demografi />
          </section>
          <section className="stats-panel" aria-labelledby="stats-articles-title">
            <h3 id="stats-articles-title">Informasi Desa</h3>
            <ul className="stats-articles">
              {artikel.slice(0, 3).map((item) => (
                <li key={item.slug}><Link to={`/informasi/${item.slug}`}>{item.judul}</Link></li>
              ))}
            </ul>
            <Link className="stats-all-articles" to="/informasi">Lihat semua artikel</Link>
          </section>
        </div>
      </div>
    </section>
  );
}
