import React, { useEffect } from 'react';

const Timer = ({ timeLeft, setTimeLeft, onTimeUp, isActive }) => {
  useEffect(() => {
    if (!isActive || timeLeft <= 0) {
      if (timeLeft === 0 && isActive) {
        onTimeUp();
      }
      return;
    }

    const timerId = setInterval(() => {
      setTimeLeft(prev => prev - 1);
    }, 1000);

    return () => clearInterval(timerId);
  }, [isActive, timeLeft, onTimeUp, setTimeLeft]);

  const isWarning = timeLeft <= 5;

  return (
    <div className={`timer-circle ${isWarning ? 'warning' : ''}`}>
      {timeLeft}
    </div>
  );
};

export default Timer;
