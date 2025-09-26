
'use client';

import { CheckCircle2 } from 'lucide-react';
import { useEffect, useState } from 'react';

const Star = ({ style }: { style: React.CSSProperties }) => (
  <div
    className="absolute text-yellow-400 text-2xl"
    style={{ ...style, animation: `glitter-fall ${Math.random() * 2 + 1}s linear forwards` }}
  >
    &#10024;
  </div>
);

const Glitter = ({ style }: { style: React.CSSProperties }) => (
  <div
    className="absolute w-2 h-2 bg-yellow-300 rounded-full"
    style={{ ...style, animation: `glitter-fall ${Math.random() * 2 + 1}s linear forwards` }}
  ></div>
);

export function CorrectAnswerAnimation() {
  const [particles, setParticles] = useState<React.ReactNode[]>([]);

  useEffect(() => {
    const newParticles = [];
    for (let i = 0; i < 50; i++) {
      const style = {
        left: `${Math.random() * 100}%`,
        bottom: `${Math.random() * -20}%`, // Start from below the screen
        animationDelay: `${Math.random() * 0.5}s`,
      };
      if (Math.random() > 0.5) {
        newParticles.push(<Star key={i} style={style} />);
      } else {
        newParticles.push(<Glitter key={i} style={style} />);
      }
    }
    setParticles(newParticles);
  }, []);

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center pointer-events-none">
      <div className="relative w-full h-full overflow-hidden">
        {particles}
      </div>
      <div
        className="absolute flex flex-col items-center gap-4 text-green-500 animate-popup"
      >
        <CheckCircle2 size={80} />
        <span className="text-4xl font-bold text-white">Correct!</span>
      </div>
    </div>
  );
}

const styles = `
  @keyframes glitter-fall {
    from {
      transform: translateY(0) rotate(0deg);
      opacity: 1;
    }
    to {
      transform: translateY(-100vh) rotate(360deg);
      opacity: 0;
    }
  }

  @keyframes popup {
    0% {
      transform: scale(0.5);
      opacity: 0;
    }
    50% {
      transform: scale(1.1);
      opacity: 1;
    }
    100% {
      transform: scale(1);
      opacity: 1;
    }
  }
  
  .animate-popup {
    animation: popup 0.5s ease-out forwards;
  }
`;

if (typeof window !== 'undefined') {
  const styleSheet = document.createElement("style");
  styleSheet.type = "text/css";
  styleSheet.innerText = styles;
  document.head.appendChild(styleSheet);
}

    