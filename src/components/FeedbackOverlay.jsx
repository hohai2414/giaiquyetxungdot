import React, { useEffect } from 'react';
import { Check, X, AlertCircle } from 'lucide-react';

const FeedbackOverlay = ({ isCorrect, explanation, onNext, isPoll }) => {
  // Auto-advance after 4 seconds
  useEffect(() => {
    const timer = setTimeout(() => {
      onNext();
    }, 4000);
    return () => clearTimeout(timer);
  }, [onNext]);

  if (isPoll) {
    return (
      <div className="feedback-overlay" style={{ background: 'rgba(99, 102, 241, 0.95)' }}>
        <div className="feedback-icon" style={{ color: 'var(--primary)' }}>
          <AlertCircle size={48} />
        </div>
        <h2 className="feedback-title">Cảm ơn bạn!</h2>
        <p className="feedback-explanation">{explanation}</p>
        <button 
          onClick={onNext} 
          style={{ marginTop: '2rem', padding: '0.75rem 2rem', borderRadius: '8px', background: 'white', color: 'var(--primary)', fontWeight: 'bold', border: 'none', cursor: 'pointer' }}
        >
          Tiếp tục
        </button>
      </div>
    );
  }

  return (
    <div className={`feedback-overlay ${isCorrect ? 'correct' : 'incorrect'}`}>
      <div className="feedback-icon">
        {isCorrect ? <Check size={48} /> : <X size={48} />}
      </div>
      <h2 className="feedback-title">
        {isCorrect ? 'Chính Xác!' : 'Chưa Đúng!'}
      </h2>
      <p className="feedback-explanation">
        {explanation}
      </p>
      <button 
        onClick={onNext} 
        style={{ marginTop: '2rem', padding: '0.75rem 2rem', borderRadius: '8px', background: 'white', color: isCorrect ? 'var(--accent)' : 'var(--danger)', fontWeight: 'bold', border: 'none', cursor: 'pointer' }}
      >
        Tiếp tục ({'>>'})
      </button>
    </div>
  );
};

export default FeedbackOverlay;
