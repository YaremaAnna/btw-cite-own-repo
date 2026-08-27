/* eslint-disable no-unused-vars */
import React from "react";
import "./Gallery.css";
// Імпортуємо твої промені
import galleryRays from "../assets/gallery/gallery-rays.png";
import galConfettiLeft from "../assets/gallery/gal-confetti-left.png";
import galConfettiRight from "../assets/gallery/gal-confetti-right.png";

export default function Gallery() {
  return (
    <section className="gallery-section">
      {/* 1. Плями (Glows), зроблені чистим кодом */}
      <div className="gallery-glow gallery-glow-purple"></div>
      <div className="gallery-glow gallery-glow-yellow"></div>

      {/* 2. Світлові смуги (промені) з Фігми */}
      <img src={galleryRays} alt="Light Rays" className="gallery-light-rays" />

      {/* 3. Контейнер для майбутніх фотографій */}
      <div id="Gallery" className="gallery-content-container">
        <div className="gallery-title-wrapper">
          <img
            src={galConfettiLeft}
            alt="Confetti"
            className="gal-confetti-title-left"
          />
          <h2 className="gallery-title">Галерея</h2>
          <img
            src={galConfettiRight}
            alt="Confetti"
            className="gal-confetti-title-right"
          />
        </div>
        {/* Тут ми потім побудуємо сітку з фото */}
      </div>
    </section>
  );
}
