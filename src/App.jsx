import { useState, useCallback } from 'react';
import Screener from './components/Screener';
import QuizQuestion from './components/QuizQuestion';
import ResultScreen from './components/ResultScreen';
import {
  TRACKS,
  QUESTIONS_UNDER25_SHUFFLED,
  QUESTIONS_PLUS25_SHUFFLED,
  CHARACTERS_UNDER25,
  CHARACTERS_PLUS25,
} from './data/quiz';

const STAGE = { SCREENER: 'screener', QUIZ: 'quiz', RESULT: 'result' };

function initScores(chars) {
  return Object.fromEntries(chars.map(c => [c, 0]));
}

export default function App() {
  const [stage, setStage] = useState(STAGE.SCREENER);
  const [track, setTrack] = useState(null);
  const [questions, setQuestions] = useState([]);
  const [currentQ, setCurrentQ] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [scores, setScores] = useState({});
  const [questionKey, setQuestionKey] = useState(0);

  const handleTrackSelect = useCallback((selectedTrack) => {
    const qs = selectedTrack === TRACKS.UNDER25 ? QUESTIONS_UNDER25_SHUFFLED : QUESTIONS_PLUS25_SHUFFLED;
    const chars = selectedTrack === TRACKS.UNDER25 ? CHARACTERS_UNDER25 : CHARACTERS_PLUS25;
    setTrack(selectedTrack);
    setQuestions(qs);
    setAnswers(new Array(qs.length).fill(null));
    setScores(initScores(chars));
    setCurrentQ(0);
    setStage(STAGE.QUIZ);
  }, []);

  const handleAnswer = useCallback((character) => {
    const old = answers[currentQ];
    if (old !== character) {
      setScores(s => {
        const newS = { ...s };
        if (old) newS[old] = Math.max(0, (newS[old] || 0) - 1);
        newS[character] = (newS[character] || 0) + 1;
        return newS;
      });
      setAnswers(prev => {
        const next = [...prev];
        next[currentQ] = character;
        return next;
      });
    }

    setTimeout(() => {
      if (currentQ < questions.length - 1) {
        setCurrentQ(q => q + 1);
        setQuestionKey(k => k + 1);
      } else {
        setStage(STAGE.RESULT);
      }
    }, 280);
  }, [answers, currentQ, questions.length]);

  const handleBack = useCallback(() => {
    if (currentQ === 0) return;
    setCurrentQ(q => q - 1);
    setQuestionKey(k => k + 1);
  }, [currentQ]);

  const handleRetake = useCallback(() => {
    setStage(STAGE.SCREENER);
    setTrack(null);
    setCurrentQ(0);
    setAnswers([]);
    setScores({});
    setQuestionKey(0);
  }, []);

  if (stage === STAGE.SCREENER) return <Screener onSelect={handleTrackSelect} />;

  if (stage === STAGE.QUIZ) {
    return (
      <QuizQuestion
        key={questionKey}
        question={questions[currentQ]}
        questionNumber={currentQ + 1}
        totalQuestions={questions.length}
        selectedAnswer={answers[currentQ]}
        onAnswer={handleAnswer}
        onBack={handleBack}
        canGoBack={currentQ > 0}
      />
    );
  }

  if (stage === STAGE.RESULT) {
    return <ResultScreen scores={scores} track={track} onRetake={handleRetake} />;
  }

  return null;
}
