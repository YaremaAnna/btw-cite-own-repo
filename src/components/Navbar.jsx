/* eslint-disable no-unused-vars */
import React, { useState } from "react";
import "./Navbar.css";

// Підтягуємо твій експортований логотип
import logo from "../assets/navbar/btw-logo.svg";

export default function Navbar() {
  // Стан для відстеження, відкрите меню чи закрите
  const [isOpen, setIsOpen] = useState(false);

  // Функція-перемикач
  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <nav className="navbar">
      <div className="navbar-container">
        {/* ЛІВА ЧАСТИНА: Логотип */}
        <div className="navbar-logo">
          <a href="#">
            <img src={logo} alt="BEST Training Week" />
          </a>
        </div>

        {/* ПРАВА ЧАСТИНА: Кнопка + Лінки */}
        {/* Клас 'active' додається, коли меню відкрите на мобілці */}
        <div className={`navbar-menu ${isOpen ? "active" : ""}`}>
          <a
            href="https://web.telegram.org/k/#@btw15_bot"
            className="navbar-btn"
            onClick={toggleMenu}
          >
            Зареєструватись
          </a>
          <a href="#about" className="navbar-link" onClick={toggleMenu}>
            Про нас
          </a>
          <a href="#speakers" className="navbar-link" onClick={toggleMenu}>
            Спікери
          </a>
          <a href="#organizers" className="navbar-link" onClick={toggleMenu}>
            Організатори
          </a>
          <a href="#Gallery" className="navbar-link" onClick={toggleMenu}>
            Галерея
          </a>
        </div>

        {/* БУРГЕР-МЕНЮ (3 смужки для мобілок) */}
        <div
          className={`navbar-hamburger ${isOpen ? "active" : ""}`}
          onClick={toggleMenu}
        >
          <span className="bar"></span>
          <span className="bar"></span>
          <span className="bar"></span>
        </div>
      </div>
    </nav>
  );
}
