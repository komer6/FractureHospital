import { FC, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import HospitalLobby from '../Hospital/HospitalLobby';
import XRayDisplay from '../XRay/XRayDisplay';
import BoneMarker from '../XRay/BoneMarker';
import Patient from '../Patient/Patient';
import ComparisonGame from '../Comparison/ComparisonGame';
import DoctorAvatar from '../Doctor/DoctorAvatar';
import ScoreBar from '../UI/ScoreBar';
import GameOver from '../UI/GameOver';
import { generateLevel, checkAnswer, generateComparison, checkComparison } from '../../services/api';
import { Level, ComparisonLevel, Scenario, GamePhase } from '../../types';
import './GameContainer.css';

const MAX_STRIKES = 5;

const pageVariants = {
  initial: { opacity: 0, y: 20, scale: 0.98 },
  animate: { opacity: 1, y: 0, scale: 1 },
  exit: { opacity: 0, y: -20, scale: 0.98 },
};

const pageTransition = { duration: 0.35, ease: [0.4, 0, 0.2, 1] as const };

const GameContainer: FC = () => {
  const [scenario, setScenario] = useState<Scenario>('marking');
  const [currentLevel, setCurrentLevel] = useState<Level | null>(null);
  const [comparisonLevel, setComparisonLevel] = useState<ComparisonLevel | null>(null);
  const [phase, setPhase] = useState<GamePhase>('lobby');
  const [markedPosition, setMarkedPosition] = useState<number | null>(null);
  const [correctPosition, setCorrectPosition] = useState<number | null>(null);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [comparisonResult, setComparisonResult] = useState<{ correct: boolean; correctChoice: 'A' | 'B'; valueA: number; valueB: number } | null>(null);
  const [playerChoice, setPlayerChoice] = useState<'A' | 'B' | null>(null);
  const [score, setScore] = useState(0);
  const [strikes, setStrikes] = useState(0);
  const [difficulty, setDifficulty] = useState(1);
  const [roundNumber, setRoundNumber] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const pickScenario = (round: number): Scenario => {
    // First round is always marking, then alternate randomly
    if (round <= 1) return 'marking';
    return Math.random() > 0.5 ? 'comparison' : 'marking';
  };

  const loadNextLevel = async (nextRound?: number) => {
    setLoading(true);
    const nextScenario = pickScenario(nextRound ?? roundNumber);
    setScenario(nextScenario);

    try {
      if (nextScenario === 'comparison') {
        const level = await generateComparison(difficulty);
        setComparisonLevel(level);
        setCurrentLevel(null);
      } else {
        const level = await generateLevel(difficulty);
        setCurrentLevel(level);
        setComparisonLevel(null);
      }
      setLoading(false);
      setPhase('lobby');
    } catch {
      setError('Could not connect to the game server. Make sure the backend is running!');
      setLoading(false);
    }
  };

  const handleStartGame = () => {
    setScore(0);
    setStrikes(0);
    setDifficulty(1);
    setRoundNumber(0);
    loadNextLevel();
  };

  const handleStartLevel = () => {
    if (scenario === 'comparison') {
      setPhase('marking'); // comparison goes straight to the game
    } else {
      setPhase('xray');
    }
  };

  const handleReadyToMark = () => {
    setPhase('marking');
  };

  const handleMark = useCallback(async (position: number) => {
    if (!currentLevel) return;

    setMarkedPosition(position);

    try {
      const result = await checkAnswer(
        position,
        currentLevel.fraction_numerator,
        currentLevel.fraction_denominator,
        currentLevel.tolerance
      );
      setIsCorrect(result.correct);
      setCorrectPosition(result.expected);

      setRoundNumber(prev => prev + 1);
      if (result.correct) {
        setScore(prev => prev + result.points);
        setDifficulty(prev => prev + 1);
      } else {
        setStrikes(prev => prev + 1);
      }

      setPhase('feedback');
    } catch {
      setError('Failed to check answer. Is the server running?');
    }
  }, [currentLevel]);

  const handleComparisonChoice = useCallback(async (choice: 'A' | 'B') => {
    if (!comparisonLevel) return;

    setPlayerChoice(choice);

    try {
      const result = await checkComparison(
        choice,
        comparisonLevel.correct_choice,
        comparisonLevel.patient_a.fraction_numerator,
        comparisonLevel.patient_a.fraction_denominator,
        comparisonLevel.patient_b.fraction_numerator,
        comparisonLevel.patient_b.fraction_denominator,
      );

      setComparisonResult({
        correct: result.correct,
        correctChoice: result.correct_choice,
        valueA: result.value_a,
        valueB: result.value_b,
      });
      setIsCorrect(result.correct);

      setRoundNumber(prev => prev + 1);
      if (result.correct) {
        setScore(prev => prev + result.points);
        setDifficulty(prev => prev + 1);
      } else {
        setStrikes(prev => prev + 1);
      }

      setPhase('feedback');
    } catch {
      setError('Failed to check answer. Is the server running?');
    }
  }, [comparisonLevel]);

  const handleNextRound = async () => {
    if (strikes >= MAX_STRIKES) {
      return;
    }
    resetRound();
    await loadNextLevel(roundNumber);
  };

  const resetRound = () => {
    setMarkedPosition(null);
    setCorrectPosition(null);
    setIsCorrect(null);
    setComparisonResult(null);
    setPlayerChoice(null);
  };

  const resetGame = () => {
    resetRound();
    setCurrentLevel(null);
    setComparisonLevel(null);
    setScore(0);
    setStrikes(0);
    setDifficulty(1);
    setRoundNumber(0);
    setPhase('lobby');
    setScenario('marking');
  };

  const isGameOver = strikes >= MAX_STRIKES;

  if (error) {
    return (
      <div className="game-error">
        <h2>⚠️ Oops!</h2>
        <p>{error}</p>
        <button onClick={() => { setError(null); loadNextLevel(); }}>
          Try Again
        </button>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="game-loading">
        <div className="loading-spinner"></div>
        <p>Calling next patient...</p>
      </div>
    );
  }

  // Initial start screen
  if (!currentLevel && !comparisonLevel && phase === 'lobby') {
    return (
      <div className="game-start-screen">
        <div className="start-content">
          <h1>🏥 Dr. Fracture's Hospital</h1>
          <p className="start-subtitle">Help patients by finding their fractures!</p>
          <div className="start-rules">
            <p>📐 <strong>Mark the Fracture</strong> — find the right spot on the bone</p>
            <p>⚖️ <strong>Who is Healthier?</strong> — compare fractions to pick the healthier patient</p>
            <p>❤️ You have {MAX_STRIKES} lives — don't miss too many!</p>
            <p>⭐ Score points for accuracy</p>
          </div>
          <button className="start-game-btn" onClick={handleStartGame}>
            🩺 Start Playing
          </button>
        </div>
      </div>
    );
  }

  if (isGameOver && phase === 'feedback') {
    return (
      <>
        <ScoreBar score={score} strikes={strikes} maxStrikes={MAX_STRIKES} difficulty={difficulty} round={roundNumber} />
        <GameOver score={score} round={roundNumber} difficulty={difficulty} onRestart={resetGame} />
      </>
    );
  }

  // ─── COMPARISON SCENARIO ───
  if (scenario === 'comparison' && comparisonLevel) {
    const lobbyPatientName = comparisonLevel.patient_a.name + ' & ' + comparisonLevel.patient_b.name;

    return (
      <div className="game-container">
        <ScoreBar score={score} strikes={strikes} maxStrikes={MAX_STRIKES} difficulty={difficulty} round={roundNumber} />

        <AnimatePresence mode="wait">
          {phase === 'lobby' && (
            <motion.div key="comp-lobby" variants={pageVariants} initial="initial" animate="animate" exit="exit" transition={pageTransition}>
              <HospitalLobby
                onStart={handleStartLevel}
                patientName={lobbyPatientName}
                levelNumber={roundNumber + 1}
              />
            </motion.div>
          )}

          {(phase === 'marking' || phase === 'feedback') && (
            <motion.div key="comp-game" variants={pageVariants} initial="initial" animate="animate" exit="exit" transition={pageTransition}>
              <div className={`comparison-wrapper ${phase === 'feedback' ? (isCorrect ? 'feedback-correct-flash' : 'feedback-wrong-flash') : ''}`}>
                <div className="comparison-doctor">
                  <DoctorAvatar mood={phase === 'feedback' ? (isCorrect ? 'correct' : 'wrong') : 'neutral'} size="medium" />
                </div>
                <ComparisonGame
                  patientA={comparisonLevel.patient_a}
                  patientB={comparisonLevel.patient_b}
                  onChoose={handleComparisonChoice}
                  disabled={phase === 'feedback'}
                  result={comparisonResult}
                  playerChoice={playerChoice}
                />

                {phase === 'feedback' && (
                  <div className="feedback-actions">
                    <button className="next-btn" onClick={handleNextRound}>
                      {isGameOver ? '💀 Game Over...' : '➡️ Next Patient'}
                    </button>
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    );
  }

  // ─── MARKING SCENARIO ───
  if (!currentLevel) return null;

  return (
    <div className="game-container">
      <ScoreBar score={score} strikes={strikes} maxStrikes={MAX_STRIKES} difficulty={difficulty} round={roundNumber} />

      <AnimatePresence mode="wait">
        {phase === 'lobby' && (
          <motion.div key="lobby" variants={pageVariants} initial="initial" animate="animate" exit="exit" transition={pageTransition}>
            <HospitalLobby
              onStart={handleStartLevel}
              patientName={currentLevel.patient_name}
              levelNumber={roundNumber + 1}
            />
          </motion.div>
        )}

        {phase === 'xray' && (
          <motion.div key="xray" variants={pageVariants} initial="initial" animate="animate" exit="exit" transition={pageTransition}>
            <XRayDisplay
              fractionNumerator={currentLevel.fraction_numerator}
              fractionDenominator={currentLevel.fraction_denominator}
              description={currentLevel.description}
              hint={currentLevel.hint}
              onReady={handleReadyToMark}
            />
          </motion.div>
        )}

        {(phase === 'marking' || phase === 'feedback') && (
          <motion.div key="marking" variants={pageVariants} initial="initial" animate="animate" exit="exit" transition={pageTransition}>
            <div className={`marking-scene ${phase === 'feedback' ? (isCorrect ? 'feedback-correct-flash' : 'feedback-wrong-flash') : ''}`}>
              <div className="marking-layout">
                <div className="bone-section">
                  <BoneMarker
                    onMark={handleMark}
                    disabled={phase === 'feedback'}
                    markedPosition={markedPosition}
                    correctPosition={correctPosition}
                    isCorrect={isCorrect}
                    fractionNumerator={currentLevel.fraction_numerator}
                    fractionDenominator={currentLevel.fraction_denominator}
                  />
                </div>
                <div className="characters-row">
                  <div className="patient-section">
                    <Patient
                      name={currentLevel.patient_name}
                      state={
                        phase === 'marking' ? 'waiting' :
                        isCorrect ? 'celebrating' : 'crying'
                      }
                    />
                  </div>
                  <div className="doctor-section">
                    <DoctorAvatar mood={phase === 'feedback' ? (isCorrect ? 'correct' : 'wrong') : 'neutral'} size="medium" />
                  </div>
                </div>
              </div>

          {phase === 'feedback' && (
            <div className="feedback-actions">
              {isCorrect ? (
                <button className="next-btn" onClick={handleNextRound}>
                  ➡️ Next Patient
                </button>
              ) : (
                <div className="explanation-box">
                  <div className="explanation-header">📚 Let's learn!</div>
                  <p className="explanation-text">
                    The fracture was at <strong>{currentLevel.fraction_numerator}/{currentLevel.fraction_denominator}</strong> of the bone.
                  </p>
                  <p className="explanation-detail">
                    That means: divide the bone into <strong>{currentLevel.fraction_denominator}</strong> equal parts,
                    then count <strong>{currentLevel.fraction_numerator}</strong> {currentLevel.fraction_numerator === 1 ? 'part' : 'parts'} from the left.
                  </p>
                  <p className="explanation-visual">
                    The correct spot is at {Math.round((currentLevel.fraction_numerator / currentLevel.fraction_denominator) * 100)}% of the bone
                    {markedPosition !== null && <> — you marked at {Math.round(markedPosition * 100)}%</>}.
                  </p>
                  <button className="next-btn" onClick={isGameOver ? undefined : handleNextRound}>
                    {isGameOver ? '💀 Game Over...' : '➡️ Got it! Next Patient'}
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default GameContainer;
