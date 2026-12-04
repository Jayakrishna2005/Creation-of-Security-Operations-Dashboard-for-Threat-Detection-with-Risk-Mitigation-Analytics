from typing import Dict, Any, List

MITRE_TECHNIQUES = {
    'Brute Force Indicator': {
        'id': 'T1110',
        'name': 'Brute Force',
        'tactic': 'Credential Access',
        'tactic_id': 'TA0006',
        'url': 'https://attack.mitre.org/techniques/T1110/',
        'description': 'Adversaries may use brute force techniques to attempt authentication credentials via password guessing, password spraying, or credential stuffing.',
        'recommendation': 'Enforce account lockout policies, rate-limiting, and Multi-Factor Authentication (MFA).'
    },
    'Port Scanning Indicator': {
        'id': 'T1046',
        'name': 'Network Service Discovery',
        'tactic': 'Discovery',
        'tactic_id': 'TA0007',
        'url': 'https://attack.mitre.org/techniques/T1046/',
        'description': 'Adversaries may attempt to discover network services and accessible ports to map the attack surface.',
        'recommendation': 'Close unused listening ports, deploy stateful edge firewalls, and null-route reconnaissance IPs.'
    },
    'Data Exfiltration Indicator': {
        'id': 'T1048',
        'name': 'Exfiltration Over Alternative Protocol',
        'tactic': 'Exfiltration',
        'tactic_id': 'TA0010',
        'url': 'https://attack.mitre.org/techniques/T1048/',
        'description': 'Adversaries may steal data by transferring it through a different protocol than the primary command and control channel.',
        'recommendation': 'Inspect large outbound data flows, enforce Data Loss Prevention (DLP), and quarantine egress source.'
    },
    'Malware Indicator': {
        'id': 'T1071',
        'name': 'Application Layer Protocol (C2)',
        'tactic': 'Command and Control',
        'tactic_id': 'TA0011',
        'url': 'https://attack.mitre.org/techniques/T1071/',
        'description': 'Adversaries may communicate using application layer protocols (HTTP/HTTPS/DNS) to blend into legitimate traffic.',
        'recommendation': 'Sever network connection to C2 destination, isolate infected host via EDR, and review Volume Shadow Copies.'
    },
    'Unauthorized Access Indicator': {
        'id': 'T1190',
        'name': 'Exploit Public-Facing Application',
        'tactic': 'Initial Access',
        'tactic_id': 'TA0001',
        'url': 'https://attack.mitre.org/techniques/T1190/',
        'description': 'Adversaries may take advantage of a weakness in an Internet-facing computer or program to gain initial access.',
        'recommendation': 'Deploy WAF virtual patching for CVEs, sanitize input parameters, and restrict administrative endpoints.'
    },
    'Suspicious Login': {
        'id': 'T1078',
        'name': 'Valid Accounts / Pass-the-Hash',
        'tactic': 'Defense Evasion / Lateral Movement',
        'tactic_id': 'TA0005',
        'url': 'https://attack.mitre.org/techniques/T1078/',
        'description': 'Adversaries may obtain and abuse credentials of existing accounts to avoid detection and laterally move.',
        'recommendation': 'Purge Kerberos TGT tickets, reset compromised domain credentials, and enforce Tier 0 admin boundaries.'
    },
    'Denial of Service Indicator': {
        'id': 'T1498',
        'name': 'Network Denial of Service',
        'tactic': 'Impact',
        'tactic_id': 'TA0040',
        'url': 'https://attack.mitre.org/techniques/T1498/',
        'description': 'Adversaries may perform Network Denial of Service attacks to degrade or block service availability.',
        'recommendation': 'Activate CDN / WAF DDoS mitigation shields, drop spoofed UDP streams, and enable SYN cookies.'
    }
}

def map_event_to_mitre(threat_category: str) -> Dict[str, Any]:
    return MITRE_TECHNIQUES.get(threat_category, {
        'id': 'T1059',
        'name': 'Command and Scripting Interpreter',
        'tactic': 'Execution',
        'tactic_id': 'TA0002',
        'url': 'https://attack.mitre.org/techniques/T1059/',
        'description': 'Adversaries may abuse command and script interpreters to execute arbitrary commands.',
        'recommendation': 'Restrict script execution policies and audit PowerShell/Bash execution logs.'
    })
