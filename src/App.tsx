import './App.css'

function App() {
  return (
    <div className="page">
      {/* Skip link – Tab ile ilk odaklanacak öğe */}
      <a href="#main-content" className="skip-link">
        Ana içeriğe atla
      </a>

      <header className="site-header">
        <div className="container header-inner">
          <h1 className="site-title">Enes Yetkin</h1>
          <p className="site-subtitle">Yazılım Mühendisi</p>

          <nav aria-label="Ana navigasyon" className="main-nav">
            <ul>
              <li>
                <a href="#hakkimda">Hakkımda</a>
              </li>
              <li>
                <a href="#projeler">Projeler</a>
              </li>
              <li>
                <a href="#iletisim">İletişim</a>
              </li>
            </ul>
          </nav>
        </div>
      </header>

      <main id="main-content" className="site-main">
        {/* Hakkımda Bölümü */}
        <section id="hakkimda" className="section">
          <h2>Hakkımda</h2>

          <div className="about-layout">
            <div>
              <figure>
                {/* Not: enes.jpg.jpeg dosyası public klasöründe olmalı */}
                <img
                  src="/enes.jpg.jpeg"
                  alt="Enes Yetkin'in vesikalık portre fotoğrafı"
                />
                <figcaption>Enes Yetkin</figcaption>
              </figure>
            </div>

            <div className="about-text">
              <p>
                Merhaba, ben Enes. Ağırlıklı olarak C#, .NET ekosistemi ve modern
                web teknolojileriyle çalışan bir yazılım mühendisiyim. Kurumsal
                otomasyon projeleri ve gerçek hayata dokunan IoT çözümleri
                geliştiriyorum.
              </p>

              <p>
                Uçuş rezervasyon otomasyonundan akıllı ev sistemlerine, farklı
                alanlardaki problemleri yazılım ile çözmeyi seviyorum. Temiz kod,
                sürdürülebilir mimari ve kullanılabilir arayüzler benim için
                öncelikli.
              </p>

              <p>Kullandığım teknolojilerden bazıları:</p>
              <ul className="tech-list">
                <li>C#, .NET, WinForms / DevExpress</li>
                <li>Raspberry Pi, temel sensör entegrasyonları (ısı, gaz vb.)</li>
                <li>HTML5, CSS3, React, TypeScript</li>
                <li>Git, GitHub, temel CI/CD akışları</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Projeler Bölümü */}
        <section id="projeler" className="section">
          <h2>Projelerim</h2>

          <div className="projects-grid">
            <article className="project-card">
              <h3>Uçuş Rezervasyon Otomasyonu</h3>
              <p>
                C# ve DevExpress kullanarak geliştirdiğim masaüstü uçuş
                rezervasyon otomasyon sistemi. Yolcular için bilet alma,
                uçuş bilgilerini görüntüleme ve sistem içi küçük bir mini game
                gibi modüller içeriyor.
              </p>
              <p className="project-meta">
                Teknolojiler: C#, .NET, DevExpress, SQL
              </p>
              <div className="project-image">
                <img
                  src="/ucus-otomasyon.png"
                  alt="Uçuş listesi, bilet oluşturma formu ve istatistik panelleri içeren uçuş rezervasyon otomasyonu ekran görüntüsü"
                />
              </div>
            </article>

            <article className="project-card">
              <h3>Hosei – Akıllı Ev Sistemi</h3>
              <p>
                Raspberry Pi ile geliştirilen basit bir akıllı ev sistemi. Ev
                içerisindeki ısı, gaz sensörü gibi bileşenlerden veri toplayıp
                bu verileri izlenebilir ve tetiklenebilir hale getiriyor.
              </p>
              <p className="project-meta">
                Teknolojiler: Raspberry Pi, Python, sensör entegrasyonları
              </p>
              <div className="project-image">
                <img
                  src="/hosei-akilli-ev.png"
                  alt="Raspberry Pi tabanlı akıllı ev panelinde sıcaklık ve gaz durumu gösterilen kontrol ekranı"
                />
              </div>
            </article>

            <article className="project-card">
              <h3>Ders Sepeti – Online Ders Platformu</h3>
              <p>
                Kullanıcıların çevrim içi dersleri listeleyip sepete ekleyerek
                kayıt olabildiği web tabanlı bir ders alma sistemi. Kategoriye
                göre filtreleme ve basit arama özellikleri içeriyor.
              </p>
              <p className="project-meta">
                Teknolojiler: HTML5, CSS3, JavaScript / React
              </p>
              <div className="project-image">
                <img
                  src="/ders-sepeti.png"
                  alt="Ders kartları, filtre alanı ve sepete ekle butonları içeren online ders platformu arayüzü"
                />
              </div>
            </article>
          </div>
        </section>

        {/* İletişim ve Form Bölümü */}
        <section id="iletisim" className="section">
          <h2>İletişim</h2>

          <form action="#" method="POST" noValidate>
            <fieldset>
              <legend>İletişim Formu</legend>

              <div className="form-group">
                <label htmlFor="name">Ad Soyad:</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  minLength={2}
                  aria-describedby="name-error"
                />
                <small id="name-error" className="error-msg" role="alert" />
              </div>

              <div className="form-group">
                <label htmlFor="email">E-posta:</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  aria-describedby="email-error"
                />
                <small id="email-error" className="error-msg" role="alert" />
              </div>

              <div className="form-group">
                <label htmlFor="subject">Konu:</label>
                <select
                  id="subject"
                  name="subject"
                  required
                  aria-describedby="subject-error"
                >
                  <option value="">-- Seçiniz --</option>
                  <option value="is">İş Teklifi</option>
                  <option value="soru">Soru</option>
                  <option value="oneri">Öneri</option>
                </select>
                <small id="subject-error" className="error-msg" role="alert" />
              </div>

              <div className="form-group">
                <label htmlFor="message">Mesajınız:</label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  required
                  minLength={10}
                  aria-describedby="message-error"
                />
                <small id="message-error" className="error-msg" role="alert" />
              </div>

              <button type="submit">Gönder</button>
            </fieldset>
          </form>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <p>&copy; 2025 Enes Yetkin. Tüm hakları saklıdır.</p>
          <div className="social-links">
            <a href="https://github.com/" target="_blank" rel="noreferrer">
              GitHub
            </a>
            <a
              href="https://www.linkedin.com/"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn
            </a>
            <a href="mailto:enes@example.com">E-posta</a>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App
