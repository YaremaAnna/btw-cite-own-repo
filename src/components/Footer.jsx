import "./Footer.css";

// Беремо логотип з папки організаторів
import bestLogo from "../assets/organizers/best-logo.svg";

// Імпортуємо іконки соцмереж (переконайся, що назви файлів збігаються)
import iconIn from "../assets/footer/icon-in.svg";
import iconInsta from "../assets/footer/icon-insta.svg";
import iconFb from "../assets/footer/icon-fb.svg";
import iconTg from "../assets/footer/icon-tg.svg";
import iconTiktok from "../assets/footer/icon-tiktok.svg";

export default function Footer() {
  return (
    <footer className="footer-section">
      <div className="footer-container">
        {/* ЛІВА ЧАСТИНА: Логотип */}
        <div className="footer-left">
          <img src={bestLogo} alt="BEST Lviv" className="footer-logo" />
        </div>

        {/* ЦЕНТРАЛЬНА ЧАСТИНА: Соцмережі */}
        <div className="footer-center">
          {/* Замість "#" потім вставиш реальні посилання */}
          <a
            href="#"
            target="_blank"
            rel="noopener noreferrer"
            className="https://ua.linkedin.com/company/bestlviv"
          >
            <img src={iconIn} alt="LinkedIn" />
          </a>
          <a
            href="#"
            target="_blank"
            rel="noopener noreferrer"
            className="https://www.instagram.com/best_lviv/"
          >
            <img src={iconInsta} alt="Instagram" />
          </a>
          <a
            href="#"
            target="_blank"
            rel="noopener noreferrer"
            className="https://www.facebook.com/BEST.Lviv/?locale=uk_UA"
          >
            <img src={iconFb} alt="Facebook" />
          </a>
          <a
            href="#"
            target="_blank"
            rel="noopener noreferrer"
            className="https://t.me/bestlviv"
          >
            <img src={iconTg} alt="Telegram" />
          </a>
          <a
            href="#"
            target="_blank"
            rel="noopener noreferrer"
            className="https://www.tiktok.com/@best__lviv"
          >
            <img src={iconTiktok} alt="TikTok" />
          </a>
        </div>

        {/* ПРАВА ЧАСТИНА: Рік */}
        <div className="footer-right">
          <span className="footer-year">2026</span>
        </div>
      </div>
    </footer>
  );
}
