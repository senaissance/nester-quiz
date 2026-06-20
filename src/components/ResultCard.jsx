import { useState, useEffect, useRef } from 'react';
import { CHARACTER_COLORS, CHARACTER_NUMBERS, HYBRID_LINES } from '../data/quiz';
import { CHARACTER_BLURBS, getHybridBlurb } from '../data/characters';
import styles from './ResultCard.module.css';

function CharacterFace({ character, isSecondary }) {
  const color = CHARACTER_COLORS[character];
  const num = CHARACTER_NUMBERS[character];
  return (
    <div className={styles.face} style={{ '--char-color': color }}>
      <div className={styles.cardNum} style={{ color }}>{num}</div>
      <div className={styles.cardPlaceholder}>
        <div className={styles.charInitial} style={{ borderColor: color, color }}>{character[0]}</div>
      </div>
      <div className={styles.cardName}>
        <span style={{ color }}>The</span> {character}
      </div>
    </div>
  );
}

export default function ResultCard({ topChars }) {
  const isHybrid = topChars.length >= 2;
  const [phase, setPhase] = useState('back');
  const [showRipple, setShowRipple] = useState(false);
  // For hybrid: tracks which face is showing and whether mid-flip
  const [currentFace, setCurrentFace] = useState(0);
  const [hybridFlipping, setHybridFlipping] = useState(false);
  const autoFlipRef = useRef(null);
  const hybridLine = useRef(HYBRID_LINES[Math.floor(Math.random() * HYBRID_LINES.length)]);

  const doHybridFlip = () => {
    setHybridFlipping(true);
    // Halfway through the flip, swap the face content
    setTimeout(() => {
      setCurrentFace(f => 1 - f);
    }, 220);
    setTimeout(() => {
      setHybridFlipping(false);
    }, 440);
  };

  useEffect(() => {
    const t1 = setTimeout(() => {
      setPhase('flipping-to-front');
      setTimeout(() => {
        setPhase('front');
        setShowRipple(true);
        setTimeout(() => setShowRipple(false), 1800);

        if (isHybrid) {
          autoFlipRef.current = setInterval(doHybridFlip, 3000);
        }
      }, 450);
    }, 600);

    return () => {
      clearTimeout(t1);
      clearInterval(autoFlipRef.current);
    };
  }, [isHybrid]);

  const handleCardClick = () => {
    if (!isHybrid || phase !== 'front' || hybridFlipping) return;
    clearInterval(autoFlipRef.current);
    doHybridFlip();
    autoFlipRef.current = setInterval(doHybridFlip, 3000);
  };

  const displayChar = isHybrid ? topChars[currentFace] : topChars[0];
  const blurb = isHybrid
    ? getHybridBlurb(topChars[0], topChars[1])
    : CHARACTER_BLURBS[topChars[0]];

  return (
    <div className={styles.resultCard}>
      {isHybrid && phase === 'front' && (
        <p className={styles.hybridLabel}>
          {topChars[0]} / {topChars[1]}
        </p>
      )}

      <div className={styles.cardWrap} onClick={handleCardClick}>
        {showRipple && (
          <div className={styles.rippleContainer}>
            <div className={styles.ring1} />
            <div className={styles.ring2} />
            <div className={styles.ring3} />
          </div>
        )}
        <div className={`${styles.card} ${phase !== 'back' ? styles.flipped : ''} ${phase === 'front' ? styles.bobbing : ''} ${hybridFlipping ? styles.hybridFlip : ''}`}>
          <div className={styles.cardBack}>
            <div className={styles.backPattern}>
              <span className={styles.backText}>DIGITAL NEST</span>
            </div>
          </div>
          <div className={styles.cardFront} style={phase === 'front' ? { '--char-color': CHARACTER_COLORS[displayChar] } : {}}>
            {phase === 'front' && <CharacterFace character={displayChar} />}
          </div>
        </div>
      </div>

      {phase === 'front' && (
        <div className={styles.blurbSection}>
          {isHybrid && (
            <p className={styles.hybridLine}>{hybridLine.current}</p>
          )}
          <p className={styles.blurb}>{blurb}</p>
        </div>
      )}
    </div>
  );
}
