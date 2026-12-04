/**
 * SentinelAI — Enterprise Cybersecurity Data & Event Stream Simulator
 * Provides realistic telemetry, MITRE ATT&CK mappings, CVE intelligence,
 * assets, incidents, and a real-time event generator (1-3s intervals).
 */

// Initial Data Sources
const INITIAL_DATA_SOURCES = [
  {
    id: 'siem-01',
    name: 'Splunk Enterprise SIEM',
    type: 'SIEM',
    status: 'online',
    eventsPerSec: 1420,
    lastSync: 'Just now',
    health: 99.4,
    sparkline: [42, 45, 48, 44, 52, 60, 58, 64, 61, 70, 72, 75],
    icon: 'Database',
    protocol: 'HEC / TLS 1.3',
    endpoint: 'https://siem-core.corp.internal:8088'
  },
  {
    id: 'fw-edge',
    name: 'Palo Alto Edge Firewall Cluster',
    type: 'Firewall',
    status: 'online',
    eventsPerSec: 2840,
    lastSync: '1s ago',
    health: 100,
    sparkline: [80, 85, 90, 88, 92, 95, 99, 105, 102, 110, 115, 118],
    icon: 'Shield',
    protocol: 'Syslog UDP/514',
    endpoint: '10.0.0.1 (PAN-OS 11.1)'
  },
  {
    id: 'edr-crowd',
    name: 'CrowdStrike Falcon EDR',
    type: 'EDR',
    status: 'online',
    eventsPerSec: 890,
    lastSync: 'Just now',
    health: 98.8,
    sparkline: [22, 25, 24, 28, 30, 29, 35, 34, 38, 42, 40, 45],
    icon: 'Cpu',
    protocol: 'Cloud Streaming API',
    endpoint: 'api.crowdstrike.com/sensors/stream'
  },
  {
    id: 'ids-snort',
    name: 'Suricata NIDS Sensors',
    type: 'IDS/IPS',
    status: 'online',
    eventsPerSec: 620,
    lastSync: '2s ago',
    health: 97.2,
    sparkline: [15, 18, 16, 22, 20, 25, 28, 26, 30, 32, 35, 38],
    icon: 'Activity',
    protocol: 'EVE JSON / Redis',
    endpoint: 'nids-collector.dmz.internal'
  },
  {
    id: 'vuln-tenable',
    name: 'Tenable.sc Nessus Scanner',
    type: 'Vulnerability',
    status: 'syncing',
    eventsPerSec: 45,
    lastSync: '4m ago',
    health: 94.0,
    sparkline: [8, 10, 12, 15, 14, 18, 20, 19, 22, 24, 26, 28],
    icon: 'AlertCircle',
    protocol: 'REST API v3',
    endpoint: 'https://nessus.corp.internal:8834'
  },
  {
    id: 'intel-otx',
    name: 'AlienVault OTX & AbuseIPDB Feed',
    type: 'Threat Intel',
    status: 'online',
    eventsPerSec: 310,
    lastSync: 'Just now',
    health: 99.9,
    sparkline: [30, 32, 31, 35, 38, 36, 40, 42, 45, 48, 50, 52],
    icon: 'Globe',
    protocol: 'STIX / TAXII 2.1',
    endpoint: 'taxii.otx.alienvault.com'
  },
  {
    id: 'cloud-aws',
    name: 'AWS CloudTrail & GuardDuty',
    type: 'Cloud Audit',
    status: 'online',
    eventsPerSec: 540,
    lastSync: 'Just now',
    health: 99.5,
    sparkline: [18, 20, 22, 21, 25, 28, 26, 30, 32, 35, 38, 40],
    icon: 'Cloud',
    protocol: 'SQS / EventBridge',
    endpoint: 'arn:aws:sqs:us-east-1:soc-telemetry'
  },
  {
    id: 'auth-okta',
    name: 'Okta Identity Provider Logs',
    type: 'Identity',
    status: 'online',
    eventsPerSec: 220,
    lastSync: '1s ago',
    health: 99.8,
    sparkline: [12, 14, 15, 16, 18, 20, 19, 22, 25, 24, 28, 30],
    icon: 'Key',
    protocol: 'EventHook Webhooks',
    endpoint: 'https://auth.corp.okta.com/api/v1/events'
  }
];

// Pipeline Stages for Ingestion Visualizer
const PIPELINE_STAGES = [
  {
    id: 'ingest',
    name: 'Ingestion',
    label: 'Telemetry Ingest',
    status: 'active',
    throughput: '6,885 eps',
    latency: '1.2 ms',
    desc: 'High-speed ingestion buffer collecting raw syslog, JSON, and NetFlow streams over TLS 1.3.',
    sampleRaw: {
      raw_log: '<14>1 2026-11-19T09:12:44.102Z edge-gw01 pan:traffic - - - src=103.21.244.9 dst=192.168.1.50 dport=443 proto=tcp app=ssl act=deny bytes=14800 user=administrator reason=threat',
      format: 'RFC 5424 Syslog',
      parser: 'grok_paloalto_traffic_v4'
    },
    sampleTransformed: {
      timestamp: '2026-11-19T09:12:44.102Z',
      source_device: 'edge-gw01.corp.internal',
      protocol: 'TCP',
      source_ip: '103.21.244.9',
      destination_ip: '192.168.1.50',
      destination_port: 443,
      bytes_transferred: 14800,
      user: 'administrator'
    }
  },
  {
    id: 'normalize',
    name: 'Normalization',
    label: 'ECS Schema Alignment',
    status: 'active',
    throughput: '6,880 eps',
    latency: '2.4 ms',
    desc: 'Converts disparate vendor schemas into the Elastic Common Schema (ECS) standard with strict type validation.',
    sampleRaw: {
      in_vendor_event_type: 'AUTH_FAILED_PASSWD',
      in_src_addr: '185.220.101.5',
      in_user_name: 'srv_sqladmin'
    },
    sampleTransformed: {
      event: { category: 'authentication', type: 'denied', outcome: 'failure' },
      source: { ip: '185.220.101.5', domain: 'tor-exit.net' },
      user: { name: 'srv_sqladmin', roles: ['service_account', 'domain_admin'] }
    }
  },
  {
    id: 'enrich',
    name: 'Enrichment',
    label: 'Geo-IP & Threat Intel',
    status: 'active',
    throughput: '6,850 eps',
    latency: '4.8 ms',
    desc: 'Appends Geo-IP coordinates, ASN, WHOIS data, MaxMind city, and AlienVault OTX / AbuseIPDB reputation scores.',
    sampleRaw: {
      source_ip: '103.21.244.9'
    },
    sampleTransformed: {
      geo: { country: 'Russian Federation', city: 'St. Petersburg', lat: 59.9343, lon: 30.3351 },
      asn: { number: 49505, org: 'Serverius Holding B.V.' },
      reputation: { abuse_score: 98, reported_categories: ['brute_force', 'c2_beacon', 'cve_exploit'] },
      threat_intel: { malicious: true, actor: 'UNC3886', confidence: 0.94 }
    }
  },
  {
    id: 'mitre',
    name: 'MITRE Mapping',
    label: 'ATT&CK Alignment',
    status: 'active',
    throughput: '6,820 eps',
    latency: '3.1 ms',
    desc: 'Automated correlation rules evaluate pattern signatures and link indicators to MITRE tactics, techniques, and sub-techniques.',
    sampleRaw: {
      matched_signatures: ['CVE-2024-3400_PAN_OS_RCE', 'POWERSHELL_ENCODED_DOWNLOAD', 'SHADOW_COPY_DELETION']
    },
    sampleTransformed: {
      mitre: {
        tactic: 'TA0001 - Initial Access',
        technique: 'T1190 - Exploit Public-Facing Application',
        sub_technique: 'T1059.001 - PowerShell Execution',
        threat_group: 'LockBit 3.0 Affiliate',
        kill_chain_phase: 'Exploitation & Delivery'
      }
    }
  },
  {
    id: 'store',
    name: 'Indexing & Store',
    label: 'Distributed Cold & Hot Store',
    status: 'active',
    throughput: '6,820 eps',
    latency: '1.9 ms',
    desc: 'Persists structured JSON documents into the hot analytics index and long-term immutable compliance vault.',
    sampleRaw: {
      doc_id: 'sec-idx-20261119-94821',
      index: 'sentinel-soc-hot-2026-w47'
    },
    sampleTransformed: {
      storage_status: 'committed',
      shards_replicated: 3,
      searchable_latency_ms: 12,
      retention_policy: '365_days_immutable'
    }
  }
];

// MITRE ATT&CK Matrix Data (14 Tactics)
const MITRE_MATRIX_DATA = [
  {
    tacticId: 'TA0043',
    tacticName: 'Reconnaissance',
    color: '#38BDF8',
    count: 24,
    techniques: [
      { id: 'T1595', name: 'Active Scanning', count: 18, severity: 'medium', desc: 'Adversary scans target IP blocks for open listening ports and services.', mitigation: 'Rate-limit SYN sweeps at border firewalls; employ tarpits on unassigned IP space.' },
      { id: 'T1592', name: 'Gather Victim Host Info', count: 4, severity: 'low', desc: 'Adversary enumerates OS versions, hostnames, and service banners.', mitigation: 'Disable banner revealing in HTTP and SSH server daemon configurations.' },
      { id: 'T1589', name: 'Gather Identity Info', count: 2, severity: 'low', desc: 'Harvests employee email addresses, names, and titles via public LinkedIn and DNS leaks.', mitigation: 'Enforce privacy controls on public WHOIS records and email obfuscation.' }
    ]
  },
  {
    tacticId: 'TA0042',
    tacticName: 'Resource Dev',
    color: '#818CF8',
    count: 12,
    techniques: [
      { id: 'T1583', name: 'Acquire Infrastructure', count: 8, severity: 'medium', desc: 'Registers bulletproof domains, buys VPS instances, and stages C2 relay infrastructure.', mitigation: 'Continuously query newly registered domains (NRDs) against threat intel feeds.' },
      { id: 'T1584', name: 'Compromise Infrastructure', count: 4, severity: 'high', desc: 'Compromises legitimate WordPress sites or CDN edge nodes to relay malicious traffic.', mitigation: 'Incorporate commercial domain reputation feeds with dynamic DGA blocking.' }
    ]
  },
  {
    tacticId: 'TA0001',
    tacticName: 'Initial Access',
    color: '#F43F5E',
    count: 42,
    techniques: [
      { id: 'T1190', name: 'Exploit Public App', count: 26, severity: 'critical', desc: 'Exploits remote code execution vulnerabilities in exposed edge devices and web apps.', mitigation: 'Deploy emergency vendor hotfixes, restrict admin portals to internal VPN, activate WAF rules.' },
      { id: 'T1566', name: 'Phishing: Spearphishing', count: 12, severity: 'high', desc: 'Targeted emails carrying weaponized macro attachments or malicious OAuth authorization links.', mitigation: 'Mandate FIDO2 hardware security keys; quarantine macro-enabled office docs at email gateway.' },
      { id: 'T1133', name: 'External Remote Services', count: 4, severity: 'high', desc: 'Leverages exposed RDP, Citrix Gateway, or VPN without MFA to gain access.', mitigation: 'Enforce MFA with biometric push verification; terminate direct external RDP port 3389.' }
    ]
  },
  {
    tacticId: 'TA0002',
    tacticName: 'Execution',
    color: '#FB7185',
    count: 36,
    techniques: [
      { id: 'T1059.001', name: 'PowerShell Execution', count: 22, severity: 'critical', desc: 'Executes obfuscated base64 PowerShell commands with `-EncodedCommand -NoProfile -W Hidden`.', mitigation: 'Enable Script Block Logging (EID 4104) and Constrained Language Mode via AppLocker.' },
      { id: 'T1059.003', name: 'Windows Command Shell', count: 9, severity: 'high', desc: 'Spawns cmd.exe via parent processes like w3wp.exe or sqlservr.exe.', mitigation: 'Block web server worker processes from spawning command interpreters via EDR rules.' },
      { id: 'T1203', name: 'Exploitation for Execution', count: 5, severity: 'critical', desc: 'Triggers memory buffer overflows or unsafe deserialization in running services.', mitigation: 'Enforce ASLR, DEP, and process isolation across all core production servers.' }
    ]
  },
  {
    tacticId: 'TA0003',
    tacticName: 'Persistence',
    color: '#FB923C',
    count: 28,
    techniques: [
      { id: 'T1543.003', name: 'Windows Service Creation', count: 14, severity: 'critical', desc: 'Installs rogue Windows service pointing to malicious payload executable.', mitigation: 'Audit Event ID 7045 (New Service Installed) and alert on unverified binary paths.' },
      { id: 'T1098', name: 'Account Manipulation', count: 8, severity: 'high', desc: 'Adds adversary account to local Administrators or Domain Admins group.', mitigation: 'Enforce Just-In-Time (JIT) privileged access management and dual-approval workflows.' },
      { id: 'T1053.005', name: 'Scheduled Task/Job', count: 6, severity: 'medium', desc: 'Creates recurring scheduled tasks via schtasks.exe to re-execute malware on reboot.', mitigation: 'Monitor Scheduled Task creation logs (Security EID 4698) with EDR telemetry.' }
    ]
  },
  {
    tacticId: 'TA0004',
    tacticName: 'Privilege Escalation',
    color: '#F59E0B',
    count: 19,
    techniques: [
      { id: 'T1548.002', name: 'Bypass UAC', count: 11, severity: 'high', desc: 'Bypasses User Account Control via elevated auto-elevate COM interfaces or registry hijacking.', mitigation: 'Set UAC slider to Always Notify and prohibit standard users from local admin elevation.' },
      { id: 'T1068', name: 'Exploit for Privilege', count: 8, severity: 'critical', desc: 'Leverages local kernel privilege escalation vulnerabilities (e.g., CVE-2024-21338).', mitigation: 'Ensure timely OS security kernel rollups and memory exploit protection.' }
    ]
  },
  {
    tacticId: 'TA0005',
    tacticName: 'Defense Evasion',
    color: '#EAB308',
    count: 48,
    techniques: [
      { id: 'T1070.001', name: 'Clear Windows Event Logs', count: 16, severity: 'critical', desc: 'Runs `wevtutil cl Security` or disables Sysmon service to hide forensic tracks.', mitigation: 'Stream logs in real-time to external write-once immutable SIEM storage.' },
      { id: 'T1027', name: 'Obfuscated Files/Info', count: 20, severity: 'high', desc: 'Encrypts payloads or embeds shellcode inside steganographic image files.', mitigation: 'Employ behavioral memory analysis and dynamic AMSI script inspection.' },
      { id: 'T1562.001', name: 'Disable Security Tools', count: 12, severity: 'critical', desc: 'Attempts to kill EDR sensor service or terminate Defender real-time protection.', mitigation: 'Enable Tamper Protection in Microsoft Defender and protect EDR uninstall tokens.' }
    ]
  },
  {
    tacticId: 'TA0006',
    tacticName: 'Credential Access',
    color: '#84CC16',
    count: 34,
    techniques: [
      { id: 'T1003.001', name: 'LSASS Memory Dumping', count: 18, severity: 'critical', desc: 'Extracts plaintext passwords and Kerberos tickets by reading lsass.exe process memory.', mitigation: 'Enable Windows Defender Credential Guard (Virtualization-Based Security).' },
      { id: 'T1110.003', name: 'Password Spraying', count: 10, severity: 'high', desc: 'Tests low-frequency common passwords across hundreds of corporate email accounts.', mitigation: 'Implement Smart Lockout policies and anomaly-based risk authentication triggers.' },
      { id: 'T1558.003', name: 'Kerberoasting', count: 6, severity: 'high', desc: 'Requests TGS service tickets for SPN accounts to crack password hashes offline.', mitigation: 'Mandate 25+ character complex passwords or Group Managed Service Accounts (gMSA).' }
    ]
  },
  {
    tacticId: 'TA0007',
    tacticName: 'Discovery',
    color: '#10B981',
    count: 22,
    techniques: [
      { id: 'T1046', name: 'Network Service Scanning', count: 12, severity: 'medium', desc: 'Enumerates internal subnets using native tools (net view, nltest, adfind).', mitigation: 'Deploy network honeypot tripwires and alert on unauthorized LDAP queries.' },
      { id: 'T1082', name: 'System Info Discovery', count: 10, severity: 'low', desc: 'Gathers CPU, memory, OS patch level and hotfix lists via systeminfo.', mitigation: 'Restrict command execution for non-administrative domain user accounts.' }
    ]
  },
  {
    tacticId: 'TA0008',
    tacticName: 'Lateral Movement',
    color: '#06B6D4',
    count: 25,
    techniques: [
      { id: 'T1021.002', name: 'SMB/Windows Admin Shares', count: 15, severity: 'critical', desc: 'Propagates lateral infections via ADMIN$ and C$ using PsExec or WMI.', mitigation: 'Block inbound port 445 SMB between internal user workstations using host firewall.' },
      { id: 'T1550.002', name: 'Pass-the-Hash', count: 10, severity: 'critical', desc: 'Authenticates to target server using captured NTLM hash without knowing plaintext password.', mitigation: 'Enforce Restricted Admin mode for Remote Desktop and eliminate NTLMv1.' }
    ]
  },
  {
    tacticId: 'TA0009',
    tacticName: 'Collection',
    color: '#0284C7',
    count: 14,
    techniques: [
      { id: 'T1560', name: 'Archive Collected Data', count: 9, severity: 'high', desc: 'Compresses sensitive documents into password-protected 7z/RAR archives before exfiltration.', mitigation: 'Alert on rapid creation of multi-part zip archives in staging temp directories.' },
      { id: 'T1005', name: 'Data from Local System', count: 5, severity: 'medium', desc: 'Searches local user directories for .xlsx, .pdf, and SQL backup dumps.', mitigation: 'Implement DLP data classification tags and monitor mass file reads.' }
    ]
  },
  {
    tacticId: 'TA0011',
    tacticName: 'Command & Control',
    color: '#6366F1',
    count: 31,
    techniques: [
      { id: 'T1071.001', name: 'Web Protocols (HTTPS C2)', count: 20, severity: 'critical', desc: 'Transmits encrypted telemetry and commands disguised as routine HTTPS traffic.', mitigation: 'Inspect TLS traffic via SSL decryption proxies; analyze HTTP header anomalies.' },
      { id: 'T1572', name: 'Protocol Tunneling: DNS', count: 11, severity: 'high', desc: 'Tunnels data and instructions through recursive DNS TXT queries to rogue nameservers.', mitigation: 'Enforce DNS RPZ filters; monitor high-entropy subdomains and query volumetric rates.' }
    ]
  },
  {
    tacticId: 'TA0010',
    tacticName: 'Exfiltration',
    color: '#8B5CF6',
    count: 18,
    techniques: [
      { id: 'T1048.003', name: 'Exfiltration to Cloud Storage', count: 12, severity: 'critical', desc: 'Uploads stolen proprietary source code to mega.nz or unauthorized AWS S3 buckets.', mitigation: 'Enforce CASB cloud access policies; block unauthorized file-sharing SaaS platforms.' },
      { id: 'T1041', name: 'Exfiltration Over C2 Channel', count: 6, severity: 'critical', desc: 'Streams compressed customer database records through existing reverse beacon socket.', mitigation: 'Set up egress bandwidth threshold tripwires and automated socket throttling.' }
    ]
  },
  {
    tacticId: 'TA0040',
    tacticName: 'Impact',
    color: '#EC4899',
    count: 16,
    techniques: [
      { id: 'T1486', name: 'Data Encrypted for Impact', count: 10, severity: 'critical', desc: 'Ransomware deploys AES-256 / ChaCha20 encryption across shared volumes and leaves ransom note.', mitigation: 'Maintain immutable offline air-gapped backups; deploy honeypot file change canaries.' },
      { id: 'T1490', name: 'Inhibit System Recovery', count: 6, severity: 'critical', desc: 'Executes `vssadmin delete shadows /all /quiet` and bcdedit recovery disabling.', mitigation: 'Protect Volume Shadow Copies with kernel driver hooks; alert on vssadmin calls.' }
    ]
  }
];

// CVE Vulnerability Intelligence Catalog
const CVE_CATALOG = [
  {
    id: 'CVE-2024-3400',
    title: 'Palo Alto PAN-OS GlobalProtect Command Injection',
    cvss: 10.0,
    severity: 'critical',
    asset: 'Perimeter Gateway (10.0.0.1)',
    exploitAvailable: true,
    patchStatus: 'Available (Hotfix 11.1.2-h3)',
    cwe: 'CWE-77: Command Injection',
    vector: 'CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:C/C:H/I:H/A:H',
    epss: 0.942,
    threatActors: ['UTA0218', 'UNC3886'],
    remediation: 'Upgrade PAN-OS to 11.1.2-h3 immediately; enable Threat Prevention Signature 95187.'
  },
  {
    id: 'CVE-2021-44228',
    title: 'Apache Log4j2 JNDI Remote Code Execution (Log4Shell)',
    cvss: 10.0,
    severity: 'critical',
    asset: 'Production Elastic Ingest Cluster',
    exploitAvailable: true,
    patchStatus: 'Patched (Log4j 2.17.1)',
    cwe: 'CWE-502: Deserialization of Untrusted Data',
    vector: 'CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:C/C:H/I:H/A:H',
    epss: 0.975,
    threatActors: ['Lazarus Group', 'Hafnium', 'FIN7'],
    remediation: 'Ensure `-Dlog4j2.formatMsgNoLookups=true` is set and libraries upgraded to >= 2.17.1.'
  },
  {
    id: 'CVE-2024-21413',
    title: 'Microsoft Outlook Remote Code Execution (MonikerLink)',
    cvss: 9.8,
    severity: 'critical',
    asset: 'Exchange Hybrid Mail Gateway',
    exploitAvailable: true,
    patchStatus: 'Pending Deployment',
    cwe: 'CWE-20: Improper Input Validation',
    vector: 'CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:H/A:H',
    epss: 0.812,
    threatActors: ['APT28 (Fancy Bear)'],
    remediation: 'Apply Microsoft Feb 2024 Security Update; block outbound SMB port 445 at border.'
  },
  {
    id: 'CVE-2024-27198',
    title: 'JetBrains TeamCity Authentication Bypass RCE',
    cvss: 9.8,
    severity: 'critical',
    asset: 'CI/CD Build Cluster (10.4.0.25)',
    exploitAvailable: true,
    patchStatus: 'Available (v2023.11.4)',
    cwe: 'CWE-288: Authentication Bypass',
    vector: 'CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:H/A:H',
    epss: 0.890,
    threatActors: ['BianLian', 'LockBit 3.0'],
    remediation: 'Update TeamCity Server to 2023.11.4 or apply the JetBrains TeamCity security plugin.'
  },
  {
    id: 'CVE-2024-1709',
    title: 'ConnectWise ScreenConnect Authentication Bypass',
    cvss: 10.0,
    severity: 'critical',
    asset: 'IT Support Remote Access Server',
    exploitAvailable: true,
    patchStatus: 'Patched (v23.9.8)',
    cwe: 'CWE-288: Authentication Bypass',
    vector: 'CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:C/C:H/I:H/A:H',
    epss: 0.963,
    threatActors: ['BlackCat/ALPHV', 'Play Ransomware'],
    remediation: 'Upgrade ScreenConnect instances to version 23.9.8 or higher immediately.'
  },
  {
    id: 'CVE-2024-21888',
    title: 'Ivanti Connect Secure VPN Privilege Escalation',
    cvss: 8.8,
    severity: 'high',
    asset: 'Corporate SSL-VPN Concentrator',
    exploitAvailable: true,
    patchStatus: 'Patched (v22.7.4)',
    cwe: 'CWE-78: OS Command Injection',
    vector: 'CVSS:3.1/AV:N/AC:L/PR:L/UI:N/S:U/C:H/I:H/A:H',
    epss: 0.741,
    threatActors: ['Volt Typhoon', 'UTA0178'],
    remediation: 'Run Ivanti External Integrity Checker Tool (ICT) and deploy service release.'
  },
  {
    id: 'CVE-2024-20353',
    title: 'Cisco Adaptive Security Appliance Web Server DoS',
    cvss: 8.6,
    severity: 'high',
    asset: 'Backup Border Firewall',
    exploitAvailable: false,
    patchStatus: 'Available',
    cwe: 'CWE-399: Resource Management Errors',
    vector: 'CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:N/I:N/A:H',
    epss: 0.125,
    threatActors: ['Line Dancer'],
    remediation: 'Install Cisco ASA Software update release 9.18.4.22 or 9.20.2.'
  },
  {
    id: 'CVE-2023-38606',
    title: 'Apple macOS Kernel Memory Manipulation (Operation Triangulation)',
    cvss: 7.8,
    severity: 'high',
    asset: 'Executive macOS Endpoints',
    exploitAvailable: true,
    patchStatus: 'Available (macOS 14.1)',
    cwe: 'CWE-20: Memory Corruption',
    vector: 'CVSS:3.1/AV:L/AC:L/PR:N/UI:R/S:U/C:H/I:H/A:H',
    epss: 0.450,
    threatActors: ['FSB / Operation Triangulation'],
    remediation: 'Enforce MDM automatic update policy for all corporate macOS devices.'
  }
];

// Crown Jewel & High-Value Assets
const ASSETS_CATALOG = [
  {
    id: 'ast-01',
    name: 'Customer Financial Transaction DB',
    ip: '192.168.1.100',
    type: 'Database Cluster',
    tier: 'Tier 1 - Crown Jewel',
    criticality: 98,
    vulnerabilities: 1,
    activeThreats: 2,
    status: 'under_attack',
    owner: 'FinOps Security Team',
    dataClassification: 'PCI-DSS / PII Critical'
  },
  {
    id: 'ast-02',
    name: 'Active Directory Primary Domain Controller',
    ip: '192.168.1.10',
    type: 'Identity Core',
    tier: 'Tier 1 - Crown Jewel',
    criticality: 96,
    vulnerabilities: 0,
    activeThreats: 1,
    status: 'elevated',
    owner: 'Enterprise IAM Team',
    dataClassification: 'Internal Master Secrets'
  },
  {
    id: 'ast-03',
    name: 'Production Kubernetes API Gateway',
    ip: '10.0.12.50',
    type: 'Cloud Platform',
    tier: 'Tier 1 - Crown Jewel',
    criticality: 92,
    vulnerabilities: 2,
    activeThreats: 3,
    status: 'under_attack',
    owner: 'DevSecOps Team',
    dataClassification: 'SaaS Multi-Tenant Core'
  },
  {
    id: 'ast-04',
    name: 'Perimeter Next-Gen Firewall Cluster',
    ip: '10.0.0.1',
    type: 'Network Defense',
    tier: 'Tier 2 - Critical Infrastructure',
    criticality: 88,
    vulnerabilities: 1,
    activeThreats: 4,
    status: 'mitigating',
    owner: 'Network Operations (NOC)',
    dataClassification: 'Perimeter Telemetry'
  },
  {
    id: 'ast-05',
    name: 'CI/CD TeamCity Build Server',
    ip: '10.4.0.25',
    type: 'Dev Infrastructure',
    tier: 'Tier 2 - Critical Infrastructure',
    criticality: 82,
    vulnerabilities: 1,
    activeThreats: 1,
    status: 'elevated',
    owner: 'Platform Engineering',
    dataClassification: 'Proprietary Source Code'
  },
  {
    id: 'ast-06',
    name: 'Exchange Online Hybrid Mail Gateway',
    ip: '10.0.5.12',
    type: 'Communication',
    tier: 'Tier 2 - Critical Infrastructure',
    criticality: 79,
    vulnerabilities: 1,
    activeThreats: 0,
    status: 'normal',
    owner: 'Corporate IT',
    dataClassification: 'Confidential Internal'
  },
  {
    id: 'ast-07',
    name: 'Finance Department Workstations (VLAN 40)',
    ip: '192.168.1.50',
    type: 'Endpoint Pool',
    tier: 'Tier 3 - Standard Enterprise',
    criticality: 65,
    vulnerabilities: 3,
    activeThreats: 2,
    status: 'compromised',
    owner: 'End-User Computing',
    dataClassification: 'Internal Financial Drafts'
  }
];

// Initial Incidents Queue (Kanban Board)
const INITIAL_INCIDENTS = [
  {
    id: 'INC-2026-0842',
    title: 'LockBit 3.0 Ransomware Staging & Reverse Shell',
    severity: 'critical',
    status: 'investigating',
    threatScore: 96,
    riskScore: 94,
    sourceIp: '103.21.244.9',
    targetAsset: 'Finance Host (192.168.1.50)',
    targetAssetId: 'ast-07',
    mitreTechnique: 'T1486 / T1190',
    detectionModel: 'IsolationForest + Random Forest v2.4',
    confidence: 97.4,
    timestamp: '3 mins ago',
    cve: 'CVE-2024-3400',
    evidence: [
      'Inbound POST exploit payload targeting /ssl-vpn/hipreport.esp',
      'Spawned powershell.exe with base64 encoded reverse shell to 103.21.244.9:4444',
      'Execution of vssadmin.exe delete shadows /all /quiet detected by EDR',
      'C2 heartbeat beacon established at 15-second jittered intervals'
    ],
    timeline: [
      { time: '09:12:01', action: 'Port sweep detected from 103.21.244.9 against port 443' },
      { time: '09:12:44', action: 'CVE-2024-3400 exploit signature triggered on edge firewall' },
      { time: '09:13:10', action: 'PowerShell execution spawned by unprivileged worker process' },
      { time: '09:14:02', action: 'Outbound TCP connection opened to Russian C2 IP 103.21.244.9:4444' }
    ],
    recommendations: [
      { id: 'act-1', action: 'Isolate Host from Network', applied: false, impact: 'Immediately blocks lateral movement to 192.168.1.100 DB.' },
      { id: 'act-2', action: 'Blackhole Ingress IP 103.21.244.9', applied: false, impact: 'Sever connection to active command & control server.' },
      { id: 'act-3', action: 'Kill Malicious Process Tree (PID 4892)', applied: false, impact: 'Terminate active memory resident reverse beacon.' },
      { id: 'act-4', action: 'Revoke Kerberos TGT & Rotate Credentials', applied: false, impact: 'Invalidate hijacked session ticket.' }
    ]
  },
  {
    id: 'INC-2026-0841',
    title: 'Impossible Travel & High-Frequency Brute-Force Spray',
    severity: 'high',
    status: 'new',
    threatScore: 84,
    riskScore: 78,
    sourceIp: '185.220.101.5',
    targetAsset: 'Active Directory DC (192.168.1.10)',
    targetAssetId: 'ast-02',
    mitreTechnique: 'T1110.003 / T1078',
    detectionModel: 'Isolation Forest (Spike Detection)',
    confidence: 91.2,
    timestamp: '14 mins ago',
    cve: null,
    evidence: [
      'User jsmith logged in from New York, USA at 08:55:00',
      'Same user jsmith authenticated from Frankfurt, Germany (TOR Exit) at 09:05:00',
      'Physical travel speed required: 4,800 mph (Flagged as Impossible Travel)',
      '142 failed Kerberos pre-authentication attempts in 120 seconds'
    ],
    timeline: [
      { time: '08:55:00', action: 'Valid corporate VPN login from New York, NY (Office IP)' },
      { time: '09:04:12', action: 'Bursts of failed NTLM auth queries from Tor exit node' },
      { time: '09:05:00', action: 'Successful MFA bypass using session cookie replay' }
    ],
    recommendations: [
      { id: 'act-b1', action: 'Reset Password & Invalidate Okta Sessions', applied: false, impact: 'Neutralizes replayed session tokens.' },
      { id: 'act-b2', action: 'Block Tor Exit Node Subnet', applied: false, impact: 'Prevents continued spraying attempts.' }
    ]
  },
  {
    id: 'INC-2026-0840',
    title: 'Volumetric DNS Tunneling & Data Exfiltration',
    severity: 'high',
    status: 'investigating',
    threatScore: 81,
    riskScore: 76,
    sourceIp: '192.168.1.88',
    targetAsset: 'Customer Financial DB (192.168.1.100)',
    targetAssetId: 'ast-01',
    mitreTechnique: 'T1071.004 / T1048',
    detectionModel: 'Entropy Analysis + Isolation Forest',
    confidence: 89.5,
    timestamp: '28 mins ago',
    cve: null,
    evidence: [
      'Over 2,400 recursive DNS TXT queries generated in 10 minutes',
      'Average domain entropy score: 4.88 (Normal baseline < 2.5)',
      'Base32 encoded payloads observed in subdomain prefixes (e.g. `a4f89d.ns1.cloudcdn-dns.com`)',
      'Estimated staging exfiltration volume: 184 MB'
    ],
    timeline: [
      { time: '08:42:00', action: 'Unusual spike in UDP/53 outbound queries to external nameserver' },
      { time: '08:48:30', action: 'Entropy alert triggered: high-frequency TXT records with base32 strings' }
    ],
    recommendations: [
      { id: 'act-c1', action: 'Apply DNS RPZ Sinkhole Rule', applied: false, impact: 'Reroutes all malicious subdomain queries to internal loopback.' },
      { id: 'act-c2', action: 'Quarantine Host 192.168.1.88', applied: false, impact: 'Prevents continued file parsing and compression.' }
    ]
  },
  {
    id: 'INC-2026-0839',
    title: 'LSASS Memory Dumping via Procdump (T1003.001)',
    severity: 'critical',
    status: 'contained',
    threatScore: 92,
    riskScore: 89,
    sourceIp: '192.168.1.42',
    targetAsset: 'Exchange Hybrid Gateway (10.0.5.12)',
    targetAssetId: 'ast-06',
    mitreTechnique: 'T1003.001 - OS Credential Dumping',
    detectionModel: 'EDR Behavioral Engine + Random Forest',
    confidence: 98.1,
    timestamp: '1 hour ago',
    cve: 'CVE-2024-21413',
    evidence: [
      'Procdump.exe executed with flags `-ma lsass.exe lsass.dmp`',
      'Memory dump file written to C:\\Users\\Public\\lsass.dmp',
      'Attempted download of Mimikatz binary via bitsadmin.exe'
    ],
    timeline: [
      { time: '07:55:00', action: 'Compromised admin credentials used to RDP into host' },
      { time: '08:02:11', action: 'Sysinternals Procdump dropped in temp folder' },
      { time: '08:02:30', action: 'EDR intercepted memory read attempt and terminated process' }
    ],
    recommendations: [
      { id: 'act-d1', action: 'Host Quarantined by EDR', applied: true, impact: 'Sensor severed all network sockets.' },
      { id: 'act-d2', action: 'Domain Admin Account Frozen', applied: true, impact: 'Password reset and TGT invalidated.' }
    ]
  },
  {
    id: 'INC-2026-0838',
    title: 'Automated Port Scan & Reconnaissance Sweep',
    severity: 'medium',
    status: 'resolved',
    threatScore: 48,
    riskScore: 42,
    sourceIp: '194.26.29.112',
    targetAsset: 'Perimeter Gateway (10.0.0.1)',
    targetAssetId: 'ast-04',
    mitreTechnique: 'T1595.001 - Port Scanning',
    detectionModel: 'Rule Engine + Baseline Thresholds',
    confidence: 94.0,
    timestamp: '2 hours ago',
    cve: null,
    evidence: [
      'SYN scan touching 1,024 ports in 8 seconds',
      'User-Agent matches Nmap Scripting Engine banner',
      'Automated firewall rate-limiting triggered at 100 packets/sec'
    ],
    timeline: [
      { time: '06:30:00', action: 'SYN flood sweep initiated from German hosting provider' },
      { time: '06:30:08', action: 'Firewall dropped all packets and added IP to dynamic blocklist' }
    ],
    recommendations: [
      { id: 'act-e1', action: 'IP Added to Perimeter Drop Rule', applied: true, impact: 'Automatic drop for 48 hours.' }
    ]
  }
];

// Global Threat Origin Coordinates for 3D Globe & Geo Mapping
const GLOBE_ATTACK_ARCS = [
  {
    id: 'arc-1',
    from: { name: 'St. Petersburg, Russia', lat: 59.9343, lon: 30.3351, ip: '103.21.244.9' },
    to: { name: 'Ashburn, VA, USA (Corporate HQ)', lat: 39.0438, lon: -77.4874, ip: '192.168.1.50' },
    color: '#EF4444',
    threat: 'LockBit 3.0 Ransomware Staging',
    severity: 'critical'
  },
  {
    id: 'arc-2',
    from: { name: 'Frankfurt, Germany (Tor Node)', lat: 50.1109, lon: 8.6821, ip: '185.220.101.5' },
    to: { name: 'Ashburn, VA, USA (Corporate HQ)', lat: 39.0438, lon: -77.4874, ip: '192.168.1.10' },
    color: '#F97316',
    threat: 'Kerberos Brute-Force Spray',
    severity: 'high'
  },
  {
    id: 'arc-3',
    from: { name: 'Shanghai, China', lat: 31.2304, lon: 121.4737, ip: '221.229.172.9' },
    to: { name: 'San Jose, CA, USA (SaaS Cluster)', lat: 37.3382, lon: -121.8863, ip: '10.0.12.50' },
    color: '#EF4444',
    threat: 'Kubelet API Exploit Probe',
    severity: 'critical'
  },
  {
    id: 'arc-4',
    from: { name: 'Kyiv, Ukraine', lat: 50.4501, lon: 30.5234, ip: '194.26.29.112' },
    to: { name: 'London, UK (European Branch)', lat: 51.5074, lon: -0.1278, ip: '10.0.5.12' },
    color: '#F59E0B',
    threat: 'Automated Vulnerability Sweep',
    severity: 'medium'
  },
  {
    id: 'arc-5',
    from: { name: 'São Paulo, Brazil', lat: -23.5505, lon: -46.6333, ip: '177.54.148.2' },
    to: { name: 'Ashburn, VA, USA (Corporate HQ)', lat: 39.0438, lon: -77.4874, ip: '192.168.1.100' },
    color: '#F97316',
    threat: 'SQL Injection Enumeration',
    severity: 'high'
  },
  {
    id: 'arc-6',
    from: { name: 'Pyongyang, North Korea', lat: 39.0392, lon: 125.7625, ip: '175.45.176.15' },
    to: { name: 'Tokyo, Japan (APAC Branch)', lat: 35.6762, lon: 139.6503, ip: '10.4.0.25' },
    color: '#EF4444',
    threat: 'Lazarus Group CI/CD Backdoor',
    severity: 'critical'
  }
];

// Explainable AI (XAI) Feature Importance Map
const XAI_FEATURE_CONTRIBUTIONS = {
  'INC-2026-0842': [
    { feature: 'Exploit Signature Match (CVE-2024-3400)', weight: 0.38, direction: 'positive', desc: 'Identified string `/ssl-vpn/hipreport.esp` with command injection parameters.' },
    { feature: 'Parent-Child Process Anomaly (w3wp -> powershell)', weight: 0.28, direction: 'positive', desc: 'Web server worker process spawned command interpreter.' },
    { feature: 'Outbound Connection to Blacklisted Russian IP', weight: 0.18, direction: 'positive', desc: 'IP 103.21.244.9 carries 98/100 abuse reputation score.' },
    { feature: 'Shadow Copy Deletion Command', weight: 0.11, direction: 'positive', desc: 'Volume Shadow Service tampering matches ransomware playbook.' },
    { feature: 'Known Admin User Account', weight: -0.05, direction: 'negative', desc: 'Executed during standard business operations hours.' }
  ],
  'INC-2026-0841': [
    { feature: 'Geographical Velocity Anomaly (>4,800 mph)', weight: 0.44, direction: 'positive', desc: 'Simultaneous logins from New York and Frankfurt within 10 minutes.' },
    { feature: 'Tor Exit Node Source IP', weight: 0.26, direction: 'positive', desc: 'Authentication originated from known anonymizer proxy.' },
    { feature: 'Authentication Failure Frequency (>70/min)', weight: 0.22, direction: 'positive', desc: 'Exceeds standard 3-failure human threshold by 2,300%.' },
    { feature: 'Consistent User Agent Header', weight: -0.08, direction: 'negative', desc: 'Browser fingerprint matched user workstation profile.' }
  ],
  'INC-2026-0840': [
    { feature: 'Subdomain String Shannon Entropy (4.88)', weight: 0.42, direction: 'positive', desc: 'High randomness indicates encrypted payload packaging.' },
    { feature: 'DNS Query Volume Anomaly (2,400 queries)', weight: 0.31, direction: 'positive', desc: '35x above host baseline hourly DNS query rate.' },
    { feature: 'Non-Standard External Resolver Destination', weight: 0.19, direction: 'positive', desc: 'Bypassed corporate Active Directory DNS servers.' },
    { feature: 'Internal Host Known IP', weight: -0.08, direction: 'negative', desc: 'Originating device is registered on corporate DHCP.' }
  ]
};

// Machine Learning Model Evaluation & Health Metrics
const ML_HEALTH_METRICS = {
  randomForest: {
    name: 'Random Forest Threat Classifier v2.4',
    type: 'Supervised Multi-Class Classifier',
    accuracy: 99.1,
    precision: 98.4,
    recall: 97.9,
    f1Score: 98.1,
    falsePositiveRate: 0.6,
    trainedSamples: 142000,
    confusionMatrix: [
      { actual: 'Normal', predNormal: 1840, predMalicious: 12 },
      { actual: 'Malicious', predNormal: 18, predMalicious: 1130 }
    ],
    features: ['packet_rate', 'failed_logins', 'port_entropy', 'geo_velocity', 'payload_entropy', 'cve_weight']
  },
  isolationForest: {
    name: 'Isolation Forest Anomaly Engine v1.8',
    type: 'Unsupervised Outlier Detection',
    contaminationRate: 0.08,
    aucRoc: 0.962,
    silhouetteScore: 0.814,
    driftStatus: 'Stable (P-value: 0.84)',
    lastRetrained: '2026-11-17 04:00 UTC'
  }
};

// Anomaly Timeline Data (Normal Baseline vs Anomalies)
const ANOMALY_TIMELINE_DATA = [
  { time: '00:00', baseline: 120, observed: 124, isAnomaly: false },
  { time: '01:00', baseline: 90, observed: 95, isAnomaly: false },
  { time: '02:00', baseline: 70, observed: 72, isAnomaly: false },
  { time: '03:00', baseline: 65, observed: 68, isAnomaly: false },
  { time: '04:00', baseline: 80, observed: 82, isAnomaly: false },
  { time: '05:00', baseline: 110, observed: 115, isAnomaly: false },
  { time: '06:00', baseline: 240, observed: 250, isAnomaly: false },
  { time: '07:00', baseline: 420, observed: 435, isAnomaly: false },
  { time: '08:00', baseline: 650, observed: 680, isAnomaly: false },
  { time: '08:45', baseline: 710, observed: 1840, isAnomaly: true, label: 'DNS Exfiltration Spike' },
  { time: '09:00', baseline: 820, observed: 2950, isAnomaly: true, label: 'LockBit Exploit + Port Sweep' },
  { time: '09:15', baseline: 840, observed: 3120, isAnomaly: true, label: 'Active Reverse Shell Beacon' },
  { time: '09:30', baseline: 830, observed: 1200, isAnomaly: false },
  { time: '10:00', baseline: 810, observed: 830, isAnomaly: false },
  { time: '11:00', baseline: 780, observed: 800, isAnomaly: false },
  { time: '12:00', baseline: 750, observed: 760, isAnomaly: false }
];

// Raw Live Event Stream Template Pool
const EVENT_TEMPLATES = [
  {
    eventType: 'Brute-Force Spray',
    severity: 'high',
    sourceIp: '185.220.101.5',
    destIp: '192.168.1.10',
    destPort: 88,
    proto: 'Kerberos/TCP',
    msg: 'Multiple pre-authentication failures detected across domain user accounts.',
    mitre: 'T1110.003',
    score: 82,
    threatIntel: 'Tor Exit Node (Abuse Score: 94%)'
  },
  {
    eventType: 'Port Scanning Sweep',
    severity: 'medium',
    sourceIp: '194.26.29.112',
    destIp: '10.0.0.1',
    destPort: 443,
    proto: 'TCP SYN',
    msg: 'Rapid sequential SYN packets across ports 1-1024 dropped by firewall.',
    mitre: 'T1595.001',
    score: 48,
    threatIntel: 'Known Scanner CIDR 194.26.29.0/24'
  },
  {
    eventType: 'C2 Beacon Heartbeat',
    severity: 'critical',
    sourceIp: '192.168.1.50',
    destIp: '103.21.244.9',
    destPort: 4444,
    proto: 'HTTPS/TLS',
    msg: 'Periodic 15-second outbound beaconing with high-entropy payload detected.',
    mitre: 'T1071.001',
    score: 96,
    threatIntel: 'LockBit 3.0 Associated Infrastructure'
  },
  {
    eventType: 'Privilege Escalation Attempt',
    severity: 'critical',
    sourceIp: '192.168.1.42',
    destIp: '10.0.5.12',
    destPort: 389,
    proto: 'LDAP',
    msg: 'Unauthorized token elevation query targeting Domain Admins SID group.',
    mitre: 'T1548.002',
    score: 91,
    threatIntel: 'Internal Lateral Movement Indicator'
  },
  {
    eventType: 'DNS Data Tunneling',
    severity: 'high',
    sourceIp: '192.168.1.88',
    destIp: '8.8.8.8',
    destPort: 53,
    proto: 'DNS UDP',
    msg: 'Abnormal length TXT query carrying base32 chunked payload string.',
    mitre: 'T1071.004',
    score: 79,
    threatIntel: 'High-Entropy Subdomain Indicator'
  },
  {
    eventType: 'Routine Ingress Allowed',
    severity: 'low',
    sourceIp: '64.233.160.1',
    destIp: '10.0.12.50',
    destPort: 443,
    proto: 'HTTPS/TCP',
    msg: 'Legitimate Googlebot crawler indexing public landing portal.',
    mitre: 'Normal',
    score: 5,
    threatIntel: 'Verified Google ASN 15169'
  },
  {
    eventType: 'Internal SSO Login',
    severity: 'low',
    sourceIp: '192.168.2.14',
    destIp: '10.0.0.15',
    destPort: 443,
    proto: 'HTTPS',
    msg: 'Successful MFA authenticated login via Okta Identity Provider.',
    mitre: 'Normal',
    score: 2,
    threatIntel: 'Internal Corporate Subnet'
  }
];

// Event Correlation Graph Nodes & Edges (Force-Directed Graph Data)
const CORRELATION_GRAPH = {
  nodes: [
    { id: 'actor-103', label: '103.21.244.9', type: 'ip', group: 'attacker', severity: 'critical', radius: 18 },
    { id: 'cve-3400', label: 'CVE-2024-3400', type: 'cve', group: 'vuln', severity: 'critical', radius: 16 },
    { id: 'edge-gw', label: 'Edge PAN-OS Gateway', type: 'asset', group: 'infrastructure', severity: 'high', radius: 15 },
    { id: 'host-50', label: 'Finance Host (1.50)', type: 'asset', group: 'victim', severity: 'critical', radius: 16 },
    { id: 'user-admin', label: 'administrator', type: 'user', group: 'identity', severity: 'high', radius: 14 },
    { id: 'actor-185', label: '185.220.101.5', type: 'ip', group: 'attacker', severity: 'high', radius: 16 },
    { id: 'dc-10', label: 'Primary DC (1.10)', type: 'asset', group: 'crown_jewel', severity: 'critical', radius: 20 },
    { id: 'db-100', label: 'Financial DB (1.100)', type: 'asset', group: 'crown_jewel', severity: 'critical', radius: 22 },
    { id: 'alert-lockbit', label: 'INC-2026-0842 (LockBit)', type: 'alert', group: 'incident', severity: 'critical', radius: 16 },
    { id: 'alert-brute', label: 'INC-2026-0841 (BruteForce)', type: 'alert', group: 'incident', severity: 'high', radius: 14 }
  ],
  links: [
    { source: 'actor-103', target: 'cve-3400', label: 'Exploits', severity: 'critical' },
    { source: 'cve-3400', target: 'edge-gw', label: 'Vulnerable Gateway', severity: 'high' },
    { source: 'edge-gw', target: 'host-50', label: 'Pivots To', severity: 'critical' },
    { source: 'host-50', target: 'user-admin', label: 'Hijacks Token', severity: 'high' },
    { source: 'host-50', target: 'db-100', label: 'Targeting Financial DB', severity: 'critical' },
    { source: 'actor-103', target: 'alert-lockbit', label: 'Correlated In', severity: 'critical' },
    { source: 'actor-185', target: 'dc-10', label: 'Sprays Kerberos', severity: 'high' },
    { source: 'actor-185', target: 'alert-brute', label: 'Correlated In', severity: 'high' },
    { source: 'dc-10', target: 'user-admin', label: 'Authenticates', severity: 'medium' }
  ]
};

// Attack Trends Data (24h, 7d, 30d)
const ATTACK_TRENDS = {
  '24h': {
    labels: ['00:00', '02:00', '04:00', '06:00', '08:00', '10:00', '12:00', '14:00', '16:00', '18:00', '20:00', '22:00'],
    critical: [4, 2, 3, 5, 12, 19, 14, 11, 8, 9, 6, 7],
    high: [12, 10, 8, 14, 28, 42, 36, 29, 24, 26, 18, 19],
    medium: [35, 28, 22, 38, 72, 110, 95, 82, 70, 75, 55, 60],
    low: [120, 95, 80, 140, 280, 420, 390, 340, 310, 330, 250, 270]
  },
  '7d': {
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    critical: [42, 58, 64, 88, 72, 31, 28],
    high: [140, 165, 182, 210, 195, 88, 74],
    medium: [420, 480, 510, 620, 580, 240, 210],
    low: [1800, 2100, 2250, 2600, 2450, 950, 820]
  },
  '30d': {
    labels: ['W1', 'W2', 'W3', 'W4'],
    critical: [240, 310, 285, 342],
    high: [780, 920, 840, 990],
    medium: [2400, 2850, 2600, 3100],
    low: [9800, 11400, 10600, 12800]
  }
};

// Threat Distribution Donut Data
const THREAT_DISTRIBUTION = [
  { name: 'Ransomware / Exploit', count: 342, percentage: 28.5, color: '#EF4444' },
  { name: 'Brute-Force & Spray', count: 268, percentage: 22.3, color: '#F97316' },
  { name: 'C2 Command Beaconing', count: 215, percentage: 17.9, color: '#F59E0B' },
  { name: 'Data Exfiltration (DNS/Web)', count: 164, percentage: 13.7, color: '#8B5CF6' },
  { name: 'Port & Service Recon', count: 128, percentage: 10.7, color: '#38BDF8' },
  { name: 'Insider Anomaly', count: 83, percentage: 6.9, color: '#10B981' }
];

// Risk Heat Calendar Data (Past 28 Days)
const RISK_HEAT_CALENDAR = Array.from({ length: 28 }, (_, i) => {
  const day = i + 1;
  const score = Math.floor(Math.random() * 55) + (i > 20 ? 35 : 15);
  return {
    day: `Nov ${day}`,
    score,
    level: score >= 75 ? 'critical' : score >= 50 ? 'high' : score >= 30 ? 'medium' : 'low'
  };
});
