// @flow

import React, { useEffect, useState } from 'react';

type Props = {
  trigger: boolean,
  type: 'tetris' | 'combo' | 'victory',
};

export default function ParticleEffects({ trigger, type }: Props) {
  const [particles, setParticles] = useState([]);

  useEffect(() => {
    if (!trigger) return;

    const newParticles = [];
    const particleCount = type === 'victory' ? 50 : type === 'tetris' ? 30 : 15;
    
    for (let i = 0; i < particleCount; i++) {
      newParticles.push({
        id: Date.now() + i,
        left: Math.random() * 100,
        animationDelay: Math.random() * 0.5,
        size: Math.random() * 10 + 5,
        color: getRandomColor(type),
      });
    }

    setParticles(newParticles);

    const timer = setTimeout(() => {
      setParticles([]);
    }, 3000);

    return () => clearTimeout(timer);
  }, [trigger, type]);

  if (!particles.length) return null;

  return (
    <div className="particle-container" data-testid="particle-effects">
      {particles.map((particle) => (
        <div
          key={particle.id}
          className="particle"
          style={{
            left: `${particle.left}%`,
            animationDelay: `${particle.animationDelay}s`,
            width: `${particle.size}px`,
            height: `${particle.size}px`,
            backgroundColor: particle.color,
          }}
        />
      ))}
      <style jsx>{`
        .particle-container {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          pointer-events: none;
          overflow: hidden;
          z-index: 50;
        }

        .particle {
          position: absolute;
          top: -10px;
          border-radius: 50%;
          animation: fall 3s ease-in forwards;
          opacity: 0.8;
        }

        @keyframes fall {
          0% {
            transform: translateY(0) rotate(0deg);
            opacity: 1;
          }
          100% {
            transform: translateY(100vh) rotate(360deg);
            opacity: 0;
          }
        }
      `}</style>
    </div>
  );
}

function getRandomColor(type: string): string {
  const colorPalettes = {
    victory: ['#f39c12', '#e74c3c', '#9b59b6', '#3498db', '#2ecc71'],
    tetris: ['#e74c3c', '#f39c12', '#e67e22'],
    combo: ['#3498db', '#9b59b6', '#1abc9c'],
  };

  const colors = colorPalettes[type] || colorPalettes.combo;
  return colors[Math.floor(Math.random() * colors.length)];
}
