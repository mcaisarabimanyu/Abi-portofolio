import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import styles from "../styles/ArsipHutan.module.css";

gsap.registerPlugin(ScrollTrigger);

const TIMELINE = [
  {
    year: "FASE 01 / AWAL",
    title: "Cuaca kering",
    text: "Curah hujan menurun dan vegetasi kehilangan kelembapan secara bertahap."
  },
  {
    year: "FASE 02 / KRITIS",
    title: "Titik api",
    text: "Sumber api kecil dapat cepat berkembang saat bahan bakar kering tersedia."
  },
  {
    year: "FASE 03 / ASAP",
    title: "Kabut meluas",
    text: "Partikel halus menyebar lintas wilayah dan menurunkan kualitas udara."
  },
  {
    year: "FASE 04 / PEMULIHAN",
    title: "Hutan belajar pulih",
    text: "Rehabilitasi ekosistem dan keamanan air gambut memerlukan waktu panjang."
  }
];

export default function ArsipHutan() {
  const rootRef = useRef(null);
  const progressRef = useRef(null);
  const counterRef = useRef(null);
  const [theme, setTheme] = useState("light");

  useEffect(() => {
    document.title = "Ketika Hutan Berubah Jadi Api — Arsip Hutan";
  }, []);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;

    const ctx = gsap.context(() => {
      // Progress bar saat scroll
      gsap.to(progressRef.current, {
        scaleX: 1,
        ease: "none",
        scrollTrigger: {
          trigger: root,
          start: "top top",
          end: "bottom bottom",
          scrub: true
        }
      });

      // Animasi Hero
      gsap.from(
        '[data-anim="rubric"], [data-anim="hero-title"], [data-anim="hero-sub"], [data-anim="scroll-cue"]',
        {
          y: 42,
          opacity: 0,
          duration: 1,
          stagger: 0.11,
          ease: "power3.out",
          delay: 0.15
        }
      );

      gsap.from('[data-anim="hero-visual-img"]', {
        scale: 1.14,
        opacity: 0,
        duration: 1.5,
        ease: "power3.out"
      });

      gsap.from('[data-anim="hero-meta"]', {
        y: 20,
        opacity: 0,
        duration: 0.8,
        ease: "power2.out",
        delay: 0.55
      });

      // Efek reveal + parallax gambar
      gsap.from('[data-anim="frame"]', {
        clipPath: "inset(8% 8% 8% 8% round 16px)",
        duration: 1.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: '[data-anim="frame"]',
          start: "top 85%",
          once: true
        }
      });

      gsap.to('[data-anim="fire-img"]', {
        yPercent: -14,
        ease: "none",
        scrollTrigger: {
          trigger: '[data-anim="frame"]',
          start: "top bottom",
          end: "bottom top",
          scrub: 1
        }
      });

      gsap.to('[data-anim="split-img"]', {
        yPercent: -8,
        scale: 1.05,
        ease: "none",
        scrollTrigger: {
          trigger: '[data-anim="split"]',
          start: "top bottom",
          end: "bottom top",
          scrub: 1
        }
      });

      // Lede
      gsap.from('[data-anim="lede"]', {
        y: 40,
        opacity: 0,
        duration: 0.95,
        ease: "power3.out",
        scrollTrigger: {
          trigger: '[data-anim="lede"]',
          start: "top 84%",
          once: true
        }
      });

      // Counter angka dari 0 ke 4
      const counter = { val: 0 };
      gsap.to(counter, {
        val: 4,
        duration: 1.4,
        ease: "power2.out",
        scrollTrigger: {
          trigger: '[data-anim="story"]',
          start: "top 75%",
          once: true
        },
        onUpdate: () => {
          if (counterRef.current) {
            counterRef.current.textContent = Math.round(counter.val);
          }
        }
      });

      // Reveal paragraf satu per satu
      root.querySelectorAll('[data-anim="article-item"]').forEach((el) => {
        gsap.from(el, {
          y: 26,
          opacity: 0,
          duration: 0.72,
          ease: "power2.out",
          scrollTrigger: {
            trigger: el,
            start: "top 88%",
            once: true
          }
        });
      });

      // Timeline stagger
      gsap.from('[data-anim="timeline-item"]', {
        y: 48,
        opacity: 0,
        duration: 0.8,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: {
          trigger: '[data-anim="timeline"]',
          start: "top 80%",
          once: true
        }
      });

      // Closing
      gsap.from('[data-anim="closing-inner"]', {
        y: 46,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: '[data-anim="closing"]',
          start: "top 75%",
          once: true
        }
      });
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <div
      className={styles.page}
      data-theme={theme}
      id="top"
      ref={rootRef}
    >
      <div className={styles.progress} ref={progressRef} />

      <header className={styles.topbar}>
        <a href="#top" className={styles.brand}>
          <span className={styles.brandMark}>01</span> Arsip Hutan
        </a>
        <nav className={styles.navLinks} aria-label="Navigasi artikel">
          <a href="#laporan">Laporan</a>
          <a href="#siklus">Siklus</a>
          <a href="#pemulihan">Pemulihan</a>
        </nav>
        <div className={styles.navRight}>
          <span className={styles.issue}>Feature / 2026</span>
          <button
            className={styles.themeToggle}
            type="button"
            aria-label="Ganti tema gelap atau terang"
            onClick={() =>
              setTheme((current) => (current === "dark" ? "light" : "dark"))
            }
          >
            {theme === "dark" ? "Terang" : "Gelap"}
          </button>
        </div>
      </header>

      <main>
        <section className={styles.hero}>
          <div className={styles.heroVisual}>
            <img
              data-anim="hero-visual-img"
              src="https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=1600&q=88"
              alt="Kabut menyelimuti hutan tropis"
            />
          </div>
          <div className={styles.heroCopy}>
            <div className={styles.rubric} data-anim="rubric">
              Investigasi Lingkungan
            </div>
            <h1 data-anim="hero-title">
              Kebakaran Hutan,
              <br />
              <em>Jejak yang Tak Hilang.</em>
            </h1>
            <p className={styles.heroSub} data-anim="hero-sub">
              Menelusuri bagaimana kemarau panjang, lahan gambut yang mengering,
              dan kabut asap saling terhubung menjadi krisis yang terus
              berulang.
            </p>
            <a href="#laporan" className={styles.scrollCue} data-anim="scroll-cue">
              Mulai membaca ↓
            </a>
          </div>
          <div className={styles.heroMeta} data-anim="hero-meta">
            <div>
              <strong>Redaksi Arsip Hutan</strong> Tim Editorial
            </div>
            <div>
              <strong>Karhutla Indonesia</strong> Topik Utama
            </div>
            <span>
              <strong>6 menit baca</strong> Edisi 2026
            </span>
          </div>
        </section>

        <section className={styles.ledeWrap}>
          <div className={styles.chapter}>01 / Krisis yang terulang</div>
          <p className={styles.lede} data-anim="lede">
            Ketika musim kemarau memanjang, api tidak hanya membakar pohon. Ia
            memindahkan sisa-sisa masa lalu—<em>asap gambut, kabut, dan kerinduan—</em>
            ke setiap ruang pernapasan.
          </p>
        </section>

        <figure>
          <div className={styles.fullImage} id="revealFrame" data-anim="frame">
            <img
              id="fireImage"
              data-anim="fire-img"
              src="https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=1800&q=88"
              alt="Suasana hutan dan lapisan kabut tebal"
            />
          </div>
          <figcaption className={styles.caption}>
            Ilustrasi visual degradasi hutan dan krisis ekologis / Arsip Hutan
          </figcaption>
        </figure>

        <section
          className={styles.storyGrid}
          id="laporan"
          data-anim="story"
        >
          <aside>
            <div className={styles.bigNumber} id="impactNumber" ref={counterRef}>
              0
            </div>
            <div className={styles.numberLabel}>
              Fase utama yang menghubungkan cuaca kering, titik api, kabut, dan
              pemulihan
            </div>
            <div className={styles.asideDivider} />
            <div className={styles.asideNote}>
              Api di lahan gambut dapat merambat di bawah tanah jauh sebelum
              asap terlihat di permukaan.
            </div>
          </aside>

          <article className={styles.articleCopy}>
            <div className={styles.takeaways} data-anim="article-item">
              <div className={styles.takeawaysTitle}>Inti Laporan</div>
              <ul>
                <li>
                  Kebakaran gambut sering bergerak di bawah permukaan tanah
                  sehingga sulit dipadamkan sepenuhnya.
                </li>
                <li>
                  Kabut asap membawa partikel halus yang berdampak lintas
                  wilayah dan membahayakan kesehatan pernapasan.
                </li>
                <li>
                  Pencegahan utama bertumpu pada menjaga kebasahan gambut dan
                  deteksi dini titik panas.
                </li>
              </ul>
            </div>

            <p className={styles.drop} data-anim="article-item">
              Karhutla bukan sekadar bayangan merah di kejauhan. Di bawah
              permukaan tanah, gambut dapat menyimpan bara dan api yang
              bergerak diam-diam, jauh sebelum asap tampak mencapai permukiman.
              Karena itu, titik api yang terlihat di permukaan belum tentu
              menjadi sumber masalah yang sebenarnya.
            </p>
            <p data-anim="article-item">
              <strong>Apa yang dimaksud dengan Karhutla?</strong> Istilah ini
              mencakup kebakaran hutan, kebakaran lahan, serta kebakaran gambut.
              Kebakaran dapat dipicu oleh sambaran petir, aktivitas manusia,
              pembakaran untuk membuka lahan, mesin atau kendaraan yang kurang
              aman, atau kombinasi cuaca kering dengan bahan bakar yang mudah
              terbakar.
            </p>
            <p data-anim="article-item">
              <strong>Mengapa cepat meluas?</strong> Ketika musim kemarau
              memanjang, curah hujan turun dan vegetasi menjadi kering. Gambut
              yang kehilangan kelembapan berubah dari penyimpan air menjadi
              bahan bakar organik. Api dapat merambat ke bawah permukaan melalui
              akar dan lapisan gambut, kemudian muncul kembali di titik yang
              tampaknya telah dipadamkan.
            </p>
            <p data-anim="article-item">
              Dampaknya tidak berhenti pada pohon yang hilang. Asap membawa
              partikel halus yang dapat masuk ke paru-paru, memicu gangguan
              pernapasan, mata, dan kulit, terutama bagi anak-anak, lansia, ibu
              hamil, serta orang dengan penyakit bawaan. Aktivitas sekolah dan
              transportasi dapat terganggu, penerbangan tertunda, dan jarak
              pandang berkurang.
            </p>

            <div
              className={styles.impactList}
              aria-label="Dampak utama karhutla"
              data-anim="article-item"
            >
              <div className={styles.impactItem}>
                <span>01 / Manusia</span>
                <strong>Gangguan kesehatan dan kualitas hidup</strong>
              </div>
              <div className={styles.impactItem}>
                <span>02 / Ekonomi</span>
                <strong>Kerugian transportasi, wisata, dan produktivitas</strong>
              </div>
              <div className={styles.impactItem}>
                <span>03 / Ekologi</span>
                <strong>Hilangnya habitat dan penyerapan karbon</strong>
              </div>
              <div className={styles.impactItem}>
                <span>04 / Iklim</span>
                <strong>Emisi gas rumah kaca dan kabut lintas batas</strong>
              </div>
            </div>

            <p data-anim="article-item">
              <strong>Siapa yang terdampak?</strong> Karhutla jarang hanya
              menjadi masalah satu desa atau satu wilayah. Asap dapat melintasi
              kabupaten, provinsi, dan negara. Petani, pekerja, masyarakat adat,
              pemilik lahan, petugas pemadam, keluarga, serta pekerja sektor
              transportasi dapat mengalami dampak yang berbeda tetapi saling
              berkaitan.
            </p>
            <blockquote data-anim="article-item">
              “Kebakaran adalah alarm. Ia mengingatkan bahwa ekosistem sedang
              kehilangan keseimbangannya.”
            </blockquote>
            <p data-anim="article-item">
              <strong>Bagaimana karhutla bisa dicegah?</strong> Langkah utamanya
              adalah menjaga muka air gambut agar tetap basah, memperbaiki kanal
              yang terlalu mengeringkan lahan, memasang dan memantau peta titik
              panas, melarang pembukaan lahan dengan membakar, serta memberi
              alternatif mata pencaharian yang tidak mendorong pembakaran.
            </p>
            <p data-anim="article-item">
              Respons lapangan juga perlu bergerak cepat sebelum api membesar.
              Masyarakat dapat mengenali sinyal awal, melapor melalui kanal
              resmi, menyediakan jalur evakuasi, memakai pelindung dari debu
              saat udara memburuk, dan mengikuti arahan pemerintah daerah.
              Jangan memasang sirene atau membuka kanal secara sendiri tanpa
              koordinasi, karena dapat menimbulkan risiko baru.
            </p>
            <p data-anim="article-item">
              <strong>Apakah pemulihan selesai saat api padam?</strong> Belum.
              Setelah api dingin, kawasan perlu dipantau untuk mencegah
              bereaktivasi. Kemudian dilakukan pemulihan vegetasi, penghentian
              kebocoran air gambut, penguatan komunitas konservasi, dan evaluasi
              penyebab. Pemulihan ekosistem membutuhkan waktu bertahun-tahun,
              bukan hanya satu musim penanaman.
            </p>
          </article>
        </section>

        <section className={styles.timelineSection} id="siklus">
          <div className={styles.timelineHead}>
            <div className={styles.chapter} style={{ color: "#f4a282" }}>
              02 / Siklus peringatan
            </div>
            <h2>Musim berubah. Respons harus ikut berubah.</h2>
          </div>
          <div className={styles.timeline} data-anim="timeline">
            {TIMELINE.map((item) => (
              <article
                className={styles.timelineItem}
                data-anim="timeline-item"
                key={item.year}
              >
                <span className={styles.timelineYear}>{item.year}</span>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className={styles.split} id="pemulihan" data-anim="split">
          <div className={styles.splitImage}>
            <img
              data-anim="split-img"
              src="https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1200&q=88"
              alt="Hutan hijau sebagai ruang ekosistem"
            />
          </div>
          <div className={styles.splitCopy}>
            <div className={styles.chapter}>03 / Ruang untuk pulih</div>
            <h2>Bukan hanya padamkan. Pulihkan.</h2>
            <p>
              Pemulihan yang bertahan bukan sekadar menanam kembali. Ia menjaga
              muka air gambut, menyimpan keanekaragaman hayati, memberi ruang
              hidup bagi masyarakat, dan membangun sistem peringatan yang
              dipercaya semua pihak.
            </p>
          </div>
        </section>

        <section className={styles.closing} data-anim="closing">
          <div className={styles.closingInner} data-anim="closing-inner">
            <h2>
              Apa yang kita jaga hari ini menentukan siapa yang bisa{" "}
              <em>tetap bernapas.</em>
            </h2>
            <a href="#top" className={styles.backTop}>
              ↑ Kembali ke atas
            </a>
          </div>
          <div className={styles.sourceNote}>
            <span>Baca lanjut: BMKG / BRGM / KLHK / BNPB / WHO</span>
            <span>Artikel edukatif • Gunakan rilis resmi untuk data aktual</span>
          </div>
        </section>
      </main>
    </div>
  );
}
