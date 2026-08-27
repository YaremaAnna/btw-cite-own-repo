/* eslint-disable no-unused-vars */
import React, { useState } from "react";
import "./TeamSlider.css";
import starElement from "../assets/team/star-element.svg";

// 🔥 ДОДАЄМО НОВІ ДЕКОРАЦІЇ ДЛЯ ФОНУ СЛАЙДЕРА:
import starFg from "../assets/organizers/star-fg.png";
import teamConfettiLeft from "../assets/organizers/team-confetti-left.png";
import teamConfettiRight from "../assets/organizers/team-confetti-right.png";

// 1. Імпортуємо стрілки та фонову зірку картки
import arrowLeft from "../assets/team/arrow-left.svg";
import arrowRight from "../assets/team/arrow-right.svg";
import cardStar from "../assets/team/card-star.svg";

// 2. Імпортуємо фото, підписи та штрихкоди для кожного організатора
// MO
import moPhoto from "../assets/team/MO-photo.png";
import moSig from "../assets/team/MO-signature.svg";
import moCode from "../assets/team/MO-code.png";

// MN
import mnPhoto from "../assets/team/MN-photo.png";
import mnSig from "../assets/team/MN-signature.svg";
import mnCode from "../assets/team/MN-code.png";

// CT
import ctPhoto from "../assets/team/CT-photo.png";
import ctSig from "../assets/team/CT-signature.svg";
import ctCode from "../assets/team/CT-code.png";

// LG
import lgPhoto from "../assets/team/LG-photo.png";
import lgSig from "../assets/team/LG-signature.svg";
import lgCode from "../assets/team/LG-code.png";

// IT
import itPhoto from "../assets/team/IT-photo.png";
import itSig from "../assets/team/IT-signature.svg";
import itCode from "../assets/team/IT-code.png";

// DS
import dsPhoto from "../assets/team/DS-photo.png";
import dsSig from "../assets/team/DS-signature.svg";
import dsCode from "../assets/team/DS-code.png";

// PR
import prPhoto from "../assets/team/PR-photo.png";
import prSig from "../assets/team/PR-signature.svg";
import prCode from "../assets/team/PR-code.png";

// HR
import hrPhoto from "../assets/team/HR-photo.png";
import hrSig from "../assets/team/HR-signature.svg";
import hrCode from "../assets/team/HR-code.png";

const teamData = [
  {
    role: "ГОЛОВНИЙ ОРГАНІЗАТОР",
    firstName: "НАЗАРІЙ",
    lastName: "МАЦЕВИЧ",
    photo: moPhoto,
    signature: moSig,
    code: moCode,
    link: "https://www.instagram.com/nazarmatsevych/",
  },
  {
    role: "МЕНТОР",
    firstName: "АННА",
    lastName: "БІЛИНСЬКА",
    photo: mnPhoto,
    signature: mnSig,
    code: mnCode,
    link: "https://www.instagram.com/domoovoo/",
  },
  {
    role: "ВІДПОВІДАЛЬНА ЗА НАПОВНЕННЯ",
    firstName: "ЄЛИЗАВЕТА",
    lastName: "ЯСІНСЬКА",
    photo: ctPhoto,
    signature: ctSig,
    code: ctCode,
    link: "https://www.instagram.com/yaaasikkk/",
  },
  {
    role: "ЛОГІСТКА",
    firstName: "СОФІЯ",
    lastName: "МЕЛЕШКО",
    photo: lgPhoto,
    signature: lgSig,
    code: lgCode,
    link: "https://www.instagram.com/sophimsa/",
  },
  {
    role: "АЙТІВИЦЯ",
    firstName: "АННА",
    lastName: "ЯРЕМА",
    photo: itPhoto,
    signature: itSig,
    code: itCode,
    link: "https://www.instagram.com/yavverse___/",
  },
  {
    role: "ДИЗАЙНЕРКА",
    firstName: "МАРТА",
    lastName: "ЛЕСИШИН",
    photo: dsPhoto,
    signature: dsSig,
    code: dsCode,
    link: "https://t.me/твій_лінк",
  },
  {
    role: "ВІДПОВІДАЛЬНА ЗА ГРОМАДСЬКІ РЕСУРСИ",
    firstName: "ВЛАДА",
    lastName: "ДЕМИДЕНКО",
    photo: prPhoto,
    signature: prSig,
    code: prCode,
    link: "https://www.instagram.com/lesyyyshyn/",
  },
  {
    role: "ВІДПОВІДАЛЬНА ЗА ЛЮДСЬКІ РЕСУРСИ",
    firstName: "ІРИНА",
    lastName: "ГРАЧОВА",
    photo: hrPhoto,
    signature: hrSig,
    code: hrCode,
    link: "https://www.instagram.com/iraaagrachova/",
  },
];

export default function TeamSlider() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const prevCard = () => {
    setCurrentIndex((prev) => (prev === 0 ? teamData.length - 1 : prev - 1));
  };

  const nextCard = () => {
    setCurrentIndex((prev) => (prev === teamData.length - 1 ? 0 : prev + 1));
  };

  const currentMember = teamData[currentIndex];

  return (
    <div className="team-section-wrapper">
      {/* Заголовок секції */}
      <h2 className="team-main-title">
        ЛЮДИ, ЯКІ РОБЛЯТЬ ЦЕЙ ЗАХІД РЕАЛЬНІСТЮ
      </h2>
      {/* 🔥 НОВІ ДЕКОРАЦІЇ ФОНУ */}
      <img src={starFg} alt="Star Foreground" className="team-star-fg" />
      <img
        src={teamConfettiLeft}
        alt="Confetti"
        className="team-confetti-left"
      />
      <img
        src={teamConfettiRight}
        alt="Confetti"
        className="team-confetti-right"
      />
      <div className="team-slider-container">
        {/* Кнопка ЛІВОРУЧ */}
        <button className="team-arrow-btn left" onClick={prevCard}>
          <img src={arrowLeft} alt="Previous" />
        </button>

        {/* БІЛА КАРТКА-БЕЙДЖ */}
        <div className="team-badge-card">
          {/* Фіолетова зірка на фоні картки */}
          <img src={cardStar} alt="Star background" className="badge-bg-star" />

          {/* ЛІВА КОЛОНКА (Фото + Зірочки) */}
          <div className="badge-left">
            <img
              src={currentMember.photo}
              alt={currentMember.firstName}
              className="badge-photo"
            />

            <div className="badge-stars-row">
              {/* Наші розумні зірочки, що крутяться по-різному */}
              {[1, 2, 3, 4, 5].map((num, i) => {
                const speed = 4 + ((currentIndex * 2 + i * 3) % 6);
                const isReverse = (currentIndex + i) % 2 === 0;
                return (
                  <img
                    key={num}
                    src={starElement}
                    alt="star"
                    className="spinning-star"
                    style={{
                      animationDuration: `${speed}s`,
                      animationDirection: isReverse ? "reverse" : "normal",
                    }}
                  />
                );
              })}
            </div>
          </div>

          {/* ПРАВА КОЛОНКА (Текст + Автограф + Штрихкод) */}
          <div className="badge-right">
            <div className="badge-header-info">
              <span className="badge-role">{currentMember.role}</span>
              <h3 className="badge-name">
                {currentMember.firstName}
                <br />
                {currentMember.lastName}
              </h3>
            </div>

            <img
              src={currentMember.signature}
              alt="Signature"
              className="badge-signature"
            />

            {/* Штрихкод-посилання */}
            <a
              href={currentMember.link}
              target="_blank"
              rel="noopener noreferrer"
              className="badge-barcode-link"
            >
              <img
                src={currentMember.code}
                alt="Barcode"
                className="badge-barcode"
              />
            </a>
          </div>
        </div>

        {/* Кнопка ПРАВОРУЧ */}
        <button className="team-arrow-btn right" onClick={nextCard}>
          <img src={arrowRight} alt="Next" />
        </button>
      </div>
    </div>
  );
}
