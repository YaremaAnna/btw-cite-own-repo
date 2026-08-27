import tornPaper from "../assets/why-visit/torn-paper.png";
import crumpledBg from "../assets/why-visit/crumpled-bg.jpg";
// Конфеті
import confetti1 from "../assets/welcome/confetti-1.svg";
import confetti2 from "../assets/welcome/confetti-2.svg";
import confetti3 from "../assets/welcome/confetti-3.svg";

// === ТВОЇ SVG ===
import titleGroup from "../assets/why-visit/title-group.svg";
import block1 from "../assets/why-visit/block-1.svg";
import block2 from "../assets/why-visit/block-2.svg";
import block3 from "../assets/why-visit/block-3.svg";
import block4 from "../assets/why-visit/block-4.svg";
import block5 from "../assets/why-visit/block-5.svg";

// === СТРІЧКА ===
import marqueeLine from "../assets/why-visit/marquee-line.svg";
import marqueeStar from "../assets/why-visit/marquee-star.svg";

export default function WhyVisit() {
  const confettis = [
    {
      id: 1,
      src: confetti1,
      left: "5%",
      delay: "-2s",
      duration: "18s",
      size: "w-1.5 md:w-2 xl:w-3",
    },
    {
      id: 2,
      src: confetti3,
      left: "12%",
      delay: "-7s",
      duration: "15s",
      size: "w-2 md:w-3 xl:w-4",
    },
    {
      id: 3,
      src: confetti2,
      left: "8%",
      delay: "-4s",
      duration: "20s",
      size: "w-1.5 md:w-2 xl:w-3",
    },
    {
      id: 4,
      src: confetti2,
      left: "88%",
      delay: "-14s",
      duration: "22s",
      size: "w-1 md:w-1.5 xl:w-2",
    },
    {
      id: 5,
      src: confetti3,
      left: "95%",
      delay: "-17s",
      duration: "16s",
      size: "w-1 md:w-1.5 xl:w-2",
    },
    {
      id: 6,
      src: confetti1,
      left: "85%",
      delay: "-21s",
      duration: "26s",
      size: "w-0.5 md:w-1 xl:w-1.5",
    },
    {
      id: 7,
      src: confetti2,
      left: "20%",
      delay: "-11s",
      duration: "25s",
      size: "w-1 md:w-1.5 xl:w-2",
    },
    {
      id: 8,
      src: confetti1,
      left: "80%",
      delay: "-25s",
      duration: "21s",
      size: "w-1.5 md:w-2 xl:w-3",
    },
  ];

  return (
    <section className="relative w-full z-50 flex flex-col mt-[-100px]">
      {/* === РВАНИЙ ПАПІР === */}
      <div className="relative w-full z-[20] pointer-events-none">
        <img src={tornPaper} alt="Torn Paper" className="w-full h-auto block" />
      </div>

      {/* === ЗАГОЛОВОК === */}
      <div className="absolute top-[15vw] left-1/2 -translate-x-1/2 z-[40] w-full flex justify-center pointer-events-none">
        <img
          src={titleGroup}
          alt="Чому варто відвідати"
          className="w-[100%] md:w-[60%] lg:w-[45vw] max-w-[1000px] h-auto object-contain"
        />
      </div>

      {/* === М'ЯТИЙ ФОН + СВІТІННЯ === */}
      {/* 🛠️ ФІКС 1: Прибрали overflow-hidden та minHeight: 1550px. Тепер блок компактний і не відрізає контент! */}
      <div
        className="relative w-full z-[10] flex flex-col bg-[#160926]"
        style={{ marginTop: "-5vw" }}
      >
        {/* 🛠️ ФІКС 2: Сховали розмиті плями в окремий шар з overflow-hidden, щоб вони не робили скрол */}
        <div className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none z-0">
          <div
            className="absolute inset-0 w-full h-full opacity-150"
            style={{
              backgroundImage: `url(${crumpledBg})`,
              backgroundSize: "cover",
              backgroundPosition: "top center",
            }}
          ></div>
          <div className="absolute top-[5%] left-[-60%] w-[80vw] lg:w-[40vw] h-[1000px] bg-[#311258] rounded-[100%] blur-[250px] lg:blur-[90px] opacity-100 mix-blend-screen rotate-[50deg]"></div>
          <div className="absolute top-[5%] right-[-90%] w-[2000px] lg:w-[40vw] h-[700px] bg-[#311258] rounded-[0%] blur-[300px] lg:blur-[90px] opacity-100 mix-blend-screen rotate-[-45deg]"></div>

          {/* Конфеті */}
          {confettis.map((item) => (
            <img
              key={item.id}
              src={item.src}
              alt="confetti"
              className={`absolute top-0 animate-confetti ${item.size}`}
              style={{
                left: item.left,
                animationDelay: item.delay,
                animationDuration: item.duration,
              }}
            />
          ))}
        </div>

        {/* ==================================================== */}
        {/* 🛠️ ІДЕАЛЬНИЙ КОНТЕЙНЕР ДЛЯ ТВОЇХ БЛОКІВ ============ */}
        {/* ==================================================== */}
        {/* 🛠️ ФІКС 3: Трохи зменшили верхній відступ (mt), щоб зробити блок ще компактнішим */}
        <div className="relative w-full max-w-[1500px] mx-auto z-[30] mt-[100px] lg:mt-[150px] flex flex-col items-center gap-[40px] lg:gap-[60px] px-4 sm:px-8">
          <div className="w-full sm:w-[85%] md:w-[75%] lg:w-[65%] max-w-[850px] flex self-end">
            <img
              src={block1}
              alt="Інсайти від професіоналів"
              className="w-full h-auto drop-shadow-lg"
            />
          </div>
          <div className="w-full sm:w-[85%] md:w-[75%] lg:w-[80%] max-w-[1050px] flex justify-center self-start lg:ml-[5%]">
            <img
              src={block2}
              alt="Актуальність"
              className="w-full h-auto drop-shadow-lg"
            />
          </div>
          <div className="w-full sm:w-[85%] md:w-[75%] lg:w-[60%] max-w-[700px] flex justify-center self-end lg:mr-[5%]">
            <img
              src={block3}
              alt="Нетворкінг"
              className="w-full h-auto drop-shadow-lg"
            />
          </div>
          <div className="w-full sm:w-[85%] md:w-[75%] lg:w-[65%] max-w-[800px] flex justify-center self-start lg:ml-[8%]">
            <img
              src={block4}
              alt="Натхнення"
              className="w-full h-auto drop-shadow-lg"
            />
          </div>
          <div className="w-full sm:w-[85%] md:w-[75%] lg:w-[85%] max-w-[1100px] flex justify-center self-end">
            <img
              src={block5}
              alt="Доступність"
              className="w-full h-auto drop-shadow-lg"
            />
          </div>
        </div>

        {/* ==================================================== */}
        {/* === БІЖУЧА СТРІЧКА З ІДЕАЛЬНИМ ПЕРЕХОДОМ =========== */}
        {/* ==================================================== */}
        <div className="relative w-full z-40 mt-[50px]">
          {/* 🛠️ ФІКС 4: Зірочка лежить ЗОВНІ контейнера стрічок, тому НІКОЛИ не обріжеться! */}
          <img
            src={marqueeStar}
            alt="Purple Star"
            className="absolute z-50 w-[25%] right-[5%] sm:right-[15%] md:right-[20%] xl:right-[30%] top-[57%] -translate-y-1/2 pointer-events-none"
          />

          {/* Контейнер для самих стрічок (ховає горизонтальний скрол) */}
          <div className="relative w-full flex flex-col justify-center items-center pt-[150px] pb-[100px] overflow-hidden">
            {/* 🌑 ІДЕАЛЬНИЙ ГРАДІЄНТНИЙ ФОН */}
            {/* 🌑 ІДЕАЛЬНИЙ ГРАДІЄНТНИЙ ФОН (з плавним переходом у наступну секцію) */}
            <div className="absolute inset-0 w-full h-full bg-gradient-to-b from-transparent via-[#0e0417] to-[#160926] z-[-1]"></div>
            {/* Рядок 1 */}
            <div className="flex w-max my-marquee">
              <img
                src={marqueeLine}
                alt="marquee"
                className="h-[40px] md:h-[60px] lg:h-[80px] w-auto max-w-none shrink-0"
              />
              <img
                src={marqueeLine}
                alt="marquee"
                className="h-[40px] md:h-[60px] lg:h-[80px] w-auto max-w-none shrink-0"
              />
              <img
                src={marqueeLine}
                alt="marquee"
                className="h-[40px] md:h-[60px] lg:h-[80px] w-auto max-w-none shrink-0"
              />
              <img
                src={marqueeLine}
                alt="marquee"
                className="h-[40px] md:h-[60px] lg:h-[80px] w-auto max-w-none shrink-0"
              />
            </div>

            {/* Рядок 2 (Біжить в інший бік) */}
            <div className="flex w-max my-marquee-reverse mt-[5px] lg:mt-[10px]">
              <img
                src={marqueeLine}
                alt="marquee"
                className="h-[40px] md:h-[60px] lg:h-[80px] w-auto max-w-none shrink-0"
              />
              <img
                src={marqueeLine}
                alt="marquee"
                className="h-[40px] md:h-[60px] lg:h-[80px] w-auto max-w-none shrink-0"
              />
              <img
                src={marqueeLine}
                alt="marquee"
                className="h-[40px] md:h-[60px] lg:h-[80px] w-auto max-w-none shrink-0"
              />
              <img
                src={marqueeLine}
                alt="marquee"
                className="h-[40px] md:h-[60px] lg:h-[80px] w-auto max-w-none shrink-0"
              />
            </div>

            {/* Рядок 3 */}
            <div className="flex w-max my-marquee1 mt-[5px] lg:mt-[10px]">
              <img
                src={marqueeLine}
                alt="marquee"
                className="h-[40px] md:h-[60px] lg:h-[80px] w-auto max-w-none shrink-0"
              />
              <img
                src={marqueeLine}
                alt="marquee"
                className="h-[40px] md:h-[60px] lg:h-[80px] w-auto max-w-none shrink-0"
              />
              <img
                src={marqueeLine}
                alt="marquee"
                className="h-[40px] md:h-[60px] lg:h-[80px] w-auto max-w-none shrink-0"
              />
              <img
                src={marqueeLine}
                alt="marquee"
                className="h-[40px] md:h-[60px] lg:h-[80px] w-auto max-w-none shrink-0"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
