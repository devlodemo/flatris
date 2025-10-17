// @flow

import React from 'react';

type LeaderboardEntry = {
  rank: number,
  name: string,
  score: number,
  maxCombo: number,
  isCurrentUser?: boolean,
};

type Props = {
  entries: Array<LeaderboardEntry>,
  title?: string,
};

export default function Leaderboard({ entries, title = 'Leaderboard' }: Props) {
  if (!entries || entries.length === 0) {
    return (
      <div className="leaderboard" data-testid="leaderboard">
        <div className="leaderboard-title">{title}</div>
        <div className="no-entries">No scores yet. Be the first!</div>
        <style jsx>{`
          .leaderboard {
            background: rgba(255, 255, 255, 0.95);
            border-radius: 10px;
            padding: 20px;
            box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
          }

          .leaderboard-title {
            font-family: 'Teko', sans-serif;
            font-size: 2.5em;
            font-weight: 600;
            color: #34495f;
            text-transform: uppercase;
            letter-spacing: 0.05em;
            margin-bottom: 20px;
            text-align: center;
          }

          .no-entries {
            font-family: 'Teko', sans-serif;
            font-size: 1.5em;
            color: #9ba4ab;
            text-align: center;
            padding: 40px 20px;
          }
        `}</style>
      </div>
    );
  }

  return (
    <div className="leaderboard" data-testid="leaderboard">
      <div className="leaderboard-title">{title}</div>
      <div className="leaderboard-entries">
        {entries.map((entry) => (
          <div
            key={entry.rank}
            className={`leaderboard-entry ${entry.isCurrentUser ? 'current-user' : ''} ${getRankClass(entry.rank)}`}
            data-testid="leaderboard-entry"
          >
            <div className="rank">{getRankDisplay(entry.rank)}</div>
            <div className="player-name">{entry.name}</div>
            <div className="stats">
              <div className="score">{formatScore(entry.score)}</div>
              {entry.maxCombo > 0 && (
                <div className="combo">{entry.maxCombo}x</div>
              )}
            </div>
          </div>
        ))}
      </div>
      <style jsx>{`
        .leaderboard {
          background: rgba(255, 255, 255, 0.95);
          border-radius: 10px;
          padding: 20px;
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
          max-width: 500px;
          margin: 0 auto;
        }

        .leaderboard-title {
          font-family: 'Teko', sans-serif;
          font-size: 2.5em;
          font-weight: 600;
          color: #34495f;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          margin-bottom: 20px;
          text-align: center;
        }

        .leaderboard-entries {
          display: flex;
          flex-direction: column;
          gap: 10px;
        }

        .leaderboard-entry {
          display: flex;
          align-items: center;
          gap: 15px;
          padding: 12px 15px;
          background: #ecf0f1;
          border-radius: 8px;
          transition: transform 0.2s, box-shadow 0.2s;
        }

        .leaderboard-entry:hover {
          transform: translateY(-2px);
          box-shadow: 0 4px 15px rgba(0, 0, 0, 0.15);
        }

        .leaderboard-entry.current-user {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          color: white;
          font-weight: 600;
          box-shadow: 0 4px 15px rgba(102, 126, 234, 0.3);
        }

        .leaderboard-entry.rank-1 {
          background: linear-gradient(135deg, #f39c12 0%, #e67e22 100%);
          color: white;
        }

        .leaderboard-entry.rank-2 {
          background: linear-gradient(135deg, #95a5a6 0%, #7f8c8d 100%);
          color: white;
        }

        .leaderboard-entry.rank-3 {
          background: linear-gradient(135deg, #d4a574 0%, #cd9558 100%);
          color: white;
        }

        .rank {
          font-family: 'Teko', sans-serif;
          font-size: 2em;
          font-weight: 700;
          min-width: 50px;
          text-align: center;
        }

        .player-name {
          flex: 1;
          font-family: 'Teko', sans-serif;
          font-size: 1.5em;
          font-weight: 400;
          text-transform: uppercase;
          letter-spacing: 0.03em;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }

        .stats {
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .score {
          font-family: 'Teko', sans-serif;
          font-size: 1.5em;
          font-weight: 600;
        }

        .combo {
          font-family: 'Teko', sans-serif;
          font-size: 1.2em;
          font-weight: 400;
          padding: 2px 8px;
          background: rgba(243, 156, 18, 0.2);
          border-radius: 4px;
          color: #f39c12;
        }

        .leaderboard-entry.current-user .combo,
        .leaderboard-entry.rank-1 .combo,
        .leaderboard-entry.rank-2 .combo,
        .leaderboard-entry.rank-3 .combo {
          background: rgba(255, 255, 255, 0.3);
          color: white;
        }
      `}</style>
    </div>
  );
}

function getRankDisplay(rank: number): string {
  if (rank === 1) return '🥇';
  if (rank === 2) return '🥈';
  if (rank === 3) return '🥉';
  return `#${rank}`;
}

function getRankClass(rank: number): string {
  if (rank === 1) return 'rank-1';
  if (rank === 2) return 'rank-2';
  if (rank === 3) return 'rank-3';
  return '';
}

function formatScore(score: number): string {
  if (score >= 1000000) {
    return `${(score / 1000000).toFixed(1)}M`;
  }
  if (score >= 1000) {
    return `${(score / 1000).toFixed(1)}K`;
  }
  return String(score);
}
