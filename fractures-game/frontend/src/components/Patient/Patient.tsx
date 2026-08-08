import { FC, useMemo } from 'react';
import './Patient.css';

interface Props {
  name: string;
  state: 'waiting' | 'happy' | 'crying' | 'celebrating';
}

const CRYING_LINES = [
  "OUCH!! That's NOT where it hurts!! 😭😭",
  "WRONG SPOT, Doc!! I'm in PAIN here!! 💀",
  "AAAGH!! Are you even a REAL doctor?! 😱",
  "MY BONE!! That's the WRONG place!! 😭",
  "NOOO!! It hurts somewhere ELSE!! 🤕",
  "OWWWW!! Did you even go to med school?! 😤",
  "THAT HURTS MORE NOW!! Wrong spot!! 😭😭😭",
];

const CELEBRATING_LINES = [
  "YES!! You FOUND it!! I'm HEALED!! 🎉🎉🎉",
  "WOOHOO!! Best doctor EVER!! 🏆✨",
  "I CAN MOVE AGAIN!! THANK YOU!! 🥳🎊",
  "AMAZING!! You're a GENIUS, Doc!! 🌟💪",
  "MIRACLE WORKER!! I feel BRAND NEW!! 🎉🙌",
  "YOU DID IT!! I'm doing a HAPPY DANCE!! 💃🕺",
  "WOW!! That was PERFECT!! You're THE BEST!! ⭐🎉",
];

const Patient: FC<Props> = ({ name, state }) => {
  const speechLine = useMemo(() => {
    if (state === 'crying') return CRYING_LINES[Math.floor(Math.random() * CRYING_LINES.length)];
    if (state === 'celebrating') return CELEBRATING_LINES[Math.floor(Math.random() * CELEBRATING_LINES.length)];
    return '';
  }, [state]);

  return (
    <div className={`patient patient-${state}`}>
      <svg viewBox="0 0 120 180" className="patient-svg">
        {/* Celebrating effects - confetti and stars */}
        {state === 'celebrating' && (
          <>
            <text x="5" y="18" fontSize="16" className="confetti-1">🎉</text>
            <text x="95" y="12" fontSize="16" className="confetti-2">⭐</text>
            <text x="0" y="90" fontSize="14" className="confetti-3">✨</text>
            <text x="105" y="75" fontSize="14" className="confetti-4">🎊</text>
            <text x="50" y="10" fontSize="12" className="confetti-5">💫</text>
            <text x="15" y="55" fontSize="10" className="confetti-6">⭐</text>
            <text x="100" y="45" fontSize="10" className="confetti-7">✨</text>
          </>
        )}

        {/* Crying effects - dramatic */}
        {state === 'crying' && (
          <>
            <text x="8" y="25" fontSize="14" className="pain-star-1">💢</text>
            <text x="90" y="20" fontSize="14" className="pain-star-2">💢</text>
            <text x="55" y="12" fontSize="12" className="pain-star-3">😵</text>
          </>
        )}

        {/* Body - hospital gown */}
        <rect x="35" y="70" width="50" height="60" fill="#b3e5fc" stroke="#81d4fa" strokeWidth="1.5" rx="8" />
        
        {/* Arms */}
        <rect x="20" y="75" width="15" height="40" fill="#ffd4a8" rx="7" />
        <rect x="85" y="75" width="15" height="40" fill="#ffd4a8" rx="7" />
        
        {/* Arm with cast/bandage (the injured one) */}
        <rect x="85" y="78" width="15" height="35" fill="white" stroke="#e0e0e0" strokeWidth="1" rx="7" />
        
        {/* Crying arm gesture - raised in pain */}
        {state === 'crying' && (
          <rect x="16" y="60" width="15" height="40" fill="#ffd4a8" rx="7" transform="rotate(-20, 23, 80)" className="flail-arm" />
        )}
        
        {/* Celebrating arm gesture - both arms up */}
        {state === 'celebrating' && (
          <>
            <rect x="16" y="50" width="14" height="38" fill="#ffd4a8" rx="7" transform="rotate(-30, 23, 70)" />
            <rect x="90" y="50" width="14" height="38" fill="#ffd4a8" rx="7" transform="rotate(30, 97, 70)" />
          </>
        )}

        {/* Head */}
        <circle cx="60" cy="45" r="25" fill="#ffd4a8" stroke="#e8a87c" strokeWidth="1" />
        
        {/* Crying - red/flushed cheeks */}
        {state === 'crying' && (
          <>
            <circle cx="45" cy="52" r="5" fill="#ff8a80" opacity="0.4" />
            <circle cx="75" cy="52" r="5" fill="#ff8a80" opacity="0.4" />
          </>
        )}

        {/* Celebrating - rosy cheeks */}
        {state === 'celebrating' && (
          <>
            <circle cx="45" cy="52" r="5" fill="#f48fb1" opacity="0.3" />
            <circle cx="75" cy="52" r="5" fill="#f48fb1" opacity="0.3" />
          </>
        )}

        {/* Hair */}
        <ellipse cx="60" cy="30" rx="22" ry="12" fill="#8d6e63" />
        
        {/* Eyes */}
        {state === 'crying' ? (
          <>
            {/* Crying eyes - tightly shut, X shapes for dramatic pain */}
            <path d="M 47 40 L 55 46" stroke="#333" strokeWidth="2.5" fill="none" />
            <path d="M 55 40 L 47 46" stroke="#333" strokeWidth="2.5" fill="none" />
            <path d="M 65 40 L 73 46" stroke="#333" strokeWidth="2.5" fill="none" />
            <path d="M 73 40 L 65 46" stroke="#333" strokeWidth="2.5" fill="none" />
            {/* Lots of tears streaming down */}
            <circle cx="47" cy="50" r="2.5" fill="#64b5f6" className="tear tear-1" />
            <circle cx="73" cy="50" r="2.5" fill="#64b5f6" className="tear tear-2" />
            <circle cx="45" cy="58" r="2" fill="#42a5f5" className="tear tear-3" />
            <circle cx="75" cy="58" r="2" fill="#42a5f5" className="tear tear-4" />
            <circle cx="49" cy="64" r="1.5" fill="#64b5f6" className="tear tear-5" />
            <circle cx="71" cy="64" r="1.5" fill="#64b5f6" className="tear tear-6" />
            {/* Sweat drops */}
            <circle cx="38" cy="38" r="2" fill="#90caf9" className="sweat" />
          </>
        ) : state === 'celebrating' ? (
          <>
            {/* Super happy eyes - big sparkly */}
            <circle cx="52" cy="43" r="4" fill="#333" />
            <circle cx="68" cy="43" r="4" fill="#333" />
            {/* Big sparkle */}
            <circle cx="54" cy="41" r="2" fill="white" />
            <circle cx="70" cy="41" r="2" fill="white" />
            {/* Star eyes */}
            <text x="48" y="46" fontSize="6" className="star-eye">⭐</text>
            <text x="64" y="46" fontSize="6" className="star-eye">⭐</text>
          </>
        ) : (
          <>
            {/* Normal eyes */}
            <circle cx="52" cy="43" r="3" fill="#333" />
            <circle cx="68" cy="43" r="3" fill="#333" />
            {/* Eye sparkle */}
            <circle cx="53" cy="42" r="1" fill="white" />
            <circle cx="69" cy="42" r="1" fill="white" />
          </>
        )}
        
        {/* Mouth */}
        {state === 'crying' ? (
          <>
            {/* Wide open crying mouth */}
            <ellipse cx="60" cy="60" rx="8" ry="6" fill="#c62828" stroke="#333" strokeWidth="1.5" />
            {/* Tongue */}
            <ellipse cx="60" cy="62" rx="4" ry="3" fill="#ef5350" />
          </>
        ) : state === 'happy' || state === 'celebrating' ? (
          <>
            {/* Huge excited smile */}
            <path d="M 46 54 Q 60 70 74 54" stroke="#333" strokeWidth="2.5" fill="#fff3e0" />
            {/* Teeth showing */}
            <rect x="52" y="54" width="16" height="5" fill="white" stroke="#eee" strokeWidth="0.5" rx="2" />
          </>
        ) : (
          <line x1="52" y1="57" x2="68" y2="57" stroke="#333" strokeWidth="2" />
        )}

        {/* Legs */}
        <rect x="42" y="130" width="14" height="25" fill="#ffd4a8" rx="6" />
        <rect x="64" y="130" width="14" height="25" fill="#ffd4a8" rx="6" />
        
        {/* Celebrating jump - legs bent */}
        {state === 'celebrating' && (
          <>
            <rect x="42" y="128" width="14" height="20" fill="#ffd4a8" rx="6" transform="rotate(-5, 49, 138)" />
            <rect x="64" y="128" width="14" height="20" fill="#ffd4a8" rx="6" transform="rotate(5, 71, 138)" />
          </>
        )}
        
        {/* Hospital bed (simplified) */}
        <rect x="10" y="155" width="100" height="8" fill="#90a4ae" rx="4" />
      </svg>
      
      <div className="patient-name-tag">
        {state === 'crying' && <span className="state-emoji">😭</span>}
        {state === 'celebrating' && <span className="state-emoji">🥳</span>}
        {state === 'happy' && <span className="state-emoji">😊</span>}
        {state === 'waiting' && <span className="state-emoji">🤕</span>}
        <span>{name}</span>
      </div>

      {(state === 'crying' || state === 'celebrating') && (
        <div className={`patient-speech ${state === 'crying' ? 'crying-speech' : 'happy-speech'}`}>
          {speechLine}
        </div>
      )}
    </div>
  );
};

export default Patient;
