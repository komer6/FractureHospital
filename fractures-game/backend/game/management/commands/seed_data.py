from django.core.management.base import BaseCommand
from game.db import get_db


class Command(BaseCommand):
    help = 'Seed the database with initial scenarios and levels'

    def handle(self, *args, **options):
        db = get_db()

        # Clear existing data
        db.scenarios.drop()
        db.levels.drop()

        # Scenario 1: Mark the Fracture
        scenario = {
            'id': 'scenario-1',
            'name': 'Mark the Fracture',
            'description': 'Look at the X-ray and mark where the fracture is on the bone!',
            'theme': 'hospital',
        }
        db.scenarios.insert_one(scenario)

        # 5 levels with increasing difficulty
        levels = [
            {
                'id': 'level-1',
                'scenario_id': 'scenario-1',
                'level_number': 1,
                'fraction_numerator': 1,
                'fraction_denominator': 2,
                'tolerance': 0.10,
                'description': 'The fracture is at 1/2 of the bone',
                'hint': 'Find the exact middle of the bone!',
                'patient_name': 'Tommy',
            },
            {
                'id': 'level-2',
                'scenario_id': 'scenario-1',
                'level_number': 2,
                'fraction_numerator': 1,
                'fraction_denominator': 3,
                'tolerance': 0.08,
                'description': 'The fracture is at 1/3 of the bone',
                'hint': 'Divide the bone into 3 equal parts. Mark the first part!',
                'patient_name': 'Sarah',
            },
            {
                'id': 'level-3',
                'scenario_id': 'scenario-1',
                'level_number': 3,
                'fraction_numerator': 1,
                'fraction_denominator': 4,
                'tolerance': 0.07,
                'description': 'The fracture is at 1/4 of the bone',
                'hint': 'Divide the bone into 4 equal parts. Mark the first part!',
                'patient_name': 'Jake',
            },
            {
                'id': 'level-4',
                'scenario_id': 'scenario-1',
                'level_number': 4,
                'fraction_numerator': 2,
                'fraction_denominator': 3,
                'tolerance': 0.06,
                'description': 'The fracture is at 2/3 of the bone',
                'hint': 'Divide the bone into 3 parts. Mark the second part!',
                'patient_name': 'Lily',
            },
            {
                'id': 'level-5',
                'scenario_id': 'scenario-1',
                'level_number': 5,
                'fraction_numerator': 3,
                'fraction_denominator': 4,
                'tolerance': 0.05,
                'description': 'The fracture is at 3/4 of the bone',
                'hint': 'Divide the bone into 4 parts. Mark the third part!',
                'patient_name': 'Max',
            },
        ]
        db.levels.insert_many(levels)

        self.stdout.write(self.style.SUCCESS(
            f'Seeded 1 scenario and {len(levels)} levels successfully!'
        ))
