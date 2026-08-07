import { FC } from 'react';
import './ScoreBar.css';

interface Props {
  score: number;
  strikes: number;
  maxStrikes: number;
  difficulty: number;
  round: number;
}

const ScoreBar: FC<Props> = ({ score, strikes, maxStrikes, difficulty, round }) => {
  return (
    <div className="score-bar">
      <div className="score-section">
        <span className="score-label">⭐</span>
        <span className="score-value">{score}</span>
      </div>

      <div className="round-section">
        <span className="round-badge">Patient #{round + 1}</span>
        <span className="difficulty-badge">Lv.{difficulty}</span>
      </div>

      <div className="strikes-section">
        {Array.from({ length: maxStrikes }, (_, i) => (
          <span key={i} className={`heart ${i < maxStrikes - strikes ? 'alive' : 'dead'}`}>
            {i < maxStrikes - strikes ? '❤️' : '🖤'}
          </span>
        ))}
      </div>
    </div>
  );
};

export default ScoreBar;
