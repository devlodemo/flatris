// @flow

import React from 'react';
import { COMBO_MESSAGES } from 'shared/constants/grid';

type Props = {
  combo: number,
  show: boolean,
};

export default function ComboDisplay({ combo, show }: Props) {
  if (!show || combo <= 0) {
    return null;
  }

  const messageIndex = Math.min(combo, COMBO_MESSAGES.length - 1);
  const message = COMBO_MESSAGES[messageIndex];
  const isLegendary = combo >= 5;

  return (
    <div className={`combo-display ${isLegendary ? 'legendary' : ''}`} data-testid="combo-display">
      <div className="combo-number">{combo}x COMBO</div>
      <div className="combo-message">{message}</div>
      <style jsx>{`
        .combo-display {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          z-index: 100;
          text-align: center;
          pointer-events: none;
          animation: comboPopIn 0.5s ease-out;
        }

        .combo-number {
          font-family: 'Teko', sans-serif;
          font-size: 4em;
          font-weight: 700;
          color: #f39c12;
          text-shadow: 3px 3px 0 rgba(0, 0, 0, 0.3);
          letter-spacing: 0.05em;
          text-transform: uppercase;
        }

        .combo-message {
          font-family: 'Teko', sans-serif;
          font-size: 2.5em;
          font-weight: 400;
          color: #e74c3c;
          text-shadow: 2px 2px 0 rgba(0, 0, 0, 0.2);
          letter-spacing: 0.05em;
          text-transform: uppercase;
          margin-top: -0.3em;
        }

        .legendary .combo-number {
          background: linear-gradient(45deg, #f39c12, #e74c3c, #9b59b6, #3498db);
          background-size: 300% 300%;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          animation: rainbowShift 2s ease infinite, comboPopIn 0.5s ease-out;
        }

        .legendary .combo-message {
          color: #9b59b6;
          font-size: 3em;
          font-weight: 700;
          animation: pulse 1s ease infinite;
        }

        @keyframes comboPopIn {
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

        @keyframes rainbowShift {
          0%, 100% {
            background-position: 0% 50%;
          }
          50% {
            background-position: 100% 50%;
          }
        }

        @keyframes pulse {
          0%, 100% {
            transform: scale(1);
          }
          50% {
            transform: scale(1.1);
          }
        }
      `}</style>
    </div>
  );
}
