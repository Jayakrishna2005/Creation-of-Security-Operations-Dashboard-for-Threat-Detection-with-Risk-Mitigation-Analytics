import os
import threading
import pandas as pd
from fastapi import FastAPI, Request
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from fastapi.responses import FileResponse

from backend.app.core.config import settings
from backend.app.database.db import engine, Base, SessionLocal
from backend.app.models.models import Vulnerability, ThreatIntelligence, UploadedDataset, User
from backend.app.services.auth_service import hash_password
from backend.app.api.api import router

# Create database tables
Base.metadata.create_all(bind=engine)

app = FastAPI(
    title=settings.PROJECT_NAME,
    version=settings.VERSION,
    description="Enterprise AI-Assisted Security Operations Center (SOC) Threat Detection & Risk Analytics Platform"
)

# CORS Middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include API Router
app.include_router(router, prefix=settings.API_V1_STR)

_db_init_lock = threading.Lock()
_db_initialized = False


def ensure_db_initialized():
    """Seed initial SOC data once per process (supports serverless cold starts)."""
    global _db_initialized
    if _db_initialized:
        return
    with _db_init_lock:
        if _db_initialized:
            return
        _seed_initial_data()
        _db_initialized = True


@app.on_event("startup")
def init_db_data():
    ensure_db_initialized()


@app.middleware("http")
async def _ensure_db_middleware(request: Request, call_next):
    ensure_db_initialized()
    return await call_next(request)


def _seed_initial_data():
    db = SessionLocal()
    try:
        # Seed Vulnerabilities if empty
        vuln_csv = os.path.join(settings.DATA_DIR, 'vulnerability_data.csv')
        if db.query(Vulnerability).count() == 0 and os.path.exists(vuln_csv):
            df_vuln = pd.read_csv(vuln_csv)
            for _, r in df_vuln.iterrows():
                v = Vulnerability(
                    cve_id=r['cve_id'],
                    asset_id=r['asset_id'],
                    hostname=r['hostname'],
                    cvss=float(r['cvss']),
                    severity=r['severity'],
                    name=r['name'],
                    patch_status=r['patch_status'],
                    exploit_available=bool(r['exploit_available']),
                    remediation=r['remediation']
                )
                db.add(v)
            db.commit()

        # Seed Synthetic Dataset Record if empty
        logs_csv = os.path.join(settings.DATA_DIR, 'synthetic_security_logs.csv')
        if db.query(UploadedDataset).count() == 0 and os.path.exists(logs_csv):
            ds = UploadedDataset(
                filename="synthetic_security_logs.csv",
                file_format=".csv",
                file_size_bytes=os.path.getsize(logs_csv),
                record_count=1200,
                status="analyzed",
                column_mapping={
                    "event_id": "event_id",
                    "timestamp": "timestamp",
                    "source_ip": "source_ip",
                    "destination_ip": "destination_ip",
                    "destination_port": "destination_port",
                    "protocol": "protocol",
                    "username": "username",
                    "event_type": "event_type",
                    "action": "action",
                    "login_status": "login_status",
                    "bytes_sent": "bytes_sent",
                    "bytes_received": "bytes_received",
                    "severity": "severity"
                }
            )
            db.add(ds)
            db.commit()

        # Seed Default SOC Analysts if empty
        if db.query(User).count() == 0:
            default_users = [
                User(
                    username="admin",
                    email="admin@sentinel.ai",
                    hashed_password=hash_password("sentinel@2026"),
                    role="SOC Lead"
                ),
                User(
                    username="analyst",
                    email="analyst@sentinel.ai",
                    hashed_password=hash_password("analyst@2026"),
                    role="Tier-2 Security Analyst"
                ),
                User(
                    username="soc_operator",
                    email="operator@sentinel.ai",
                    hashed_password=hash_password("sentinel@2026"),
                    role="SOC Operator"
                )
            ]
            for u in default_users:
                db.add(u)
            db.commit()
    finally:
        db.close()

# Directories: Separate Frontend and Backend Architecture
BASE_DIR = settings.PROJECT_ROOT
FRONTEND_DIR = settings.FRONTEND_DIR

STATIC_DIR = FRONTEND_DIR if os.path.exists(FRONTEND_DIR) else BASE_DIR
app.mount("/static", StaticFiles(directory=STATIC_DIR), name="static")

NO_CACHE_HEADERS = {"Cache-Control": "no-cache, no-store, must-revalidate", "Pragma": "no-cache", "Expires": "0"}

def _get_file(filename: str, fallback_filename: str = None) -> str:
    path = os.path.join(STATIC_DIR, filename)
    if os.path.exists(path):
        return path
    fallback = os.path.join(BASE_DIR, fallback_filename or filename)
    if os.path.exists(fallback):
        return fallback
    return path

@app.get("/")
def serve_landing():
    landing_file = _get_file("landing.html")
    if os.path.exists(landing_file):
        return FileResponse(landing_file, headers=NO_CACHE_HEADERS)
    index_file = _get_file("index.html")
    if os.path.exists(index_file):
        return FileResponse(index_file, headers=NO_CACHE_HEADERS)
    return {"message": "SentinelAI Backend Online. Visit /docs for API documentation."}

@app.get("/login")
def serve_login_page():
    index_file = _get_file("index.html")
    if os.path.exists(index_file):
        return FileResponse(index_file, headers=NO_CACHE_HEADERS)
    return {"message": "SentinelAI Backend Online. Visit /docs for API documentation."}

@app.get("/dashboard")
@app.get("/app")
@app.get("/console")
def serve_dashboard_app():
    dash_file = _get_file("dashboard.html")
    if os.path.exists(dash_file):
        return FileResponse(dash_file, headers=NO_CACHE_HEADERS)
    index_file = _get_file("index.html")
    if os.path.exists(index_file):
        return FileResponse(index_file, headers=NO_CACHE_HEADERS)
    return {"message": "SentinelAI Dashboard Online."}

@app.get("/dashboard.css")
def serve_dashboard_css():
    return FileResponse(_get_file("dashboard.css"), media_type="text/css", headers=NO_CACHE_HEADERS)

@app.get("/dashboardApp.js")
def serve_dashboard_app_js():
    return FileResponse(_get_file("dashboardApp.js"), media_type="application/javascript", headers=NO_CACHE_HEADERS)

@app.get("/dashboard3d.js")
def serve_dashboard_3d_js():
    return FileResponse(_get_file("dashboard3d.js"), media_type="application/javascript", headers=NO_CACHE_HEADERS)

@app.get("/landing.css")
def serve_landing_css():
    return FileResponse(_get_file("landing.css"), media_type="text/css", headers=NO_CACHE_HEADERS)

@app.get("/landingApp.js")
def serve_landing_app_js():
    return FileResponse(_get_file("landingApp.js"), media_type="application/javascript", headers=NO_CACHE_HEADERS)

@app.get("/landingScene.js")
def serve_landing_scene_js():
    return FileResponse(_get_file("landingScene.js"), media_type="application/javascript", headers=NO_CACHE_HEADERS)

@app.get("/app.js")
def serve_app_js():
    return FileResponse(_get_file("app.js"), media_type="application/javascript", headers=NO_CACHE_HEADERS)

@app.get("/data.js")
def serve_data_js():
    return FileResponse(_get_file("data.js"), media_type="application/javascript", headers=NO_CACHE_HEADERS)

@app.get("/style.css")
def serve_style_css():
    return FileResponse(_get_file("style.css"), media_type="text/css", headers=NO_CACHE_HEADERS)

@app.get("/sentinelApp.js")
def serve_sentinel_app_js():
    return FileResponse(_get_file("sentinelApp.js"), media_type="application/javascript", headers=NO_CACHE_HEADERS)

@app.get("/sentinelData.js")
def serve_sentinel_data_js():
    return FileResponse(_get_file("sentinelData.js"), media_type="application/javascript", headers=NO_CACHE_HEADERS)

@app.get("/sentinelStyle.css")
def serve_sentinel_style_css():
    return FileResponse(_get_file("sentinelStyle.css"), media_type="text/css", headers=NO_CACHE_HEADERS)

@app.get("/i18n.js")
def serve_i18n_js():
    return FileResponse(_get_file("i18n.js"), media_type="application/javascript", headers=NO_CACHE_HEADERS)

@app.get("/health")
def health_check():
    return {
        "status": "healthy",
        "system": "CyberGuard AI Enterprise SOC",
        "ai_engine": "online",
        "version": settings.VERSION
    }
