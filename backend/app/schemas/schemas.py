from pydantic import BaseModel, Field
from typing import List, Optional, Dict, Any
from datetime import datetime

class DatasetInfo(BaseModel):
    id: int
    filename: str
    file_format: Optional[str]
    file_size_bytes: Optional[int]
    record_count: int
    status: str
    uploaded_at: datetime

    class Config:
        from_attributes = True

class ColumnMappingRequest(BaseModel):
    mapping: Dict[str, str]

class AnalysisStartRequest(BaseModel):
    dataset_id: int
    column_mapping: Optional[Dict[str, str]] = None
    run_ml_classifier: bool = True
    run_isolation_forest: bool = True

class ThreatDetectionItem(BaseModel):
    event_id: str
    timestamp: Optional[str] = None
    source_ip: Optional[str] = None
    destination_ip: Optional[str] = None
    event_type: Optional[str] = None
    threat_category: str
    confidence: float
    severity: str
    rule_matched: Optional[str] = None
    reason: Optional[str] = None
    risk_score: Optional[float] = None

class AnomalyItem(BaseModel):
    event_id: str
    timestamp: Optional[str] = None
    source_ip: Optional[str] = None
    destination_ip: Optional[str] = None
    anomaly_score: float
    is_anomaly: bool
    explanation: Optional[str] = None

class RiskItem(BaseModel):
    event_id: str
    overall_risk: float
    risk_level: str
    severity_factor: float
    anomaly_factor: float
    asset_factor: float
    vuln_factor: float
    intel_factor: float
    freq_factor: float

class IncidentCreate(BaseModel):
    title: str
    severity: str = "HIGH"
    source_ip: Optional[str] = None
    affected_asset: Optional[str] = None
    detection_reason: Optional[str] = None
    mitre_technique: Optional[str] = None
    notes: Optional[str] = None

class IncidentUpdate(BaseModel):
    status: Optional[str] = None
    assigned_analyst: Optional[str] = None
    notes: Optional[str] = None

class DashboardSummary(BaseModel):
    total_events: int
    detected_anomalies: int
    critical_threats: int
    high_risk_events: int
    active_incidents: int
    vulnerabilities_count: int
    threat_intel_matches: int
    posture_health_score: float
    posture_grade: str

class UserLoginRequest(BaseModel):
    username: str
    password: str
    remember_me: Optional[bool] = False

class UserAuthResponse(BaseModel):
    success: bool
    message: str
    token: Optional[str] = None
    user: Optional[Dict[str, Any]] = None

class ForgotPasswordRequest(BaseModel):
    username_or_email: str

