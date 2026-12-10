import os
import shutil
import tempfile
from pydantic import BaseModel

BACKEND_DIR = os.path.abspath(os.path.join(os.path.dirname(__file__), '../../'))
PROJECT_ROOT = os.path.abspath(os.path.join(BACKEND_DIR, '..'))
FRONTEND_DIR = os.path.join(PROJECT_ROOT, 'frontend')
DATA_DIR = os.path.join(BACKEND_DIR, 'data')
MODEL_DIR = os.path.join(BACKEND_DIR, 'ml_models')

IS_VERCEL = bool(os.getenv("VERCEL") or os.getenv("VERCEL_ENV"))
TMP_DIR = tempfile.gettempdir()


def _resolve_default_db_url() -> str:
    if IS_VERCEL:
        tmp_db = os.path.join(TMP_DIR, "cyberguard.db").replace(chr(92), "/")
        bundled_db = os.path.join(BACKEND_DIR, "cyberguard.db")
        if not os.path.exists(tmp_db) and os.path.exists(bundled_db):
            try:
                shutil.copy2(bundled_db, tmp_db)
            except OSError:
                pass
        return f"sqlite:///{tmp_db}"
    return f"sqlite:///{os.path.join(BACKEND_DIR, 'cyberguard.db').replace(chr(92), '/')}"


class Settings(BaseModel):
    PROJECT_NAME: str = "CyberGuard AI – Intelligent Threat Detection & Risk Monitoring Platform"
    VERSION: str = "2.5.0"
    API_V1_STR: str = "/api"
    BACKEND_DIR: str = BACKEND_DIR
    PROJECT_ROOT: str = PROJECT_ROOT
    FRONTEND_DIR: str = FRONTEND_DIR
    DATA_DIR: str = DATA_DIR
    MODEL_DIR: str = MODEL_DIR
    DATABASE_URL: str = os.getenv("DATABASE_URL") or _resolve_default_db_url()
    UPLOAD_DIR: str = os.getenv("UPLOAD_DIR") or (
        os.path.join(TMP_DIR, "cyberguard_uploads") if IS_VERCEL else os.path.join(DATA_DIR, "uploads")
    )
    REPORT_DIR: str = os.getenv("REPORT_DIR") or (
        os.path.join(TMP_DIR, "cyberguard_reports") if IS_VERCEL else os.path.join(BACKEND_DIR, "reports")
    )
    SECRET_KEY: str = os.getenv("SECRET_KEY", "cyberguard_soc_secret_key_2026")

    # Risk weights (normalized to 1.0)
    WEIGHT_SEVERITY: float = 0.25
    WEIGHT_ANOMALY: float = 0.20
    WEIGHT_ASSET: float = 0.20
    WEIGHT_VULN: float = 0.15
    WEIGHT_INTEL: float = 0.10
    WEIGHT_FREQ: float = 0.10

settings = Settings()

os.makedirs(settings.UPLOAD_DIR, exist_ok=True)
os.makedirs(settings.REPORT_DIR, exist_ok=True)
