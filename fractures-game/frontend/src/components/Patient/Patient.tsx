import { FC } from 'react';
import './Patient.css';

interface Props {
  name: string;
  state: 'waiting' | 'happy' | 'crying' | 'celebrating';
}

const Patient: FC<Props> = ({ name, state }) => {
  return (
    <div className={`patient patient-${state}`}>
      <svg viewBox="0 0 120 160" className="patient-svg">
        {/* Body - hospital gown */}
        <rect x="35" y="70" width="50" height="60" fill="#b3e5fc" stroke="#81d4fa" strokeWidth="1.5" rx="8" />
        
        {/* Arms */}
        <rect x="20" y="75" width="15" height="40" fill="#ffd4a8" rx="7" />
        <rect x="85" y="75" width="15" height="40" fill="#ffd4a8" rx="7" />
        
        {/* Arm with cast/bandage (the injured one) */}
        <rect x="85" y="78" width="15" height="35" fill="white" stroke="#e0e0e0" strokeWidth="1" rx="7" />
        
        {/* Head */}
        <circle cx="60" cy="45" r="25" fill="#ffd4a8" stroke="#e8a87c" strokeWidth="1" />
        
        {/* Hair */}
        <ellipse cx="60" cy="30" rx="22" ry="12" fill="#8d6e63" />
        
        {/* Eyes */}
        {state === 'crying' ? (
          <>
            {/* Crying eyes - squinted */}
            <path d="M 48 42 Q 52 46 56 42" stroke="#333" strokeWidth="2" fill="none" />
            <path d="M 64 42 Q 68 46 72 42" stroke="#333" strokeWidth="2" fill="none" />
            {/* Tears */}
            <circle cx="50" cy="50" r="2" fill="#64b5f6" className="tear tear-1" />
            <circle cx="70" cy="50" r="2" fill="#64b5f6" className="tear tear-2" />
            <circle cx="48" cy="56" r="1.5" fill="#64b5f6" className="tear tear-3" />
            <circle cx="72" cy="56" r="1.5" fill="#64b5f6" className="tear tear-4" />
          </>
        ) : (
          <>
            {/* Normal/happy eyes */}
            <circle cx="52" cy="43" r="3" fill="#333" />
            <circle cx="68" cy="43" r="3" fill="#333" />
            {/* Eye sparkle */}
            <circle cx="53" cy="42" r="1" fill="white" />
            <circle cx="69" cy="42" r="1" fill="white" />
          </>
        )}
        
        {/* Mouth */}
        {state === 'crying' ? (
          <path d="M 50 58 Q 60 52 70 58" stroke="#333" strokeWidth="2" fill="none" />
        ) : state === 'happy' || state === 'celebrating' ? (
          <path d="M 50 55 Q 60 65 70 55" stroke="#333" strokeWidth="2" fill="none" />
        ) : (
          <line x1="52" y1="57" x2="68" y2="57" stroke="#333" strokeWidth="2" />
        )}
        
        {/* Celebrating extras */}
        {state === 'celebrating' && (
          <>
            <text x="10" y="20" fontSize="14">⭐</text>
            <text x="90" y="15" fontSize="14">🎉</text>
            <text x="5" y="80" fontSize="12">✨</text>
            <text x="100" y="70" fontSize="12">✨</text>
          </>
        )}

        {/* Legs */}
        <rect x="42" y="130" width="14" height="25" fill="#ffd4a8" rx="6" />
        <rect x="64" y="130" width="14" height="25" fill="#ffd4a8" rx="6" />
        
        {/* Hospital bed (simplified) */}
        <rect x="10" y="150" width="100" height="8" fill="#90a4ae" rx="4" />
      </svg>
      
      <div className="patient-name-tag">
        {state === 'crying' && <span className="state-emoji">😢</span>}
        {state === 'celebrating' && <span className="state-emoji">🎉</span>}
        {state === 'happy' && <span className="state-emoji">😊</span>}
        <span>{name}</span>
      </div>

      {state === 'crying' && (
        <div className="patient-speech crying-speech">
          Ouch! That's not where it hurts! 😭
        </div>
      )}
      {state === 'celebrating' && (
        <div className="patient-speech happy-speech">
          You found it, Doctor! Thank you! 🎉
        </div>
      )}
    </div>
  );
};

export default Patient;
