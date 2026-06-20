import { useState } from 'react';
import { TRACKS } from '../data/quiz';
import styles from './Screener.module.css';

const OPTIONS = [
  { emoji: '🌱', label: '14–17', sub: 'Just getting started', track: TRACKS.UNDER25 },
  { emoji: '🚀', label: '18–24', sub: 'Building momentum', track: TRACKS.UNDER25 },
  { emoji: '✨', label: '25+, alum, or here to support', sub: 'Ready to give back', track: TRACKS.PLUS25 },
];

export default function Screener({ onSelect }) {
  const [selected, setSelected] = useState(null);

  const handleClick = (track, index) => {
    if (selected !== null) return;
    setSelected(index);
    setTimeout(() => onSelect(track), 480);
  };

  return (
    <div className={styles.screener}>
      <div className={styles.logoArea}>
        <span className={styles.logoMark}>DIGITAL NEST</span>
      </div>
      <div className={styles.content}>
        <p className={`${styles.eyebrow} mono`}>Quiz · 2 min</p>
        <h1 className={styles.headline}>What kind of NESTer are you?</h1>
        <p className={styles.sub}>Every NESTer starts somewhere. Where are you in your journey?</p>
        <div className={styles.options}>
          {OPTIONS.map((opt, i) => (
            <button
              key={i}
              className={`${styles.option} ${selected === i ? styles.selected : ''} ${selected !== null && selected !== i ? styles.dim : ''}`}
              onClick={() => handleClick(opt.track, i)}
            >
              <span className={styles.optEmoji}>{opt.emoji}</span>
              <span className={styles.optLabel}>{opt.label}</span>
              <span className={styles.optSub}>{opt.sub}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
