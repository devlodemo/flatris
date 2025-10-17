// @flow

import React, { useEffect, useState } from 'react';

type Props = {
  trigger: boolean,
  intensity: number, // 1-3
  children: any,
};

export default function ScreenShake({ trigger, intensity = 1, children }: Props) {
  const [isShaking, setIsShaking] = useState(false);

  useEffect(() => {
    if (trigger) {
      setIsShaking(true);
      const timer = setTimeout(() => {
        setIsShaking(false);
      }, 500);
      return () => clearTimeout(timer);
    }
  }, [trigger]);

  const shakeClass = isShaking ? `shake-${intensity}` : '';

  return (
    <div className={`screen-shake-container ${shakeClass}`}>
      {children}
      <style jsx>{`
        .screen-shake-container {
          width: 100%;
          height: 100%;
        }

        .shake-1 {
          animation: shake1 0.5s ease-in-out;
        }

        .shake-2 {
          animation: shake2 0.5s ease-in-out;
        }

        .shake-3 {
          animation: shake3 0.5s ease-in-out;
        }

        @keyframes shake1 {
          0%, 100% {
            transform: translateX(0);
          }
          10%, 30%, 50%, 70%, 90% {
            transform: translateX(-2px);
          }
          20%, 40%, 60%, 80% {
            transform: translateX(2px);
          }
        }

        @keyframes shake2 {
          0%, 100% {
            transform: translate(0, 0);
          }
          10%, 30%, 50%, 70%, 90% {
            transform: translate(-4px, 2px);
          }
          20%, 40%, 60%, 80% {
            transform: translate(4px, -2px);
          }
        }

        @keyframes shake3 {
          0%, 100% {
            transform: translate(0, 0) rotate(0deg);
          }
          10%, 30%, 50%, 70%, 90% {
            transform: translate(-6px, 3px) rotate(-1deg);
          }
          20%, 40%, 60%, 80% {
            transform: translate(6px, -3px) rotate(1deg);
          }
        }
      `}</style>
    </div>
  );
}
