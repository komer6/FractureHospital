import { FC } from 'react';
import { ComparisonPatient } from '../../types';
import './Comparison.css';

interface Props {
  patientA: ComparisonPatient;
  patientB: ComparisonPatient;
  onChoose: (choice: 'A' | 'B') => void;
  disabled: boolean;
  result: { correct: boolean; correctChoice: 'A' | 'B'; valueA: number; valueB: number } | null;
  playerChoice: 'A' | 'B' | null;
}

const ComparisonGame: FC<Props> = ({ patientA, patientB, onChoose, disabled, result, playerChoice }) => {
  const renderPatientCard = (patient: ComparisonPatient, label: 'A' | 'B') => {
    const isChosen = playerChoice === label;
    const isCorrect = result?.correctChoice === label;
    const showResult = result !== null;

    let cardClass = 'comparison-card';
    if (showResult && isCorrect) cardClass += ' card-correct';
    if (showResult && isChosen && !isCorrect) cardClass += ' card-wrong';
    if (!showResult && !disabled) cardClass += ' card-clickable';

    return (
      <div className={cardClass} onClick={() => !disabled && onChoose(label)}>
        {/* Patient SVG */}
        <svg viewBox="0 0 100 130" className="comparison-patient-svg">
          {/* Body */}
          <rect x="30" y="55" width="40" height="45" fill="#b3e5fc" stroke="#81d4fa" strokeWidth="1" rx="6" />
          {/* Head */}
          <circle cx="50" cy="35" r="20" fill="#ffd4a8" stroke="#e8a87c" strokeWidth="1" />
          {/* Hair */}
          <ellipse cx="50" cy="22" rx="17" ry="10" fill={label === 'A' ? '#8d6e63' : '#f9a825'} />
          {/* Eyes */}
          <circle cx="43" cy="33" r="2.5" fill="#333" />
          <circle cx="57" cy="33" r="2.5" fill="#333" />
          {/* Mouth - smile */}
          <path d="M 42 42 Q 50 48 58 42" stroke="#333" strokeWidth="1.5" fill="none" />
          {/* Arms */}
          <rect x="18" y="60" width="12" height="30" fill="#ffd4a8" rx="6" />
          <rect x="70" y="60" width="12" height="30" fill="#ffd4a8" rx="6" />
          {/* Bandage on arm */}
          <rect x="18" y="62" width="12" height="25" fill="white" stroke="#e0e0e0" strokeWidth="0.5" rx="6" />
          {/* Health bar background */}
          <rect x="15" y="108" width="70" height="10" fill="#2d3748" rx="5" stroke="#4a5568" strokeWidth="0.5" />
          {/* Health bar fill */}
          <rect
            x="15"
            y="108"
            width={70 * (patient.fraction_numerator / patient.fraction_denominator)}
            height="10"
            fill={
              patient.fraction_numerator / patient.fraction_denominator > 0.6 ? '#48bb78' :
              patient.fraction_numerator / patient.fraction_denominator > 0.3 ? '#ecc94b' : '#fc8181'
            }
            rx="5"
          />
          {/* Result indicators */}
          {showResult && isCorrect && (
            <text x="50" y="12" textAnchor="middle" fontSize="14">✅</text>
          )}
          {showResult && isChosen && !isCorrect && (
            <text x="50" y="12" textAnchor="middle" fontSize="14">❌</text>
          )}
        </svg>

        <div className="comparison-name">{patient.name}</div>
        <div className="comparison-health">
          Health: <span className="health-fraction">{patient.health}</span>
        </div>

        {showResult && (
          <div className="comparison-value">
            = {Math.round((patient.fraction_numerator / patient.fraction_denominator) * 100)}%
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="comparison-scene">
      <h2 className="comparison-title">🏥 Who is Healthier?</h2>
      <p className="comparison-subtitle">Choose the patient with more health!</p>

      <div className="comparison-cards">
        {renderPatientCard(patientA, 'A')}
        <div className="vs-badge">VS</div>
        {renderPatientCard(patientB, 'B')}
      </div>

      {result && (
        <div className={`comparison-feedback ${result.correct ? 'feedback-correct' : 'feedback-wrong'}`}>
          {result.correct ? (
            <p>✅ Correct! {result.correctChoice === 'A' ? patientA.name : patientB.name} is healthier!</p>
          ) : (
            <div>
              <p>❌ Not quite! Let's compare:</p>
              <p className="comparison-explain">
                {patientA.name}: <strong>{patientA.health}</strong> = {Math.round(result.valueA * 100)}%
                &nbsp;&nbsp;{result.valueA > result.valueB ? '>' : '<'}&nbsp;&nbsp;
                {patientB.name}: <strong>{patientB.health}</strong> = {Math.round(result.valueB * 100)}%
              </p>
              <p className="comparison-tip">
                💡 Tip: To compare fractions, think about how much of the whole each one fills!
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default ComparisonGame;
