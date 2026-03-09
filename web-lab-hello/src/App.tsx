import './App.css'

function App() {
  return (
    <>
      {/* 1. Header: Sayfanın başlık ve navigasyon kısmı [cite: 741-743] */}
      <header>
        <nav aria-label="Ana navigasyon"> {/* aria-label: Ekran okuyucular için etiket [cite: 946, 982] */}
          <ul>
            <li><a href="#hakkimda">Hakkımda</a></li>
            <li><a href="#projeler">Projeler</a></li>
            <li><a href="#iletisim">İletişim</a></li>
          </ul>
        </nav>
      </header>

      {/* 2. Main: Sayfanın asıl ve benzersiz içeriği (Sadece 1 tane olur!) [cite: 747-749, 818] */}
      <main id="main-content">
        <h1>Yiğit'in Yazılım Portfolyosu</h1> {/* h1: Sayfanın ana başlığı [cite: 857] */}

        {/* Section: Tematik olarak ayrılmış bölümler [cite: 750-752] */}
        <section id="hakkimda">
          <h2>Hakkımda</h2> {/* h2: Bölüm başlığı [cite: 858, 872] */}
          
          {/* figure: Görsel ve açıklamasını gruplar [cite: 761-762] */}
          <figure>
            <img 
              src="https://via.placeholder.com/150" 
              alt="Yiğit'in profil fotoğrafı" /* alt: Görme engelliler için zorunlu açıklama [cite: 906, 1337] */
            />
            <figcaption>Yiğit - Yazılım Mühendisliği Öğrencisi</figcaption>
          </figure>
          
          <p>Fırat Üniversitesi'nde okuyorum. CS2 ve card magic hobilerim arasında.</p>
        </section>

        <section id="projeler">
          <h2>Projelerim</h2>
          {/* article: Bağımsız, başka yerde de kullanılabilecek içerik [cite: 753-755] */}
          <article>
            <h3>DiaMate Web Uygulaması</h3> {/* h3: Alt bölüm başlığı [cite: 859, 879] */}
            <p>Tip 1 diyabetliler için geliştirdiğim karbonhidrat takip projem.</p>
          </article>
        </section>

        <section id="iletisim">
  <h2>İletişim</h2>
  {/* novalidate: Tarayıcının varsayılan uyarılarını kapatıp kendi stilimizi yapmamıza izin verir [cite: 1168] */}
  <form action="#" method="POST" noValidate>
    <fieldset>
      <legend>İletişim Formu</legend>

      <div className="form-group">
        <label htmlFor="name">Ad Soyad: </label>
        <input 
          type="text" 
          id="name" 
          name="name" 
          required 
          minLength={2} 
          aria-describedby="name-error" 
        />
        {/* role="alert": Hata mesajını ekran okuyucuya anında bildirir [cite: 1170] */}
        <small id="name-error" className="error-msg" role="alert"></small>
      </div>

      <div className="form-group">
        <label htmlFor="email">E-posta: </label>
        <input 
          type="email" 
          id="email" 
          name="email" 
          required 
          aria-describedby="email-error" 
        />
        <small id="email-error" className="error-msg" role="alert"></small>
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
        ></textarea>
        <small id="message-error" className="error-msg" role="alert"></small>
      </div>

      <button type="submit">Gönder</button>
    </fieldset>
  </form>
</section>
      </main>

      {/* 3. Footer: Sayfanın en alt bilgi alanı [cite: 759-760] */}
      <footer>
        <p>&copy; 2026 Yiğit. Tüm hakları saklıdır.</p>
      </footer>
    </>
  )
}

export default App