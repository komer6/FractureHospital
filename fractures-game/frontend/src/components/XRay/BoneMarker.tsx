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
  const boneRef = useRef<SVGRectElement>(null);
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
          {/* Arm background */}
          <ellipse cx="150" cy="80" rx="130" ry="40" fill="#ffd4a8" stroke="#e8a87c" strokeWidth="2" />
          
          {/* Bone visible through skin (semi-transparent) */}
          <rect
            ref={boneRef}
            x={BONE_X}
            y="70"
            width={BONE_WIDTH}
            height="20"
            fill="#f5e6d3"
            stroke="#d4a574"
            strokeWidth="1.5"
            rx="10"
            opacity="0.7"
          />
          
          {/* Bone ends */}
          <ellipse cx={BONE_X + 5} cy="80" rx="12" ry="12" fill="#f5e6d3" stroke="#d4a574" strokeWidth="1.5" opacity="0.7" />
          <ellipse cx={BONE_X + BONE_WIDTH - 5} cy="80" rx="12" ry="12" fill="#f5e6d3" stroke="#d4a574" strokeWidth="1.5" opacity="0.7" />

          {/* Scale markers */}
          {[0, 0.25, 0.5, 0.75, 1].map((pos) => (
            <line
              key={pos}
              x1={posToX(pos)}
              y1="105"
              x2={posToX(pos)}
              y2="110"
              stroke="#888"
              strokeWidth="1"
            />
          ))}
          <line x1={BONE_X} y1="108" x2={BONE_X + BONE_WIDTH} y2="108" stroke="#666" strokeWidth="0.5" />

          {/* Hover indicator */}
          {hoverPos !== null && !disabled && (
            <g>
              <line
                x1={posToX(hoverPos)}
                y1="55"
                x2={posToX(hoverPos)}
                y2="105"
                stroke="#ffd700"
                strokeWidth="2"
                strokeDasharray="4,3"
                opacity="0.7"
              />
              <circle cx={posToX(hoverPos)} cy="80" r="6" fill="none" stroke="#ffd700" strokeWidth="2" opacity="0.7" />
            </g>
          )}

          {/* Marked position */}
          {markedPosition !== null && (
            <g>
              <line
                x1={posToX(markedPosition)}
                y1="55"
                x2={posToX(markedPosition)}
                y2="105"
                stroke={isCorrect ? '#48bb78' : '#fc8181'}
                strokeWidth="3"
              />
              <circle
                cx={posToX(markedPosition)}
                cy="80"
                r="8"
                fill={isCorrect ? '#48bb78' : '#fc8181'}
                stroke="white"
                strokeWidth="2"
              />
              <text
                x={posToX(markedPosition)}
                y="50"
                textAnchor="middle"
                fontSize="12"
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
                      y1="58"
                      x2={posToX(pos)}
                      y2="102"
                      stroke="#ffd700"
                      strokeWidth="1.5"
                      strokeDasharray="3,2"
                      opacity="0.8"
                    />
                    <text
                      x={posToX(pos)}
                      y="145"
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
                y="64"
                width={(fractionNumerator / fractionDenominator) * BONE_WIDTH}
                height="32"
                fill="#48bb78"
                opacity="0.15"
                rx="4"
              />
              {/* Correct position marker */}
              <line
                x1={posToX(fractionNumerator / fractionDenominator)}
                y1="55"
                x2={posToX(fractionNumerator / fractionDenominator)}
                y2="105"
                stroke="#48bb78"
                strokeWidth="3"
              />
              <circle
                cx={posToX(fractionNumerator / fractionDenominator)}
                cy="80"
                r="7"
                fill="#48bb78"
                opacity="0.7"
                stroke="white"
                strokeWidth="1.5"
              />
              <text
                x={posToX(fractionNumerator / fractionDenominator)}
                y="135"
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
      {!disabled && <p className="marker-hint">Click on the arm to mark the fracture location</p>}
    </div>
  );
};

export default BoneMarker;
