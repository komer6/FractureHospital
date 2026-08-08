import { FC } from 'react';
import './DoctorAvatar.css';

interface Props {
  mood: 'neutral' | 'correct' | 'wrong';
  size?: 'small' | 'medium' | 'large';
  className?: string;
}

const MOOD_IMAGES: Record<string, string> = {
  neutral: '/images/doctor-neutral.png',
  correct: '/images/doctor-correct.png',
  wrong: '/images/doctor-wrong.png',
};

const DoctorAvatar: FC<Props> = ({ mood, size = 'medium', className = '' }) => {
  const src = MOOD_IMAGES[mood] || MOOD_IMAGES.neutral;

  return (
    <div className={`doctor-avatar doctor-${size} doctor-${mood} ${className}`}>
      <img src={src} alt={`Doctor ${mood}`} draggable={false} />
    </div>
  );
};

export default DoctorAvatar;
