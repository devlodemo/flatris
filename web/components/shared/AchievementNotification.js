// @flow

import React from 'react';
import type { Achievement } from 'shared/types/state';

type Props = {
  achievement: ?Achievement,
  onClose: () => void,
};

export default function AchievementNotification({ achievement, onClose }: Props) {
  if (!achievement) {
    return null;
  }

  return (
    <div className="achievement-notification" data-testid="achievement-notification">
      <div className="achievement-icon">{achievement.icon || '🏆'}</div>
      <div className="achievement-content">
        <div className="achievement-title">Achievement Unlocked!</div>
        <div className="achievement-name">{achievement.name}</div>
        <div className="achievement-description">{achievement.description}</div>
      </div>
      <button className="close-btn" onClick={onClose} aria-label="Close">×</button>
      <style jsx>{`
        .achievement-notification {
          position: fixed;
          top: 20px;
          right: 20px;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          color: white;
          padding: 20px;
          border-radius: 10px;
          box-shadow: 0 10px 40px rgba(0, 0, 0, 0.3);
          display: flex;
          align-items: center;
          gap: 15px;
          min-width: 300px;
          max-width: 400px;
          z-index: 1000;
          animation: slideInRight 0.5s ease-out, pulse 2s ease-in-out infinite;
        }

        .achievement-icon {
          font-size: 3em;
          line-height: 1;
          animation: bounce 1s ease infinite;
        }

        .achievement-content {
          flex: 1;
        }

        .achievement-title {
          font-family: 'Teko', sans-serif;
          font-size: 1.2em;
          font-weight: 300;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          opacity: 0.9;
        }

        .achievement-name {
          font-family: 'Teko', sans-serif;
          font-size: 1.8em;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.03em;
          margin-top: 2px;
        }

        .achievement-description {
          font-family: 'Teko', sans-serif;
          font-size: 1.1em;
          font-weight: 300;
          opacity: 0.85;
          margin-top: 2px;
        }

        .close-btn {
          background: none;
          border: none;
          color: white;
          font-size: 2em;
          cursor: pointer;
          padding: 0;
          width: 30px;
          height: 30px;
          display: flex;
          align-items: center;
          justify-content: center;
          opacity: 0.7;
          transition: opacity 0.2s;
        }

        .close-btn:hover {
          opacity: 1;
        }

        @keyframes slideInRight {
          from {
            transform: translateX(100%);
            opacity: 0;
          }
          to {
            transform: translateX(0);
            opacity: 1;
          }
        }

        @keyframes bounce {
          0%, 100% {
            transform: scale(1);
          }
          50% {
            transform: scale(1.1);
          }
        }

        @keyframes pulse {
          0%, 100% {
            box-shadow: 0 10px 40px rgba(0, 0, 0, 0.3);
          }
          50% {
            box-shadow: 0 10px 60px rgba(102, 126, 234, 0.6);
          }
        }
      `}</style>
    </div>
  );
}
