import React, { useState } from 'react';
import './App.css';
import { questions } from './data/questions';
import WelcomeScreen from './components/WelcomeScreen';
import QuizScreen from './components/QuizScreen';
import ResultScreen from './components/ResultScreen';
import { Award } from 'lucide-react';

function App() {
  const [gameState, setGameState] = useState('start'); // 'start', 'playing', 'result'
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);

  const startGame = () => {
    setGameState('playing');
    setCurrentQuestionIndex(0);
    setScore(0);
  };

  const handleAnswer = (isCorrect, selectedOption) => {
    if (isCorrect) {
      setScore(prev => prev + 1);
    }

    setTimeout(() => {
      if (currentQuestionIndex < questions.length - 1) {
        setCurrentQuestionIndex(prev => prev + 1);
      } else {
        setGameState('result');
      }
    }, 500); // Small delay to let the transition feel smooth after feedback closes
  };

  const currentQuestion = questions[currentQuestionIndex];

  return (
    <div className="app-container">
      {gameState === 'playing' && (
        <header className="app-header">
          <div style={{ fontWeight: 'bold', color: 'white' }}>L&D Quiz</div>
          <div className="score-badge">
            <Award size={18} />
            {score} Điểm
          </div>
        </header>
      )}

      {gameState === 'start' && <WelcomeScreen onStart={startGame} />}
      
      {gameState === 'playing' && currentQuestion && (
        <QuizScreen 
          question={currentQuestion} 
          currentIdx={currentQuestionIndex} 
          total={questions.length}
          onAnswer={handleAnswer}
        />
      )}

      {gameState === 'result' && (
        <ResultScreen 
          score={score} 
          total={questions.length} 
          onRestart={startGame}
        />
      )}
    </div>
  );
}

export default App;
