import os
import pickle
import pandas as pd
import numpy as np
from typing import Dict, Any, List, Tuple
from backend.app.core.config import settings

MODEL_DIR = settings.MODEL_DIR

_iso_forest = None
_rf_clf = None
_pipeline = None

def load_ml_models():
    global _iso_forest, _rf_clf, _pipeline
    iso_path = os.path.join(MODEL_DIR, 'anomaly_model.pkl')
    rf_path = os.path.join(MODEL_DIR, 'classification_model.pkl')
    pipe_path = os.path.join(MODEL_DIR, 'preprocessing_pipeline.pkl')
    
    if os.path.exists(iso_path) and _iso_forest is None:
        with open(iso_path, 'rb') as f:
            _iso_forest = pickle.load(f)
            
    if os.path.exists(rf_path) and _rf_clf is None:
        with open(rf_path, 'rb') as f:
            _rf_clf = pickle.load(f)
            
    if os.path.exists(pipe_path) and _pipeline is None:
        with open(pipe_path, 'rb') as f:
            _pipeline = pickle.load(f)

def run_ml_inference(df: pd.DataFrame) -> List[Dict[str, Any]]:
    load_ml_models()
    
    # Ensure necessary columns exist or defaults provided
    df_work = df.copy()
    if 'destination_port' not in df_work.columns:
        df_work['destination_port'] = 80
    else:
        df_work['destination_port'] = pd.to_numeric(df_work['destination_port'], errors='coerce').fillna(80).astype(int)
        
    if 'bytes_sent' not in df_work.columns:
        df_work['bytes_sent'] = 500
    else:
        df_work['bytes_sent'] = pd.to_numeric(df_work['bytes_sent'], errors='coerce').fillna(500).astype(int)
        
    if 'bytes_received' not in df_work.columns:
        df_work['bytes_received'] = 1000
    else:
        df_work['bytes_received'] = pd.to_numeric(df_work['bytes_received'], errors='coerce').fillna(1000).astype(int)
        
    if 'protocol' not in df_work.columns:
        df_work['protocol'] = 'TCP'
    if 'action' not in df_work.columns:
        df_work['action'] = 'allow'
    if 'login_status' not in df_work.columns:
        df_work['login_status'] = 'Success'
        
    # Feature engineering
    df_work['hour'] = 14 # default
    if 'timestamp' in df_work.columns:
        try:
            ts = pd.to_datetime(df_work['timestamp'], errors='coerce')
            df_work['hour'] = ts.dt.hour.fillna(14).astype(int)
        except Exception:
            pass
            
    df_work['total_bytes'] = df_work['bytes_sent'] + df_work['bytes_received']
    df_work['bytes_ratio'] = df_work['bytes_sent'] / (df_work['bytes_received'] + 1.0)
    df_work['is_privileged_port'] = (df_work['destination_port'] < 1024).astype(int)
    
    # Encode categoricals using saved LabelEncoders or safe hashing
    if _pipeline is not None:
        scaler = _pipeline['scaler']
        features = _pipeline['features']
        
        # Safe transform for labels
        def safe_encode(le, series, default=0):
            mapping = {val: idx for idx, val in enumerate(le.classes_)}
            return series.map(lambda x: mapping.get(str(x), default)).fillna(default).astype(int)
            
        df_work['proto_enc'] = safe_encode(_pipeline['le_proto'], df_work['protocol'])
        df_work['action_enc'] = safe_encode(_pipeline['le_action'], df_work['action'])
        df_work['login_enc'] = safe_encode(_pipeline['le_login'], df_work['login_status'])
        
        X = df_work[features].fillna(0)
        X_scaled = scaler.transform(X)
    else:
        # Fallback numeric scaling
        X_scaled = np.zeros((len(df_work), 10))
        
    results = []
    
    # Isolation Forest Anomaly Scoring
    anomaly_preds = [1] * len(df_work)
    anomaly_scores = [0.0] * len(df_work)
    if _iso_forest is not None:
        raw_scores = _iso_forest.decision_function(X_scaled) # lower = more anomalous
        anomaly_preds = _iso_forest.predict(X_scaled) # -1 is anomaly, 1 is normal
        # Normalize score to 0 - 100 where higher = higher anomaly risk
        min_s, max_s = raw_scores.min(), raw_scores.max()
        rng = (max_s - min_s) if max_s > min_s else 1.0
        anomaly_scores = [round(float((max_s - s) / rng * 100), 1) for s in raw_scores]
        
    # Random Forest Threat Classification
    rf_classes = ['Normal Activity'] * len(df_work)
    rf_confidences = [0.85] * len(df_work)
    if _rf_clf is not None:
        rf_classes = _rf_clf.predict(X_scaled)
        probs = _rf_clf.predict_proba(X_scaled)
        rf_confidences = [round(float(np.max(p)), 2) for p in probs]
        
    for i in range(len(df_work)):
        is_anom = bool(anomaly_preds[i] == -1)
        anom_score = anomaly_scores[i]
        category = str(rf_classes[i])
        confidence = float(rf_confidences[i])
        
        # Build explanation
        explanations = []
        if df_work.iloc[i]['bytes_sent'] > 1000000:
            explanations.append(f"Unusually large outbound transfer ({df_work.iloc[i]['bytes_sent'] // 1000000} MB)")
        if df_work.iloc[i]['destination_port'] in [4444, 8443, 9001]:
            explanations.append(f"Suspicious non-standard port ({df_work.iloc[i]['destination_port']})")
        if str(df_work.iloc[i]['login_status']).lower() == 'failure':
            explanations.append("Failed authentication event")
        if df_work.iloc[i]['hour'] < 5 or df_work.iloc[i]['hour'] > 22:
            explanations.append(f"Off-hours activity ({df_work.iloc[i]['hour']:02d}:00)")
            
        if not explanations:
            explanations.append("Statistical deviation from baseline in feature space (Isolation Forest)")
            
        results.append({
            'index': i,
            'is_anomaly': is_anom,
            'anomaly_score': anom_score,
            'anomaly_explanation': " · ".join(explanations),
            'ml_category': category,
            'ml_confidence': confidence
        })
        
    return results
