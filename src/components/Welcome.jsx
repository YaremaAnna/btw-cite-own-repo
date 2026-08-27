/* eslint-disable no-unused-vars */
import React, { Suspense, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { useGLTF, Environment } from "@react-three/drei";

import confetti1 from "../assets/welcome/confetti-1.svg";
import confetti2 from "../assets/welcome/confetti-2.svg";
import confetti3 from "../assets/welcome/confetti-3.svg";
// Звичайну картинку disco_ball.png видаляємо з імпортів
import heroText from "../assets/welcome/hero-text.svg";
import ctStar from "../assets/welcome/ct-star.png";

// ==========================================
// Компонент для 3D Кулі
// ==========================================
function DiscoBall3D() {
  // Шлях до твого .glb файлу (повинен лежати в папці public)
  const { scene } = useGLTF("./assets/disco_ball.glb");
  const ballRef = useRef();

  // Анімація обертання кулі
  useFrame(() => {
    if (ballRef.current) {
      ballRef.current.rotation.y += 0.005; // Швидкість обертання (можеш змінити)
    }
  });

  return (
    <primitive
      ref={ballRef}
      object={scene}
      scale={0.1345} // Якщо куля завелика/замала, зміни масштаб (напр. 1.5 або 0.8)
      position={[0, 0, 0]}
      rotation={[0, 0, -0]}
    />
  );
}

export default function Welcome() {
  const confettis = [
    {
      id: 1,
      src: confetti1,
      left: "10%",
      delay: "-2s",
      duration: "18s",
      size: "w-1.5 md:w-2 xl:w-3",
    },
    {
      id: 2,
      src: confetti2,
      left: "80%",
      delay: "-14s",
      duration: "22s",
      size: "w-1 md:w-1.5 xl:w-2",
    },
    {
      id: 3,
      src: confetti3,
      left: "25%",
      delay: "-7s",
      duration: "15s",
      size: "w-2 md:w-3 xl:w-4",
      isFront: true,
    },
    {
      id: 4,
      src: confetti1,
      left: "60%",
      delay: "-21s",
      duration: "26s",
      size: "w-0.5 md:w-1 xl:w-1.5",
      isFront: true,
    },
    {
      id: 5,
      src: confetti2,
      left: "85%",
      delay: "-4s",
      duration: "20s",
      size: "w-1.5 md:w-2 xl:w-3",
    },
    {
      id: 6,
      src: confetti3,
      left: "40%",
      delay: "-17s",
      duration: "16s",
      size: "w-1 md:w-1.5 xl:w-2",
      isFront: true,
    },
    {
      id: 7,
      src: confetti1,
      left: "15%",
      delay: "-29s",
      duration: "24s",
      size: "w-2 md:w-3 xl:w-4",
    },
    {
      id: 8,
      src: confetti2,
      left: "55%",
      delay: "-11s",
      duration: "17s",
      size: "w-0.5 md:w-1 xl:w-1.5",
      isFront: true,
    },
    {
      id: 9,
      src: confetti3,
      left: "30%",
      delay: "-25s",
      duration: "21s",
      size: "w-1.5 md:w-2 xl:w-3",
    },
    {
      id: 10,
      src: confetti1,
      left: "70%",
      delay: "-9s",
      duration: "19s",
      size: "w-1 md:w-1.5 xl:w-2",
      isFront: true,
    },
    {
      id: 11,
      src: confetti2,
      left: "5%",
      delay: "-22s",
      duration: "25s",
      size: "w-1 md:w-1.5 xl:w-2",
    },
    {
      id: 12,
      src: confetti3,
      left: "8%",
      delay: "-5s",
      duration: "18s",
      size: "w-0.5 md:w-1 xl:w-1.5",
      isFront: true,
    },
    {
      id: 13,
      src: confetti1,
      left: "12%",
      delay: "-16s",
      duration: "28s",
      size: "w-1 md:w-1.5 xl:w-2",
    },
    {
      id: 14,
      src: confetti2,
      left: "2%",
      delay: "-31s",
      duration: "16s",
      size: "w-0.5 md:w-1 xl:w-1.5",
    },
    {
      id: 15,
      src: confetti3,
      left: "92%",
      delay: "-13s",
      duration: "23s",
      size: "w-2 md:w-3 xl:w-4",
    },
    {
      id: 16,
      src: confetti1,
      left: "88%",
      delay: "-27s",
      duration: "17s",
      size: "w-1.5 md:w-2 xl:w-3",
      isFront: true,
    },
    {
      id: 17,
      src: confetti2,
      left: "95%",
      delay: "-8s",
      duration: "27s",
      size: "w-2 md:w-3 xl:w-4",
    },
    {
      id: 18,
      src: confetti3,
      left: "90%",
      delay: "-19s",
      duration: "22s",
      size: "w-1.5 md:w-2 xl:w-3",
    },
    {
      id: 19,
      src: confetti1,
      left: "78%",
      delay: "-10s",
      duration: "20s",
      size: "w-1 md:w-1.5 xl:w-2",
    },
    {
      id: 20,
      src: confetti2,
      left: "82%",
      delay: "-24s",
      duration: "18s",
      size: "w-0.5 md:w-1 xl:w-1.5",
    },
    {
      id: 21,
      src: confetti3,
      left: "87%",
      delay: "-3s",
      duration: "25s",
      size: "w-2 md:w-3 xl:w-4",
      isFront: true,
    },
    {
      id: 22,
      src: confetti1,
      left: "94%",
      delay: "-18s",
      duration: "22s",
      size: "w-1.5 md:w-2 xl:w-3",
    },
    {
      id: 23,
      src: confetti2,
      left: "97%",
      delay: "-28s",
      duration: "19s",
      size: "w-1 md:w-1.5 xl:w-2",
    },
    {
      id: 24,
      src: confetti3,
      left: "76%",
      delay: "-15s",
      duration: "24s",
      size: "w-1.5 md:w-2 xl:w-3",
      isFront: true,
    },
  ];

  return (
    <section className="relative w-full min-h-screen bg-[#231435] flex flex-col items-center pb-[50px] overflow-hidden">
      {/* 1. ФОН (Еліпси з Фігми) */}
      <div className="absolute inset-0 w-full pointer-events-none z-0 overflow-hidden">
        <div className="absolute w-[600px] h-[1899px] -left-[223px] top-[462px] bg-[#4A0F9333] opacity-85 blur-[150px] rounded-[100%]"></div>
        <div className="absolute w-[400px] h-[1646px] right-[-100px] top-[50px] bg-[#4A0F93] opacity-10 blur-[150px] rounded-[100%]"></div>
      </div>

      {/* 2. ШАР ІЗ КОНФЕТІ (ЗАДНІЙ ПЛАН) */}
      <div className="absolute inset-0 w-full h-full pointer-events-none z-0 overflow-hidden">
        {confettis
          .filter((item) => !item.isFront)
          .map((item) => (
            <img
              key={item.id}
              src={item.src}
              alt="confetti back"
              className={`absolute top-0 animate-confetti ${item.size}`}
              style={{
                left: item.left,
                animationDelay: item.delay,
                animationDuration: item.duration,
              }}
            />
          ))}
      </div>

      {/* 3. HERO СЕКЦІЯ */}
      {/* Змінено mt-[10vh] на mt-[10px], щоб підняти секцію на ~90px */}
      <div className="relative w-full max-w-[1200px] flex justify-center mt-[10px] pointer-events-none z-10">
        <div className="relative w-[95vw] sm:w-[85vw] md:w-[70vw] lg:w-[900px] xl:w-[1200px]">
          {/* Фіолетове світіння */}
          <div className="absolute top-[51%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-[73%] aspect-square bg-[#4D0AA1] rounded-full blur-[50px] md:blur-[100px] opacity-100 -z-10"></div>

          {/* 3D КУЛЯ */}
          <div className="w-full aspect-square relative z-0 pointer-events-auto">
            <Canvas camera={{ position: [0, 0, 5], fov: 45 }}>
              <ambientLight intensity={1.5} />
              <directionalLight position={[10, 10, 10]} intensity={2} />
              {/* Environment додає реалістичні бліки на 3D моделі */}
              <Environment preset="city" />
              <Suspense fallback={null}>
                <DiscoBall3D />
              </Suspense>
            </Canvas>
          </div>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[150%] h-[70%] bg-[#1a082b]/60 blur-[30px] rounded-full -z-10"></div>

          {/* Текст поверх кулі */}
          <div className="absolute top-[62%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-[87%] pointer-events-none z-20">
            <img
              src={heroText}
              alt="BEST Training Week"
              className="w-full h-auto"
            />
          </div>

          {/* КНОПКА "ПРИЄДНАТИСЬ" */}
          <div className="absolute top-[70%] left-1/2 -translate-x-1/2 pointer-events-auto z-30">
            <a
              href="#нема посилання"
              className="flex items-center justify-center bg-[#490A97] !text-white no-underline uppercase rounded-[30px] w-[240px] h-[55px] sm:w-[280px] sm:h-[65px] md:w-[340px] md:h-[75px] lg:w-[462px] lg:h-[93px] text-[20px] sm:text-[24px] md:text-[30px] lg:text-[39px] font-black transition-all duration-300 ease-out shadow-[0_0_30px_rgba(73,10,151,0.6)] hover:shadow-[0_0_50px_rgba(73,10,151,1)] hover:scale-105 hover:-translate-y-1 hover:bg-[#5C10BE]"
              style={{
                fontFamily: "'Rubik One', sans-serif",
                color: "white",
                textDecoration: "none",
              }}
            >
              ПРИЄДНАТИСЬ
            </a>
          </div>
        </div>
      </div>

      {/* ========================================================= */}
      {/* 🛠️ ТЕКСТОВІ БЛОКИ */}
      {/* ========================================================= */}
      <div className="relative z-30 w-full max-w-[1200px] mx-auto px-4 lg:px-[40px] pt-[100px] pb-[200px] lg:pb-[300px] pointer-events-auto">
        <div className="flex flex-row justify-between items-start w-full gap-[40px] sm:gap-[5%] lg:gap-[40px]">
          {/* === БЛОК 1: ЩО ТАКЕ BTW === */}
          <div className="w-[45%] lg:w-[45%] relative">
            <img
              id="about"
              src={ctStar}
              alt="Star Background"
              className="absolute top-0 lg:top-[0px] left-[10%] sm:left-[0%] lg:left-[0px] w-[80%] sm:w-[110%] lg:w-[450px] h-auto object-contain opacity-100 -z-10 pointer-events-none"
            />
            <h2
              className="relative pt-[25%] sm:pt-[20%] lg:pt-0 lg:top-[140px] pl-[10%] sm:pl-[0%] lg:pl-0 left-[23%] tracking-[2px] lg:tracking-[2px] uppercase font-normal text-[clamp(12px,2.5vw,46px)] lg:text-[46px] leading-tight mb-[10px] lg:mb-[57px]"
              style={{
                fontFamily: "'Rubik One', sans-serif",
                color: "#B89FD9",
              }}
            >
              ЩО ТАКЕ BTW?
            </h2>
            <p
              className="relative pt-[5%] sm:pt-[2%] lg:pt-0 lg:top-[80px] pl-[15%] sm:pl-[20%] lg:pl-0 left-[33%] text-[clamp(10px,1.5vw,22px)] lg:text-[22px] leading-[1.6] w-[80%]"
              style={{ fontFamily: "'Rubik', sans-serif", color: "#FFFFFF" }}
            >
              <strong className="font-bold">BEST Training Week</strong> – це 5
              днів безкоштовних тренінгів та воркшопів для студентів, від
              відомих експертів, крутих спікерів і топових компаній. Це місце,
              де ти можеш не просто послухати лекції, а й вийти за межі
              університетської програми,{" "}
              <strong className="font-bold">отримати крутий досвід</strong> та
              знайти свій шлях вперед.
            </p>
          </div>

          {/* === БЛОК 2: НАША ЦІЛЬ === */}
          <div className="w-[45%] lg:w-[45%] relative lg:mt-0">
            <img
              src={ctStar}
              alt="Star Background"
              className="absolute top-[20px] lg:top-[20px] left-[0px] lg:left-[0px] w-[80%] sm:w-[80%] lg:w-[450px] h-auto object-contain opacity-100 -z-10 pointer-events-none"
            />
            <h2
              className="relative pt-[27%] sm:pt-[0%] lg:pt-0 lg:top-[140px] pl-[5%] lg:pl-0 left-[7%] uppercase font-normal text-[clamp(12px,2.5vw,46px)] lg:text-[46px] leading-tight mb-[0px]"
              style={{
                fontFamily: "'Rubik One', sans-serif",
                color: "#B89FD9",
              }}
            >
              НАША ЦІЛЬ
            </h2>
            <p
              className="relative pt-[0%] sm:pt-[2%] lg:pt-0 lg:top-[80px] pl-[10%] lg:pl-0 left-[20%] text-[clamp(10px,1.5vw,22px)] lg:text-[22px] leading-[1.6] w-[80%]"
              style={{ fontFamily: "'Rubik', sans-serif", color: "#FFFFFF" }}
            >
              Ми хочемо створити{" "}
              <strong className="font-bold">відкритий простір</strong>, де кожен
              студент може дізнатися щось нове, поділитися досвідом, зустріти
              однодумців і <strong className="font-bold">надихнутися на</strong>{" "}
              втілення нових досягнень.
            </p>
          </div>
        </div>
      </div>

      {/* 5. ШАР ІЗ КОНФЕТІ (ПЕРЕДНІЙ ПЛАН) */}
      <div className="absolute inset-0 w-full h-full pointer-events-none z-40 overflow-hidden">
        {confettis
          .filter((item) => item.isFront)
          .map((item) => (
            <img
              key={item.id}
              src={item.src}
              alt="confetti front"
              className={`absolute top-0 animate-confetti ${item.size}`}
              style={{
                left: item.left,
                animationDelay: item.delay,
                animationDuration: item.duration,
              }}
            />
          ))}
      </div>
    </section>
  );
}
