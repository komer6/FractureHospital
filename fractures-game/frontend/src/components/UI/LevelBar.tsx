import { FC } from 'react';
import './LevelBar.css';

interface Props {
  currentLevel: number;
  totalLevels: number;
}

const LevelBar: FC<Props> = ({ currentLevel, totalLevels }) => {
  return (
    <div className="level-bar">
      <div className="level-indicator">
        Level {currentLevel} / {totalLevels}
      </div>
      <div className="level-dots">
        {Array.from({ length: totalLevels }, (_, i) => (
          <div
            key={i}
            className={`level-dot ${
              i + 1 < currentLevel ? 'completed' :
              i + 1 === currentLevel ? 'current' : 'upcoming'
            }`}
          >
            {i + 1 < currentLevel ? '✓' : i + 1}
          </div>
        ))}
      </div>
    </div>
  );
};

export default LevelBar;
