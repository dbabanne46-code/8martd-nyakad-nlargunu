import { useState, useEffect } from "react";
import FloatingFlowers from "./components/FloatingFlowers";
import Sparkles from "./components/Sparkles";

const poems = [
  {
    title: "Sevgili Annem",
    lines: [
      "Ellerinin sıcaklığı güneşten öte,",
      "Sesinin tınısı en tatlı nağme.",
      "Her adımında bir bahar açılır,",
      "Dünya seninle daha güzel, daha renkli.",
    ],
  },
  {
    title: "Kadının Gücü",
    lines: [
      "Bir kadının kalbi okyanus kadar derin,",
      "Sevgisi dağlar kadar sağlam, yerinden sökülmez.",
      "Her zorluğun ardında bir gülümseme saklı,",
      "Çünkü o hayatın ta kendisi — sonsuz ve değerli.",
    ],
  },
  {
    title: "8 Mart'ta",
    lines: [
      "Bugün çiçekler sana açılsın,",
      "Yıldızlar sevinçten parlasın.",
      "Sen ki bu dünyanın en güzel hediyesisin,",
      "Her gün, her an sevilmeyi hak ediyorsun.",
    ],
  },
];

const messages = [
  { icon: "💖", text: "Sevgin hayatımın en büyük armağanı" },
  { icon: "🌹", text: "Her gün 8 Mart olsa seni kutlardım" },
  { icon: "✨", text: "Sen her kadının en güzel örneği" },
  { icon: "🦋", text: "Varlığın dünyayı aydınlatıyor" },
  { icon: "🌙", text: "Geceleri parlayan en parlak yıldızım" },
  { icon: "🎀", text: "Seninle her şey daha anlamlı" },
];

interface Confetti {
  id: number;
  left: number;
  color: string;
  delay: number;
  duration: number;
}

export default function App() {
  const [poemIndex, setPoemIndex] = useState(0);
  const [showMessage, setShowMessage] = useState(false);
  const [confetti, setConfetti] = useState<Confetti[]>([]);
  const [heartClicks, setHeartClicks] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => setShowMessage(true), 800);
    return () => clearTimeout(timer);
  }, []);

  const launchConfetti = () => {
    const pieces: Confetti[] = Array.from({ length: 60 }, (_, i) => ({
      id: Date.now() + i,
      left: Math.random() * 100,
      color: ["#ff69b4", "#ff1493", "#ffd700", "#ff85c2", "#ff4da6", "#ffb6c1", "#c0392b", "#f39c12"][
        Math.floor(Math.random() * 8)
      ],
      delay: Math.random() * 0.5,
      duration: 2 + Math.random() * 2,
    }));
    setConfetti(pieces);
    setTimeout(() => setConfetti([]), 4000);
  };

  const handleHeartClick = () => {
    setHeartClicks((c) => c + 1);
    launchConfetti();
  };

  const nextPoem = () => setPoemIndex((prev) => (prev + 1) % poems.length);
  const prevPoem = () => setPoemIndex((prev) => (prev - 1 + poems.length) % poems.length);

  const poem = poems[poemIndex];

  return (
    <div
      className="min-h-screen relative overflow-hidden"
      style={{
        background:
          "linear-gradient(135deg, #fff0f6 0%, #ffe4f0 25%, #ffd6e7 50%, #ffe4f0 75%, #fff0f6 100%)",
      }}
    >
      {/* Background decorations */}
      <FloatingFlowers />
      <Sparkles />

      {/* Confetti */}
      {confetti.map((c) => (
        <div
          key={c.id}
          className="confetti-piece"
          style={{
            left: `${c.left}%`,
            backgroundColor: c.color,
            borderRadius: Math.random() > 0.5 ? "50%" : "0",
            animationDelay: `${c.delay}s`,
            animationDuration: `${c.duration}s`,
          }}
        />
      ))}

      {/* Main content */}
      <div className="relative z-10 min-h-screen flex flex-col items-center justify-start px-4 py-8">

        {/* Header ribbon */}
        <div
          className="ribbon w-full max-w-3xl text-center py-4 px-8 rounded-2xl mb-6"
          style={{
            background: "linear-gradient(90deg, #ff1493, #ff69b4, #ff1493)",
            boxShadow: "0 8px 32px rgba(255,20,147,0.4)",
          }}
        >
          <p className="text-white font-bold text-sm tracking-widest uppercase"
            style={{ fontFamily: "'Lato', sans-serif", letterSpacing: "4px" }}>
            ✦ 8 Mart Dünya Kadınlar Günü ✦
          </p>
        </div>

        {/* Big title */}
        <div className="text-center mb-6 fade-in-up">
          <h1
            className="shimmer-text text-5xl md:text-7xl font-bold mb-3"
            style={{ fontFamily: "'Dancing Script', cursive" }}
          >
            Sevgili Annem
          </h1>
          <div className="flex justify-center gap-2 text-3xl">
            🌸🌹🌷🌺🪷
          </div>
        </div>

        {/* Main card */}
        {showMessage && (
          <div
            className="glow-pulse fade-in-up-delay-1 w-full max-w-2xl rounded-3xl p-8 mb-6 text-center"
            style={{
              background: "rgba(255, 255, 255, 0.85)",
              backdropFilter: "blur(16px)",
              border: "2px solid rgba(255,105,180,0.3)",
            }}
          >
            <div className="text-5xl mb-4 rotate-float inline-block">💐</div>
            <p
              className="text-2xl md:text-3xl font-bold mb-3"
              style={{
                fontFamily: "'Dancing Script', cursive",
                color: "#c0166b",
              }}
            >
              Bu özel günde seni kutluyorum!
            </p>
            <p
              className="text-gray-600 text-base md:text-lg leading-relaxed"
              style={{ fontFamily: "'Lato', sans-serif" }}
            >
              Dünyada var olan en güzel çiçek sensin annem. Sevgin, sabrın ve sıcaklığınla
              hayatımı anlam dolu kılıyorsun. Bugün ve her gün sevilmeyi hak ediyorsun. 
              <span className="text-pink-500 font-semibold"> Kadınlar Günün kutlu olsun! 🌹</span>
            </p>
          </div>
        )}

        {/* Poem card */}
        <div
          className="card-hover fade-in-up-delay-2 w-full max-w-2xl rounded-3xl p-8 mb-6"
          style={{
            background: "linear-gradient(135deg, rgba(255,255,255,0.9) 0%, rgba(255,230,245,0.9) 100%)",
            backdropFilter: "blur(12px)",
            border: "2px solid rgba(255,105,180,0.25)",
          }}
        >
          <div className="text-center mb-4">
            <span className="text-3xl">📜</span>
            <h2
              className="text-2xl font-bold mt-2"
              style={{ fontFamily: "'Dancing Script', cursive", color: "#d63384" }}
            >
              {poem.title}
            </h2>
          </div>
          <div className="space-y-3 text-center mb-6">
            {poem.lines.map((line, i) => (
              <p
                key={i}
                className="text-gray-700 text-lg italic"
                style={{ fontFamily: "'Dancing Script', cursive", fontSize: "1.2rem" }}
              >
                {line}
              </p>
            ))}
          </div>

          {/* Poem navigation */}
          <div className="flex justify-center items-center gap-4">
            <button
              onClick={prevPoem}
              className="w-10 h-10 rounded-full flex items-center justify-center text-white font-bold transition-all hover:scale-110"
              style={{ background: "linear-gradient(135deg, #ff69b4, #ff1493)" }}
            >
              ‹
            </button>
            <div className="flex gap-2">
              {poems.map((_, i) => (
                <div
                  key={i}
                  onClick={() => setPoemIndex(i)}
                  className="w-2.5 h-2.5 rounded-full cursor-pointer transition-all"
                  style={{
                    background: i === poemIndex ? "#ff1493" : "#ffb6c1",
                    transform: i === poemIndex ? "scale(1.4)" : "scale(1)",
                  }}
                />
              ))}
            </div>
            <button
              onClick={nextPoem}
              className="w-10 h-10 rounded-full flex items-center justify-center text-white font-bold transition-all hover:scale-110"
              style={{ background: "linear-gradient(135deg, #ff69b4, #ff1493)" }}
            >
              ›
            </button>
          </div>
        </div>

        {/* Messages grid */}
        <div className="w-full max-w-2xl grid grid-cols-2 md:grid-cols-3 gap-3 mb-6 fade-in-up-delay-3">
          {messages.map((msg, i) => (
            <div
              key={i}
              className="card-hover rounded-2xl p-4 text-center"
              style={{
                background: "rgba(255, 255, 255, 0.8)",
                border: "1.5px solid rgba(255,105,180,0.2)",
                backdropFilter: "blur(8px)",
              }}
            >
              <div className="text-3xl mb-2">{msg.icon}</div>
              <p className="text-xs md:text-sm text-pink-700 font-medium leading-snug">
                {msg.text}
              </p>
            </div>
          ))}
        </div>

        {/* Heart button */}
        <div className="fade-in-up-delay-4 text-center mb-8">
          <button
            onClick={handleHeartClick}
            className="heartbeat text-7xl cursor-pointer hover:scale-125 transition-transform inline-block"
            title="Tıkla!"
            style={{ background: "none", border: "none" }}
          >
            💗
          </button>
          {heartClicks > 0 && (
            <p
              className="text-pink-500 font-bold mt-2 bounce-in"
              style={{ fontFamily: "'Dancing Script', cursive", fontSize: "1.3rem" }}
            >
              {heartClicks === 1 && "Seni seviyorum anneciğim! 🌸"}
              {heartClicks === 2 && "Çok çok seviyorum! 💖"}
              {heartClicks === 3 && "Sonsuza kadar... 🌹"}
              {heartClicks > 3 && `${heartClicks} kat daha çok seviyorum! 🎉`}
            </p>
          )}
          <p className="text-pink-300 text-sm mt-1">Kalbe tıkla 💗</p>
        </div>

        {/* Bottom bouquet */}
        <div className="text-center mb-4">
          <div className="text-5xl md:text-6xl" style={{ filter: "drop-shadow(0 4px 8px rgba(255,105,180,0.5))" }}>
            💐🌷🌸🌹🪷🌺🌼
          </div>
          <p
            className="mt-3 text-pink-400 text-sm"
            style={{ fontFamily: "'Dancing Script', cursive", fontSize: "1.1rem" }}
          >
            Her çiçek sana layık bir sevgiyle gönderildi 🌸
          </p>
        </div>

        {/* Footer */}
        <div
          className="w-full max-w-2xl text-center py-4 px-6 rounded-2xl"
          style={{
            background: "rgba(255, 255, 255, 0.5)",
            backdropFilter: "blur(8px)",
          }}
        >
          <p
            className="text-pink-500 font-bold"
            style={{ fontFamily: "'Dancing Script', cursive", fontSize: "1.3rem" }}
          >
            ✨ 8 Mart Dünya Kadınlar Günün Kutlu Olsun Annem! ✨
          </p>
          <p className="text-pink-300 text-xs mt-1">Seni çok ama çok seviyorum 💕</p>
        </div>

      </div>
    </div>
  );
}
