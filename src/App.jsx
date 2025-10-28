import { useState, useEffect } from "react";
import "./index.css";

export default function App() {
  const [langMenu, setLangMenu] = useState(false);
  const [language, setLanguage] = useState("AZ");
  const [activeTab, setActiveTab] = useState("internet");
  const [activeSlide, setActiveSlide] = useState("services");
  const [sent, setSent] = useState(false);

  const [scrolled, setScrolled] = useState(false);

useEffect(() => {
  const handleScroll = () => {
    setScrolled(window.scrollY > 50); // 50px-dən çox hərəkət olanda
  };
  window.addEventListener("scroll", handleScroll);
  return () => window.removeEventListener("scroll", handleScroll);
}, []);

  const handleSubmit = (e) => {
  e.preventDefault();
  setSent(true);
  setTimeout(() => setSent(false), 3000); // убирается через 3 сек
};

  const handleLanguageChange = (lang) => {
    setLanguage(lang);
    setLangMenu(false);
  };
  
const scrollToContact = () => {
  const contactSection = document.getElementById("muraciet");
  if (contactSection) {
    contactSection.scrollIntoView({ behavior: "smooth" });
  }
};

  return (
    <main>
      <header className={`site-navbar ${scrolled ? "scrolled" : ""}`}>
        <div className="nav-inner">
          <div className="brand">
             <a href="#hero">
             <img src="/agpnglogo.png" alt="XalqNet Logo" className="brand-logo" />
             </a>
            </div>  

          <nav className="nav-links">
            <a href="#about">Haqqımızda</a>
            <a
  href="#tarifler"
  onClick={() => setActiveTab("internet")}
>
  Tariflər
</a>

            <a
  href="#tarifler"
  onClick={() => setActiveTab("campaign")}
>
  Kampaniya
</a>
            <a href="#xidmetler">Xidmətlər</a>
            <a href="#eraziler">Ərazilər</a>
            <a href="#ödənişlər">Ödənişlər</a>
            <a href="#muraciet">Müraciət</a>
            <a href="#melumat">Məlumat</a>

            <div className="lang-container">
              <img
                src={`/${
                  language === "AZ"
                    ? "AZlang.png"
                    : language === "RU"
                    ? "Ruslang.png"
                    : "Englang.png"
                }`}
                alt={`${language} flag`}
                className="flag"
                onClick={() => setLangMenu(!langMenu)}
              />

              <div className={`lang-menu ${langMenu ? "show" : ""}`}>
                {language !== "AZ" && (
                  <img
                    src="/AZlang.png"
                    alt="AZ flag"
                    className="flag"
                    onClick={() => handleLanguageChange("AZ")}
                  />
                )}
                {language !== "RU" && (
                  <img
                    src="/Ruslang.png"
                    alt="RU flag"
                    className="flag"
                    onClick={() => handleLanguageChange("RU")}
                  />
                )}
                {language !== "EN" && (
                  <img
                    src="/Englang.png"
                    alt="EN flag"
                    className="flag"
                    onClick={() => handleLanguageChange("EN")}
                  />
                )}
              </div>
            </div>
          </nav>
        </div>
      </header>

      <section className="hero" id="hero">
        <img
          className="hero-video"
          src="/speedvideoof1headpage.gif"
          alt="Speed animation"
        />
      </section>

{/* === ABOUT SECTION === */}
<section className="about" id="about" >
  <div className="about-container">
    <div className="about-content">
      <h2>Haqqımızda</h2>
      <p>
        XALQNET olaraq məqsədimiz sizə sürətli, etibarlı və keyfiyyətli internet xidməti təqdim etməkdir.
        Müştərilərimizin gündəlik işlərini, təhsilini və əyləncəsini fasiləsiz və problemsiz şəkildə davam
        etdirə bilməsi bizim üçün ən önəmli prioritetdir. Bizim komandamız yüksək təcrübəli mütəxəssislərdən
        ibarətdir və texnologiyanın son yeniliklərini tətbiq edərək hər zaman müştəri məmnuniyyətini təmin etməyə
        çalışır. Fiber-optik texnologiya ilə təmin etdiyimiz sürətli internet bağlantısı sayəsində həm evlərdə,
        həm də iş yerlərində problemsiz və stabil bağlantı əldə edə bilirsiniz.
      </p>
      <p className="about-slogan">
        XALQNET — sürət, keyfiyyət və etibarlılıq deməkdir.
      </p>
    </div>

    <div className="about-video">
      <img
        src="/networkiconrotate.gif"
        alt="Network icon"
      />
    </div>
  </div>
</section>
{/* === TARIFFS SECTION === */}
<section className="tariffs-section" id="tarifler">
  <h2 className="tariffs-title">
  {activeTab === "campaign" ? "Kampaniyalar" : "Tariflər"}
</h2>

  {/* Tabs */}
  <div className="tariff-tabs">
    <button className={`tab ${activeTab === "internet" ? "active" : ""}`} onClick={() => setActiveTab("internet")}>
      Internet
    </button>
    <button className={`tab ${activeTab === "tv" ? "active" : ""}`} onClick={() => setActiveTab("tv")}>
      Internet + Tv
    </button>
    <button className={`tab ${activeTab === "campaign" ? "active" : ""}`} onClick={() => setActiveTab("campaign")}>
      Kampaniyalar
    </button>
  </div>

  {/* Content */}
  <div className="tariff-content">
    {activeTab === "internet" && (
      <div className="tariff-cards">
        <div className="tariff-card">
          <h3>15 AZN</h3>
          <p>45 Mbit/s</p>
          <button onClick={scrollToContact}>Qoşul</button>
        </div>
        <div className="tariff-card">
          <h3>21 AZN</h3>
          <p>100 Mbit/s</p>
          <button onClick={scrollToContact}>Qoşul</button>
        </div>
        <div className="tariff-card">
          <h3>27 AZN</h3>
          <p>150 Mbit/s</p>
          <button onClick={scrollToContact}>Qoşul</button>
        </div>
      </div>
    )}

    {activeTab === "tv" && (
      <div className="tariff-cards">
        <div className="tariff-card">
          <h3>23 AZN</h3>
          <p>45 Mbit/s + TV</p>
          <button onClick={scrollToContact}>Qoşul</button>
        </div>
        <div className="tariff-card">
          <h3>27 AZN</h3>
          <p>100 Mbit/s + TV</p>
          <button onClick={scrollToContact}>Qoşul</button>
        </div>
        <div className="tariff-card">
          <h3>33 AZN</h3>
          <p>150 Mbit/s + TV</p>
          <button onClick={scrollToContact}>Qoşul</button>
        </div>
      </div>
    )}

    {activeTab === "campaign" && (
      <div className="tariff-cards">
        <div className="tariff-card single">
          <h3>Daimi Kampaniya</h3>
          <p>
            2 ay <strong>Ödə</strong> <br /> 1 ay <strong>Pulsuz!</strong>
          </p>
          <button onClick={scrollToContact}>İndi Qoşul</button>
        </div>
      </div>
    )}
  </div>
  </section>
  {/* === XIDMETLER SECTION === */}
<section className="services-section" id= "xidmetler">
  <h2 className="section-title">
    {activeSlide === "services" ? "Xidmətlərimiz" : "Xidmət ərazilərimiz"}
  </h2>

  <div className="services-container">
    {activeSlide === "services" ? (
      <>
        <div className="service-card">İnternet və Rabitə</div>
        <div className="service-card">Simsiz Rabitə</div>
        <div className="service-card">İP TV</div>
        <div className="service-card">İP Telefonya</div>
      </>
    ) : (
      <>
        <div className="service-card">Sabunçu</div>
        <div className="service-card">Bakixanov</div>
      </>
    )}
  </div>

<button
  className={`arrow-btn ${activeSlide === "services" ? "right" : "left"}`}
  onClick={() =>
    setActiveSlide(activeSlide === "services" ? "areas" : "services")
  }
>
  {activeSlide === "services" ? "›" : "‹"}
</button>

  <button className="join-btn">Qoşulmaq üçün</button>
</section>
<section className="payments-section" id="ödənişlər">
  <h2>Ödəniş</h2>
  <p>
    Aylıq ödənişlərinizi həm onlayn, həm də ödəniş terminalları vasitəsilə
    rahatlıqla həyata keçirə bilərsiniz
  </p>

  <div className="payments-cards">
    <a
      href="https://fpay.az/guest/payments/new-payment/category/undefined/merchant/6235"
      target="_blank"
      rel="noopener noreferrer"
      className="payment-card"
    >
      <img src="/fpaylogowhite.png" alt="Fpay" />
      <span>→</span>
    </a>

    <a
      href="https://expresspay.az/payment/item/106727"
      target="_blank"
      rel="noopener noreferrer"
      className="payment-card"
    >
      <img src="/expresspaylogo.png" alt="ExpressPay" />
      <span>→</span>
    </a>

    <a
      href="https://www.million.az/services/internet"
      target="_blank"
      rel="noopener noreferrer"
      className="payment-card"
    >
      <img src="/million.png" alt="Million" />
      <span>→</span>
    </a>
  </div>
</section>
<section className="contact-section" id="muraciet">
  <div className="contact-box">
    <h3 className="contact-title">Müraciət üçün:</h3>

    <form onSubmit={handleSubmit} className="contact-form">
      <input type="text" placeholder="Ad Soyad" required />
      <input type="email" placeholder="E-mail" required />
      <input type="tel" placeholder="Əlaqə nömrəsi" />
      <textarea placeholder="Mətn" rows={6} required></textarea>

      <button type="submit" className="btn-stroke">
        Sorğu göndər
      </button>

      {sent && (
        <div className="form-status ok">Sorğunuz göndərildi ✅</div>
      )}
    </form>
  </div>

  <a
    href="https://wa.me/994993105252 " 
    target="_blank"
    rel="noopener noreferrer"
    className="btn-stroke btn-whatsapp"
  >
    WhatsApp üzərindən əlaqə üçün keçid edin
  </a>
</section>
<footer className="footer">
  <div className="footer-content">
    {/* Левая часть: логотип и соцсети */}
    <div className="footer-left">
      <img src="/logopurplexlaqnet.png" alt="XalqNet Logo" className="footer-logo" />
      <p className="footer-subtext">INTERNET SERVICE PROVIDER</p>
      <div className="footer-socials">
        <a
          href="https://www.instagram.com/xalqnet?igsh=Y2l5ZjhzanhxOGEz"
          target="_blank"
          rel="noopener noreferrer"
        >
          <img src="/insta.png" alt="Instagram" />
        </a>
        <a
          href="https://wa.me/994993105252"
          target="_blank"
          rel="noopener noreferrer"
        >
          <img src="/whatsapp.png" alt="WhatsApp" />
        </a>
        <a
          href="https://www.facebook.com/profile.php?id=61579941008651&mibextid=wwXIfr"
          target="_blank"
          rel="noopener noreferrer"
        >
          <img src="/facebook.png" alt="Facebook" />
        </a>
      </div>
    </div>

    {/* Правая часть: контакты */}
    <div className="footer-right">
      <h4>Əlaqə məlumatları:</h4>
      <p>Ünvan: Bakı şəhəri, Çinar Park; bina 2 mərtəbə 6</p>
      <div className="footer-phones">
        <a href="tel:+994993105252">+994 99 310 52 52</a>
        <a href="tel:+994123105252">+994 12 310 52 52</a>
      </div>
      <p>
        E-mail: <a href="mailto:info@xalqnet.az">info@xalqnet.az</a>
      </p>
    </div>
  </div>

  <div className="footer-bottom">
    © 2025 XalqNet MMC
  </div>
</footer>
    </main>
  );
}