// @flow

import React, { useState } from 'react';

type Props = {
  onReaction?: (emoji: string) => void,
};

const EMOJIS = ['🔥', '😱', '😤', '👏', '💪', '😎'];

export default function ReactionEmojis({ onReaction }: Props) {
  const [showPanel, setShowPanel] = useState(false);
  const [recentReaction, setRecentReaction] = useState(null);

  const handleReaction = (emoji: string) => {
    setRecentReaction(emoji);
    if (onReaction) {
      onReaction(emoji);
    }
    setTimeout(() => {
      setRecentReaction(null);
    }, 2000);
  };

  return (
    <div className="reaction-emojis" data-testid="reaction-emojis">
      <button
        className="reaction-trigger"
        onClick={() => setShowPanel(!showPanel)}
        aria-label="React"
      >
        😊
      </button>
      {showPanel && (
        <div className="reaction-panel">
          {EMOJIS.map((emoji) => (
            <button
              key={emoji}
              className="emoji-btn"
              onClick={() => handleReaction(emoji)}
            >
              {emoji}
            </button>
          ))}
        </div>
      )}
      {recentReaction && (
        <div className="recent-reaction">{recentReaction}</div>
      )}
      <style jsx>{`
        .reaction-emojis {
          position: relative;
        }

        .reaction-trigger {
          width: 50px;
          height: 50px;
          border-radius: 50%;
          border: 2px solid #3498db;
          background: white;
          font-size: 1.5em;
          cursor: pointer;
          transition: transform 0.2s, box-shadow 0.2s;
          box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
        }

        .reaction-trigger:hover {
          transform: scale(1.1);
          box-shadow: 0 4px 15px rgba(52, 152, 219, 0.3);
        }

        .reaction-panel {
          position: absolute;
          bottom: 60px;
          left: 50%;
          transform: translateX(-50%);
          display: flex;
          gap: 8px;
          padding: 10px;
          background: white;
          border-radius: 25px;
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.2);
          animation: slideUp 0.3s ease-out;
        }

        .emoji-btn {
          width: 40px;
          height: 40px;
          border: none;
          background: #ecf0f1;
          border-radius: 50%;
          font-size: 1.3em;
          cursor: pointer;
          transition: transform 0.2s, background 0.2s;
        }

        .emoji-btn:hover {
          transform: scale(1.2);
          background: #3498db;
        }

        .recent-reaction {
          position: absolute;
          top: -40px;
          left: 50%;
          transform: translateX(-50%);
          font-size: 3em;
          animation: reactionPop 2s ease-out forwards;
        }

        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateX(-50%) translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateX(-50%) translateY(0);
          }
        }

        @keyframes reactionPop {
          0% {
            transform: translateX(-50%) translateY(0) scale(0);
            opacity: 0;
          }
          20% {
            transform: translateX(-50%) translateY(-10px) scale(1.2);
            opacity: 1;
          }
          100% {
            transform: translateX(-50%) translateY(-50px) scale(0.5);
            opacity: 0;
          }
        }
      `}</style>
    </div>
  );
}
