import { FC } from 'react';
import './XRay.css';

interface Props {
  fractionNumerator: number;
  fractionDenominator: number;
  description: string;
  hint: string;
  onReady: () => void;
}

const XRayDisplay: FC<Props> = ({ fractionNumerator, fractionDenominator, description, hint, onReady }) => {
  return (
    <div className="xray-scene">
      {/* Ambient floating dust particles */}
      <div className="xray-particles">
        <span className="particle p1"></span>
        <span className="particle p2"></span>
        <span className="particle p3"></span>
        <span className="particle p4"></span>
        <span className="particle p5"></span>
      </div>

      <div className="xray-monitor">
        <div className="monitor-frame">
          <div className="monitor-header">
            <span className="monitor-dot red"></span>
            <span className="monitor-dot yellow"></span>
            <span className="monitor-dot green"></span>
            <span className="monitor-title">X-RAY SCAN</span>
          </div>
          <div className="xray-screen">
            <svg viewBox="0 0 300 200" className="xray-svg">
              {/* Dark X-ray background */}
              <rect width="300" height="200" fill="#0a1628" />
              
              {/* Arm silhouette */}
              <ellipse cx="150" cy="100" rx="120" ry="35" fill="#0d2137" stroke="#1a3a5c" strokeWidth="1" />
              
              {/* Bone - the main interactive element */}
              <rect x="40" y="90" width="220" height="20" fill="#c8dce8" rx="10" opacity="0.9" />
              
              {/* Bone ends (epiphysis) */}
              <ellipse cx="45" cy="100" rx="15" ry="14" fill="#d4e6f1" opacity="0.85" />
              <ellipse cx="255" cy="100" rx="15" ry="14" fill="#d4e6f1" opacity="0.85" />
              
              {/* Fracture line indicator - glowing */}
              <line x1="150" y1="60" x2="150" y2="65" stroke="#ff4444" strokeWidth="2" opacity="0.6" />
              <text x="150" y="55" textAnchor="middle" fontSize="10" fill="#ff6b6b" className="blink">
                ⚠ FRACTURE DETECTED
              </text>

              {/* X-ray scan lines effect - animated */}
              {[...Array(8)].map((_, i) => (
                <line
                  key={i}
                  x1="0"
                  y1={25 * i + 10}
                  x2="300"
                  y2={25 * i + 10}
                  stroke="#1a4a7a"
                  strokeWidth="0.5"
                  opacity="0.3"
                  className="scan-line"
                  style={{ animationDelay: `${i * 0.2}s` }}
                />
              ))}
            </svg>
          </div>
        </div>
      </div>

      <div className="xray-info">
        <div className="diagnosis-card">
          <h2>📋 Diagnosis</h2>
          <p className="diagnosis-text">{description}</p>
          <div className="fraction-display">
            <span className="fraction-num">{fractionNumerator}</span>
            <span className="fraction-line"></span>
            <span className="fraction-den">{fractionDenominator}</span>
          </div>
          <p className="hint-text">💡 {hint}</p>
        </div>
        <button className="treat-btn" onClick={onReady}>
          ✋ Mark the Fracture
        </button>
      </div>
    </div>
  );
};

export default XRayDisplay;
