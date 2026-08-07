import { FC } from 'react';
import './Hospital.css';

interface Props {
  onStart: () => void;
  patientName: string;
  levelNumber: number;
}

const HospitalLobby: FC<Props> = ({ onStart, patientName, levelNumber }) => {
  return (
    <div className="hospital-lobby">
      <div className="hospital-building">
        {/* Hospital SVG */}
        <svg viewBox="0 0 400 300" className="hospital-svg">
          {/* Building */}
          <rect x="50" y="80" width="300" height="200" fill="#f0f4f8" stroke="#cbd5e0" strokeWidth="2" rx="4" />
          {/* Roof */}
          <rect x="40" y="70" width="320" height="20" fill="#4a90d9" rx="4" />
          {/* Windows */}
          <rect x="80" y="110" width="40" height="40" fill="#bee3f8" stroke="#4a90d9" strokeWidth="2" rx="2" />
          <rect x="140" y="110" width="40" height="40" fill="#bee3f8" stroke="#4a90d9" strokeWidth="2" rx="2" />
          <rect x="220" y="110" width="40" height="40" fill="#bee3f8" stroke="#4a90d9" strokeWidth="2" rx="2" />
          <rect x="280" y="110" width="40" height="40" fill="#bee3f8" stroke="#4a90d9" strokeWidth="2" rx="2" />
          {/* Door */}
          <rect x="170" y="200" width="60" height="80" fill="#4a90d9" rx="4" />
          <circle cx="220" cy="240" r="4" fill="#ffd700" />
          {/* Cross */}
          <rect x="190" y="85" width="20" height="40" fill="#e53e3e" rx="2" />
          <rect x="180" y="95" width="40" height="20" fill="#e53e3e" rx="2" />
          {/* Sign */}
          <text x="200" y="65" textAnchor="middle" fontSize="16" fill="#fff" fontWeight="bold">
            Dr. Fracture's Hospital
          </text>
        </svg>
      </div>

      <div className="lobby-info">
        <h1 className="lobby-title">🏥 Dr. Fracture's Hospital</h1>
        <div className="patient-card">
          <div className="patient-card-header">📋 Patient Chart</div>
          <div className="patient-card-body">
            <p><strong>Patient:</strong> {patientName}</p>
            <p><strong>Room:</strong> {levelNumber}</p>
            <p><strong>Status:</strong> Waiting for Doctor</p>
          </div>
        </div>
        <button className="start-btn" onClick={onStart}>
          🩺 See Next Patient
        </button>
      </div>
    </div>
  );
};

export default HospitalLobby;
