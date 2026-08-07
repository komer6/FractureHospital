from pymongo import MongoClient
from pymongo.errors import ServerSelectionTimeoutError
from django.conf import settings
import logging

logger = logging.getLogger(__name__)

_client = None
_db = None
_use_memory = False


class InMemoryCollection:
    """Fallback in-memory collection when MongoDB is unavailable."""

    def __init__(self):
        self._docs = []

    def find(self, filter_dict=None, projection=None):
        filter_dict = filter_dict or {}
        results = []
        for doc in self._docs:
            match = all(doc.get(k) == v for k, v in filter_dict.items())
            if match:
                if projection:
                    filtered = {k: v for k, v in doc.items() if k not in projection or projection[k] != 0}
                    if projection.get('_id') == 0:
                        filtered.pop('_id', None)
                    results.append(filtered)
                else:
                    results.append(doc.copy())
        return InMemoryCursor(results)

    def find_one(self, filter_dict=None, projection=None):
        cursor = self.find(filter_dict, projection)
        docs = cursor._docs
        return docs[0] if docs else None

    def insert_one(self, doc):
        self._docs.append(doc.copy())

    def insert_many(self, docs):
        for doc in docs:
            self._docs.append(doc.copy())

    def drop(self):
        self._docs = []


class InMemoryCursor:
    def __init__(self, docs):
        self._docs = docs

    def sort(self, key, direction):
        self._docs.sort(key=lambda d: d.get(key, 0), reverse=(direction == -1))
        return self

    def __iter__(self):
        return iter(self._docs)

    def __list__(self):
        return self._docs


class InMemoryDB:
    """Fallback in-memory database when MongoDB is unavailable."""

    def __init__(self):
        self._collections = {}

    def __getattr__(self, name):
        if name.startswith('_'):
            return super().__getattribute__(name)
        if name not in self._collections:
            self._collections[name] = InMemoryCollection()
        return self._collections[name]


def get_db():
    global _client, _db, _use_memory
    if _db is None:
        try:
            _client = MongoClient(settings.MONGO_URI, serverSelectionTimeoutMS=2000)
            _client.admin.command('ping')
            _db = _client[settings.MONGO_DB_NAME]
            logger.info("Connected to MongoDB")
        except (ServerSelectionTimeoutError, Exception) as e:
            logger.warning(f"MongoDB unavailable ({e}), using in-memory storage")
            _use_memory = True
            _db = InMemoryDB()
            _seed_memory_db(_db)
    return _db


def _seed_memory_db(db):
    """Auto-seed in-memory DB with game data."""
    db.scenarios.insert_one({
        'id': 'scenario-1',
        'name': 'Mark the Fracture',
        'description': 'Look at the X-ray and mark where the fracture is on the bone!',
        'theme': 'hospital',
    })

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
