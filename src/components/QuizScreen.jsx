import React, { useState, useEffect } from 'react';
import Timer from './Timer';
import ProgressBar from './ProgressBar';
import FeedbackOverlay from './FeedbackOverlay';

const QuizScreen = ({ question, currentIdx, total, onAnswer }) => {
  const [selectedOption, setSelectedOption] = useState(null);
  const [showFeedback, setShowFeedback] = useState(false);
  const [timeLeft, setTimeLeft] = useState(20);
  const [isActive, setIsActive] = useState(true);

  // Reset state when question changes
  useEffect(() => {
    setSelectedOption(null);
    setShowFeedback(false);
    setTimeLeft(20);
    setIsActive(true);
  }, [question]);

  const handleTimeUp = () => {
    setIsActive(false);
    setSelectedOption('TIMEOUT'); // Dummy selection for timeout
    setShowFeedback(true);
  };

  const handleOptionSelect = (optionId) => {
    if (showFeedback || !isActive) return;
    
    setIsActive(false);
    setSelectedOption(optionId);
    setShowFeedback(true);
  };

  const handleNext = () => {
    // If it's a drag_drop or true/false, we still just use the simple option logic we defined in questions.js to make it mobile friendly
    const isCorrect = selectedOption === question.correctAnswer || question.isPoll;
    onAnswer(isCorrect, selectedOption);
  };

  const renderOptions = () => {
    return question.options.map((opt) => {
      let btnClass = 'option-btn';
      if (showFeedback) {
        if (opt.id === question.correctAnswer && !question.isPoll) {
          btnClass += ' correct';
        } else if (opt.id === selectedOption && selectedOption !== question.correctAnswer && !question.isPoll) {
          btnClass += ' incorrect';
        }
      } else if (selectedOption === opt.id) {
        btnClass += ' selected';
      }

      return (
        <button 
          key={opt.id} 
          className={btnClass}
          onClick={() => handleOptionSelect(opt.id)}
          disabled={showFeedback}
        >
          <span className="option-letter">{opt.id}</span>
          <span style={{ flex: 1 }}>{opt.text}</span>
        </button>
      );
    });
  };

  const isCorrect = selectedOption === question.correctAnswer || question.isPoll;

  return (
    <div className="screen animate-fade-in">
      <ProgressBar current={currentIdx + 1} total={total} />
      
      <Timer 
        timeLeft={timeLeft} 
        setTimeLeft={setTimeLeft} 
        onTimeUp={handleTimeUp}
        isActive={isActive}
      />

      <div className="question-container">
        <h2 className="question-text">{question.question}</h2>
        
        <div className="options-grid">
          {renderOptions()}
        </div>
      </div>

      {showFeedback && (
        <FeedbackOverlay 
          isCorrect={isCorrect} 
          explanation={question.explanation} 
          onNext={handleNext}
          isPoll={question.isPoll}
        />
      )}
    </div>
  );
};

export default QuizScreen;
