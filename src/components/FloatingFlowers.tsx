import { useEffect, useState } from "react";

const FLOWER_EMOJIS = ["🌸", "🌺", "🌹", "🌷", "💐", "🌼", "🌻", "🪷", "💮", "🏵️"];

interface FlowerItem {
  id: number;
  emoji: string;
  left: number;
  size: number;
  duration: number;
  swayDuration: number;
  delay: number;
}

export default function FloatingFlowers() {
  const [flowers, setFlowers] = useState<FlowerItem[]>([]);

  useEffect(() => {
    const initial: FlowerItem[] = Array.from({ length: 20 }, (_, i) => createFlower(i));
    setFlowers(initial);

    const interval = setInterval(() => {
      setFlowers((prev) => {
        const next = [...prev];
        // replace oldest flower
        const idx = next.findIndex(() => true);
        if (idx !== -1) {
          next.splice(idx, 1, createFlower(Date.now() + Math.random()));
        }
        return next;
      });
    }, 800);

    return () => clearInterval(interval);
  }, []);

  function createFlower(id: number | string): FlowerItem {
    return {
      id: typeof id === "number" ? id : Math.random() * 100000,
      emoji: FLOWER_EMOJIS[Math.floor(Math.random() * FLOWER_EMOJIS.length)],
      left: Math.random() * 100,
      size: 20 + Math.random() * 30,
      duration: 6 + Math.random() * 8,
      swayDuration: 2 + Math.random() * 3,
      delay: Math.random() * 5,
    };
  }

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {flowers.map((f) => (
        <div
          key={f.id}
          className="flower"
          style={{
            left: `${f.left}%`,
            fontSize: `${f.size}px`,
            animationDuration: `${f.duration}s, ${f.swayDuration}s`,
            animationDelay: `${f.delay}s, ${f.delay}s`,
          }}
        >
          {f.emoji}
        </div>
      ))}
    </div>
  );
}
