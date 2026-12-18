import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import styles from "../styles/Portfolio.module.css";

const FOTO_FALLBACK = "https://via.placeholder.com/300x300.png?text=Foto+tidak+tersedia";

const NAV_LINKS = [
  { href: "#beranda", label: "⌂ Beranda" },
  { href: "#tentang", label: "☺ Tentang" },
  { href: "#proyek", label: "▣ Proyek" },
  { href: "#keahlian", label: "★ Keahlian" },
  { href: "#kontak", label: "✉ Kontak" }
];

const PROJECTS = [
  {
    number: "KARYA 01",
    art: "🌲🔥",
    title: "Arsip Hutan — Karhutla",
    description:
      "Website editorial interaktif tentang kebakaran hutan, dampaknya bagi ekosistem, dan proses pemulihan yang perlu dilakukan.",
    meta: [
      {
        label: "Tantangan",
        text: "Menyampaikan isu karhutla yang kompleks tanpa kehilangan konteks atau kedalaman."
      },
      {
        label: "Kontribusi",
        text: "Struktur editorial, narasi visual, tampilan responsif, mode tema, dan interaksi membaca."
      },
      {
        label: "Pembelajaran",
        text: "Hierarki konten, ringkasan, dan narasi bertahap membantu pembaca memahami isu kompleks."
      }
    ],
    pills: ["HTML", "CSS", "JavaScript", "Editorial Design"],
    to: "/proyek/arsip-hutan"
  },
  {
    number: "KARYA 02",
    art: "📒💸",
    title: "DompetKu",
    description:
      "Buku harian keuangan untuk mencatat pemasukan, pengeluaran, anggaran, dan kebiasaan belanja dalam satu tampilan yang tenang.",
    meta: [
      {
        label: "Tantangan",
        text: "Menyusun banyak catatan keuangan tanpa membuat antarmuka terasa berat."
      },
      {
        label: "Kontribusi",
        text: "Ringkasan saldo, filter periode, anggaran, kategori, grafik, dan penyimpanan lokal."
      },
      {
        label: "Pembelajaran",
        text: "Fitur CRUD dan visualisasi harus tetap sederhana agar pengguna cepat memahami arus uang."
      }
    ],
    pills: ["HTML", "CSS", "JavaScript"],
    to: "/proyek/dompetku"
  }
];

const SKILLS = [
  { label: "HTML — Struktur halaman", width: 80 },
  { label: "CSS — Tampilan dan gaya", width: 70 },
  { label: "JavaScript — Interaksi", width: 50 },
  { label: "Rancangan antarmuka", width: 60 }
];

const JOURNEY = [
  {
    icon: "🌱",
    title: "Mulai dari Rasa Penasaran",
    text: "Mengenal dasar-dasar pembuatan website dan belajar memahami cara kerja setiap bagian."
  },
  {
    icon: "🧪",
    title: "Berani Bereksperimen",
    text: "Mencoba warna, tata letak, dan interaksi sambil belajar dari kesalahan yang ditemui."
  },
  {
    icon: "🚀",
    title: "Membangun Karya Baru",
    text: "Mengembangkan proyek satu per satu dan terus mencari cara untuk membuat pengalaman pengguna lebih baik."
  }
];

export default function Portfolio() {
  const pageRef = useRef(null);
  const toastTimer = useRef(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeHash, setActiveHash] = useState("#beranda");
  const [skillsVisible, setSkillsVisible] = useState(false);
  const [toast, setToast] = useState({ message: "", show: false });

  const showToast = (message) => {
    setToast({ message, show: true });
    clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => {
      setToast((prev) => ({ ...prev, show: false }));
    }, 3000);
  };

  useEffect(() => {
    document.title = "Dunia Abimanyu — Portofolio Kreatif";
    return () => clearTimeout(toastTimer.current);
  }, []);

  // Animasi muncul saat digulir
  useEffect(() => {
    const page = pageRef.current;
    if (!page) return undefined;

    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add(styles.show);
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    page.querySelectorAll("[data-reveal]").forEach((el) => {
      revealObserver.observe(el);
    });

    // Animasi kemampuan
    const skillList = page.querySelector("[data-skill-list]");
    const skillObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setSkillsVisible(true);
            skillObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.25 }
    );

    if (skillList) skillObserver.observe(skillList);

    return () => {
      revealObserver.disconnect();
      skillObserver.disconnect();
    };
  }, []);

  // Navigasi aktif saat digulir
  useEffect(() => {
    const page = pageRef.current;
    if (!page) return undefined;

    const sections = page.querySelectorAll("main section[id]");
    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveHash(`#${entry.target.id}`);
          }
        });
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );

    sections.forEach((section) => navObserver.observe(section));
    return () => navObserver.disconnect();
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className={styles.page} ref={pageRef}>
      <header>
        <div className={`${styles.wrap} ${styles.nav}`}>
          <a className={styles.logo} href="#beranda" onClick={closeMenu}>
            DUNIA
            <br />
            ABIMANYU ✦
          </a>

          <button
            className={styles.menu}
            type="button"
            aria-label="Buka menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? "✕ TUTUP" : "☰ MENU"}
          </button>

          <nav
            className={`${styles.links} ${menuOpen ? styles.open : ""}`}
            aria-label="Navigasi utama"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={activeHash === link.href ? styles.active : undefined}
                onClick={closeMenu}
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>
      </header>

      <main>
        {/* BERANDA */}
        <section className={styles.hero} id="beranda">
          <div className={styles.sun} />
          <div className={`${styles.cloud} ${styles.one}`} />
          <div className={`${styles.cloud} ${styles.two}`} />

          <div className={`${styles.wrap} ${styles.heroGrid}`}>
            <div>
              <span className={styles.kicker}>✦ HALO, PENJELAJAH!</span>

              <h1>
                <span>KENALAN DULU, YUK!</span>
                ABIMANYU!
              </h1>

              <p className={styles.heroCopy}>
                Frontend &amp; UI Developer yang membangun website responsif,
                jelas digunakan, dan punya identitas visual yang kuat.
              </p>

              <div className={styles.actions}>
                <a className={styles.btn} href="#proyek">
                  JELAJAHI KARYAKU ↗
                </a>

                <a className={`${styles.btn} ${styles.alt}`} href="#tentang">
                  KENALI AKU
                </a>
              </div>
            </div>

            <div className={styles.photoStage}>
              <div className={styles.mascot}>🤠</div>

              <span className={`${styles.sticker} ${styles.s1}`}>⭐</span>
              <span className={`${styles.sticker} ${styles.s2}`}>✦</span>
              <span className={`${styles.sticker} ${styles.s3}`}>💥</span>

              <div className={styles.photoCard}>
                <img
                  src="/assets/img/abi.jpg"
                  alt="Foto Abimanyu"
                  onError={(event) => {
                    event.currentTarget.onerror = null;
                    event.currentTarget.src = FOTO_FALLBACK;
                  }}
                />

                <div className={styles.caption}>Ini aku, Abimanyu! ✦</div>
              </div>
            </div>
          </div>

          <div className={styles.sign}>MIMPI • KODE • BERKARYA</div>
        </section>

        {/* TENTANG SAYA */}
        <section className={styles.about} id="tentang">
          <div className={styles.wrap}>
            <div
              className={`${styles.sectionHead} ${styles.reveal}`}
              data-reveal
            >
              <span className={styles.eyebrow}>BAB 01 — SANG PEMBUAT</span>
              <h2>SIAPA AKU, YA?</h2>
              <p>Sedikit cerita tentang orang di balik karya-karya ini.</p>
            </div>

            <div className={styles.aboutGrid}>
              <div
                className={`${styles.aboutArt} ${styles.reveal}`}
                data-reveal
              >
                <span className={styles.aboutSticker}>SALAM KENAL!</span>
                <span className={styles.aboutEmoji}>🧑🏻‍🎨</span>
              </div>

              <div className={`${styles.paper} ${styles.reveal}`} data-reveal>
                <h3>Hai, aku Abimanyu! 👋</h3>

                <p>
                  Aku adalah Frontend &amp; UI Developer yang fokus membangun
                  antarmuka responsif dengan HTML, CSS, dan JavaScript. Aku
                  tertarik pada perpaduan antara desain yang komunikatif dan
                  implementasi yang mudah digunakan.
                </p>

                <p>
                  Dalam setiap proyek, aku mengerjakan alur halaman, hierarki
                  informasi, komponen responsif, dan interaksi. Aku terus
                  mengasah kemampuan lewat proyek nyata, menguji hasilnya di
                  berbagai ukuran layar, lalu memperbaiki bagian yang masih
                  membingungkan pengguna.
                </p>

                <div className={styles.pills}>
                  <span className={styles.pill}>✦ Desain Web</span>
                  <span className={styles.pill}>⌘ Pemrograman</span>
                  <span className={styles.pill}>🎞️ Animasi</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* PROYEK */}
        <section className={styles.projects} id="proyek">
          <div className={styles.wrap}>
            <div
              className={`${styles.sectionHead} ${styles.reveal}`}
              data-reveal
            >
              <span className={styles.eyebrow}>BAB 02 — GALERI KARYA</span>
              <h2>HASIL CORETAN IDEKU</h2>
              <p>
                Setiap karya dimulai dari ide kecil. Ini beberapa proyek yang
                bisa kamu jelajahi.
              </p>
            </div>

            <div className={styles.projectGrid}>
              {PROJECTS.map((project) => (
                <article
                  className={`${styles.project} ${styles.reveal}`}
                  data-reveal
                  key={project.number}
                >
                  <div className={styles.projectArt}>{project.art}</div>

                  <div className={styles.projectBody}>
                    <span className={styles.projectNumber}>
                      {project.number}
                    </span>

                    <h3>{project.title}</h3>
                    <p>{project.description}</p>

                    <div className={styles.projectMeta}>
                      {project.meta.map((item) => (
                        <div key={item.label}>
                          <strong>{item.label}</strong>
                          {item.text}
                        </div>
                      ))}
                    </div>

                    <div className={styles.pills}>
                      {project.pills.map((pill) => (
                        <span className={styles.pill} key={pill}>
                          {pill}
                        </span>
                      ))}
                    </div>

                    <div className={styles.projectActions}>
                      <Link className={styles.btn} to={project.to}>
                        LIHAT DEMO ↗
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* KEAHLIAN */}
        <section className={styles.skills} id="keahlian">
          <div className={styles.wrap}>
            <div
              className={`${styles.sectionHead} ${styles.reveal}`}
              data-reveal
            >
              <span className={styles.eyebrow}>
                BAB 03 — BEKAL PETUALANGAN
              </span>
              <h2>PANEL KEAHLIAN</h2>
              <p>
                Kemampuan yang sedang kupelajari dan kembangkan. Persentase bisa
                kamu sesuaikan dengan kemampuanmu.
              </p>
            </div>

            <div className={styles.skillLayout}>
              <div
                className={`${styles.playerCard} ${styles.reveal}`}
                data-reveal
              >
                <span className={styles.playerFace}>🤠</span>
                <h3>PEMAIN 01</h3>
                <p>
                  ABIMANYU
                  <br />
                  STATUS: TERUS BELAJAR
                </p>
              </div>

              <div
                className={`${styles.skillList} ${styles.reveal}`}
                data-reveal
                data-skill-list
              >
                {SKILLS.map((skill) => (
                  <div className={styles.skill} key={skill.label}>
                    <div className={styles.skillLabel}>
                      <span>{skill.label}</span>
                      <span>{skill.width}%</span>
                    </div>

                    <div className={styles.bar}>
                      <div
                        className={styles.fill}
                        style={{ width: skillsVisible ? `${skill.width}%` : 0 }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* PERJALANAN */}
        <section className={styles.journey} id="perjalanan">
          <div className={styles.wrap}>
            <div
              className={`${styles.sectionHead} ${styles.reveal}`}
              data-reveal
            >
              <span className={styles.eyebrow}>BAB 04 — PERJALANAN</span>
              <h2>MASIH TERUS BERTUMBUH</h2>
              <p>
                Setiap percobaan mengajarkan sesuatu. Petualangan ini belum
                selesai!
              </p>
            </div>

            <div className={styles.timeline}>
              {JOURNEY.map((chapter) => (
                <article
                  className={`${styles.chapter} ${styles.reveal}`}
                  data-reveal
                  key={chapter.title}
                >
                  <span className={styles.chapterDot}>{chapter.icon}</span>

                  <div className={styles.chapterCard}>
                    <h3>{chapter.title}</h3>
                    <p>{chapter.text}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* KONTAK */}
        <section className={styles.contact} id="kontak">
          <div className={styles.wrap}>
            <div
              className={`${styles.sectionHead} ${styles.reveal}`}
              data-reveal
            >
              <span className={styles.eyebrow} style={{ color: "#ffe08a" }}>
                BAB 05 — SAMPAI JUMPA
              </span>

              <span className={styles.mailbox}>📮</span>
              <h2>PUNYA IDE SERU?</h2>
              <p>
                Ayo ngobrol, bertukar ide, atau bikin sesuatu yang menarik
                bersama!
              </p>
            </div>

            <div className={styles.reveal} data-reveal>
              <a
                className={styles.btn}
                href="mailto:emailkamu@example.com"
                onClick={(event) => {
                  event.preventDefault();
                  showToast(
                    "Ganti alamat email placeholder sebelum mempublikasikan portofolio."
                  );
                }}
              >
                KIRIM PESAN ✉
              </a>

              <a className={`${styles.btn} ${styles.alt}`} href="#beranda">
                KEMBALI KE ATAS ↑
              </a>

              <div className={styles.contactLinks} aria-label="Tautan profesional">
                <a
                  href="#linkedin"
                  onClick={(event) => {
                    event.preventDefault();
                    showToast(
                      "Tambahkan profil LinkedIn mu sebelum mempublikasikan portofolio."
                    );
                  }}
                >
                  LinkedIn ↗
                </a>
                <a
                  href="#github"
                  onClick={(event) => {
                    event.preventDefault();
                    showToast(
                      "Tambahkan profil GitHub mu sebelum mempublikasikan portofolio."
                    );
                  }}
                >
                  GitHub ↗
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer>
        © 2026 <span>Dunia Abimanyu</span> · Dibuat dengan rasa ingin tahu dan
        sedikit keajaiban kartun ✦
      </footer>

      <div
        className={`${styles.toast} ${toast.show ? styles.show : ""}`}
        role="status"
        aria-live="polite"
      >
        {toast.message}
      </div>
    </div>
  );
}
