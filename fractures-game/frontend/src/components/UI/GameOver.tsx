import { FC } from 'react';
import './GameOver.css';

interface Props {
  score: number;
  round: number;
  difficulty: number;
  onRestart: () => void;
}

const GameOver: FC<Props> = ({ score, round, difficulty, onRestart }) => {
  const getRank = () => {
    if (score >= 5000) return { title: 'Legendary Healer', emoji: '🌟' };
    if (score >= 4700) return { title: 'World Health Director', emoji: '🌍' };
    if (score >= 4400) return { title: 'Nobel Prize Winner', emoji: '🏅' };
    if (score >= 4100) return { title: 'Medical Pioneer', emoji: '🔬' };
    if (score >= 3800) return { title: 'Brain Surgeon Elite', emoji: '🧠' };
    if (score >= 3500) return { title: 'Hospital Director', emoji: '🏥' };
    if (score >= 3300) return { title: 'Chief of Medicine', emoji: '👑' };
    if (score >= 3100) return { title: 'Chief Surgeon', emoji: '👨‍⚕️' };
    if (score >= 2900) return { title: 'Department Head', emoji: '🎖️' };
    if (score >= 2700) return { title: 'Lead Specialist', emoji: '⭐' };
    if (score >= 2500) return { title: 'Senior Surgeon', emoji: '🔪' };
    if (score >= 2350) return { title: 'Orthopedic Expert', emoji: '🦴' };
    if (score >= 2200) return { title: 'Trauma Surgeon', emoji: '🚑' };
    if (score >= 2050) return { title: 'Attending Physician', emoji: '💊' };
    if (score >= 1900) return { title: 'Senior Specialist', emoji: '🩻' };
    if (score >= 1750) return { title: 'Board Certified', emoji: '📜' };
    if (score >= 1600) return { title: 'Emergency Doctor', emoji: '🆘' };
    if (score >= 1500) return { title: 'Specialist Doctor', emoji: '🔍' };
    if (score >= 1400) return { title: 'Senior Resident', emoji: '🩺' };
    if (score >= 1300) return { title: 'Chief Resident', emoji: '📋' };
    if (score >= 1200) return { title: 'Resident Year 4', emoji: '4️⃣' };
    if (score >= 1100) return { title: 'Resident Year 3', emoji: '3️⃣' };
    if (score >= 1000) return { title: 'Resident Year 2', emoji: '2️⃣' };
    if (score >= 900) return { title: 'Resident Year 1', emoji: '1️⃣' };
    if (score >= 825) return { title: 'Junior Doctor', emoji: '💉' };
    if (score >= 750) return { title: 'Licensed Physician', emoji: '✅' };
    if (score >= 700) return { title: 'Passed Board Exam', emoji: '📝' };
    if (score >= 650) return { title: 'Medical Graduate', emoji: '🎓' };
    if (score >= 600) return { title: 'Final Year Student', emoji: '🎉' };
    if (score >= 550) return { title: 'Clinical Rotation', emoji: '🏨' };
    if (score >= 500) return { title: 'Hospital Trainee', emoji: '🧪' };
    if (score >= 450) return { title: '4th Year Med Student', emoji: '📖' };
    if (score >= 400) return { title: '3rd Year Med Student', emoji: '🔎' };
    if (score >= 360) return { title: '2nd Year Med Student', emoji: '📐' };
    if (score >= 320) return { title: '1st Year Med Student', emoji: '📚' };
    if (score >= 280) return { title: 'Pre-Med Graduate', emoji: '🎒' };
    if (score >= 250) return { title: 'Pre-Med Senior', emoji: '🧬' };
    if (score >= 220) return { title: 'Pre-Med Junior', emoji: '🧫' };
    if (score >= 190) return { title: 'Pre-Med Sophomore', emoji: '🔢' };
    if (score >= 160) return { title: 'Pre-Med Freshman', emoji: '🏫' };
    if (score >= 140) return { title: 'Biology Whiz', emoji: '🐸' };
    if (score >= 120) return { title: 'Science Club Star', emoji: '⚗️' };
    if (score >= 100) return { title: 'Honor Student', emoji: '🌟' };
    if (score >= 80) return { title: 'Class Helper', emoji: '🤝' };
    if (score >= 60) return { title: 'Curious Learner', emoji: '❓' };
    if (score >= 40) return { title: 'First Aider', emoji: '🩹' };
    if (score >= 20) return { title: 'Band-Aid Expert', emoji: '🤕' };
    if (score >= 10) return { title: 'Toy Doctor', emoji: '🧸' };
    return { title: 'New Recruit', emoji: '👶' };
  };

  const rank = getRank();

  return (
    <div className="game-over">
      <div className="game-over-content">
        <h1 className="game-over-title">Game Over!</h1>
        <div className="game-over-skull">💀</div>
        
        <div className="stats-card">
          <div className="stat-row">
            <span className="stat-label">Score</span>
            <span className="stat-value score-final">⭐ {score}</span>
          </div>
          <div className="stat-row">
            <span className="stat-label">Patients Treated</span>
            <span className="stat-value">{round}</span>
          </div>
          <div className="stat-row">
            <span className="stat-label">Max Difficulty</span>
            <span className="stat-value">Level {difficulty}</span>
          </div>
          <div className="stat-row rank-row">
            <span className="stat-label">Rank</span>
            <span className="stat-value rank-value">{rank.emoji} {rank.title}</span>
          </div>
        </div>

        <button className="restart-btn" onClick={onRestart}>
          🔄 Play Again
        </button>
      </div>
    </div>
  );
};

export default GameOver;
