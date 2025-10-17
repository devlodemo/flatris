// @flow

import React from 'react';
import { ACHIEVEMENTS } from 'shared/constants/achievements';
import type { Achievement } from 'shared/types/state';

type Props = {
  achievements: Array<Achievement>,
  compact?: boolean,
};

export default function AchievementsList({ achievements, compact = false }: Props) {
  const achievementMap = {};
  achievements.forEach(a => {
    achievementMap[a.id] = a;
  });

  return (
    <div className={`achievements-list ${compact ? 'compact' : ''}`} data-testid="achievements-list">
      <div className="achievements-title">Achievements</div>
      <div className="achievements-grid">
        {ACHIEVEMENTS.map((achievement) => {
          const earned = achievementMap[achievement.id];
          return (
            <div
              key={achievement.id}
              className={`achievement-card ${earned ? 'earned' : 'locked'}`}
              data-testid="achievement-card"
            >
              <div className="achievement-icon">{achievement.icon}</div>
              <div className="achievement-info">
                <div className="achievement-name">{achievement.name}</div>
                {!compact && (
                  <div className="achievement-description">{achievement.description}</div>
                )}
              </div>
              {earned && <div className="earned-badge">✓</div>}
            </div>
          );
        })}
      </div>
      <style jsx>{`
        .achievements-list {
          background: rgba(255, 255, 255, 0.95);
          border-radius: 10px;
          padding: 20px;
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
        }

        .achievements-title {
          font-family: 'Teko', sans-serif;
          font-size: 2.5em;
          font-weight: 600;
          color: #34495f;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          margin-bottom: 20px;
          text-align: center;
        }

        .achievements-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
          gap: 15px;
        }

        .compact .achievements-grid {
          grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
          gap: 10px;
        }

        .achievement-card {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 15px;
          background: #ecf0f1;
          border-radius: 8px;
          position: relative;
          transition: transform 0.2s, box-shadow 0.2s;
        }

        .compact .achievement-card {
          flex-direction: column;
          text-align: center;
          gap: 8px;
          padding: 12px;
        }

        .achievement-card.locked {
          opacity: 0.4;
          filter: grayscale(100%);
        }

        .achievement-card.earned {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          color: white;
          transform: scale(1);
        }

        .achievement-card.earned:hover {
          transform: translateY(-3px);
          box-shadow: 0 6px 20px rgba(102, 126, 234, 0.4);
        }

        .achievement-icon {
          font-size: 2.5em;
          line-height: 1;
        }

        .compact .achievement-icon {
          font-size: 2em;
        }

        .achievement-info {
          flex: 1;
        }

        .achievement-name {
          font-family: 'Teko', sans-serif;
          font-size: 1.3em;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.03em;
        }

        .compact .achievement-name {
          font-size: 1em;
        }

        .achievement-description {
          font-family: 'Teko', sans-serif;
          font-size: 1em;
          font-weight: 300;
          margin-top: 2px;
          opacity: 0.9;
        }

        .earned-badge {
          position: absolute;
          top: 8px;
          right: 8px;
          width: 24px;
          height: 24px;
          background: rgba(255, 255, 255, 0.3);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 0.9em;
          font-weight: bold;
        }

        .compact .earned-badge {
          top: 5px;
          right: 5px;
          width: 20px;
          height: 20px;
          font-size: 0.8em;
        }
      `}</style>
    </div>
  );
}
