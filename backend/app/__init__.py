import os
import sys

# Ensure project root is on sys.path so `from backend.app...` resolves
# whether uvicorn is started from the project root or from inside `backend/`.
_PROJECT_ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '../..'))
if _PROJECT_ROOT not in sys.path:
    sys.path.insert(0, _PROJECT_ROOT)
