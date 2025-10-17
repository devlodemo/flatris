// @flow

import React from 'react';

type Props = {
  show: boolean,
  victory: boolean,
};

export default function VictoryCelebration({ show, victory }: Props) {
  if (!show) {
    return null;
  }

  return (
    <div className="victory-celebration" data-testid="victory-celebration">
      <div className="celebration-confetti">
        {Array.from({ length: 30 }).map((_, i) => (
          <div
            key={i}
            className="confetti"
            style={{
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 0.5}s`,
              animationDuration: `${2 + Math.random() * 2}s`,
            }}
          />
        ))}
      </div>
      <div className={`celebration-text ${victory ? 'victory' : 'defeat'}`}>
        {victory ? '🎉 VICTORY! 🎉' : '😢 DEFEAT'}
      </div>
      <style jsx>{`
        .victory-celebration {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          pointer-events: none;
          z-index: 200;
        }

        .celebration-confetti {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          overflow: hidden;
        }

        .confetti {
          position: absolute;
          width: 10px;
          height: 10px;
          background: #f39c12;
          top: -20px;
          animation: confettiFall linear forwards;
        }

        .confetti:nth-child(2n) {
          background: #e74c3c;
        }

        .confetti:nth-child(3n) {
          background: #9b59b6;
        }

        .confetti:nth-child(4n) {
          background: #3498db;
        }

        .confetti:nth-child(5n) {
          background: #2ecc71;
        }

        .celebration-text {
          position: absolute;
          top: 30%;
          left: 50%;
          transform: translate(-50%, -50%);
          font-family: 'Teko', sans-serif;
          font-size: 5em;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.1em;
          animation: celebrationBounce 0.8s ease-out;
          text-shadow: 4px 4px 0 rgba(0, 0, 0, 0.3);
        }

        .celebration-text.victory {
          color: #2ecc71;
        }

        .celebration-text.defeat {
          color: #e74c3c;
        }

        @keyframes confettiFall {
          from {
            transform: translateY(0) rotate(0deg);
            opacity: 1;
          }
          to {
            transform: translateY(100vh) rotate(360deg);
            opacity: 0;
          }
        }

        @keyframes celebrationBounce {
          0% {
            transform: translate(-50%, -50%) scale(0);
            opacity: 0;
          }
          50% {
            transform: translate(-50%, -50%) scale(1.2);
          }
          100% {
            transform: translate(-50%, -50%) scale(1);
            opacity: 1;
          }
        }
      `}</style>
    </div>
  );
}
