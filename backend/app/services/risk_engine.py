from typing import Dict, Any

SEVERITY_WEIGHTS = {
    'critical': 100.0,
    'high': 75.0,
    'medium': 50.0,
    'low': 25.0,
    'info': 10.0
}

ASSET_WEIGHTS = {
    'tier 1': 100.0, # Domain Controllers, Database Clusters, Production Web
    'tier 2': 65.0,  # File Servers, Internal Applications
    'tier 3': 35.0   # Workstations, Printers, Test Environments
}

def calculate_event_risk(
    severity: str,
    anomaly_score: float, # 0 to 100
    asset_criticality: str,
    has_vulnerability: bool = False,
    intel_confidence: float = 0.0, # 0 to 100
    event_frequency: int = 1,
    weights: Dict[str, float] = None
) -> Dict[str, Any]:
    if weights is None:
        weights = {
            'severity': 0.25,
            'anomaly': 0.20,
            'asset': 0.20,
            'vuln': 0.15,
            'intel': 0.10,
            'freq': 0.10
        }
        
    s_factor = SEVERITY_WEIGHTS.get(severity.lower(), 25.0)
    anom_factor = min(100.0, max(0.0, anomaly_score))
    asset_factor = ASSET_WEIGHTS.get(asset_criticality.lower(), 50.0)
    vuln_factor = 95.0 if has_vulnerability else 15.0
    intel_factor = min(100.0, max(0.0, intel_confidence))
    freq_factor = min(100.0, event_frequency * 12.0)
    
    overall = (
        (s_factor * weights['severity']) +
        (anom_factor * weights['anomaly']) +
        (asset_factor * weights['asset']) +
        (vuln_factor * weights['vuln']) +
        (intel_factor * weights['intel']) +
        (freq_factor * weights['freq'])
    )
    overall_score = round(min(100.0, max(0.0, overall)), 1)
    
    if overall_score >= 75.0:
        level = "Critical Risk"
    elif overall_score >= 50.0:
        level = "High Risk"
    elif overall_score >= 25.0:
        level = "Moderate Risk"
    else:
        level = "Low Risk"
        
    return {
        'overall_risk': overall_score,
        'risk_level': level,
        'factors': {
            'severity_factor': s_factor,
            'anomaly_factor': anom_factor,
            'asset_factor': asset_factor,
            'vuln_factor': vuln_factor,
            'intel_factor': intel_factor,
            'freq_factor': freq_factor
        }
    }
