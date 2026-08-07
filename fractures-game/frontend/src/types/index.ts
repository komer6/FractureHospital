export interface Level {
  fraction_numerator: number;
  fraction_denominator: number;
  tolerance: number;
  description: string;
  hint: string;
  patient_name: string;
  difficulty: number;
}

export interface ComparisonPatient {
  name: string;
  fraction_numerator: number;
  fraction_denominator: number;
  health: string;
}

export interface ComparisonLevel {
  scenario: 'comparison';
  difficulty: number;
  patient_a: ComparisonPatient;
  patient_b: ComparisonPatient;
  correct_choice: 'A' | 'B';
}

export interface CheckResult {
  correct: boolean;
  expected: number;
  tolerance: number;
  your_mark: number;
  points: number;
}

export interface ComparisonResult {
  correct: boolean;
  correct_choice: 'A' | 'B';
  points: number;
  value_a: number;
  value_b: number;
}

export type Scenario = 'marking' | 'comparison';

export type GamePhase = 'lobby' | 'xray' | 'marking' | 'feedback' | 'gameover';
