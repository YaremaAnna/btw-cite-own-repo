/* eslint-disable no-unused-vars */
import React from "react";
import "./Organizers.css";
// Імпорти картинок (Організатори)
import bestLogo from "../assets/organizers/best-logo.svg";
import confettiLeft from "../assets/organizers/confetti-left.png";
import confettiRight from "../assets/organizers/confetti-right.png";
import starBg from "../assets/organizers/star-bg.png";

// Слайдер
import TeamSlider from "./TeamSlider";

// Імпорти картинок (Галерея)
import galleryRays from "../assets/gallery/gallery-rays.png";
import gal1 from "../assets/gallery/gal-1.jpg";
import gal2 from "../assets/gallery/gal-2.jpg";
import gal3 from "../assets/gallery/gal-3.jpg";
import gal4 from "../assets/gallery/gal-4.jpg";
import gal5 from "../assets/gallery/gal-5.jpg";
import gal6 from "../assets/gallery/gal-6.jpg";
import gal7 from "../assets/gallery/gal-7.jpg";
import starPurple from "../assets/gallery/gal-star-purple.svg";
import starWhite from "../assets/gallery/gal-star-white.svg";

export default function Organizers() {
  return (
    <section className="organizers-section " id="organizers">
      {/* ========================================== */}
      {/* ФОН ТА ДЕКОРАЦІЇ СЕКЦІЇ ОРГАНІЗАТОРІВ */}
      {/* ========================================== */}
      <img src={starBg} alt="Background Star" className="org-bg-star" />

      <div className="org-bg-wrapper">
        <div className="org-glow org-glow-1"></div>
        <div className="org-glow org-glow-2"></div>
      </div>

      <div className="org-content-container">
        <img src={confettiLeft} alt="Confetti" className="org-confetti-left" />
        <img
          src={confettiRight}
          alt="Confetti"
          className="org-confetti-right"
        />

        <h2 className="org-main-title">ОРГАНІЗАТОРИ</h2>

        {/* ========================================== */}
        {/* КАРТКИ ОРГАНІЗАТОРІВ */}
        {/* ========================================== */}
        <div className="org-grid-layout">
          {/* ЛІВА ЗОНА */}
          <div className="org-left-column">
            <div className="org-mission-card">
              <h3 className="org-card-title">Наша Місія</h3>
              <p className="org-card-text">
                Розвиток студентів. Ми розкриваємо таланти, прокачуємо
                софт-скіли через обмін знаннями та співпрацю компаній,
                університетів та студентів Європи
              </p>
              <img
                src={bestLogo}
                alt="BEST Lviv"
                className="org-mission-logo"
              />
            </div>
            <button className="org-join-btn">ПРИЄДНАТИСЬ</button>
          </div>

          {/* ПРАВА ЗОНА */}
          <div className="org-right-column">
            <h3 className="org-right-title">BEST Lviv</h3>
            <p className="org-right-description">
              - осередок міжнародної неприбуткової громадської організації, який
              об'єднує студентів з різних спеціальностей. З 2002 року ми
              працюємо при Національному університеті "Львівська політехніка" і
              наразі є найбільшим та найактивнішим осередком BEST в Україні.
            </p>

            <div className="org-info-card-light">
              <p className="org-card-text">
                Наші заходи. Кожен наш івент орієнтований на те, щоб допомогти
                студентам бути активними та робити перші кроки у професійному
                світі.
              </p>
            </div>

            <div className="org-info-card-dark">
              <h3 className="org-card-title">Наша Візія</h3>
              <p className="org-card-text">
                - сила у різноманітті. Ми поважаємо індивідуальність кожного і
                створили простір, де всі ідеї реалізуються.
              </p>
            </div>
          </div>
        </div>

        {/* Текст під картками */}
        <div className="org-bottom-text-wrapper">
          <p className="org-bottom-text">
            Хочеш бути в центрі студентського життя? Приєднуйся до загального
            чату BEST Lviv Students! У цьому чаті студенти знаходять однодумців,
            першими дізнаються про актуальні події та відкривають для себе нові
            можливості.
          </p>
        </div>

        {/* ========================================== */}
        {/* СЛАЙДЕР КОМАНДИ */}
        {/* ========================================== */}
        <TeamSlider />
      </div>

      {/* ========================================== */}
      {/* СЕКЦІЯ ГАЛЕРЕЇ */}
      {/* ========================================== */}

      {/* Фонові плями Галереї */}
      <div className="gallery-glow gallery-glow-purple"></div>
      <div className="gallery-glow gallery-glow-yellow"></div>

      {/* Промені з Фігми */}
      <img src={galleryRays} alt="Light Rays" className="gallery-light-rays" />

      <div className="gallery-content-container">
        <h2 className="gallery-title">Галерея</h2>

        <div className="gallery-masonry-wrapper">
          {/* Декоративні зірочки (виведені окремо, щоб не ламали сітку) */}
          <img src={starPurple} alt="star" className="gal-decor-left" />
          <img src={starWhite} alt="star" className="gal-decor-right" />

          {/* СІТКА ФОТОГРАФІЙ */}
          {/* СІТКА ФОТОГРАФІЙ */}
          <div className="gallery-masonry">
            {/* КОЛОНКА 1 (Ліва) */}
            <div className="gal-column">
              <div className="gal-item gal-img-1">
                <img src={gal1} alt="Event 1" />
              </div>
              <div className="gal-item gal-img-4">
                <img src={gal4} alt="Event 4" />
              </div>
              <div className="gal-item gal-img-7">
                <img src={gal7} alt="Event 7" />
              </div>
            </div>

            {/* КОЛОНКА 2 (Центральна) */}
            <div className="gal-column">
              <div className="gal-item gal-img-2">
                <img src={gal2} alt="Event 2" />
              </div>
              <div className="gal-item gal-img-5">
                <img src={gal5} alt="Event 5" />
              </div>
            </div>

            {/* КОЛОНКА 3 (Права) */}
            <div className="gal-column">
              <div className="gal-item gal-img-3">
                <img src={gal3} alt="Event 3" />
              </div>
              <div className="gal-item gal-img-6">
                <img src={gal6} alt="Event 6" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
