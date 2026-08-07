import random
from rest_framework.decorators import api_view
from rest_framework.response import Response
from rest_framework import status

PATIENT_NAMES = [
    'Tommy', 'Sarah', 'Jake', 'Lily', 'Max', 'Emma', 'Noah', 'Mia',
    'Oliver', 'Sophia', 'Liam', 'Ava', 'Lucas', 'Zoe', 'Ethan', 'Chloe',
    'Ben', 'Nora', 'Leo', 'Ruby', 'Sam', 'Ella', 'Dan', 'Luna',
]

# Difficulty brackets: each defines which denominators are available
# and the tolerance range
DIFFICULTY_CONFIG = [
    # (max_difficulty, denominators, tolerance)
    (1, [2, 3], 0.12),
    (2, [2, 3, 4], 0.11),
    (3, [3, 4], 0.10),
    (4, [3, 4, 5], 0.09),
    (5, [4, 5], 0.08),
    (6, [4, 5, 6], 0.07),
    (8, [5, 6, 8], 0.06),
    (10, [5, 6, 7, 8], 0.05),
    (999, [6, 7, 8, 9, 10], 0.04),
]


def _get_config_for_difficulty(difficulty):
    for max_diff, denoms, tol in DIFFICULTY_CONFIG:
        if difficulty <= max_diff:
            return denoms, tol
    return [3, 4, 5, 6, 7, 8, 10], 0.04


@api_view(['GET'])
def generate_level(request):
    try:
        difficulty = int(request.query_params.get('difficulty', 1))
    except (TypeError, ValueError):
        difficulty = 1
    difficulty = max(1, difficulty)

    denominators, tolerance = _get_config_for_difficulty(difficulty)

    denominator = random.choice(denominators)
    # Numerator: 1 to denominator-1 (avoid 0 and 1 whole)
    numerator = random.randint(1, denominator - 1)

    patient_name = random.choice(PATIENT_NAMES)

    # Build hint based on fraction
    if numerator == 1 and denominator == 2:
        hint = 'Find the exact middle of the bone!'
    elif numerator == 1:
        hint = f'Divide the bone into {denominator} equal parts. Mark the first part!'
    else:
        hint = f'Divide the bone into {denominator} equal parts. Mark part number {numerator}!'

    return Response({
        'fraction_numerator': numerator,
        'fraction_denominator': denominator,
        'tolerance': tolerance,
        'description': f'The fracture is at {numerator}/{denominator} of the bone',
        'hint': hint,
        'patient_name': patient_name,
        'difficulty': difficulty,
    })


@api_view(['POST'])
def check_answer(request):
    mark_position = request.data.get('mark_position')
    numerator = request.data.get('fraction_numerator')
    denominator = request.data.get('fraction_denominator')
    tolerance = request.data.get('tolerance')

    if mark_position is None or numerator is None or denominator is None or tolerance is None:
        return Response(
            {'error': 'mark_position, fraction_numerator, fraction_denominator, and tolerance are required'},
            status=status.HTTP_400_BAD_REQUEST
        )

    try:
        mark_position = float(mark_position)
        numerator = int(numerator)
        denominator = int(denominator)
        tolerance = float(tolerance)
    except (TypeError, ValueError):
        return Response(
            {'error': 'Invalid parameter types'},
            status=status.HTTP_400_BAD_REQUEST
        )

    if not (0.0 <= mark_position <= 1.0):
        return Response(
            {'error': 'mark_position must be between 0 and 1'},
            status=status.HTTP_400_BAD_REQUEST
        )

    if denominator <= 0 or numerator < 0:
        return Response(
            {'error': 'Invalid fraction'},
            status=status.HTTP_400_BAD_REQUEST
        )

    expected = numerator / denominator
    correct = abs(mark_position - expected) <= tolerance

    # Score: closer = more points (max 100 per level)
    distance = abs(mark_position - expected)
    if correct:
        accuracy = 1.0 - (distance / tolerance)
        points = int(50 + accuracy * 50)  # 50-100 points
    else:
        points = 0

    return Response({
        'correct': correct,
        'expected': expected,
        'tolerance': tolerance,
        'your_mark': mark_position,
        'points': points,
    })


@api_view(['GET'])
def generate_comparison(request):
    """Generate a 'Who is Healthier?' level with two patients and different health fractions."""
    try:
        difficulty = int(request.query_params.get('difficulty', 1))
    except (TypeError, ValueError):
        difficulty = 1
    difficulty = max(1, difficulty)

    denominators, _ = _get_config_for_difficulty(difficulty)

    # Generate two different fractions
    attempts = 0
    while attempts < 50:
        denom_a = random.choice(denominators)
        num_a = random.randint(1, denom_a - 1)

        denom_b = random.choice(denominators)
        num_b = random.randint(1, denom_b - 1)

        val_a = num_a / denom_a
        val_b = num_b / denom_b

        # Make sure they're not equal (and not too close at high difficulty)
        min_diff = 0.05 if difficulty > 5 else 0.1
        if abs(val_a - val_b) >= min_diff:
            break
        attempts += 1

    # Pick two unique patient names
    names = random.sample(PATIENT_NAMES, 2)

    correct_choice = 'A' if val_a > val_b else 'B'

    return Response({
        'scenario': 'comparison',
        'difficulty': difficulty,
        'patient_a': {
            'name': names[0],
            'fraction_numerator': num_a,
            'fraction_denominator': denom_a,
            'health': f'{num_a}/{denom_a}',
        },
        'patient_b': {
            'name': names[1],
            'fraction_numerator': num_b,
            'fraction_denominator': denom_b,
            'health': f'{num_b}/{denom_b}',
        },
        'correct_choice': correct_choice,
    })


@api_view(['POST'])
def check_comparison(request):
    """Check the player's choice in a comparison level."""
    choice = request.data.get('choice')  # 'A' or 'B'
    correct_choice = request.data.get('correct_choice')
    num_a = request.data.get('num_a')
    denom_a = request.data.get('denom_a')
    num_b = request.data.get('num_b')
    denom_b = request.data.get('denom_b')

    if not choice or not correct_choice:
        return Response(
            {'error': 'choice and correct_choice are required'},
            status=status.HTTP_400_BAD_REQUEST
        )

    if choice not in ('A', 'B'):
        return Response(
            {'error': 'choice must be A or B'},
            status=status.HTTP_400_BAD_REQUEST
        )

    correct = choice == correct_choice
    points = 75 if correct else 0

    # Build explanation
    try:
        val_a = int(num_a) / int(denom_a)
        val_b = int(num_b) / int(denom_b)
    except (TypeError, ValueError, ZeroDivisionError):
        val_a = 0
        val_b = 0

    return Response({
        'correct': correct,
        'correct_choice': correct_choice,
        'points': points,
        'value_a': round(val_a, 4),
        'value_b': round(val_b, 4),
    })
