import ResultCard from './ResultCard';
import DotMeter from './DotMeter';
import styles from './ResultScreen.module.css';

export default function ResultScreen({ scores, track, onRetake }) {
  const sorted = Object.entries(scores).sort((a, b) => b[1] - a[1]);
  const topScore = sorted[0][1];
  const topChars = sorted.filter(([, s]) => s === topScore).map(([c]) => c).slice(0, 2);

  return (
    <div className={styles.screen}>
      <div className={styles.header}>
        <span className={styles.logoMark}>DIGITAL NEST</span>
      </div>

      <div className={styles.content}>
        <p className={styles.eyebrow}>Your result</p>
        <ResultCard topChars={topChars} />
        <div className={styles.divider} />
        <DotMeter scores={scores} track={track} topChars={topChars} />
        <button className={styles.retake} onClick={onRetake}>
          ↩ Retake the quiz
        </button>
      </div>
    </div>
  );
}
