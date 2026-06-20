import { useState, useEffect, useRef, useCallback } from 'react';
import styles from './QuizQuestion.module.css';

export default function QuizQuestion({ question, questionNumber, totalQuestions, selectedAnswer, onAnswer, onBack, canGoBack, animDir }) {
  const [ripple, setRipple] = useState(null);
  const [lockedIndex, setLockedIndex] = useState(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const t = requestAnimationFrame(() => setVisible(true));
    return () => cancelAnimationFrame(t);
  }, [question.id]);

  useEffect(() => {
    setLockedIndex(null);
    setRipple(null);
  }, [question.id]);

  const handleOptionClick = useCallback((e, option, index) => {
    if (lockedIndex !== null) return;
    setLockedIndex(index);

    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const maxDim = Math.max(rect.width, rect.height) * 2.5;
    setRipple({ x, y, size: maxDim, index });

    setTimeout(() => {
      onAnswer(option.character);
    }, 520);
  }, [lockedIndex, onAnswer]);

  return (
    <div className={`${styles.question} ${visible ? styles.in : styles.out}`}>
      <div className={styles.header}>
        {canGoBack ? (
          <button className={styles.back} onClick={onBack} aria-label="Go back">
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
              <path d="M11 14L6 9L11 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            Back
          </button>
        ) : <span />}
        <span className={`${styles.progress} mono`}>{questionNumber} / {totalQuestions}</span>
      </div>

      <div className={styles.body}>
        <h2 className={styles.qText}>{question.text}</h2>
        <div className={styles.options}>
          {question.options.map((opt, i) => {
            const isSelected = selectedAnswer && question.options.find(o => o.character === selectedAnswer) === opt;
            const isLocked = lockedIndex === i;
            const isDim = lockedIndex !== null && lockedIndex !== i;
            return (
              <button
                key={i}
                className={`${styles.option} ${isSelected ? styles.preSelected : ''} ${isDim ? styles.dim : ''}`}
                onClick={(e) => handleOptionClick(e, opt, i)}
                disabled={lockedIndex !== null}
              >
                {isLocked && ripple && ripple.index === i && (
                  <span
                    className={styles.ripple}
                    style={{
                      left: ripple.x,
                      top: ripple.y,
                      width: ripple.size,
                      height: ripple.size,
                      marginLeft: -ripple.size / 2,
                      marginTop: -ripple.size / 2,
                    }}
                  />
                )}
                <span className={styles.optEmoji}>{opt.emoji}</span>
                <span className={styles.optText}>{opt.text}</span>
                {isSelected && !isLocked && (
                  <span className={styles.checkmark}>
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                      <path d="M2.5 7L5.5 10L11.5 4" stroke="#45d391" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
