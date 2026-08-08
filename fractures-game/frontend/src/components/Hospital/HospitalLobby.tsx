import { FC } from 'react';
import DoctorAvatar from '../Doctor/DoctorAvatar';
import './Hospital.css';

interface Props {
  onStart: () => void;
  patientName: string;
  levelNumber: number;
}

const HospitalLobby: FC<Props> = ({ onStart, patientName, levelNumber }) => {
  return (
    <div className="hospital-lobby">
      <div className="hospital-bg-layer">
        <img src="/images/hospital-bg.png" alt="Hospital" className="hospital-bg-img" />
        {/* Ambient drifting clouds */}
        <div className="cloud cloud-1"></div>
        <div className="cloud cloud-2"></div>
        <div className="cloud cloud-3"></div>
      </div>

      <div className="lobby-content">
        <h1 className="lobby-title">🏥 Dr. Fracture's Hospital</h1>

        <div className="lobby-row">
          <div className="lobby-info">
            <div className="doctor-speech">
              <p>Let me check on the next patient...</p>
            </div>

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

          <DoctorAvatar mood="neutral" size="large" />
        </div>
      </div>
    </div>
  );
};

export default HospitalLobby;
