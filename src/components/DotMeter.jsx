import { useState, useEffect } from 'react';
import { CHARACTER_COLORS } from '../data/quiz';
import { CHARACTER_BLURBS, PROGRAMS_UNDER25, CTAS_PLUS25 } from '../data/characters';
import styles from './DotMeter.module.css';

function AccordionRow({ character, score, maxScore, track, isTop, delay, isOpen, onToggle }) {
  const [filled, setFilled] = useState(0);
  const color = CHARACTER_COLORS[character];

  useEffect(() => {
    const t = setTimeout(() => {
      let i = 0;
      const interval = setInterval(() => {
        i++;
        setFilled(Math.min(i, score));
        if (i >= score) clearInterval(interval);
      }, 80);
      return () => clearInterval(interval);
    }, delay);
    return () => clearTimeout(t);
  }, [score, delay]);

  const dots = Array.from({ length: maxScore }, (_, i) => i < filled);

  return (
    <div className={styles.row} style={{ '--char-color': color }}>
      <button className={styles.rowHeader} onClick={onToggle}>
        <span className={styles.charName} style={{ color: isTop ? color : '#e8f0eb' }}>
          {isTop && <span className={styles.topBadge}>★</span>}
          {character}
        </span>
        <span className={styles.dots}>
          {dots.map((f, i) => (
            <span key={i} className={`${styles.dot} ${f ? styles.dotFilled : ''}`} style={f ? { background: color } : {}} />
          ))}
        </span>
        <span className={`${styles.scoreLabel} mono`}>{score}/{maxScore}</span>
        <span className={`${styles.chevron} ${isOpen ? styles.open : ''}`}>
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
            <path d="M2 4L6 8L10 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </span>
      </button>

      {isOpen && (
        <div className={styles.rowBody}>
          <p className={styles.blurb}>{CHARACTER_BLURBS[character]}</p>

          {track === 'under25' && PROGRAMS_UNDER25[character] && (
            <div className={styles.programs}>
              {PROGRAMS_UNDER25[character].map((prog, i) => (
                <div key={i} className={styles.program}>
                  <span className={styles.statusDot}>{prog.status === 'active' ? '🟢' : '🟡'}</span>
                  <div>
                    <p className={styles.progName}>{prog.name}</p>
                    <p className={`${styles.progMeta} mono`}>{prog.meta}</p>
                    <p className={styles.progDesc}>{prog.description}</p>
                  </div>
                </div>
              ))}
            </div>
          )}

          {track === 'plus25' && CTAS_PLUS25[character] && (
            <div className={styles.programs}>
              <div className={styles.program}>
                <span className={styles.statusDot}>{CTAS_PLUS25[character].emoji}</span>
                <div>
                  <p className={styles.progName}>{CTAS_PLUS25[character].label}</p>
                  <p className={styles.progDesc}>{CTAS_PLUS25[character].description}</p>
                  <a href={CTAS_PLUS25[character].link} className={styles.ctaLink} style={{ color }}>
                    Learn more →
                  </a>
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default function DotMeter({ scores, track, topChars }) {
  const maxScore = track === 'under25' ? 6 : 4;
  const ranked = Object.entries(scores).sort((a, b) => b[1] - a[1]);
  const topChar = ranked[0][0];
  const [openRow, setOpenRow] = useState(topChar);

  const handleToggle = (char) => {
    setOpenRow(prev => prev === char ? null : char);
  };

  return (
    <div className={styles.meter}>
      <p className={`${styles.heading} mono`}>Your scores</p>
      <div className={styles.rows}>
        {ranked.map(([char, score], i) => (
          <AccordionRow
            key={char}
            character={char}
            score={score}
            maxScore={maxScore}
            track={track}
            isTop={topChars.includes(char)}
            delay={i * 100}
            isOpen={openRow === char}
            onToggle={() => handleToggle(char)}
          />
        ))}
      </div>

      {track === 'under25' && (
        <div className={styles.bottomCtas}>
          <a
            href="https://airtable.com/appu3WfIHBIgzjrjx/pagDhy3MaBrzQyQxs/form"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.ctaBtn}
          >
            Membership Interest Form
          </a>
          <a
            href="#programs"
            className={`${styles.ctaBtn} ${styles.ctaBtnSecondary}`}
          >
            See all programs
          </a>
        </div>
      )}
    </div>
  );
}
