import os
import random
import json
import csv
from datetime import datetime, timedelta

os.makedirs('data', exist_ok=True)
os.makedirs('ml_models', exist_ok=True)
os.makedirs('reports', exist_ok=True)
os.makedirs('tests', exist_ok=True)

random.seed(42)

# --- 1. synthetic_security_logs.csv (1,200 records) ---
print("Generating synthetic_security_logs.csv...")
base_time = datetime(2026, 11, 16, 8, 0, 0)
normal_users = ['admin_local', 'jdoe', 'mchen', 'asmith', 'djohnson', 'svc_backup', 'svc_web', 'rbrown']
suspicious_users = ['root', 'administrator', 'guest', 'test', 'support', 'oracle']
internal_ips = [f"192.168.1.{i}" for i in range(10, 80)] + [f"10.0.0.{i}" for i in range(5, 30)]
external_ips = [
    '103.21.244.9', '45.142.212.33', '185.220.101.5', '194.26.135.11', 
    '185.56.80.14', '91.240.118.172', '89.248.163.78', '198.51.100.24'
] + [f"{random.randint(50, 200)}.{random.randint(10, 250)}.{random.randint(10, 250)}.{random.randint(1, 250)}" for _ in range(30)]

attack_categories = [
    ('Normal Activity', 'allow', 'info', 0.65),
    ('Suspicious Login', 'failed', 'medium', 0.08),
    ('Brute Force Indicator', 'blocked', 'high', 0.07),
    ('Port Scanning Indicator', 'drop', 'medium', 0.06),
    ('Malware Indicator', 'alert', 'critical', 0.04),
    ('Denial of Service Indicator', 'rate_limited', 'high', 0.03),
    ('Data Exfiltration Indicator', 'alert', 'critical', 0.04),
    ('Unauthorized Access Indicator', 'denied', 'critical', 0.03),
]

fieldnames = [
    'event_id', 'timestamp', 'source_ip', 'destination_ip', 'source_port', 
    'destination_port', 'protocol', 'username', 'event_type', 'action', 
    'login_status', 'bytes_sent', 'bytes_received', 'asset_criticality', 
    'severity', 'attack_label'
]

records = []
current_time = base_time

for i in range(1, 1201):
    current_time += timedelta(seconds=random.randint(5, 45))
    cat_roll = random.random()
    cumulative = 0
    selected_cat = 'Normal Activity'
    action_type = 'allow'
    severity = 'low'
    
    for cat, act, sev, prob in attack_categories:
        cumulative += prob
        if cat_roll <= cumulative:
            selected_cat = cat
            action_type = act
            severity = sev
            break
            
    is_attack = selected_cat != 'Normal Activity'
    
    if selected_cat == 'Normal Activity':
        src_ip = random.choice(internal_ips)
        dst_ip = random.choice(internal_ips) if random.random() > 0.3 else random.choice(external_ips)
        src_port = random.randint(32768, 65535)
        dst_port = random.choice([80, 443, 53, 389, 8080, 445])
        protocol = random.choice(['TCP', 'UDP', 'HTTPS', 'DNS'])
        username = random.choice(normal_users)
        event_type = 'Authentication' if dst_port in [389, 445] else 'Network Flow'
        login_status = 'Success'
        bytes_sent = random.randint(200, 8000)
        bytes_received = random.randint(500, 25000)
        asset_crit = random.choice(['Tier 1', 'Tier 2', 'Tier 3'])
        severity = 'low' if random.random() > 0.1 else 'info'
    elif selected_cat == 'Brute Force Indicator':
        src_ip = random.choice(external_ips[:4])
        dst_ip = '192.168.1.50' # Finance Host / DC
        src_port = random.randint(40000, 60000)
        dst_port = random.choice([22, 3389, 445])
        protocol = 'TCP'
        username = random.choice(suspicious_users)
        event_type = 'Failed Login Storm'
        login_status = 'Failure'
        bytes_sent = random.randint(120, 450)
        bytes_received = random.randint(100, 300)
        asset_crit = 'Tier 1'
    elif selected_cat == 'Port Scanning Indicator':
        src_ip = random.choice(external_ips[:6])
        dst_ip = '192.168.1.1'
        src_port = random.randint(1024, 65535)
        dst_port = random.choice([21, 22, 23, 25, 80, 110, 139, 443, 445, 1433, 3306, 3389, 8080])
        protocol = 'TCP'
        username = 'unknown'
        event_type = 'SYN Probe'
        login_status = 'N/A'
        bytes_sent = random.randint(40, 64)
        bytes_received = 0
        asset_crit = 'Tier 2'
    elif selected_cat == 'Data Exfiltration Indicator':
        src_ip = '192.168.1.50' # Compromised internal
        dst_ip = '185.56.80.14' # C2 server
        src_port = random.randint(49152, 65535)
        dst_port = 443
        protocol = 'TLS'
        username = 'svc_backup'
        event_type = 'Abnormal Egress Stream'
        login_status = 'Success'
        bytes_sent = random.randint(5000000, 45000000) # 5MB - 45MB
        bytes_received = random.randint(1000, 5000)
        asset_crit = 'Tier 1'
    elif selected_cat == 'Malware Indicator':
        src_ip = '192.168.1.50'
        dst_ip = '185.56.80.14'
        src_port = random.randint(49152, 65535)
        dst_port = 8443
        protocol = 'HTTPS'
        username = 'admin_local'
        event_type = 'LockBit 3.0 C2 Beacon'
        login_status = 'N/A'
        bytes_sent = random.randint(256, 1024)
        bytes_received = random.randint(128, 512)
        asset_crit = 'Tier 1'
    elif selected_cat == 'Denial of Service Indicator':
        src_ip = random.choice(external_ips)
        dst_ip = '192.168.1.100'
        src_port = random.randint(1024, 65535)
        dst_port = 80
        protocol = 'HTTP'
        username = 'anonymous'
        event_type = 'HTTP Flood'
        login_status = 'N/A'
        bytes_sent = random.randint(1500, 3000)
        bytes_received = 120
        asset_crit = 'Tier 2'
    elif selected_cat == 'Unauthorized Access Indicator':
        src_ip = random.choice(external_ips)
        dst_ip = '192.168.1.15'
        src_port = random.randint(30000, 60000)
        dst_port = 8080
        protocol = 'HTTP'
        username = 'admin'
        event_type = 'Path Traversal /etc/passwd'
        login_status = 'Failure'
        bytes_sent = random.randint(450, 900)
        bytes_received = 240
        asset_crit = 'Tier 1'
    else: # Suspicious Login
        src_ip = random.choice(external_ips)
        dst_ip = '10.0.0.1'
        src_port = random.randint(30000, 60000)
        dst_port = 445
        protocol = 'SMB'
        username = 'administrator'
        event_type = 'Pass-the-Hash Attempt'
        login_status = 'Failure'
        bytes_sent = random.randint(800, 1500)
        bytes_received = random.randint(300, 600)
        asset_crit = 'Tier 1'

    rec = {
        'event_id': f"EVT-{10000 + i}",
        'timestamp': current_time.strftime('%Y-%m-%d %H:%M:%S'),
        'source_ip': src_ip,
        'destination_ip': dst_ip,
        'source_port': src_port,
        'destination_port': dst_port,
        'protocol': protocol,
        'username': username,
        'event_type': event_type,
        'action': action_type,
        'login_status': login_status,
        'bytes_sent': bytes_sent,
        'bytes_received': bytes_received,
        'asset_criticality': asset_crit,
        'severity': severity,
        'attack_label': selected_cat
    }
    records.append(rec)

with open('data/synthetic_security_logs.csv', 'w', newline='', encoding='utf-8') as f:
    writer = csv.DictWriter(f, fieldnames=fieldnames)
    writer.writeheader()
    writer.writerows(records)

print(f"Generated data/synthetic_security_logs.csv with {len(records)} records.")

# --- 2. firewall_logs.csv (500 records) ---
print("Generating firewall_logs.csv...")
fw_records = []
for i in range(1, 501):
    fw_time = base_time + timedelta(seconds=i*30)
    is_drop = random.random() < 0.28
    src = random.choice(external_ips) if is_drop else random.choice(internal_ips)
    dst = random.choice(internal_ips) if is_drop else random.choice(external_ips)
    proto = random.choice(['TCP', 'UDP', 'ICMP'])
    port = random.choice([22, 23, 53, 80, 443, 445, 3389, 8080, 8443, 9001])
    fw_records.append({
        'rule_id': f"FW-RULE-{random.randint(100, 999)}",
        'timestamp': fw_time.strftime('%Y-%m-%d %H:%M:%S'),
        'src_ip': src,
        'dst_ip': dst,
        'proto': proto,
        'dst_port': port,
        'action': 'DROP' if is_drop else 'ALLOW',
        'bytes': random.randint(48, 12000),
        'reason': 'Ingress policy violation' if is_drop else 'Established state'
    })

with open('data/firewall_logs.csv', 'w', newline='', encoding='utf-8') as f:
    writer = csv.DictWriter(f, fieldnames=['rule_id', 'timestamp', 'src_ip', 'dst_ip', 'proto', 'dst_port', 'action', 'bytes', 'reason'])
    writer.writeheader()
    writer.writerows(fw_records)

# --- 3. authentication_logs.csv (500 records) ---
print("Generating authentication_logs.csv...")
auth_records = []
for i in range(1, 501):
    auth_time = base_time + timedelta(seconds=i*25)
    is_fail = random.random() < 0.35
    user = random.choice(suspicious_users if is_fail else normal_users)
    src_ip = random.choice(external_ips[:5] if is_fail else internal_ips)
    auth_records.append({
        'auth_id': f"AUTH-{20000+i}",
        'timestamp': auth_time.strftime('%Y-%m-%d %H:%M:%S'),
        'user': user,
        'source_ip': src_ip,
        'service': random.choice(['SSH', 'RDP', 'Kerberos', 'Web Portal', 'VPN']),
        'result': 'FAILURE' if is_fail else 'SUCCESS',
        'failure_reason': random.choice(['Bad Password', 'Account Locked', 'MFA Expired', 'Invalid Ticket']) if is_fail else 'N/A'
    })

with open('data/authentication_logs.csv', 'w', newline='', encoding='utf-8') as f:
    writer = csv.DictWriter(f, fieldnames=['auth_id', 'timestamp', 'user', 'source_ip', 'service', 'result', 'failure_reason'])
    writer.writeheader()
    writer.writerows(auth_records)

# --- 4. vulnerability_data.csv ---
print("Generating vulnerability_data.csv...")
vulns = [
    {'cve_id': 'CVE-2024-3400', 'asset_id': 'FW-BORDER-01', 'hostname': 'palo-alto-gw.corp.local', 'cvss': 10.0, 'severity': 'CRITICAL', 'name': 'Palo Alto PAN-OS Command Injection', 'patch_status': 'Unpatched', 'exploit_available': True, 'remediation': 'Apply hotfix PAN-OS 11.1.2-h3 immediately.'},
    {'cve_id': 'CVE-2023-44487', 'asset_id': 'WEB-SRV-01', 'hostname': 'web-cluster.corp.local', 'cvss': 7.5, 'severity': 'HIGH', 'name': 'HTTP/2 Rapid Reset DDoS', 'patch_status': 'Unpatched', 'exploit_available': True, 'remediation': 'Enable RST_STREAM rate limiting on Nginx / WAF.'},
    {'cve_id': 'CVE-2021-44228', 'asset_id': 'APP-LOG-02', 'hostname': 'elastic-ingest.corp.local', 'cvss': 10.0, 'severity': 'CRITICAL', 'name': 'Log4j JNDI Remote Code Execution', 'patch_status': 'Patched', 'exploit_available': True, 'remediation': 'Update Log4j to >= 2.17.1.'},
    {'cve_id': 'CVE-2023-38606', 'asset_id': 'EP-FINANCE-50', 'hostname': 'ws-finance-50.corp.local', 'cvss': 8.8, 'severity': 'HIGH', 'name': 'Kernel Memory Corruption Privilege Escalation', 'patch_status': 'Unpatched', 'exploit_available': True, 'remediation': 'Deploy Microsoft KB5031354 cumulative update.'},
    {'cve_id': 'CVE-2024-21762', 'asset_id': 'VPN-GATE-01', 'hostname': 'vpn-concentrator.corp.local', 'cvss': 9.8, 'severity': 'CRITICAL', 'name': 'Fortinet FortiOS SSL-VPN Out-of-bounds Write', 'patch_status': 'Patched', 'exploit_available': True, 'remediation': 'Upgrade FortiOS firmware to version 7.4.3.'},
    {'cve_id': 'CVE-2023-22515', 'asset_id': 'CONFL-01', 'hostname': 'wiki.corp.local', 'cvss': 10.0, 'severity': 'CRITICAL', 'name': 'Atlassian Confluence Broken Access Control', 'patch_status': 'Patched', 'exploit_available': True, 'remediation': 'Upgrade Confluence Data Center to 8.5.2.'},
    {'cve_id': 'CVE-2024-23897', 'asset_id': 'CI-JENKINS', 'hostname': 'jenkins-prod.corp.local', 'cvss': 9.8, 'severity': 'CRITICAL', 'name': 'Jenkins CLI Arbitrary File Read', 'patch_status': 'Unpatched', 'exploit_available': True, 'remediation': 'Disable CLI access via arg -Djenkins.CLI.disabled=true.'},
    {'cve_id': 'CVE-2023-4966', 'asset_id': 'NETSC-01', 'hostname': 'netscaler-adc.corp.local', 'cvss': 9.4, 'severity': 'CRITICAL', 'name': 'Citrix Bleed Session Hijack', 'patch_status': 'Patched', 'exploit_available': True, 'remediation': 'Install Citrix ADC patch and terminate active sessions.'}
]

with open('data/vulnerability_data.csv', 'w', newline='', encoding='utf-8') as f:
    writer = csv.DictWriter(f, fieldnames=['cve_id', 'asset_id', 'hostname', 'cvss', 'severity', 'name', 'patch_status', 'exploit_available', 'remediation'])
    writer.writeheader()
    writer.writerows(vulns)

# --- 5. sample_upload.json ---
print("Generating sample_upload.json...")
sample_json = [
    {
        "timestamp": "2026-11-16T14:02:10Z",
        "source_ip": "103.21.244.9",
        "destination_ip": "192.168.1.50",
        "port": 443,
        "protocol": "HTTPS",
        "event": "SQL Injection attempt in query string",
        "user": "anonymous",
        "bytes": 4522,
        "status": "blocked",
        "signature": "ATT&CK-T1190"
    },
    {
        "timestamp": "2026-11-16T14:02:30Z",
        "source_ip": "192.168.1.50",
        "destination_ip": "185.56.80.14",
        "port": 443,
        "protocol": "TLS",
        "event": "LockBit 3.0 C2 Heartbeat Beacon",
        "user": "svc_backup",
        "bytes": 892,
        "status": "detected",
        "signature": "ATT&CK-T1071"
    },
    {
        "timestamp": "2026-11-16T14:02:45Z",
        "source_ip": "192.168.2.30",
        "destination_ip": "185.56.80.14",
        "port": 4444,
        "protocol": "TCP",
        "event": "Reverse shell connection established (nc)",
        "user": "root",
        "bytes": 128,
        "status": "alert",
        "signature": "ATT&CK-T1059"
    }
]

with open('data/sample_upload.json', 'w', encoding='utf-8') as f:
    json.dump(sample_json, f, indent=2)

print("All synthetic datasets generated successfully in data/ folder!")
