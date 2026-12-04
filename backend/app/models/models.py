from sqlalchemy import Column, Integer, String, Float, Boolean, DateTime, ForeignKey, Text, JSON
from sqlalchemy.orm import relationship
from datetime import datetime
from backend.app.database.db import Base

class User(Base):
    __tablename__ = "users"
    id = Column(Integer, primary_key=True, index=True)
    username = Column(String(100), unique=True, index=True)
    email = Column(String(255), unique=True, index=True)
    hashed_password = Column(String(255))
    role = Column(String(50), default="SOC Analyst")
    created_at = Column(DateTime, default=datetime.utcnow)

class UploadedDataset(Base):
    __tablename__ = "uploaded_datasets"
    id = Column(Integer, primary_key=True, index=True)
    filename = Column(String(255), nullable=False)
    file_format = Column(String(50))
    file_size_bytes = Column(Integer)
    record_count = Column(Integer, default=0)
    status = Column(String(50), default="uploaded") # uploaded, processing, analyzed, error
    column_mapping = Column(JSON, nullable=True)
    uploaded_at = Column(DateTime, default=datetime.utcnow)

class SecurityEvent(Base):
    __tablename__ = "security_events"
    id = Column(Integer, primary_key=True, index=True)
    dataset_id = Column(Integer, ForeignKey("uploaded_datasets.id"), index=True)
    raw_payload = Column(Text, nullable=False)
    ingested_at = Column(DateTime, default=datetime.utcnow)

class NormalizedEvent(Base):
    __tablename__ = "normalized_events"
    id = Column(Integer, primary_key=True, index=True)
    dataset_id = Column(Integer, ForeignKey("uploaded_datasets.id"), index=True)
    event_id = Column(String(100), index=True)
    timestamp = Column(DateTime, index=True)
    source_ip = Column(String(100), index=True)
    destination_ip = Column(String(100), index=True)
    source_port = Column(Integer, nullable=True)
    destination_port = Column(Integer, nullable=True)
    protocol = Column(String(50), nullable=True)
    username = Column(String(100), nullable=True)
    event_type = Column(String(100), nullable=True)
    action = Column(String(50), nullable=True)
    login_status = Column(String(50), nullable=True)
    bytes_sent = Column(Integer, default=0)
    bytes_received = Column(Integer, default=0)
    asset_criticality = Column(String(50), default="Tier 2")
    severity = Column(String(50), default="low")
    attack_label = Column(String(100), nullable=True)

class AnomalyResult(Base):
    __tablename__ = "anomaly_results"
    id = Column(Integer, primary_key=True, index=True)
    event_id = Column(String(100), index=True)
    dataset_id = Column(Integer, ForeignKey("uploaded_datasets.id"), index=True)
    is_anomaly = Column(Boolean, default=False)
    anomaly_score = Column(Float, default=0.0)
    explanation = Column(Text, nullable=True)
    analyzed_at = Column(DateTime, default=datetime.utcnow)

class ThreatDetection(Base):
    __tablename__ = "threat_detections"
    id = Column(Integer, primary_key=True, index=True)
    event_id = Column(String(100), index=True)
    dataset_id = Column(Integer, ForeignKey("uploaded_datasets.id"), index=True)
    threat_category = Column(String(100))
    confidence = Column(Float, default=0.0)
    rule_matched = Column(String(100), nullable=True)
    severity = Column(String(50), default="medium")
    reason = Column(Text, nullable=True)
    detected_at = Column(DateTime, default=datetime.utcnow)

class ThreatIntelligence(Base):
    __tablename__ = "threat_intelligence"
    id = Column(Integer, primary_key=True, index=True)
    indicator_type = Column(String(50)) # IP, Domain, Hash
    indicator_value = Column(String(255), unique=True, index=True)
    threat_actor = Column(String(100), nullable=True)
    confidence = Column(Float, default=85.0)
    tags = Column(String(255), nullable=True)
    first_seen = Column(DateTime, default=datetime.utcnow)

class Vulnerability(Base):
    __tablename__ = "vulnerabilities"
    id = Column(Integer, primary_key=True, index=True)
    cve_id = Column(String(100), index=True)
    asset_id = Column(String(100), index=True)
    hostname = Column(String(255), nullable=True)
    cvss = Column(Float, default=0.0)
    severity = Column(String(50), default="MEDIUM")
    name = Column(String(255))
    patch_status = Column(String(50), default="Unpatched")
    exploit_available = Column(Boolean, default=False)
    remediation = Column(Text, nullable=True)

class Incident(Base):
    __tablename__ = "incidents"
    id = Column(Integer, primary_key=True, index=True)
    incident_number = Column(String(50), unique=True, index=True)
    title = Column(String(255), nullable=False)
    severity = Column(String(50), default="HIGH")
    status = Column(String(50), default="New") # New, Under Investigation, In Progress, Resolved, Closed
    risk_score = Column(Float, default=0.0)
    source_ip = Column(String(100), nullable=True)
    affected_asset = Column(String(100), nullable=True)
    detection_reason = Column(Text, nullable=True)
    mitre_technique = Column(String(100), nullable=True)
    assigned_analyst = Column(String(100), default="SOC Lead Analyst")
    notes = Column(Text, nullable=True)
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)

class IncidentEvent(Base):
    __tablename__ = "incident_events"
    id = Column(Integer, primary_key=True, index=True)
    incident_id = Column(Integer, ForeignKey("incidents.id"), index=True)
    event_id = Column(String(100), index=True)
    timestamp = Column(DateTime)
    event_summary = Column(String(255))

class RiskAssessment(Base):
    __tablename__ = "risk_assessments"
    id = Column(Integer, primary_key=True, index=True)
    event_id = Column(String(100), index=True)
    dataset_id = Column(Integer, ForeignKey("uploaded_datasets.id"), index=True)
    overall_risk = Column(Float, default=0.0)
    risk_level = Column(String(50), default="Low") # Low, Moderate, High, Critical
    severity_factor = Column(Float, default=0.0)
    anomaly_factor = Column(Float, default=0.0)
    asset_factor = Column(Float, default=0.0)
    vuln_factor = Column(Float, default=0.0)
    intel_factor = Column(Float, default=0.0)
    freq_factor = Column(Float, default=0.0)

class Recommendation(Base):
    __tablename__ = "recommendations"
    id = Column(Integer, primary_key=True, index=True)
    threat_category = Column(String(100))
    action_title = Column(String(255))
    action_description = Column(Text)
    priority = Column(String(50), default="HIGH")
    mitre_mapping = Column(String(100), nullable=True)

class ModelMetric(Base):
    __tablename__ = "model_metrics"
    id = Column(Integer, primary_key=True, index=True)
    model_name = Column(String(100))
    version = Column(String(50))
    metrics_json = Column(JSON)
    evaluated_at = Column(DateTime, default=datetime.utcnow)

class AuditLog(Base):
    __tablename__ = "audit_logs"
    id = Column(Integer, primary_key=True, index=True)
    analyst = Column(String(100), default="SOC Analyst")
    action = Column(String(255))
    target = Column(String(255))
    timestamp = Column(DateTime, default=datetime.utcnow)
