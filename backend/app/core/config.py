import os
from pydantic import BaseModel

BACKEND_DIR = os.path.abspath(os.path.join(os.path.dirname(__file__), '../../'))
PROJECT_ROOT = os.path.abspath(os.path.join(BACKEND_DIR, '..'))
FRONTEND_DIR = os.path.join(PROJECT_ROOT, 'frontend')
DATA_DIR = os.path.join(BACKEND_DIR, 'data')
MODEL_DIR = os.path.join(BACKEND_DIR, 'ml_models')

class Settings(BaseModel):
    PROJECT_NAME: str = "CyberGuard AI – Intelligent Threat Detection & Risk Monitoring Platform"
    VERSION: str = "2.5.0"
    API_V1_STR: str = "/api"
    BACKEND_DIR: str = BACKEND_DIR
    PROJECT_ROOT: str = PROJECT_ROOT
    FRONTEND_DIR: str = FRONTEND_DIR
    DATA_DIR: str = DATA_DIR
    MODEL_DIR: str = MODEL_DIR
    DATABASE_URL: str = os.getenv(
        "DATABASE_URL",
        f"sqlite:///{os.path.join(BACKEND_DIR, 'cyberguard.db').replace(chr(92), '/')}"
    )
    UPLOAD_DIR: str = os.getenv("UPLOAD_DIR", os.path.join(DATA_DIR, "uploads"))
    REPORT_DIR: str = os.getenv("REPORT_DIR", os.path.join(BACKEND_DIR, "reports"))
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
