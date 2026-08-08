import { FC, useRef, useState } from 'react';
import './BoneMarker.css';

interface Props {
  onMark: (position: number) => void;
  disabled: boolean;
  markedPosition: number | null;
  correctPosition: number | null;
  isCorrect: boolean | null;
  fractionNumerator?: number;
  fractionDenominator?: number;
}

const BoneMarker: FC<Props> = ({ onMark, disabled, markedPosition, isCorrect, fractionNumerator, fractionDenominator }) => {
  const svgRef = useRef<SVGSVGElement>(null);
  const [hoverPos, setHoverPos] = useState<number | null>(null);

  const BONE_X = 40;
  const BONE_WIDTH = 220;

  const getPositionFromEvent = (e: React.MouseEvent<SVGSVGElement>) => {
    if (!svgRef.current) return null;
    const svg = svgRef.current;
    const rect = svg.getBoundingClientRect();
    const scaleX = 300 / rect.width;
    const svgX = (e.clientX - rect.left) * scaleX;
    const position = (svgX - BONE_X) / BONE_WIDTH;
    return Math.max(0, Math.min(1, position));
  };

  const handleClick = (e: React.MouseEvent<SVGSVGElement>) => {
    if (disabled) return;
    const pos = getPositionFromEvent(e);
    if (pos !== null) {
      onMark(pos);
    }
  };

  const handleMouseMove = (e: React.MouseEvent<SVGSVGElement>) => {
    if (disabled) return;
    const pos = getPositionFromEvent(e);
    setHoverPos(pos);
  };

  const handleMouseLeave = () => {
    setHoverPos(null);
  };

  const posToX = (pos: number) => BONE_X + pos * BONE_WIDTH;

  return (
    <div className="bone-marker-container">
      <h2 className="marker-title">👆 Tap where the fracture is!</h2>
      <div className="bone-wrapper">
        <svg
          ref={svgRef}
          viewBox="0 0 300 160"
          className={`bone-svg ${disabled ? 'disabled' : 'active'}`}
          onClick={handleClick}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
        >
          <defs>
            {/* Bone gradient - pale white-grey like real bone on X-ray */}
            <linearGradient id="bone-fill" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#e8e4dc" />
              <stop offset="50%" stopColor="#d4cfc4" />
              <stop offset="100%" stopColor="#c0b8a8" />
            </linearGradient>
            {/* Inner bone marrow */}
            <linearGradient id="marrow-fill" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#f0ece4" />
              <stop offset="100%" stopColor="#e0d8cc" />
            </linearGradient>
            {/* Subtle glow for active state */}
            <filter id="bone-active-glow">
              <feGaussianBlur stdDeviation="2" result="blur" />
              <feFlood floodColor="#88ccff" floodOpacity="0.3" result="color" />
              <feComposite in="color" in2="blur" operator="in" result="glow" />
              <feMerge>
                <feMergeNode in="glow" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
            <filter id="bone-shadow">
              <feDropShadow dx="1" dy="2" stdDeviation="1.5" floodOpacity="0.2" />
            </filter>
          </defs>

          {/* Dark X-ray background */}
          <rect width="300" height="160" fill="#0a1420" rx="10" />
          {/* Subtle scan lines */}
          {[20, 40, 60, 80, 100, 120, 140].map(y => (
            <line key={y} x1="0" y1={y} x2="300" y2={y} stroke="#112030" strokeWidth="0.5" />
          ))}

          {/* Arm soft tissue silhouette (dark grey on X-ray) */}
          <ellipse cx="150" cy="84" rx="135" ry="38" fill="#18283c" stroke="#1e3048" strokeWidth="1" />

          {/* Main bone - realistic long bone shape (like humerus/radius) */}
          <g filter={!disabled ? 'url(#bone-active-glow)' : 'url(#bone-shadow)'}>
            {/* Bone shaft (diaphysis) - slightly curved */}
            <path
              d={`M ${BONE_X + 20} 74 
                  L ${BONE_X + BONE_WIDTH - 20} 74 
                  Q ${BONE_X + BONE_WIDTH - 15} 74, ${BONE_X + BONE_WIDTH - 15} 78
                  L ${BONE_X + BONE_WIDTH - 15} 90
                  Q ${BONE_X + BONE_WIDTH - 15} 94, ${BONE_X + BONE_WIDTH - 20} 94
                  L ${BONE_X + 20} 94 
                  Q ${BONE_X + 15} 94, ${BONE_X + 15} 90
                  L ${BONE_X + 15} 78
                  Q ${BONE_X + 15} 74, ${BONE_X + 20} 74
                  Z`}
              fill="url(#bone-fill)"
              stroke="#9a9080"
              strokeWidth="1.5"
            />

            {/* Medullary cavity (inner marrow channel) */}
            <rect
              x={BONE_X + 22}
              y="78"
              width={BONE_WIDTH - 44}
              height="12"
              fill="url(#marrow-fill)"
              rx="6"
              opacity="0.5"
            />

            {/* Left epiphysis (proximal end - wider knob) */}
            <ellipse cx={BONE_X + 10} cy="84" rx="16" ry="18" fill="url(#bone-fill)" stroke="#9a9080" strokeWidth="1.5" />
            {/* Articular surface detail */}
            <ellipse cx={BONE_X + 5} cy="84" rx="6" ry="12" fill="none" stroke="#b0a898" strokeWidth="0.7" opacity="0.6" />
            {/* Trabecular pattern (spongy bone) */}
            <path d={`M ${BONE_X + 4} 78 Q ${BONE_X + 10} 82 ${BONE_X + 8} 86`} stroke="#b8b0a0" strokeWidth="0.5" fill="none" opacity="0.4" />
            <path d={`M ${BONE_X + 8} 76 Q ${BONE_X + 14} 80 ${BONE_X + 12} 90`} stroke="#b8b0a0" strokeWidth="0.5" fill="none" opacity="0.4" />

            {/* Right epiphysis (distal end) */}
            <ellipse cx={BONE_X + BONE_WIDTH - 10} cy="84" rx="16" ry="18" fill="url(#bone-fill)" stroke="#9a9080" strokeWidth="1.5" />
            <ellipse cx={BONE_X + BONE_WIDTH - 5} cy="84" rx="6" ry="12" fill="none" stroke="#b0a898" strokeWidth="0.7" opacity="0.6" />
            <path d={`M ${BONE_X + BONE_WIDTH - 8} 78 Q ${BONE_X + BONE_WIDTH - 14} 82 ${BONE_X + BONE_WIDTH - 12} 88`} stroke="#b8b0a0" strokeWidth="0.5" fill="none" opacity="0.4" />
            <path d={`M ${BONE_X + BONE_WIDTH - 4} 80 Q ${BONE_X + BONE_WIDTH - 10} 84 ${BONE_X + BONE_WIDTH - 8} 90`} stroke="#b8b0a0" strokeWidth="0.5" fill="none" opacity="0.4" />

            {/* Cortical bone edges (periosteum) - subtle highlight */}
            <line x1={BONE_X + 22} y1="75" x2={BONE_X + BONE_WIDTH - 22} y2="75" stroke="#f0ece4" strokeWidth="0.5" opacity="0.4" />
            
            {/* Small crack details on shaft */}
            <path d={`M ${BONE_X + 70} 76 L ${BONE_X + 72} 80`} stroke="#a09888" strokeWidth="0.4" fill="none" opacity="0.5" />
            <path d={`M ${BONE_X + 140} 92 L ${BONE_X + 143} 88`} stroke="#a09888" strokeWidth="0.4" fill="none" opacity="0.5" />
          </g>

          {/* Pulsing indicator when interactive */}
          {!disabled && (
            <g>
              <rect x={BONE_X + 15} y="72" width={BONE_WIDTH - 30} height="24" fill="none" stroke="#88ccff" strokeWidth="0.5" rx="4" opacity="0.4">
                <animate attributeName="opacity" values="0.2;0.5;0.2" dur="2s" repeatCount="indefinite" />
              </rect>
            </g>
          )}

          {/* Scale markers */}
          {[0, 0.25, 0.5, 0.75, 1].map((pos) => (
            <line
              key={pos}
              x1={posToX(pos)}
              y1="108"
              x2={posToX(pos)}
              y2="114"
              stroke="#999"
              strokeWidth="1"
              opacity="0.6"
            />
          ))}
          <line x1={BONE_X} y1="111" x2={BONE_X + BONE_WIDTH} y2="111" stroke="#666" strokeWidth="0.5" opacity="0.4" />

          {/* Hover indicator */}
          {hoverPos !== null && !disabled && (
            <g>
              <line
                x1={posToX(hoverPos)}
                y1="58"
                x2={posToX(hoverPos)}
                y2="108"
                stroke="#88ccff"
                strokeWidth="2"
                strokeDasharray="4,3"
                opacity="0.8"
              />
              <circle cx={posToX(hoverPos)} cy="84" r="6" fill="none" stroke="#88ccff" strokeWidth="2" opacity="0.8" />
              {/* Crosshair */}
              <line x1={posToX(hoverPos) - 10} y1="84" x2={posToX(hoverPos) - 4} y2="84" stroke="#88ccff" strokeWidth="1" opacity="0.6" />
              <line x1={posToX(hoverPos) + 4} y1="84" x2={posToX(hoverPos) + 10} y2="84" stroke="#88ccff" strokeWidth="1" opacity="0.6" />
            </g>
          )}

          {/* Marked position */}
          {markedPosition !== null && (
            <g>
              <line
                x1={posToX(markedPosition)}
                y1="58"
                x2={posToX(markedPosition)}
                y2="108"
                stroke={isCorrect ? '#48bb78' : '#fc8181'}
                strokeWidth="3"
              />
              <circle
                cx={posToX(markedPosition)}
                cy="84"
                r="8"
                fill={isCorrect ? '#48bb78' : '#fc8181'}
                stroke="white"
                strokeWidth="2"
              />
              <text
                x={posToX(markedPosition)}
                y="52"
                textAnchor="middle"
                fontSize="14"
                fill={isCorrect ? '#48bb78' : '#fc8181'}
                fontWeight="bold"
              >
                {isCorrect ? '✓' : '✗'}
              </text>
            </g>
          )}

          {/* Show fraction divisions on wrong answer */}
          {isCorrect === false && fractionDenominator && fractionNumerator && (
            <g>
              {/* Division lines for denominator */}
              {Array.from({ length: fractionDenominator - 1 }, (_, i) => {
                const pos = (i + 1) / fractionDenominator;
                return (
                  <g key={i}>
                    <line
                      x1={posToX(pos)}
                      y1="60"
                      x2={posToX(pos)}
                      y2="106"
                      stroke="#ffd700"
                      strokeWidth="1.5"
                      strokeDasharray="3,2"
                      opacity="0.8"
                    />
                    <text
                      x={posToX(pos)}
                      y="148"
                      textAnchor="middle"
                      fontSize="9"
                      fill="#ffd700"
                    >
                      {i + 1}/{fractionDenominator}
                    </text>
                  </g>
                );
              })}
              {/* Highlight the numerator section */}
              <rect
                x={BONE_X}
                y="66"
                width={(fractionNumerator / fractionDenominator) * BONE_WIDTH}
                height="36"
                fill="#48bb78"
                opacity="0.12"
                rx="6"
              />
              {/* Correct position marker */}
              <line
                x1={posToX(fractionNumerator / fractionDenominator)}
                y1="58"
                x2={posToX(fractionNumerator / fractionDenominator)}
                y2="108"
                stroke="#48bb78"
                strokeWidth="3"
              />
              <circle
                cx={posToX(fractionNumerator / fractionDenominator)}
                cy="84"
                r="7"
                fill="#48bb78"
                opacity="0.7"
                stroke="white"
                strokeWidth="1.5"
              />
              <text
                x={posToX(fractionNumerator / fractionDenominator)}
                y="138"
                textAnchor="middle"
                fontSize="10"
                fill="#48bb78"
                fontWeight="bold"
              >
                ✓ {fractionNumerator}/{fractionDenominator}
              </text>
            </g>
          )}

          {/* Labels */}
          <text x={BONE_X} y="130" textAnchor="middle" fontSize="10" fill="#aaa">0</text>
          <text x={BONE_X + BONE_WIDTH} y="130" textAnchor="middle" fontSize="10" fill="#aaa">1</text>
        </svg>
      </div>
      {!disabled && <p className="marker-hint">Click on the bone to mark the fracture location</p>}
    </div>
  );
};

export default BoneMarker;
