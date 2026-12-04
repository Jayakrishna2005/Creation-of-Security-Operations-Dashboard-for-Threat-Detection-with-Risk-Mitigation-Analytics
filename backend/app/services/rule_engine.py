from typing import Dict, Any, List

KNOWN_MALICIOUS_IPS = {
    '103.21.244.9': {'actor': 'LockBit 3.0 Affiliate', 'tag': 'c2-beacon'},
    '45.142.212.33': {'actor': 'Sandworm Team', 'tag': 'apt-scan'},
    '185.220.101.5': {'actor': 'Tor Exit Node / Cozy Bear', 'tag': 'tor-exit'},
    '194.26.135.11': {'actor': 'Log4Shell Scanner', 'tag': 'jndi-exploit'},
    '185.56.80.14': {'actor': 'LockBit C2 Stager', 'tag': 'ransomware-c2'},
    '91.240.118.172': {'actor': 'Cobalt Strike Beacon', 'tag': 'c2'},
    '89.248.163.78': {'actor': 'Mirai Botnet Scanner', 'tag': 'botnet'}
}

KNOWN_VULNERABLE_PORTS = {
    4444: 'Metasploit / Netcat default reverse shell',
    8080: 'Exposed HTTP Proxy / Log4Shell vector',
    8443: 'Alternative HTTPS / C2 Web Beacon',
    3389: 'Remote Desktop Protocol (RDP)',
    445: 'SMB / EternalBlue / Pass-the-Hash',
    139: 'NetBIOS Session Service'
}

def evaluate_security_rules(event: Dict[str, Any], frequency_count: int = 1) -> Dict[str, Any]:
    """
    Evaluates 8 configurable cybersecurity rules:
    RULE 1: Brute Force (multiple failed logins)
    RULE 2: Port Scanning (many ports probed)
    RULE 3: Unusual Data Volume (exfiltration)
    RULE 4: Suspicious Authentication (privilege escalation, off-hours)
    RULE 5: Known Malicious Indicator Match
    RULE 6: Vulnerability & Exposed Asset Association
    RULE 7: Correlated Threat Pattern (high event frequency)
    RULE 8: Classification as Suspicious/Anomalous vs Confirmed Malicious
    """
    rules_fired = []
    category = "Normal Activity"
    severity = "low"
    reason = "Traffic within acceptable baseline parameters."
    is_confirmed_malicious = False
    
    src_ip = str(event.get('source_ip', ''))
    dst_ip = str(event.get('destination_ip', ''))
    dst_port = int(event.get('destination_port', 80) or 80)
    bytes_sent = int(event.get('bytes_sent', 0) or 0)
    login_status = str(event.get('login_status', '')).lower()
    event_type = str(event.get('event_type', '')).lower()
    username = str(event.get('username', '')).lower()

    # RULE 5: Known Malicious Indicator Check
    if src_ip in KNOWN_MALICIOUS_IPS:
        intel = KNOWN_MALICIOUS_IPS[src_ip]
        rules_fired.append("RULE 5: Threat Intelligence Malicious Indicator")
        category = "Malware Indicator"
        severity = "critical"
        reason = f"Source IP matches known threat actor: {intel['actor']} ({intel['tag']})."
        is_confirmed_malicious = True

    # RULE 3: Abnormal Data Volume (Data Exfiltration)
    if bytes_sent > 5000000: # > 5 MB
        rules_fired.append("RULE 3: Abnormal Outbound Data Transfer Volume")
        category = "Data Exfiltration Indicator"
        severity = "critical"
        reason = f"Anomalously high outbound payload ({bytes_sent // 1000000} MB) directed to external destination {dst_ip}."
        is_confirmed_malicious = True

    # RULE 1: Multiple Failed Logins (Brute Force)
    if login_status == 'failure' and (frequency_count >= 3 or 'storm' in event_type or 'brute' in event_type):
        rules_fired.append("RULE 1: Rapid Authentication Failure Threshold Exceeded")
        category = "Brute Force Indicator"
        severity = "high"
        reason = f"Repeated login failures targeting user '{username}' from IP {src_ip}."

    # RULE 2: Port Scanning
    if dst_port in KNOWN_VULNERABLE_PORTS or 'syn probe' in event_type or 'scan' in event_type:
        rules_fired.append("RULE 2: Ingress Port Reconnaissance Sweep")
        category = "Port Scanning Indicator"
        severity = "medium"
        reason = f"Connection attempt on sensitive administrative/vulnerable port {dst_port} ({KNOWN_VULNERABLE_PORTS.get(dst_port, 'Scanned Port')})."

    # RULE 4: Suspicious Authentication / Pass-the-Hash
    if 'pass-the-hash' in event_type or (username in ['root', 'administrator'] and login_status == 'failure'):
        rules_fired.append("RULE 4: Privileged Account Authentication Anomaly")
        category = "Suspicious Login"
        severity = "high"
        reason = f"Privileged administrative account credential probe detected for '{username}'."

    # RULE 6: Vulnerability & Exposed Asset Association
    if dst_ip == '192.168.1.50' and dst_port in [443, 8080]:
        rules_fired.append("RULE 6: Vulnerability Association (CVE-2024-3400 / Web Service)")
        if severity != 'critical':
            severity = 'high'
        reason += " Asset 192.168.1.50 has open critical CVE vulnerability."

    # RULE 7: Event Frequency Correlation
    if frequency_count > 5:
        rules_fired.append("RULE 7: Multi-Event Correlation Incident")

    # RULE 8: Distinguish Anomalous from Confirmed Malicious
    if not is_confirmed_malicious and rules_fired:
        if severity == 'critical':
            severity = 'high'
            
    return {
        'rules_fired': rules_fired,
        'category': category,
        'severity': severity,
        'reason': reason,
        'is_confirmed_malicious': is_confirmed_malicious
    }
