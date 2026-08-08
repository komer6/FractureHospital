import { FC, useState, useEffect, useRef } from 'react';
import DoctorAvatar from '../Doctor/DoctorAvatar';
import './ScoreBar.css';

interface Props {
  score: number;
  strikes: number;
  maxStrikes: number;
  difficulty: number;
  round: number;
}

const ScoreBar: FC<Props> = ({ score, strikes, maxStrikes, difficulty, round }) => {
  const [displayScore, setDisplayScore] = useState(score);
  const [newStrike, setNewStrike] = useState(-1);
  const prevStrikesRef = useRef(strikes);
  const animRef = useRef<number>(0);

  // Animated score count-up
  useEffect(() => {
    const start = displayScore;
    const end = score;
    if (start === end) return;
    const duration = 500;
    const startTime = performance.now();

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayScore(Math.round(start + (end - start) * eased));
      if (progress < 1) {
        animRef.current = requestAnimationFrame(tick);
      }
    };
    animRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(animRef.current);
  }, [score]);

  // Detect new strike for heart-break animation
  useEffect(() => {
    if (strikes > prevStrikesRef.current) {
      const deadIndex = maxStrikes - strikes;
      setNewStrike(deadIndex);
      const timer = setTimeout(() => setNewStrike(-1), 600);
      prevStrikesRef.current = strikes;
      return () => clearTimeout(timer);
    }
    prevStrikesRef.current = strikes;
  }, [strikes, maxStrikes]);

  return (
    <div className="score-bar">
      <div className="score-section">
        <DoctorAvatar mood="neutral" size="small" />
        <span className="score-label">⭐</span>
        <span className="score-value">{displayScore}</span>
      </div>

      <div className="round-section">
        <span className="round-badge">Patient #{round + 1}</span>
        <span className="difficulty-badge">Lv.{difficulty}</span>
      </div>

      <div className="strikes-section">
        {Array.from({ length: maxStrikes }, (_, i) => (
          <span
            key={i}
            className={`heart ${i < maxStrikes - strikes ? 'alive' : 'dead'} ${i === newStrike ? 'heart-breaking' : ''}`}
          >
            {i < maxStrikes - strikes ? '❤️' : '🖤'}
          </span>
        ))}
      </div>
    </div>
  );
};

export default ScoreBar;
