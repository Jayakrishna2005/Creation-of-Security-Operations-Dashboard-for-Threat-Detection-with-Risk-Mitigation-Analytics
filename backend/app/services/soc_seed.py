"""
SentinelAI — Seeded Synthetic SOC Data & ML/NLP Analytics Service
Provides rich, deterministic synthetic telemetry for all 4 SOC modules,
natural-language query parsing, ML confidence ranges, and incident playbooks.
"""

from datetime import datetime, timedelta
import re
from typing import List, Dict, Any, Optional

# ── 1. DATA SOURCES (MODULE 1) ─────────────────────────────────
DATA_SOURCES = [
    {
        "id": "src-splunk",
        "name": "Splunk Enterprise SIEM",
        "type": "logs",
        "status": "healthy",
        "eps": 2840,
        "latency_ms": 110,
        "normalization": "ECS 8.11 (100%)",
        "enrichment": ["GeoIP2", "ASN", "User Risk"],
        "mitre_coverage_pct": 94,
        "last_sync": "2s ago",
        "sample_raw": "2026-12-04T09:12:04Z host=corp-dc-01 event=4625 user=svc_backup src=45.142.212.33 status=FAIL",
        "sample_ecs": {
            "@timestamp": "2026-12-04T09:12:04Z",
            "event.category": "authentication",
            "event.outcome": "failure",
            "source.ip": "45.142.212.33",
            "source.geo.country_iso_code": "RU",
            "host.name": "corp-dc-01",
            "threat.technique.id": "T1110"
        }
    },
    {
        "id": "src-paloalto",
        "name": "Palo Alto NGFW",
        "type": "logs",
        "status": "healthy",
        "eps": 2150,
        "latency_ms": 65,
        "normalization": "ECS 8.11 (100%)",
        "enrichment": ["AbuseIPDB", "GeoIP2"],
        "mitre_coverage_pct": 91,
        "last_sync": "1s ago",
        "sample_raw": "TRAFFIC,1,2026/12/04 09:11:58,192.168.1.50,185.56.80.14,443,allow,bytes=48291040,app=ssl",
        "sample_ecs": {
            "@timestamp": "2026-12-04T09:11:58Z",
            "event.category": "network",
            "source.ip": "192.168.1.50",
            "destination.ip": "185.56.80.14",
            "destination.port": 443,
            "network.bytes": 48291040,
            "threat.technique.id": "T1071"
        }
    },
    {
        "id": "src-crowdstrike",
        "name": "CrowdStrike Falcon EDR",
        "type": "logs",
        "status": "healthy",
        "eps": 1420,
        "latency_ms": 88,
        "normalization": "ECS 8.11 (99.4%)",
        "enrichment": ["Process Tree", "File Hash"],
        "mitre_coverage_pct": 96,
        "last_sync": "3s ago",
        "sample_raw": "ProcessRollup2 host=ws-finance-50 parent=powershell.exe cmd='vssadmin.exe delete shadows /all /quiet'",
        "sample_ecs": {
            "@timestamp": "2026-12-04T09:10:42Z",
            "event.category": "process",
            "host.name": "ws-finance-50",
            "process.name": "vssadmin.exe",
            "process.command_line": "vssadmin.exe delete shadows /all /quiet",
            "threat.technique.id": "T1486"
        }
    },
    {
        "id": "src-nvd",
        "name": "NVD & CISA KEV Feed",
        "type": "vulnerability_feeds",
        "status": "healthy",
        "eps": 18,
        "latency_ms": 420,
        "normalization": "CVSS v3.1 (100%)",
        "enrichment": ["KEV Exploit Flag", "Asset Match"],
        "mitre_coverage_pct": 87,
        "last_sync": "4m ago",
        "sample_raw": "CVE-2024-3400 | PAN-OS GlobalProtect Command Injection | CVSS: 10.0 | KEV: Active",
        "sample_ecs": {
            "vulnerability.id": "CVE-2024-3400",
            "vulnerability.score.base": 10.0,
            "vulnerability.severity": "Critical",
            "host.name": "edge-gw-01"
        }
    },
    {
        "id": "src-otx",
        "name": "AlienVault OTX & AbuseIPDB",
        "type": "threat_intel",
        "status": "degraded",
        "eps": 410,
        "latency_ms": 690,
        "normalization": "STIX 2.1 (98.2%)",
        "enrichment": ["Actor Attribution", "IOC Confidence"],
        "mitre_coverage_pct": 89,
        "last_sync": "18s ago",
        "sample_raw": "IOC=103.21.244.9 actor=LockBit_Affiliate confidence=95 tags=[ransomware,c2]",
        "sample_ecs": {
            "threat.indicator.type": "ipv4-addr",
            "threat.indicator.ip": "103.21.244.9",
            "threat.group.name": "LockBit 3.0",
            "threat.indicator.confidence": 95
        }
    },
    {
        "id": "src-okta",
        "name": "Okta Workforce Identity",
        "type": "logs",
        "status": "healthy",
        "eps": 457,
        "latency_ms": 95,
        "normalization": "ECS 8.11 (100%)",
        "enrichment": ["Impossible Travel", "MFA State"],
        "mitre_coverage_pct": 93,
        "last_sync": "2s ago",
        "sample_raw": "user.session.start actor=elena.v@corp.internal outcome=FAILURE country=RO new_country=true",
        "sample_ecs": {
            "event.category": "iam",
            "user.name": "elena.v",
            "source.geo.country_name": "Romania",
            "event.outcome": "failure",
            "threat.technique.id": "T1078"
        }
    }
]

# ── 2. MITRE ATT&CK MATRIX (TACTICS x TECHNIQUES) ──────────────
MITRE_MATRIX = [
    {
        "tactic_id": "TA0001",
        "tactic": "Initial Access",
        "techniques": [
            {"id": "T1190", "name": "Exploit Public-Facing App", "detections": 14, "coverage": 95, "severity": "critical"},
            {"id": "T1078", "name": "Valid Accounts", "detections": 22, "coverage": 92, "severity": "high"},
            {"id": "T1566", "name": "Phishing", "detections": 9, "coverage": 84, "severity": "medium"}
        ]
    },
    {
        "tactic_id": "TA0002",
        "tactic": "Execution",
        "techniques": [
            {"id": "T1059", "name": "Command & Scripting Interpreter", "detections": 28, "coverage": 96, "severity": "critical"},
            {"id": "T1053", "name": "Scheduled Task/Job", "detections": 7, "coverage": 88, "severity": "medium"},
            {"id": "T1047", "name": "WMI Execution", "detections": 5, "coverage": 80, "severity": "low"}
        ]
    },
    {
        "tactic_id": "TA0006",
        "tactic": "Credential Access",
        "techniques": [
            {"id": "T1110", "name": "Brute Force", "detections": 41, "coverage": 98, "severity": "high"},
            {"id": "T1003", "name": "OS Credential Dumping", "detections": 11, "coverage": 91, "severity": "critical"},
            {"id": "T1558", "name": "Steal or Forge Kerberos Tickets", "detections": 8, "coverage": 89, "severity": "high"}
        ]
    },
    {
        "tactic_id": "TA0007",
        "tactic": "Discovery",
        "techniques": [
            {"id": "T1046", "name": "Network Service Discovery", "detections": 34, "coverage": 95, "severity": "low"},
            {"id": "T1087", "name": "Account Discovery", "detections": 13, "coverage": 86, "severity": "medium"},
            {"id": "T1018", "name": "Remote System Discovery", "detections": 10, "coverage": 82, "severity": "medium"}
        ]
    },
    {
        "tactic_id": "TA0011",
        "tactic": "Command & Control",
        "techniques": [
            {"id": "T1071", "name": "Application Layer Protocol", "detections": 19, "coverage": 94, "severity": "critical"},
            {"id": "T1573", "name": "Encrypted Channel", "detections": 12, "coverage": 85, "severity": "high"},
            {"id": "T1105", "name": "Ingress Tool Transfer", "detections": 6, "coverage": 88, "severity": "high"}
        ]
    },
    {
        "tactic_id": "TA0010",
        "tactic": "Exfiltration",
        "techniques": [
            {"id": "T1048", "name": "Exfil Over Alternative Protocol", "detections": 11, "coverage": 92, "severity": "high"},
            {"id": "T1041", "name": "Exfil Over C2 Channel", "detections": 7, "coverage": 90, "severity": "critical"},
            {"id": "T1567", "name": "Exfil Over Web Service", "detections": 4, "coverage": 76, "severity": "medium"}
        ]
    },
    {
        "tactic_id": "TA0040",
        "tactic": "Impact",
        "techniques": [
            {"id": "T1486", "name": "Data Encrypted for Impact", "detections": 5, "coverage": 98, "severity": "critical"},
            {"id": "T1490", "name": "Inhibit System Recovery", "detections": 4, "coverage": 97, "severity": "critical"},
            {"id": "T1498", "name": "Network Denial of Service", "detections": 6, "coverage": 87, "severity": "medium"}
        ]
    }
]

# ── 3. SEEDED DETECTIONS & RAW LOG EVENTS (MODULE 2) ───────────
SEEDED_EVENTS = [
    {
        "event_id": "EVT-9041",
        "timestamp": "2026-12-04 09:14:22",
        "hours_ago": 0.2,
        "source": "CrowdStrike Falcon EDR",
        "source_type": "logs",
        "asset": "ws-finance-50 (192.168.1.50)",
        "asset_tier": "Tier 1",
        "source_ip": "103.21.244.9",
        "destination_ip": "192.168.1.50",
        "country": "Russia",
        "new_country": True,
        "username": "fin_svc",
        "login_status": "Success",
        "event_type": "Shadow Copy Deletion & C2 Beacon",
        "threat_category": "Ransomware Staging",
        "severity": "critical",
        "confidence": 96.4,
        "confidence_range": 1.8,
        "anomaly_score": 94.2,
        "risk_score": 96.4,
        "tactic": "Impact",
        "technique": "T1486",
        "signature": "LockBit 3.0 Pre-Encryption Behavior",
        "indicators": ["vssadmin delete shadows", "Outbound TLS to 185.56.80.14", "48.2 MB burst"],
        "why_flagged": [
            "Isolation Forest outlier score 0.94 (+4.8σ above 30-day host baseline)",
            "Process tree spawned vssadmin.exe from obfuscated PowerShell parent",
            "Destination IP 185.56.80.14 matches AlienVault OTX LockBit C2 indicator"
        ],
        "incident_id": "INC-2026-1042",
        "raw_log": "2026-12-04T09:14:22Z host=ws-finance-50 parent=powershell.exe proc=vssadmin.exe cmd='delete shadows /all /quiet' dst=185.56.80.14:443 bytes=48291040"
    },
    {
        "event_id": "EVT-9038",
        "timestamp": "2026-12-04 09:08:11",
        "hours_ago": 0.3,
        "source": "Okta Workforce Identity",
        "source_type": "logs",
        "asset": "corp-dc-01 (10.0.0.1)",
        "asset_tier": "Tier 1",
        "source_ip": "45.142.212.33",
        "destination_ip": "10.0.0.1",
        "country": "Romania",
        "new_country": True,
        "username": "elena.v",
        "login_status": "Failure",
        "event_type": "Failed Login Spike (New Country)",
        "threat_category": "Credential Access",
        "severity": "critical",
        "confidence": 93.8,
        "confidence_range": 2.1,
        "anomaly_score": 89.5,
        "risk_score": 91.0,
        "tactic": "Credential Access",
        "technique": "T1110",
        "signature": "APT29 Distributed Password Spray",
        "indicators": ["19 failed logins in 40s", "First login attempt from Romania", "ASN Tor Exit"],
        "why_flagged": [
            "User elena.v has never authenticated from Romania in 180-day history",
            "19 consecutive authentication failures followed by Kerberos TGT request",
            "Source IP 45.142.212.33 flagged on AbuseIPDB (98% abuse confidence)"
        ],
        "incident_id": "INC-2026-1038",
        "raw_log": "2026-12-04T09:08:11Z okta-iam actor=elena.v outcome=FAILURE reason=INVALID_CREDENTIALS src=45.142.212.33 geo=RO new_country=true attempts=19"
    },
    {
        "event_id": "EVT-9032",
        "timestamp": "2026-12-04 08:42:05",
        "hours_ago": 0.8,
        "source": "Palo Alto NGFW",
        "source_type": "logs",
        "asset": "edge-gw-01 (10.0.0.254)",
        "asset_tier": "Tier 1",
        "source_ip": "198.51.100.77",
        "destination_ip": "10.0.0.254",
        "country": "China",
        "new_country": True,
        "username": "gateway_admin",
        "login_status": "Failure",
        "event_type": "CVE-2024-3400 Exploit Probe",
        "threat_category": "Initial Access",
        "severity": "critical",
        "confidence": 95.1,
        "confidence_range": 1.6,
        "anomaly_score": 91.8,
        "risk_score": 93.5,
        "tactic": "Initial Access",
        "technique": "T1190",
        "signature": "PAN-OS GlobalProtect Command Injection",
        "indicators": ["SESSID path traversal", "CVE-2024-3400 KEV", "Unpatched edge appliance"],
        "why_flagged": [
            "HTTP Cookie SESSID payload matches CISA KEV CVE-2024-3400 exploit syntax",
            "Target edge-gw-01 reports unpatched PAN-OS 11.0.2 vulnerability",
            "Immediate follow-on DNS lookup to external staging domain"
        ],
        "incident_id": "INC-2026-1042",
        "raw_log": "2026-12-04T08:42:05Z pan-ngfw src=198.51.100.77 dst=10.0.0.254 uri=/ssl-vpn/hipreport.esp cookie='SESSID=/../../../opt/panlogs/tmp/device_telemetry/minute/test'"
    },
    {
        "event_id": "EVT-9024",
        "timestamp": "2026-12-04 07:55:19",
        "hours_ago": 1.5,
        "source": "Splunk Enterprise SIEM",
        "source_type": "logs",
        "asset": "eng-k8s-04 (10.20.4.18)",
        "asset_tier": "Tier 2",
        "source_ip": "10.20.4.18",
        "destination_ip": "91.240.118.210",
        "country": "Netherlands",
        "new_country": False,
        "username": "kube_worker",
        "login_status": "Success",
        "event_type": "DNS TXT Tunneling Burst",
        "threat_category": "Exfiltration",
        "severity": "high",
        "confidence": 88.6,
        "confidence_range": 3.4,
        "anomaly_score": 84.0,
        "risk_score": 78.2,
        "tactic": "Exfiltration",
        "technique": "T1048",
        "signature": "High-Entropy Base64 DNS Subdomain Exfil",
        "indicators": ["1,420 TXT queries/min", "Shannon entropy 4.72", "Subdomain len > 58 chars"],
        "why_flagged": [
            "DNS query rate is 18x higher than eng-k8s-04 rolling 7-day baseline",
            "Subdomain payload entropy (4.72) indicates encoded binary exfiltration",
            "External resolver 91.240.118.210 is outside approved corporate DNS forwarders"
        ],
        "incident_id": "INC-2026-1035",
        "raw_log": "2026-12-04T07:55:19Z dns-sensor host=eng-k8s-04 qtype=TXT qname=a8f92c1e04b77d21e9f04a11c3b2.cdn-metrics-sync.io dst=91.240.118.210"
    },
    {
        "event_id": "EVT-9019",
        "timestamp": "2026-12-04 06:18:40",
        "hours_ago": 3.2,
        "source": "Okta Workforce Identity",
        "source_type": "logs",
        "asset": "hr-sso-gw (10.10.2.15)",
        "asset_tier": "Tier 2",
        "source_ip": "177.84.19.202",
        "destination_ip": "10.10.2.15",
        "country": "Brazil",
        "new_country": True,
        "username": "m.vance",
        "login_status": "Failure",
        "event_type": "Impossible Travel Login Attempt",
        "threat_category": "Credential Access",
        "severity": "high",
        "confidence": 86.2,
        "confidence_range": 3.9,
        "anomaly_score": 81.4,
        "risk_score": 74.0,
        "tactic": "Initial Access",
        "technique": "T1078",
        "signature": "Geolocation Velocity Violation",
        "indicators": ["New country: Brazil", "14m after US East login", "Legacy TLS 1.1 client"],
        "why_flagged": [
            "Login attempted from Sao Paulo 14 minutes after verified New York session",
            "First time account m.vance appeared from South America",
            "Client fingerprint uses non-corporate headless user-agent"
        ],
        "incident_id": "INC-2026-1038",
        "raw_log": "2026-12-04T06:18:40Z okta-iam actor=m.vance outcome=FAILURE src=177.84.19.202 geo=BR prev_geo=US delta_min=14 new_country=true"
    },
    {
        "event_id": "EVT-9011",
        "timestamp": "2026-12-04 03:45:10",
        "hours_ago": 5.7,
        "source": "CrowdStrike Falcon EDR",
        "source_type": "logs",
        "asset": "ws-dev-19 (192.168.2.19)",
        "asset_tier": "Tier 3",
        "source_ip": "192.168.2.19",
        "destination_ip": "10.0.0.1",
        "country": "Internal",
        "new_country": False,
        "username": "dev_ci",
        "login_status": "Success",
        "event_type": "Encoded PowerShell Discovery",
        "threat_category": "Execution",
        "severity": "medium",
        "confidence": 79.5,
        "confidence_range": 4.5,
        "anomaly_score": 68.0,
        "risk_score": 56.5,
        "tactic": "Execution",
        "technique": "T1059",
        "signature": "Base64 PowerShell LDAP Enumeration",
        "indicators": ["-EncodedCommand flag", "ADSearcher LDAP query", "Off-hours execution"],
        "why_flagged": [
            "Encoded PowerShell executed at 03:45 UTC outside maintenance window",
            "Script enumerated privileged Domain Admins group via ADSearcher",
            "Flagged as suspicious by Random Forest behavior classifier"
        ],
        "incident_id": "INC-2026-1031",
        "raw_log": "2026-12-04T03:45:10Z edr host=ws-dev-19 user=dev_ci proc=powershell.exe cmd='powershell -NoP -NonI -Enc SQBFAFgAIAAoAE4AZQB3AC0ATwBiAGoAZQBjAHQ...'"
    },
    {
        "event_id": "EVT-9004",
        "timestamp": "2026-12-03 22:10:03",
        "hours_ago": 11.2,
        "source": "Splunk Enterprise SIEM",
        "source_type": "logs",
        "asset": "corp-vpn-gw (10.0.1.10)",
        "asset_tier": "Tier 2",
        "source_ip": "195.123.220.88",
        "destination_ip": "10.0.1.10",
        "country": "Germany",
        "new_country": True,
        "username": "contractor_04",
        "login_status": "Failure",
        "event_type": "VPN Failed Auth Burst",
        "threat_category": "Credential Access",
        "severity": "medium",
        "confidence": 81.0,
        "confidence_range": 4.2,
        "anomaly_score": 64.2,
        "risk_score": 52.0,
        "tactic": "Credential Access",
        "technique": "T1110",
        "signature": "VPN Gateway Dictionary Probe",
        "indicators": ["12 failed logins", "New country: Germany", "Expired token"],
        "why_flagged": [
            "12 failed VPN authentications from unapproved Frankfurt VPS range",
            "Account contractor_04 has not previously logged in from Germany"
        ],
        "incident_id": "INC-2026-1031",
        "raw_log": "2026-12-03T22:10:03Z vpn-gw user=contractor_04 outcome=FAILURE src=195.123.220.88 geo=DE new_country=true count=12"
    },
    {
        "event_id": "EVT-8995",
        "timestamp": "2026-12-03 14:20:44",
        "hours_ago": 19.0,
        "source": "Palo Alto NGFW",
        "source_type": "logs",
        "asset": "dmz-web-02 (172.16.10.22)",
        "asset_tier": "Tier 3",
        "source_ip": "162.243.140.19",
        "destination_ip": "172.16.10.22",
        "country": "United States",
        "new_country": False,
        "username": "anonymous",
        "login_status": "N/A",
        "event_type": "Automated Port Sweep",
        "threat_category": "Reconnaissance",
        "severity": "low",
        "confidence": 91.2,
        "confidence_range": 2.4,
        "anomaly_score": 38.5,
        "risk_score": 28.5,
        "tactic": "Discovery",
        "technique": "T1046",
        "signature": "SYN Scan Across TCP 22, 80, 443, 8080",
        "indicators": ["48 ports probed in 6s", "Blocked by perimeter policy"],
        "why_flagged": [
            "Sequential TCP SYN sweep across DMZ web host ports",
            "All probes dropped by NGFW default-deny policy; low residual risk"
        ],
        "incident_id": "INC-2026-1028",
        "raw_log": "2026-12-03T14:20:44Z pan-ngfw action=deny src=162.243.140.19 dst=172.16.10.22 ports=22,80,443,8080,8443 proto=TCP"
    },
    {
        "event_id": "EVT-8980",
        "timestamp": "2026-12-02 18:05:12",
        "hours_ago": 39.0,
        "source": "Okta Workforce Identity",
        "source_type": "logs",
        "asset": "corp-dc-01 (10.0.0.1)",
        "asset_tier": "Tier 1",
        "source_ip": "109.234.35.12",
        "destination_ip": "10.0.0.1",
        "country": "Ukraine",
        "new_country": True,
        "username": "a.patel",
        "login_status": "Failure",
        "event_type": "Off-Hours Failed Login (New Country)",
        "threat_category": "Credential Access",
        "severity": "high",
        "confidence": 89.4,
        "confidence_range": 2.8,
        "anomaly_score": 79.1,
        "risk_score": 76.0,
        "tactic": "Credential Access",
        "technique": "T1078",
        "signature": "Credential Stuffing Attempt",
        "indicators": ["New country: Ukraine", "MFA Push Denied"],
        "why_flagged": [
            "MFA push notification explicitly denied by user a.patel",
            "Source country Ukraine differs from user's registered India/US profile"
        ],
        "incident_id": "INC-2026-1038",
        "raw_log": "2026-12-02T18:05:12Z okta-iam actor=a.patel outcome=FAILURE reason=MFA_DENIED src=109.234.35.12 geo=UA new_country=true"
    },
    # ── Additional events spanning 2–6 days ago (visible in 7d & 30d) ──
    {
        "event_id": "EVT-8912",
        "timestamp": "2026-12-02 05:14:22",
        "hours_ago": 52.0,
        "source": "CrowdStrike Falcon EDR",
        "source_type": "logs",
        "asset": "eng-k8s-04 (10.20.4.18)",
        "asset_tier": "Tier 2",
        "source_ip": "198.51.100.77",
        "destination_ip": "10.20.4.18",
        "country": "Poland",
        "new_country": True,
        "username": "kube-svc",
        "login_status": "Failure",
        "event_type": "Container Escape Probe",
        "threat_category": "Privilege Escalation",
        "severity": "high",
        "confidence": 91.2,
        "confidence_range": 2.1,
        "anomaly_score": 82.4,
        "risk_score": 79.5,
        "tactic": "Execution",
        "technique": "T1059",
        "signature": "Privileged Namespace Exec Attempt",
        "indicators": ["hostPID mount requested", "Unsigned helper binary"],
        "why_flagged": [
            "Container process attempted to mount host /proc filesystem",
            "Execution originated outside approved CI/CD deployment window"
        ],
        "incident_id": "INC-2026-1022",
        "raw_log": "2026-12-02T05:14:22Z edr-falcon host=eng-k8s-04 user=kube-svc action=block reason=HOST_NS_ESCAPE src=198.51.100.77"
    },
    {
        "event_id": "EVT-8840",
        "timestamp": "2026-11-30 21:08:55",
        "hours_ago": 84.0,
        "source": "Okta Workforce Identity",
        "source_type": "logs",
        "asset": "hr-sso-gw (10.10.2.15)",
        "asset_tier": "Tier 2",
        "source_ip": "91.199.212.52",
        "destination_ip": "10.10.2.15",
        "country": "Poland",
        "new_country": True,
        "username": "cloud.admin",
        "login_status": "Success",
        "event_type": "IAM Access Key Created (Unusual Geo)",
        "threat_category": "Credential Access",
        "severity": "high",
        "confidence": 93.1,
        "confidence_range": 1.9,
        "anomaly_score": 85.0,
        "risk_score": 83.2,
        "tactic": "Credential Access",
        "technique": "T1078",
        "signature": "Long-Lived Cloud API Key Generated",
        "indicators": ["New country: Poland", "Admin role policy attached"],
        "why_flagged": [
            "High-privilege API key created immediately after login from Poland",
            "No corresponding change ticket found in ITSM workflow"
        ],
        "incident_id": "INC-2026-1022",
        "raw_log": "2026-11-30T21:08:55Z okta-iam actor=cloud.admin event=iam.key.create src=91.199.212.52 geo=PL mfa=bypassed"
    },
    {
        "event_id": "EVT-8755",
        "timestamp": "2026-11-29 11:22:09",
        "hours_ago": 118.0,
        "source": "Palo Alto NGFW",
        "source_type": "logs",
        "asset": "dmz-web-02 (172.16.10.22)",
        "asset_tier": "Tier 3",
        "source_ip": "185.220.101.5",
        "destination_ip": "172.16.10.22",
        "country": "Germany",
        "new_country": False,
        "username": "system",
        "login_status": "N/A",
        "event_type": "Tor Exit Node HTTP Fuzzing",
        "threat_category": "Reconnaissance",
        "severity": "medium",
        "confidence": 84.7,
        "confidence_range": 3.0,
        "anomaly_score": 58.6,
        "risk_score": 49.0,
        "tactic": "Discovery",
        "technique": "T1046",
        "signature": "Tor Exit Node Path Enumeration",
        "indicators": ["Known Tor exit IP", "312 404 responses in 2m"],
        "why_flagged": [
            "Automated directory brute-force against /admin and /.env endpoints",
            "Source IP matches active Tor exit node intelligence feed"
        ],
        "incident_id": "INC-2026-1028",
        "raw_log": "2026-11-29T11:22:09Z pan-ngfw action=deny src=185.220.101.5 dst=172.16.10.22 uri=/.env status=404"
    },
    {
        "event_id": "EVT-8690",
        "timestamp": "2026-11-28 07:15:40",
        "hours_ago": 146.0,
        "source": "Splunk Enterprise SIEM",
        "source_type": "logs",
        "asset": "corp-dc-01 (10.0.0.1)",
        "asset_tier": "Tier 1",
        "source_ip": "192.168.12.44",
        "destination_ip": "10.0.0.1",
        "country": "United States",
        "new_country": False,
        "username": "svc_sql",
        "login_status": "Failure",
        "event_type": "Repeated Kerberos Pre-Auth Failure",
        "threat_category": "Brute Force",
        "severity": "medium",
        "confidence": 81.5,
        "confidence_range": 3.4,
        "anomaly_score": 61.2,
        "risk_score": 56.4,
        "tactic": "Credential Access",
        "technique": "T1110",
        "signature": "Event 4771 Failure Spike",
        "indicators": ["14 failed pre-auth tickets", "Service account lock risk"],
        "why_flagged": [
            "Service account svc_sql generated abnormal Kerberos error bursts",
            "Deviation of 3.6σ above 14-day authentication baseline"
        ],
        "incident_id": "INC-2026-1038",
        "raw_log": "2026-11-28T07:15:40Z splunk-siem event=4771 user=svc_sql src=192.168.12.44 status=0x18 count=14"
    },
    # ── Additional events spanning 10–26 days ago (visible in 30d only) ──
    {
        "event_id": "EVT-8410",
        "timestamp": "2026-11-24 09:04:11",
        "hours_ago": 240.0,
        "source": "Palo Alto NGFW",
        "source_type": "logs",
        "asset": "edge-gw-01 (10.0.0.254)",
        "asset_tier": "Tier 1",
        "source_ip": "194.26.135.11",
        "destination_ip": "10.0.0.254",
        "country": "Netherlands",
        "new_country": True,
        "username": "system",
        "login_status": "N/A",
        "event_type": "JNDI Log4Shell Payload Probe",
        "threat_category": "Initial Access",
        "severity": "critical",
        "confidence": 96.2,
        "confidence_range": 1.4,
        "anomaly_score": 91.5,
        "risk_score": 88.9,
        "tactic": "Initial Access",
        "technique": "T1190",
        "signature": "CVE-2021-44228 JNDI Lookup Header",
        "indicators": ["${jndi:ldap://...} header", "Known scanner IP"],
        "why_flagged": [
            "HTTP User-Agent contained obfuscated JNDI LDAP exploit payload",
            "Source IP flagged on CISA & AlienVault active exploit blocklist"
        ],
        "incident_id": "INC-2026-1014",
        "raw_log": "2026-11-24T09:04:11Z pan-ngfw action=drop src=194.26.135.11 dst=10.0.0.254 threat=log4shell-jndi"
    },
    {
        "event_id": "EVT-8205",
        "timestamp": "2026-11-19 08:30:00",
        "hours_ago": 360.0,
        "source": "Okta Workforce Identity",
        "source_type": "logs",
        "asset": "hr-sso-gw (10.10.2.15)",
        "asset_tier": "Tier 2",
        "source_ip": "103.89.14.202",
        "destination_ip": "10.10.2.15",
        "country": "Singapore",
        "new_country": True,
        "username": "m.chen",
        "login_status": "Failure",
        "event_type": "Phishing Relay Credential Replay",
        "threat_category": "Credential Access",
        "severity": "medium",
        "confidence": 87.0,
        "confidence_range": 2.6,
        "anomaly_score": 68.3,
        "risk_score": 61.5,
        "tactic": "Credential Access",
        "technique": "T1078",
        "signature": "Legacy TLS Replay Attempt",
        "indicators": ["Deprecated TLS 1.0 client", "New country: Singapore"],
        "why_flagged": [
            "Sign-in attempted with replayed session cookie over deprecated TLS 1.0",
            "Impossible travel detected relative to prior US West authentication"
        ],
        "incident_id": "INC-2026-1014",
        "raw_log": "2026-11-19T08:30:00Z okta-iam actor=m.chen outcome=FAILURE src=103.89.14.202 geo=SG tls=1.0"
    },
    {
        "event_id": "EVT-8088",
        "timestamp": "2026-11-13 23:12:48",
        "hours_ago": 490.0,
        "source": "CrowdStrike Falcon EDR",
        "source_type": "logs",
        "asset": "ws-finance-50 (192.168.1.50)",
        "asset_tier": "Tier 1",
        "source_ip": "192.168.1.50",
        "destination_ip": "89.248.163.78",
        "country": "Romania",
        "new_country": True,
        "username": "r.kumar",
        "login_status": "N/A",
        "event_type": "Suspicious Macro Archive Download",
        "threat_category": "Malware",
        "severity": "high",
        "confidence": 88.9,
        "confidence_range": 2.3,
        "anomaly_score": 77.2,
        "risk_score": 74.8,
        "tactic": "Execution",
        "technique": "T1059",
        "signature": "Office Macro Spawned Curl",
        "indicators": ["WINWORD.EXE -> curl.exe", "Quarantined payload"],
        "why_flagged": [
            "Word macro spawned command-line downloader to known botnet host",
            "File quarantined by EDR before persistence could establish"
        ],
        "incident_id": "INC-2026-1014",
        "raw_log": "2026-11-13T23:12:48Z edr-falcon host=ws-finance-50 parent=WINWORD.EXE child=curl.exe dst=89.248.163.78"
    },
    {
        "event_id": "EVT-7941",
        "timestamp": "2026-11-08 13:45:19",
        "hours_ago": 620.0,
        "source": "Splunk Enterprise SIEM",
        "source_type": "logs",
        "asset": "dmz-web-02 (172.16.10.22)",
        "asset_tier": "Tier 3",
        "source_ip": "159.89.112.64",
        "destination_ip": "172.16.10.22",
        "country": "Canada",
        "new_country": False,
        "username": "system",
        "login_status": "N/A",
        "event_type": "External Vulnerability Scanner Sweep",
        "threat_category": "Reconnaissance",
        "severity": "low",
        "confidence": 79.4,
        "confidence_range": 3.5,
        "anomaly_score": 31.0,
        "risk_score": 24.5,
        "tactic": "Discovery",
        "technique": "T1046",
        "signature": "Periodic Shodan-Style Banner Grab",
        "indicators": ["TCP 80/443 banner grab", "No exploit payload"],
        "why_flagged": [
            "Low-volume banner fingerprinting across public DMZ interface",
            "No follow-on exploitation or authentication activity observed"
        ],
        "incident_id": "INC-2026-1028",
        "raw_log": "2026-11-08T13:45:19Z splunk-siem action=allow src=159.89.112.64 dst=172.16.10.22 port=443 note=banner_grab"
    }
]

# ── 4. SEEDED RICH INCIDENTS (MODULE 3 & INCIDENT DETAIL) ──────
SEEDED_INCIDENTS = [
    {
        "id": "INC-2026-1042",
        "title": "LockBit 3.0 Ransomware Staging via Perimeter CVE-2024-3400",
        "severity": "critical",
        "status": "Under Investigation",
        "risk_score": 96.4,
        "risk_breakdown": {
            "threat_severity": 9.8,
            "asset_criticality": 1.0,
            "vulnerability_exposure": 0.98,
            "formula_text": "9.8 × 1.00 × 0.98 = 96.4"
        },
        "source_ip": "103.21.244.9",
        "affected_assets": [
            {"hostname": "ws-finance-50", "ip": "192.168.1.50", "tier": "Tier 1 (Crown Jewel)", "os": "Windows Server 2022"},
            {"hostname": "edge-gw-01", "ip": "10.0.0.254", "tier": "Tier 1 (Perimeter)", "os": "PAN-OS 11.0.2"}
        ],
        "cves": [
            {"id": "CVE-2024-3400", "cvss": 10.0, "kev": True, "summary": "PAN-OS GlobalProtect arbitrary command execution"}
        ],
        "tactic": "Impact",
        "mitre_techniques": ["T1190", "T1059", "T1071", "T1486"],
        "assigned_analyst": "SOC Lead Analyst",
        "created_at": "2026-12-04 08:42:05",
        "hours_ago": 0.2,
        "summary": "Adversary probed CVE-2024-3400 on edge-gw-01, pivoted to ws-finance-50, established TLS C2 to 185.56.80.14, and attempted volume shadow copy deletion.",
        "timeline": [
            {"time": "08:42:05", "stage": "Initial Access", "detail": "CVE-2024-3400 command injection probe detected on edge-gw-01 (T1190)."},
            {"time": "09:10:42", "stage": "Execution", "detail": "Obfuscated PowerShell spawned on ws-finance-50 (T1059)."},
            {"time": "09:11:58", "stage": "C2 Channel", "detail": "48.2 MB encrypted TLS stream opened to known LockBit C2 185.56.80.14 (T1071)."},
            {"time": "09:14:22", "stage": "Impact Blocked", "detail": "vssadmin.exe shadow copy deletion caught by CrowdStrike EDR & SentinelAI (T1486)."}
        ],
        "playbook": [
            {"id": "pb-1", "action": "Contain", "label": "Isolate Host ws-finance-50 from Network", "impact": "Stops lateral encryption spread", "done": False},
            {"id": "pb-2", "action": "Contain", "label": "Blackhole C2 IPs 103.21.244.9 & 185.56.80.14", "impact": "Severs adversary command link", "done": False},
            {"id": "pb-3", "action": "Patch", "label": "Deploy PAN-OS Hotfix for CVE-2024-3400 on edge-gw-01", "impact": "Closes entry vector", "done": False},
            {"id": "pb-4", "action": "Escalate", "label": "Notify IR Lead & Preserve Memory Snapshot", "impact": "Forensic chain of custody", "done": False}
        ],
        "notes": [
            {"author": "SentinelAI Copilot", "time": "09:14:30", "text": "High correlation confidence across PAN-NGFW, CrowdStrike EDR, and AlienVault OTX."}
        ],
        "correlation_graph": {
            "nodes": [
                {"id": "n1", "label": "198.51.100.77", "kind": "external_ip", "risk": "critical"},
                {"id": "n2", "label": "CVE-2024-3400", "kind": "cve", "risk": "critical"},
                {"id": "n3", "label": "edge-gw-01", "kind": "asset", "risk": "high"},
                {"id": "n4", "label": "ws-finance-50", "kind": "asset", "risk": "critical"},
                {"id": "n5", "label": "fin_svc", "kind": "account", "risk": "high"},
                {"id": "n6", "label": "185.56.80.14 (C2)", "kind": "external_ip", "risk": "critical"}
            ],
            "edges": [
                {"source": "n1", "target": "n2", "label": "Exploits"},
                {"source": "n2", "target": "n3", "label": "Compromises"},
                {"source": "n3", "target": "n4", "label": "Lateral Move"},
                {"source": "n5", "target": "n4", "label": "Executes vssadmin"},
                {"source": "n4", "target": "n6", "label": "48MB C2 Beacon"}
            ]
        }
    },
    {
        "id": "INC-2026-1038",
        "title": "APT29 Distributed Password Spray & Impossible Travel",
        "severity": "critical",
        "status": "Under Investigation",
        "risk_score": 91.0,
        "risk_breakdown": {
            "threat_severity": 9.2,
            "asset_criticality": 1.0,
            "vulnerability_exposure": 0.99,
            "formula_text": "9.2 × 1.00 × 0.99 = 91.0"
        },
        "source_ip": "45.142.212.33",
        "affected_assets": [
            {"hostname": "corp-dc-01", "ip": "10.0.0.1", "tier": "Tier 1 (Domain Controller)", "os": "Windows Server 2022"},
            {"hostname": "hr-sso-gw", "ip": "10.10.2.15", "tier": "Tier 2 (Identity)", "os": "Ubuntu 22.04"}
        ],
        "cves": [
            {"id": "CVE-2023-23397", "cvss": 9.8, "kev": True, "summary": "Microsoft NTLM credential leak privilege escalation"}
        ],
        "tactic": "Credential Access",
        "mitre_techniques": ["T1110", "T1078", "T1558"],
        "assigned_analyst": "Tier-2 Analyst",
        "created_at": "2026-12-04 06:18:40",
        "hours_ago": 3.2,
        "summary": "Coordinated credential spray targeting corporate Okta & AD accounts from new countries (Romania, Brazil, Ukraine) with MFA push fatigue indicators.",
        "timeline": [
            {"time": "06:18:40", "stage": "Impossible Travel", "detail": "m.vance login attempt from Brazil 14m after US session (T1078)."},
            {"time": "09:08:11", "stage": "Brute Force", "detail": "19 failed attempts for elena.v from Romania Tor exit 45.142.212.33 (T1110)."}
        ],
        "playbook": [
            {"id": "pb-201", "action": "Contain", "label": "Revoke Active Refresh Tokens for elena.v & m.vance", "impact": "Prevents session hijack", "done": False},
            {"id": "pb-202", "action": "Investigate", "label": "Audit Kerberos TGT Issuance on corp-dc-01", "impact": "Verifies no Golden Ticket", "done": False},
            {"id": "pb-203", "action": "Patch", "label": "Enforce FIDO2 Hardware MFA for Privileged Groups", "impact": "Blocks push fatigue", "done": False}
        ],
        "notes": [],
        "correlation_graph": {
            "nodes": [
                {"id": "a1", "label": "45.142.212.33 (RO)", "kind": "external_ip", "risk": "critical"},
                {"id": "a2", "label": "177.84.19.202 (BR)", "kind": "external_ip", "risk": "high"},
                {"id": "a3", "label": "elena.v", "kind": "account", "risk": "critical"},
                {"id": "a4", "label": "m.vance", "kind": "account", "risk": "high"},
                {"id": "a5", "label": "corp-dc-01", "kind": "asset", "risk": "critical"}
            ],
            "edges": [
                {"source": "a1", "target": "a3", "label": "19 Failed Logins"},
                {"source": "a2", "target": "a4", "label": "Impossible Travel"},
                {"source": "a3", "target": "a5", "label": "Kerberos Probe"},
                {"source": "a4", "target": "a5", "label": "SSO Target"}
            ]
        }
    },
    {
        "id": "INC-2026-1035",
        "title": "High-Entropy DNS Tunneling Exfiltration on Kubernetes Node",
        "severity": "high",
        "status": "In Progress",
        "risk_score": 78.2,
        "risk_breakdown": {
            "threat_severity": 8.4,
            "asset_criticality": 0.85,
            "vulnerability_exposure": 0.91,
            "formula_text": "8.4 × 0.85 × 0.91 = 78.2"
        },
        "source_ip": "10.20.4.18",
        "affected_assets": [
            {"hostname": "eng-k8s-04", "ip": "10.20.4.18", "tier": "Tier 2 (Compute)", "os": "ContainerOS"}
        ],
        "cves": [],
        "tactic": "Exfiltration",
        "mitre_techniques": ["T1048", "T1071"],
        "assigned_analyst": "Tier-2 Analyst",
        "created_at": "2026-12-04 07:55:19",
        "hours_ago": 1.5,
        "summary": "Worker pod transmitting 1,420 base64-encoded DNS TXT queries/min to external resolver 91.240.118.210.",
        "timeline": [
            {"time": "07:55:19", "stage": "Exfiltration Anomaly", "detail": "Isolation Forest flagged 18x DNS TXT query rate (T1048)."}
        ],
        "playbook": [
            {"id": "pb-301", "action": "Contain", "label": "Apply Egress DNS Policy Blocking 91.240.118.210", "impact": "Stops exfil channel", "done": False},
            {"id": "pb-302", "action": "Investigate", "label": "Inspect Pod Image & Secrets on eng-k8s-04", "impact": "Finds persistence", "done": False}
        ],
        "notes": [],
        "correlation_graph": {
            "nodes": [
                {"id": "k1", "label": "eng-k8s-04", "kind": "asset", "risk": "high"},
                {"id": "k2", "label": "kube_worker", "kind": "account", "risk": "medium"},
                {"id": "k3", "label": "91.240.118.210", "kind": "external_ip", "risk": "high"}
            ],
            "edges": [
                {"source": "k2", "target": "k1", "label": "Runs Pod"},
                {"source": "k1", "target": "k3", "label": "DNS TXT Exfil"}
            ]
        }
    },
    {
        "id": "INC-2026-1031",
        "title": "Off-Hours PowerShell LDAP Enumeration & VPN Spray",
        "severity": "medium",
        "status": "New",
        "risk_score": 56.5,
        "risk_breakdown": {
            "threat_severity": 6.5,
            "asset_criticality": 0.65,
            "vulnerability_exposure": 0.78,
            "formula_text": "6.5 × 0.65 × 0.78 = 56.5"
        },
        "source_ip": "195.123.220.88",
        "affected_assets": [
            {"hostname": "ws-dev-19", "ip": "192.168.2.19", "tier": "Tier 3 (Workstation)", "os": "Windows 11"}
        ],
        "cves": [],
        "tactic": "Execution",
        "mitre_techniques": ["T1059", "T1110"],
        "assigned_analyst": "Unassigned",
        "created_at": "2026-12-04 03:45:10",
        "hours_ago": 5.7,
        "summary": "Developer workstation executed encoded PowerShell ADSearcher query following failed German VPN probe.",
        "timeline": [
            {"time": "22:10:03", "stage": "Credential Probe", "detail": "12 failed VPN auth attempts from Germany (T1110)."},
            {"time": "03:45:10", "stage": "Execution", "detail": "Encoded PowerShell LDAP enum on ws-dev-19 (T1059)."}
        ],
        "playbook": [
            {"id": "pb-401", "action": "Investigate", "label": "Verify dev_ci Script Authorization", "impact": "Confirms benign vs malicious", "done": False}
        ],
        "notes": [],
        "correlation_graph": {
            "nodes": [
                {"id": "d1", "label": "195.123.220.88 (DE)", "kind": "external_ip", "risk": "medium"},
                {"id": "d2", "label": "corp-vpn-gw", "kind": "asset", "risk": "medium"},
                {"id": "d3", "label": "ws-dev-19", "kind": "asset", "risk": "medium"}
            ],
            "edges": [
                {"source": "d1", "target": "d2", "label": "VPN Probe"},
                {"source": "d2", "target": "d3", "label": "User Context"}
            ]
        }
    },
    {
        "id": "INC-2026-1028",
        "title": "Blocked Automated TCP Port Sweep on DMZ Edge",
        "severity": "low",
        "status": "Contained",
        "risk_score": 28.5,
        "risk_breakdown": {
            "threat_severity": 3.2,
            "asset_criticality": 0.55,
            "vulnerability_exposure": 0.45,
            "formula_text": "3.2 × 0.55 × 0.45 = 28.5"
        },
        "source_ip": "162.243.140.19",
        "affected_assets": [
            {"hostname": "dmz-web-02", "ip": "172.16.10.22", "tier": "Tier 3 (DMZ)", "os": "Nginx / Linux"}
        ],
        "cves": [],
        "tactic": "Discovery",
        "mitre_techniques": ["T1046"],
        "assigned_analyst": "Auto-SOAR",
        "created_at": "2026-12-03 14:20:44",
        "hours_ago": 19.0,
        "summary": "External scanner probed 48 TCP ports on dmz-web-02; all connection attempts blocked cleanly by NGFW.",
        "timeline": [
            {"time": "14:20:44", "stage": "Discovery", "detail": "Port sweep blocked automatically by perimeter firewall (T1046)."}
        ],
        "playbook": [
            {"id": "pb-501", "action": "Contain", "label": "Perimeter Auto-Drop Confirmed", "impact": "No residual exposure", "done": True}
        ],
        "notes": [],
        "correlation_graph": {
            "nodes": [
                {"id": "l1", "label": "162.243.140.19", "kind": "external_ip", "risk": "low"},
                {"id": "l2", "label": "dmz-web-02", "kind": "asset", "risk": "low"}
            ],
            "edges": [
                {"source": "l1", "target": "l2", "label": "Blocked Scan"}
            ]
        }
    },
    {
        "id": "INC-2026-1022",
        "title": "Cloud IAM Privilege Escalation & Container Escape Probe",
        "severity": "high",
        "status": "Under Investigation",
        "risk_score": 83.2,
        "risk_breakdown": {
            "threat_severity": 8.4,
            "asset_criticality": 0.85,
            "vulnerability_exposure": 0.78,
            "formula_text": "8.4 × 0.85 × 0.78 = 83.2"
        },
        "source_ip": "91.199.212.52",
        "affected_assets": [
            {"hostname": "hr-sso-gw", "ip": "10.10.2.15", "tier": "Tier 2 (Identity)", "os": "Linux"},
            {"hostname": "eng-k8s-04", "ip": "10.20.4.18", "tier": "Tier 2 (Compute)", "os": "Ubuntu / K8s"}
        ],
        "cves": [{"id": "CVE-2024-21626", "cvss": 8.6, "note": "runc container breakout"}],
        "tactic": "Credential Access",
        "mitre_techniques": ["T1078", "T1059"],
        "assigned_analyst": "Tier-2 Analyst",
        "created_at": "2026-11-30 21:08:55",
        "hours_ago": 84.0,
        "summary": "Unusual API key creation from Poland followed by a privileged container namespace escape attempt on eng-k8s-04.",
        "timeline": [
            {"time": "21:08:55", "stage": "Credential Access", "detail": "cloud.admin created long-lived API key from Poland (T1078)."},
            {"time": "05:14:22", "stage": "Execution", "detail": "Container process attempted hostPID mount on eng-k8s-04 (T1059)."}
        ],
        "playbook": [
            {"id": "pb-601", "action": "Contain", "label": "Revoke Stolen IAM Access Key", "impact": "Stops unauthorized cloud API calls", "done": False},
            {"id": "pb-602", "action": "Contain", "label": "Cordon eng-k8s-04 Node", "impact": "Prevents lateral pod movement", "done": False}
        ],
        "notes": [],
        "correlation_graph": {
            "nodes": [
                {"id": "c1", "label": "91.199.212.52", "kind": "external_ip", "risk": "high"},
                {"id": "c2", "label": "hr-sso-gw", "kind": "asset", "risk": "high"},
                {"id": "c3", "label": "eng-k8s-04", "kind": "asset", "risk": "high"}
            ],
            "edges": [
                {"source": "c1", "target": "c2", "label": "IAM Key Create"},
                {"source": "c2", "target": "c3", "label": "Namespace Probe"}
            ]
        }
    },
    {
        "id": "INC-2026-1014",
        "title": "Log4Shell Probe & Legacy TLS Credential Replay Campaign",
        "severity": "medium",
        "status": "Under Investigation",
        "risk_score": 68.4,
        "risk_breakdown": {
            "threat_severity": 6.9,
            "asset_criticality": 0.75,
            "vulnerability_exposure": 0.70,
            "formula_text": "6.9 × 0.75 × 0.70 = 68.4"
        },
        "source_ip": "194.26.135.11",
        "affected_assets": [
            {"hostname": "edge-gw-01", "ip": "10.0.0.254", "tier": "Tier 1 (Perimeter)", "os": "PAN-OS 11.0.2"},
            {"hostname": "hr-sso-gw", "ip": "10.10.2.15", "tier": "Tier 2 (Identity)", "os": "Linux"}
        ],
        "cves": [{"id": "CVE-2021-44228", "cvss": 10.0, "note": "Log4j JNDI lookup"}],
        "tactic": "Initial Access",
        "mitre_techniques": ["T1190", "T1078"],
        "assigned_analyst": "SOC Manager",
        "created_at": "2026-11-19 08:30:00",
        "hours_ago": 360.0,
        "summary": "Earlier multi-week reconnaissance campaign combining JNDI exploit probes and a replayed SSO session over deprecated TLS 1.0.",
        "timeline": [
            {"time": "08:30:00", "stage": "Credential Access", "detail": "Replayed TLS 1.0 session blocked for m.chen from Singapore."},
            {"time": "09:04:11", "stage": "Initial Access", "detail": "JNDI Log4Shell payload dropped at perimeter gateway (T1190)."}
        ],
        "playbook": [
            {"id": "pb-701", "action": "Contain", "label": "Disable Legacy TLS 1.0/1.1", "impact": "Eliminates downgrade replay path", "done": False},
            {"id": "pb-702", "action": "Contain", "label": "Block Scanner Subnet 194.26.135.0/24", "impact": "Halts recurring exploit probes", "done": False}
        ],
        "notes": [],
        "correlation_graph": {
            "nodes": [
                {"id": "p1", "label": "194.26.135.11", "kind": "external_ip", "risk": "high"},
                {"id": "p2", "label": "edge-gw-01", "kind": "asset", "risk": "medium"},
                {"id": "p3", "label": "hr-sso-gw", "kind": "asset", "risk": "medium"}
            ],
            "edges": [
                {"source": "p1", "target": "p2", "label": "JNDI Probe"},
                {"source": "p2", "target": "p3", "label": "Session Replay"}
            ]
        }
    }
]

# ── 5. THREAT MAP ARCS (3D GLOBE + 2D MAP) ─────────────────────
THREAT_MAP_ARCS = [
    {"id": "arc-1", "hours_ago": 0.2, "from_city": "Moscow, RU", "from_lat": 55.75, "from_lon": 37.61, "to_city": "New York HQ", "to_lat": 40.71, "to_lon": -74.0, "severity": "critical", "label": "LockBit C2 & Ransomware (103.21.244.9)", "volume": "48.2 MB"},
    {"id": "arc-2", "hours_ago": 0.8, "from_city": "Bucharest, RO", "from_lat": 44.42, "from_lon": 26.10, "to_city": "Ashburn DC", "to_lat": 39.04, "to_lon": -77.48, "severity": "critical", "label": "APT29 Password Spray (45.142.212.33)", "volume": "19 auths"},
    {"id": "arc-3", "hours_ago": 0.3, "from_city": "Shanghai, CN", "from_lat": 31.23, "from_lon": 121.47, "to_city": "San Jose Edge", "to_lat": 37.33, "to_lon": -121.88, "severity": "critical", "label": "CVE-2024-3400 Exploit Probe", "volume": "12 probes"},
    {"id": "arc-4", "hours_ago": 1.5, "from_city": "Amsterdam, NL", "from_lat": 52.36, "from_lon": 4.90, "to_city": "San Jose Edge", "to_lat": 37.33, "to_lon": -121.88, "severity": "high", "label": "DNS TXT Exfiltration (91.240.118.210)", "volume": "1,420 q/m"},
    {"id": "arc-5", "hours_ago": 3.2, "from_city": "Sao Paulo, BR", "from_lat": -23.55, "from_lon": -46.63, "to_city": "New York HQ", "to_lat": 40.71, "to_lon": -74.0, "severity": "high", "label": "Impossible Travel Login (177.84.19.202)", "volume": "4 auths"},
    {"id": "arc-6", "hours_ago": 5.7, "from_city": "Frankfurt, DE", "from_lat": 50.11, "from_lon": 8.68, "to_city": "Ashburn DC", "to_lat": 39.04, "to_lon": -77.48, "severity": "medium", "label": "VPN Dictionary Probe (195.123.220.88)", "volume": "12 auths"},
    {"id": "arc-7", "hours_ago": 19.0, "from_city": "San Francisco, US", "from_lat": 37.77, "from_lon": -122.41, "to_city": "Ashburn DC", "to_lat": 39.04, "to_lon": -77.48, "severity": "low", "label": "Blocked DMZ Port Sweep", "volume": "48 ports"},
    {"id": "arc-8", "hours_ago": 84.0, "from_city": "Warsaw, PL", "from_lat": 52.23, "from_lon": 21.01, "to_city": "Ashburn DC", "to_lat": 39.04, "to_lon": -77.48, "severity": "high", "label": "Cloud IAM Key Creation (91.199.212.52)", "volume": "1 admin key"},
    {"id": "arc-9", "hours_ago": 360.0, "from_city": "Singapore, SG", "from_lat": 1.35, "from_lon": 103.82, "to_city": "San Jose Edge", "to_lat": 37.33, "to_lon": -121.88, "severity": "medium", "label": "TLS 1.0 Session Replay (103.89.14.202)", "volume": "6 replays"}
]

# ── 6. NATURAL LANGUAGE QUERY PARSER ───────────────────────────
def parse_natural_language_query(query: str) -> Dict[str, Any]:
    """
    Converts natural language SOC queries like
    'failed logins from new countries in the last 24h'
    into structured, editable filter chips + transparent interpretation.
    """
    q = (query or "").strip().lower()
    filters: Dict[str, Any] = {}
    chips: List[Dict[str, str]] = []
    notes: List[str] = []

    if any(w in q for w in ["critical", "sev 1", "p1"]):
        filters["severity"] = "critical"
        chips.append({"key": "severity", "label": "Severity", "value": "critical"})
    elif "high" in q:
        filters["severity"] = "high"
        chips.append({"key": "severity", "label": "Severity", "value": "high"})
    elif "medium" in q:
        filters["severity"] = "medium"
        chips.append({"key": "severity", "label": "Severity", "value": "medium"})
    elif "low" in q:
        filters["severity"] = "low"
        chips.append({"key": "severity", "label": "Severity", "value": "low"})

    if any(w in q for w in ["failed login", "failed auth", "brute", "password", "login failure", "failed logins"]):
        filters["login_status"] = "Failure"
        chips.append({"key": "login_status", "label": "Login Status", "value": "Failure"})
        notes.append("authentication failures")

    if any(w in q for w in ["new country", "new countries", "impossible travel", "unfamiliar geo", "foreign"]):
        filters["new_country"] = "true"
        chips.append({"key": "new_country", "label": "Geo Anomaly", "value": "New Country"})
        notes.append("originating from previously unseen countries")

    if "last 1h" in q or "past hour" in q:
        filters["time_range"] = "1h"
        chips.append({"key": "time_range", "label": "Time Range", "value": "1h"})
    elif "24h" in q or "today" in q or "last day" in q:
        filters["time_range"] = "24h"
        chips.append({"key": "time_range", "label": "Time Range", "value": "24h"})
    elif "7d" in q or "week" in q:
        filters["time_range"] = "7d"
        chips.append({"key": "time_range", "label": "Time Range", "value": "7d"})
    elif "30d" in q or "month" in q:
        filters["time_range"] = "30d"
        chips.append({"key": "time_range", "label": "Time Range", "value": "30d"})

    # Asset / Source / Tactic matching
    for asset_kw in ["finance", "ws-finance-50", "corp-dc-01", "edge-gw-01", "eng-k8s-04", "hr-sso-gw", "dmz-web-02"]:
        if asset_kw in q:
            mapped = "ws-finance-50" if asset_kw == "finance" else asset_kw
            filters["asset"] = mapped
            chips.append({"key": "asset", "label": "Asset", "value": mapped})
            break

    for tactic_kw in ["impact", "credential access", "initial access", "exfiltration", "execution", "discovery"]:
        if tactic_kw in q:
            t_title = tactic_kw.title()
            filters["tactic"] = t_title
            chips.append({"key": "tactic", "label": "MITRE Tactic", "value": t_title})
            break

    for src_kw, src_name in [("okta", "Okta Workforce Identity"), ("crowdstrike", "CrowdStrike Falcon EDR"), ("edr", "CrowdStrike Falcon EDR"), ("palo alto", "Palo Alto NGFW"), ("splunk", "Splunk Enterprise SIEM")]:
        if src_kw in q:
            filters["source"] = src_name
            chips.append({"key": "source", "label": "Source", "value": src_name})
            break

    if not chips and q:
        filters["q"] = query.strip()
        chips.append({"key": "q", "label": "Keyword", "value": query.strip()})
        interpretation = f"Searching events and detections matching '{query.strip()}'."
    elif chips:
        summary_parts = [f"{c['label']}: {c['value']}" for c in chips]
        interpretation = "Interpreted query as -> " + " AND ".join(summary_parts)
    else:
        interpretation = "Showing all telemetry across active filters."

    return {
        "query": query,
        "interpretation": interpretation,
        "filters": filters,
        "chips": chips
    }
