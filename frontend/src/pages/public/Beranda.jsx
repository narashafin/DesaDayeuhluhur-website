import DeretArtikel from '../../components/Artikel';
import PotensiUmkm from '../../components/PotensiUmkm';
import StatistikDesa from '../../components/StatistikDesa';
import './Beranda.css';

export default function Beranda() {
  return (
    <>
      <section className="hero village-scene" aria-labelledby="hero-title">
        <h1 id="hero-title">
          <span>Selamat Datang</span>
          <span>di Desa Dayeuhluhur</span>
        </h1>
      </section>

      <section className="village-intro village-scene" aria-labelledby="village-title">
        <div className="container">
          <h2 id="village-title" className="village-title" aria-label="Desa Dayeuhluhur">
            <span className="village-title-initial" aria-hidden="true">D</span>
            <span className="village-title-words" aria-hidden="true">
              <span>esa</span>
              <span>ayeuhluhur</span>
            </span>
          </h2>
          <div className="village-description">
            <p>
              Desa Dayeuhluhur berada di Kecamatan Tempuran, Kabupaten Karawang, Jawa Barat.
              Desa ini berada di bagian utara Kabupaten Karawang, di wilayah dataran rendah
              yang berbatasan dengan Kecamatan Rawamerta. Dalam catatan Pemerintah Kabupaten
              Karawang tahun 2021, wilayah Dayeuhluhur terbagi menjadi enam dusun.
            </p>
            <p>
              Pertanian menjadi salah satu mata pencaharian warga Dayeuhluhur. Di samping
              menggarap lahan, warga juga mengembangkan usaha kecil, antara lain di bidang
              olahan makanan. Produk seperti kue kering merupakan contoh usaha rumahan
              yang ikut menggerakkan ekonomi desa.
            </p>
            <p>
              Melalui portal ini, warga dapat mengikuti berita dan pengumuman desa, mengenal
              produk usaha setempat, serta mencari informasi tentang pelayanan administrasi.
              Bagian Statistik Desa menyajikan ringkasan data kependudukan dan wilayah
              yang tersedia di portal.
            </p>
          </div>
        </div>
      </section>

      <div className="container home-content">
        <DeretArtikel />
        <PotensiUmkm />
        <StatistikDesa />
      </div>
    </>
  );
}
