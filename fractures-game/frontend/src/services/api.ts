import axios from 'axios';
import { Level, CheckResult, ComparisonLevel, ComparisonResult } from '../types';

const api = axios.create({
  baseURL: '/api',
});

export async function generateLevel(difficulty: number): Promise<Level> {
  const response = await api.get(`/generate-level/`, { params: { difficulty } });
  return response.data;
}

export async function checkAnswer(
  markPosition: number,
  fractionNumerator: number,
  fractionDenominator: number,
  tolerance: number
): Promise<CheckResult> {
  const response = await api.post(`/check/`, {
    mark_position: markPosition,
    fraction_numerator: fractionNumerator,
    fraction_denominator: fractionDenominator,
    tolerance: tolerance,
  });
  return response.data;
}

export async function generateComparison(difficulty: number): Promise<ComparisonLevel> {
  const response = await api.get(`/generate-comparison/`, { params: { difficulty } });
  return response.data;
}

export async function checkComparison(
  choice: 'A' | 'B',
  correctChoice: 'A' | 'B',
  numA: number,
  denomA: number,
  numB: number,
  denomB: number,
): Promise<ComparisonResult> {
  const response = await api.post(`/check-comparison/`, {
    choice,
    correct_choice: correctChoice,
    num_a: numA,
    denom_a: denomA,
    num_b: numB,
    denom_b: denomB,
  });
  return response.data;
}
