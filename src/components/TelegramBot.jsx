/* eslint-disable no-undef */
import { useState } from "react";
import "./TelegramBot.css";
import botRays from "../assets/telegram-bot/bot-rays.png";
import bulbImg from "../assets/telegram-bot/bulb.png";
import botStars from "../assets/telegram-bot/bot-stars.svg";
import phoneMockup from "../assets/telegram-bot/phone-mockup.png";
import speechBubble from "../assets/telegram-bot/speech-bubble.svg";
// 🎊 Конфеті
import confetti1 from "../assets/welcome/confetti-1.svg";
import confetti2 from "../assets/welcome/confetti-2.svg";
import confetti3 from "../assets/welcome/confetti-3.svg";

// 📺 Телевізор, Скло, Пульт та Кнопка
import tvBody from "../assets/telegram-bot/tv-body.png";
import tvGlass from "../assets/telegram-bot/tv-glass.png";
import remoteBody from "../assets/telegram-bot/remote-body.png";
import tapButton from "../assets/telegram-bot/remote-btn.svg";

// 👥 6 Спікерів
import speaker1 from "../assets/telegram-bot/speaker-1.png";
import speaker2 from "../assets/telegram-bot/speaker-2.png";
import speaker3 from "../assets/telegram-bot/speaker-3.png";
import speaker4 from "../assets/telegram-bot/speaker-4.png";
import speaker5 from "../assets/telegram-bot/speaker-5.png";
import speaker6 from "../assets/telegram-bot/speaker-6.png";

// 🎁 Блок Благодійності
import charityBg from "../assets/telegram-bot/charity-bg.png";
import charityDiscoBall from "../assets/telegram-bot/charity-disco-ball.png";
import charityRingText from "../assets/telegram-bot/charity-ring-text.svg";

export default function TelegramBot() {
  const [currentSpeaker, setCurrentSpeaker] = useState(0);

  const speakersData = [
    { id: 1, image: speaker1, name: "ДАНИЛО ПОВАР", topic: "Шлях до успіху" },
    { id: 2, image: speaker2, name: "ІМ'Я СПІКЕРА 2", topic: "Тема виступу 2" },
    { id: 3, image: speaker3, name: "ІМ'Я СПІКЕРА 3", topic: "Тема виступу 3" },
    { id: 4, image: speaker4, name: "ІМ'Я СПІКЕРА 4", topic: "Тема виступу 4" },
    { id: 5, image: speaker5, name: "ІМ'Я СПІКЕРА 5", topic: "Тема виступу 5" },
    { id: 6, image: speaker6, name: "ІМ'Я СПІКЕРА 6", topic: "Тема виступу 6" },
  ];

  const handleNextSpeaker = () => {
    setCurrentSpeaker((prev) => (prev + 1) % speakersData.length);
  };

  const leftConfettis = [
    {
      id: 1,
      src: confetti1,
      left: "5%",
      delay: "0s",
      duration: "10s",
      width: "55px",
    },
    {
      id: 2,
      src: confetti2,
      left: "40%",
      delay: "-4s",
      duration: "12s",
      width: "75px",
    },
    {
      id: 3,
      src: confetti3,
      left: "80%",
      delay: "-7s",
      duration: "14s",
      width: "45px",
    },
  ];

  const rightConfettis = [
    {
      id: 4,
      src: confetti3,
      left: "10%",
      delay: "-2s",
      duration: "13s",
      width: "60px",
    },
    {
      id: 5,
      src: confetti1,
      left: "45%",
      delay: "-6s",
      duration: "11s",
      width: "85px",
    },
    {
      id: 6,
      src: confetti2,
      left: "75%",
      delay: "-9s",
      duration: "15s",
      width: "50px",
    },
    {
      id: 7,
      src: confetti1,
      left: "95%",
      delay: "-1s",
      duration: "12s",
      width: "70px",
    },
  ];

  return (
    <section className="telegram-bot-section">
      {/* ФОН */}
      <div className="absolute top-[35%] left-[-10%] w-[50vw] h-[50vw] bg-[#4D0AA1] blur-[150px] opacity-40 rounded-full pointer-events-none z-0"></div>
      <div className="absolute bottom-[60%] right-[-10%] w-[70vw] h-[40vw] bg-[#311258] blur-[200px] opacity-70 rounded-full pointer-events-none z-0"></div>
      <img
        src={botRays}
        alt="Background Rays"
        className="absolute top-[30%] left-[0%] w-[70%] h-auto object-cover opacity-80 pointer-events-none z-0"
      />

      {/* КОНФЕТІ */}
      <div className="confetti-zone confetti-zone-left">
        {leftConfettis.map((item) => (
          <img
            key={item.id}
            src={item.src}
            alt="confetti"
            className="falling-confetti-piece"
            style={{
              left: item.left,
              width: item.width,
              animationDelay: item.delay,
              animationDuration: item.duration,
            }}
          />
        ))}
      </div>
      <div className="confetti-zone confetti-zone-right">
        {rightConfettis.map((item) => (
          <img
            key={item.id}
            src={item.src}
            alt="confetti"
            className="falling-confetti-piece"
            style={{
              left: item.left,
              width: item.width,
              animationDelay: item.delay,
              animationDuration: item.duration,
            }}
          />
        ))}
      </div>

      <div className="telegram-bot-title-wrapper">
        <h2 className="telegram-bot-title">
          Telegram-бот <br /> BTW
        </h2>
      </div>

      <div className="telegram-bot-content">
        {/* === ЛІВА ЧАСТИНА (Текст повернуто!) === */}
        <div className="telegram-bot-left">
          <div className="telegram-bot-bubble">
            <img
              src={speechBubble}
              alt="Speech Bubble"
              className="w-full h-auto drop-shadow-2xl"
            />
          </div>
        </div>

        {/* === ПРАВА ЧАСТИНА (Телефон) === */}
        <div className="telegram-bot-right">
          <div className="telegram-bot-stars">
            <img src={botStars} alt="Stars" className="w-full h-auto" />
          </div>

          <div className="telegram-bot-phone relative">
            {/* 1. Картинка телефону */}
            <img
              src={phoneMockup}
              alt="Phone Mockup"
              className="w-full h-auto relative z-10 drop-shadow-[0_15px_30px_rgba(0,0,0,0.4)]"
            />

            {/* 2. Кнопка-лампочка (Світло тепер всередині неї!) */}
            <a
              href="https://web.telegram.org/k/#@btw15_bot"
              target="_blank"
              rel="noopener noreferrer"
              className="bot-bulb-link z-30"
            >
              {/* Пульсуюче світло (тепер воно автоматично в центрі лампочки) */}
              <div className="bot-bulb-glow"></div>

              {/* Сама лампочка */}
              <img
                src={bulbImg}
                alt="Clickable Bulb"
                className="w-full h-auto relative z-20 bot-bulb-img"
              />
            </a>
          </div>
        </div>
      </div>

      {/* ==================================================== */}
      {/* 📺 ТЕЛЕВІЗОР ТА ПУЛЬТ                                */}
      {/* ==================================================== */}
      <div className="tv-section-wrapper">
        <div id="speakers" className="tv-container">
          <div className="tv-screen-content">
            <img
              src={speakersData[currentSpeaker].image}
              alt={speakersData[currentSpeaker].name}
              className="tv-speaker-image"
            />
            <div className="tv-speaker-info">
              <h3 className="tv-speaker-name">
                {speakersData[currentSpeaker].name}
              </h3>
              <p className="tv-speaker-topic">
                {speakersData[currentSpeaker].topic}
              </p>
            </div>
          </div>
          <img src={tvGlass} alt="TV Glass" className="tv-glass-overlay" />
          <img src={tvBody} alt="TV Body" className="tv-body-image" />

          <div className="tv-remote-wrapper">
            <img src={remoteBody} alt="TV Remote" className="tv-remote-image" />
            <button onClick={handleNextSpeaker} className="tv-tap-button">
              <img src={tapButton} alt="TAP" className="tv-tap-icon" />
            </button>
          </div>
        </div>
      </div>

      {/* ==================================================== */}
      {/* 🎁 БЛОК: РОЗІГРАШІ ТА БЛАГОДІЙНІСТЬ                  */}
      {/* ==================================================== */}
      <div className="charity-section-wrapper">
        <img
          src={charityBg}
          alt="Charity Background"
          className="charity-card-bg"
        />

        <div className="charity-card">
          <div className="charity-text-side">
            {/* Конфеті прикріплені до тексту */}
            <img
              src={confetti1}
              alt="c"
              className="confetti-1"
              style={{
                position: "absolute",
                left: "-90px",
                top: "0px",
                width: "50px",
                zIndex: 5,
                pointerEvents: "none",
              }}
            />
            <img
              src={confetti2}
              alt="c"
              className="confetti-2"
              style={{
                position: "absolute",
                left: "-40px",
                top: "-20px",
                width: "45px",
                zIndex: 5,
                transform: "rotate(2deg)",
                pointerEvents: "none",
                filter: "blur(1px)",
              }}
            />
            <img
              src={confetti3}
              alt="c"
              className="confetti-3"
              style={{
                position: "absolute",
                left: "-60px",
                top: "50px",
                width: "50px",
                zIndex: 5,
                pointerEvents: "none",
                filter: "blur(2px)",
              }}
            />

            <h2 className="charity-title">
              РОЗІГРАШІ <br /> ТА <br /> БЛАГОДІЙНІСТЬ
            </h2>

            {/* Перший абзац */}
            <p className="charity-text">
              <span className="font-bold">Навчання</span> – це чудово, але ми
              підготували для вас ще більше! На BTW ви будете навчатися, брати
              участь у вікторинах та випробовувати свої розумові здібності.
            </p>

            {/* Другий абзац */}
            <p className="charity-text charity-text-highlight charity-margin-top">
              Також не забуваємо, завдяки кому ми маємо змогу проводити такі
              заходи. <br />
              Зараз відкритий збір на – долучайся донатом!
            </p>
          </div>

          <div className="charity-image-side">
            <a
              href="ПОСИЛАННЯ_НА_БАНКУ"
              target="_blank"
              rel="noopener noreferrer"
              className="charity-ball-container charity-ball-link"
            >
              <img
                src={charityDiscoBall}
                alt="Disco Ball"
                className="charity-disco-ball"
              />
              <img
                src={charityRingText}
                alt="Rotating Text"
                className="charity-ring-text"
              />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
