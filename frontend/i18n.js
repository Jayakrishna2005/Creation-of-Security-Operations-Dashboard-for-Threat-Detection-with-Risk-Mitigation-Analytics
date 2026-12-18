(function () {
  'use strict';

  var STORAGE_KEY = 'sentinel_lang';

  var LANGUAGES = [
    { code: 'en', label: 'English', nativeLabel: 'English' },
    { code: 'ml', label: 'Malayalam', nativeLabel: 'മലയാളം' },
    { code: 'hi', label: 'Hindi', nativeLabel: 'हिन्दी' }
  ];

  var RAW_ML = {
    'Skip to main content': 'പ്രധാന ഉള്ളടക്കത്തിലേക്ക് പോകുക',
    'Skip to workspace': 'വർക്ക്സ്പേസിലേക്ക് പോകുക',
    'Close': 'അടയ്ക്കുക',
    'Cancel': 'റദ്ദാക്കുക',
    'Done': 'പൂർത്തിയായി',
    'Send': 'അയയ്ക്കുക',
    'Save': 'സേവ് ചെയ്യുക',
    'Saving...': 'സേവ് ചെയ്യുന്നു...',
    'Loading...': 'ലോഡ് ചെയ്യുന്നു...',
    'Previous': 'മുൻപത്തെ',
    'Next': 'അടുത്തത്',
    'Search': 'തിരയുക',
    'Select language / ഭാഷ തിരഞ്ഞെടുക്കുക': 'ഭാഷ തിരഞ്ഞെടുക്കുക',
    'Language / ഭാഷ': 'ഭാഷ',
    'Language': 'ഭാഷ',
    'Critical': 'ഗുരുതരം',
    'High': 'ഉയർന്നത്',
    'Medium': 'ഇടത്തരം',
    'Low': 'കുറഞ്ഞത്',
    'critical': 'ഗുരുതരം',
    'high': 'ഉയർന്നത്',
    'medium': 'ഇടത്തരം',
    'low': 'കുറഞ്ഞത്',
    'Severity': 'തീവ്രത',
    'Severity: All': 'തീവ്രത: എല്ലാം',
    'All Severities': 'എല്ലാ തീവ്രതകളും',
    'Open': 'തുറന്നത്',
    'open': 'തുറന്നത്',
    'new': 'പുതിയത്',
    'investigating': 'അന്വേഷണത്തിൽ',
    'in_progress': 'പുരോഗതിയിൽ',
    'escalated': 'ഉയർത്തി',
    'contained': 'നിയന്ത്രിച്ചു',
    'Contained': 'നിയന്ത്രിച്ചു',
    'resolved': 'പരിഹരിച്ചു',
    'closed': 'അടച്ചു',
    'Impact': 'പ്രഭാവം',
    'Credential Access': 'ക്രെഡൻഷ്യൽ ആക്സസ്',
    'Initial Access': 'പ്രാരംഭ ആക്സസ്',
    'Exfiltration': 'എക്സ്ഫിൽട്രേഷൻ',
    'Execution': 'എക്സിക്യൂഷൻ',
    'Discovery': 'കണ്ടുപിടിക്കൽ',
    'Persistence': 'നിലനിൽപ്പ്',
    'Privilege Escalation': 'പ്രിവിലേജ് എസ്കലേഷൻ',
    'Defense Evasion': 'പ്രതിരോധ ഒഴിവാക്കൽ',
    'Lateral Movement': 'ലാറ്ററൽ മൂവ്മെന്റ്',
    'Collection': 'ശേഖരണം',
    'Command and Control': 'കമാൻഡ് ആൻഡ് കൺട്രോൾ',
    'Reconnaissance': 'റെക്കോണസൻസ്',
    'Resource Development': 'റിസോഴ്സ് ഡെവലപ്മെന്റ്',
    'Light Reveals Threats': 'വെളിച്ചം ഭീഷണികളെ വെളിപ്പെടുത്തുന്നു',
    'Primary sections': 'പ്രധാന വിഭാഗങ്ങൾ',
    'Aggregation': 'സമാഹരണം',
    'AI Detection': 'AI കണ്ടെത്തൽ',
    'Prioritization': 'മുൻഗണന',
    'Reporting': 'റിപ്പോർട്ടിംഗ്',
    'Built for Roles': 'റോളുകൾക്കായി നിർമ്മിച്ചത്',
    'Skip animation': 'ആനിമേഷൻ ഒഴിവാക്കുക',
    'Reduce motion': 'ചലനം കുറയ്ക്കുക',
    'Motion: Reduced': 'ചലനം: കുറച്ചു',
    'Launch Dashboard': 'ഡാഷ്ബോർഡ് തുറക്കുക',
    'Launch Dashboard ➔': 'ഡാഷ്ബോർഡ് തുറക്കുക ➔',
    'Opening SentinelAI Console...': 'SentinelAI കോൺസോൾ തുറക്കുന്നു...',
    '01 / LIGHT REVEALS THREATS': '01 / വെളിച്ചം ഭീഷണികളെ വെളിപ്പെടുത്തുന്നു',
    'See threats before': 'ഭീഷണികൾ നിങ്ങളെ കാണുന്നതിന് മുമ്പ്',
    'they see you.': 'അവയെ കാണുക.',
    'SentinelAI illuminates blind spots across SIEM, firewall, and EDR streams—turning millions of raw logs into explainable, risk-ranked detections in real time.':
      'SIEM, ഫയർവാൾ, EDR സ്ട്രീമുകളിലുടനീളമുള്ള അന്ധകാര മേഖലകളെ SentinelAI പ്രകാശിപ്പിക്കുന്നു—ദശലക്ഷക്കണക്കിന് അസംസ്കൃത ലോഗുകളെ തത്സമയം വിശദീകരിക്കാവുന്ന, അപകടസാധ്യത അനുസരിച്ച് റാങ്ക് ചെയ്ത കണ്ടെത്തലുകളാക്കി മാറ്റുന്നു.',
    'Watch how it works': 'ഇത് എങ്ങനെ പ്രവർത്തിക്കുന്നുവെന്ന് കാണുക',
    'Lamp ignited · Pull cord or click to dim': 'വിളക്ക് കത്തിച്ചു · മങ്ങിക്കാൻ ചരട് വലിക്കുക അല്ലെങ്കിൽ ക്ലിക്ക് ചെയ്യുക',
    'Lamp dimmed · Pull cord or click to ignite': 'വിളക്ക് മങ്ങി · കത്തിക്കാൻ ചരട് വലിക്കുക അല്ലെങ്കിൽ ക്ലിക്ക് ചെയ്യുക',
    'Pull lamp cord to toggle illumination': 'പ്രകാശം മാറ്റാൻ വിളക്കിന്റെ ചരട് വലിക്കുക',
    '↓ Pull cord (ON)': '↓ ചരട് വലിക്കുക (ON)',
    '↓ Pull cord (OFF)': '↓ ചരട് വലിക്കുക (OFF)',
    'SCAN BEAM': 'സ്കാൻ ബീം',
    'ACTIVE': 'സജീവം',
    'STANDBY': 'സ്റ്റാൻഡ്ബൈ',
    '3 ACTIVE NODES': '3 സജീവ നോഡുകൾ',
    'Lamp beam illuminating threat globe': 'ഭീഷണി ഗ്ലോബിനെ പ്രകാശിപ്പിക്കുന്ന വിളക്കിന്റെ ബീം',
    'Tap illustration to toggle beam · Global threat surface monitored across 8 telemetry feeds.':
      'ബീം മാറ്റാൻ ചിത്രത്തിൽ ടാപ്പ് ചെയ്യുക · 8 ടെലിമെട്രി ഫീഡുകളിലായി ആഗോള ഭീഷണി ഉപരിതലം നിരീക്ഷിക്കുന്നു.',
    'INGESTION STREAM · 6,885 EPS': 'ഇൻജെഷൻ സ്ട്രീം · 6,885 EPS',
    'Isolation Forest + Random Forest · Online': 'Isolation Forest + Random Forest · ഓൺലൈൻ',
    '02 / MODULE 1 · DATA AGGREGATION': '02 / മോഡ്യൂൾ 1 · ഡാറ്റാ സമാഹരണം',
    'Every signal unified.': 'എല്ലാ സിഗ്നലുകളും ഏകീകരിച്ചു.',
    'Mapped to MITRE ATT&CK.': 'MITRE ATT&CK-ലേക്ക് മാപ്പ് ചെയ്തു.',
    'Raw syslog, Palo Alto firewall traffic, CrowdStrike EDR events, and NVD CVE intelligence flow through a 5-stage pipeline—normalized to ECS and tagged automatically with MITRE tactics.':
      'അസംസ്കൃത syslog, Palo Alto ഫയർവാൾ ട്രാഫിക്, CrowdStrike EDR ഇവന്റുകൾ, NVD CVE ഇന്റലിജൻസ് എന്നിവ 5 ഘട്ട പൈപ്പ്ലൈനിലൂടെ ഒഴുകുന്നു—ECS-ലേക്ക് നോർമലൈസ് ചെയ്ത് MITRE തന്ത്രങ്ങളോടെ സ്വയമേവ ടാഗ് ചെയ്യുന്നു.',
    '03 / MODULE 2 · AI DETECTION': '03 / മോഡ്യൂൾ 2 · AI കണ്ടെത്തൽ',
    'Spot the 0.1% anomaly': '0.1% അപാകത കണ്ടെത്തുക',
    'with explainable confidence.': 'വിശദീകരിക്കാവുന്ന വിശ്വാസ്യതയോടെ.',
    'Unsupervised Isolation Forest models baseline normal host behavior across your graph. When an account or process deviates, Random Forest classifies the attack vector and explains why.':
      'നിങ്ങളുടെ ഗ്രാഫിലുടനീളം സാധാരണ ഹോസ്റ്റ് പെരുമാറ്റത്തിന്റെ അടിസ്ഥാനരേഖ Unsupervised Isolation Forest മോഡൽ ചെയ്യുന്നു. ഒരു അക്കൗണ്ടോ പ്രോസസ്സോ വ്യതിചലിക്കുമ്പോൾ Random Forest ആക്രമണ വെക്ടറിനെ വർഗ്ഗീകരിച്ച് കാരണം വിശദീകരിക്കുന്നു.',
    'NODE · FIN-DB-01 (192.168.1.50)': 'നോഡ് · FIN-DB-01 (192.168.1.50)',
    '92% CONFIDENCE': '92% വിശ്വാസ്യത',
    'Why flagged?': 'എന്തിന് ഫ്ലാഗ് ചെയ്തു?',
    'Outbound byte spike (+4.8σ above baseline), shadow copy deletion command, and unverified external C2 socket within a 19-second window.':
      'ഔട്ട്ബൗണ്ട് ബൈറ്റ് സ്പൈക്ക് (ബേസ്ലൈനിനേക്കാൾ +4.8σ), ഷാഡോ കോപ്പി ഇല്ലാതാക്കൽ കമാൻഡ്, 19 സെക്കൻഡ് ജാലകത്തിനുള്ളിൽ പരിശോധിക്കാത്ത എക്സ്റ്റേണൽ C2 സോക്കറ്റ്.',
    'Model: Isolation Forest + Random Forest (99.1% Acc)': 'മോഡൽ: Isolation Forest + Random Forest (99.1% കൃത്യത)',
    '04 / MODULE 3 · RISK PRIORITIZATION': '04 / മോഡ്യൂൾ 3 · റിസ്ക് മുൻഗണന',
    'One spotlight on': 'ഒരു സ്പോട്ട്ലൈറ്റ്',
    'the threat that matters most.': 'ഏറ്റവും പ്രധാനപ്പെട്ട ഭീഷണിയിൽ.',
    'Alerts aren’t equal. SentinelAI computes transparent multi-factor risk scores so your team neutralizes crown-jewel exposure before chasing low-impact scans.':
      'എല്ലാ മുന്നറിയിപ്പുകളും ഒരുപോലെയല്ല. സുതാര്യമായ മൾട്ടി-ഫാക്ടർ റിസ്ക് സ്കോറുകൾ SentinelAI കണക്കാക്കുന്നു, അതുവഴി നിങ്ങളുടെ ടീം കുറഞ്ഞ സ്വാധീനമുള്ള സ്കാനുകൾ പിന്തുടരുന്നതിന് മുമ്പ് കിരീടാഭരണ എക്സ്പോഷർ നിർവീര്യമാക്കുന്നു.',
    'Risk = Severity × Asset criticality × Exposure': 'റിസ്ക് = തീവ്രത × ആസ്തി നിർണായകത × എക്സ്പോഷർ',
    'Domain Controller Shadow Copy Deletion': 'ഡൊമെയിൻ കൺട്രോളർ ഷാഡോ കോപ്പി ഇല്ലാതാക്കൽ',
    'Anomalous DNS Tunneling Beacon': 'അസാധാരണ DNS ടണലിംഗ് ബീക്കൺ',
    'Off-Hours VPN Token Reuse': 'ഓഫ്-അവേഴ്സ് VPN ടോക്കൺ പുനരുപയോഗം',
    'External Port Sweep on DMZ Edge': 'DMZ എഡ്ജിലെ എക്സ്റ്റേണൽ പോർട്ട് സ്വീപ്പ്',
    '05 / MODULE 4 · MONITORING & REPORTING': '05 / മോഡ്യൂൾ 4 · നിരീക്ഷണവും റിപ്പോർട്ടിംഗും',
    'From 3D telemetry to decisive command.': '3D ടെലിമെട്രിയിൽ നിന്ന് നിർണായക കമാൻഡിലേക്ക്.',
    'Every metric updates continuously inside the SentinelAI SOC Console—ready for rapid SOAR containment and one-click executive compliance exports.':
      'SentinelAI SOC കോൺസോളിൽ എല്ലാ മെട്രിക്‌സും തുടർച്ചയായി അപ്ഡേറ്റ് ചെയ്യുന്നു—വേഗത്തിലുള്ള SOAR കണ്ടെയ്ൻമെന്റിനും ഒറ്റ ക്ലിക്ക് എക്സിക്യൂട്ടീവ് കംപ്ലയൻസ് എക്സ്പോർട്ടുകൾക്കും തയ്യാർ.',
    'SENTINELAI SOC CONSOLE · LIVE TELEMETRY SNAPSHOT': 'SENTINELAI SOC കോൺസോൾ · തത്സമയ ടെലിമെട്രി സ്നാപ്പ്ഷോട്ട്',
    'FASTAPI + ML ENGINE ONLINE': 'FASTAPI + ML എൻജിൻ ഓൺലൈൻ',
    'Active Threats': 'സജീവ ഭീഷണികൾ',
    'Mean Time to Detect': 'കണ്ടെത്താനുള്ള ശരാശരി സമയം',
    'Mean Time to Respond': 'പ്രതികരിക്കാനുള്ള ശരാശരി സമയം',
    'Security Posture': 'സുരക്ഷാ നിലവാരം',
    'Automated Containment Queue': 'സ്വയംചാലിത കണ്ടെയ്ൻമെന്റ് ക്യൂ',
    '• Host Quarantine applied on FIN-DB-01 (Risk -20 pts)': '• FIN-DB-01-ൽ ഹോസ്റ്റ് ക്വാറന്റൈൻ പ്രയോഗിച്ചു (റിസ്ക് -20 പോയിന്റ്)',
    '• Ingress IP 185.220.101.44 blackholed across Perimeter FW': '• ഇൻഗ്രസ് IP 185.220.101.44 പെരിമീറ്റർ FW-യിലുടനീളം ബ്ലാക്ക്ഹോൾ ചെയ്തു',
    '• Kerberos TGT purge queued for compromised service account': '• വിട്ടുവീഴ്ച ചെയ്ത സർവീസ് അക്കൗണ്ടിനായി Kerberos TGT പർജ് ക്യൂവിൽ ചേർത്തു',
    'Compliance Alignment': 'അനുസരണ വിന്യാസം',
    '06 / BUILT FOR YOUR ROLE': '06 / നിങ്ങളുടെ റോളിനായി നിർമ്മിച്ചത്',
    'One platform. Tailored clarity for every tier.': 'ഒരു പ്ലാറ്റ്ഫോം. എല്ലാ ടിയറിനും അനുയോജ്യമായ വ്യക്തത.',
    'Tier-2 SOC Analyst': 'ടിയർ-2 SOC അനലിസ്റ്റ്',
    'Investigate in seconds, not spreadsheets.': 'സ്പ്രെഡ്ഷീറ്റുകളിലല്ല, സെക്കൻഡുകളിൽ അന്വേഷിക്കുക.',
    'Every flagged event arrives normalized in ECS schema with MITRE ATT&CK tags, SHAP feature attributions, and 1-click containment playbooks.':
      'ഫ്ലാഗ് ചെയ്ത എല്ലാ ഇവന്റും MITRE ATT&CK ടാഗുകൾ, SHAP ഫീച്ചർ ആട്രിബ്യൂഷനുകൾ, ഒറ്റ ക്ലിക്ക് കണ്ടെയ്ൻമെന്റ് പ്ലേബുക്കുകൾ എന്നിവയോടെ ECS സ്കീമയിൽ നോർമലൈസ് ചെയ്ത് എത്തുന്നു.',
    'XAI Feature Attribution · INC-2041': 'XAI ഫീച്ചർ ആട്രിബ്യൂഷൻ · INC-2041',
    'anomaly_score   : -0.412 (Outlier)': 'anomaly_score   : -0.412 (അൗട്ട്ലയർ)',
    'bytes_outbound  : +0.34 contribution': 'bytes_outbound  : +0.34 സംഭാവന',
    'off_hours_login : +0.28 contribution': 'off_hours_login : +0.28 സംഭാവന',
    'action          : Isolate Host [Ready]': 'action          : ഹോസ്റ്റ് ഐസോലേറ്റ് ചെയ്യുക [തയ്യാർ]',
    'SOC Manager': 'SOC മാനേജർ',
    'Focus the shift on what actually matters.': 'ശരിക്കും പ്രധാനമായ കാര്യങ്ങളിൽ ശിഫ്റ്റ് കേന്ദ്രീകരിക്കുക.',
    'Transparent risk ranking separates crown-jewel threats from background noise so analysts hit sub-15-minute MTTD without alert fatigue.':
      'സുതാര്യമായ റിസ്ക് റാങ്കിംഗ് കിരീടാഭരണ ഭീഷണികളെ പശ്ചാത്തല ശബ്ദത്തിൽ നിന്ന് വേർതിരിക്കുന്നു, അതുവഴി അനലിസ്റ്റുകൾ മുന്നറിയിപ്പ് ക്ഷീണമില്ലാതെ 15 മിനിറ്റിനുള്ളിൽ MTTD എത്തിക്കുന്നു.',
    'Queue Triage Velocity · Shift Alpha': 'ക്യൂ ട്രയാജ് വേഗത · ഷിഫ്റ്റ് ആൽഫ',
    'Critical Open   : 2 (SLA < 15m)': 'Critical Open   : 2 (SLA < 15m)',
    'Auto-Contained  : 14 playbooks executed': 'Auto-Contained  : 14 പ്ലേബുക്കുകൾ പ്രവർത്തിപ്പിച്ചു',
    'False Positives : -68% vs static rules': 'False Positives : -68% സ്റ്റാറ്റിക് നിയമങ്ങളെ അപേക്ഷിച്ച്',
    'Queue Backlog   : 0 unreviewed Tier-1': 'Queue Backlog   : 0 അവലോകനം ചെയ്യാത്ത Tier-1',
    'CISO & Executive': 'CISO & എക്സിക്യൂട്ടീവ്',
    'Audit-ready posture in a single export.': 'ഒരൊറ്റ എക്സ്പോർട്ടിൽ ഓഡിറ്റ്-റെഡി നിലവാരം.',
    'Track NIST CSF, ISO 27001, and CIS alignment live, and generate board-ready PDF cybersecurity briefings directly from verified telemetry.':
      'NIST CSF, ISO 27001, CIS അനുസരണം തത്സമയം ട്രാക്ക് ചെയ്യുക, പരിശോധിച്ച ടെലിമെട്രിയിൽ നിന്ന് നേരിട്ട് ബോർഡിന് തയ്യാറായ PDF സൈബർസുരക്ഷാ ബ്രീഫിംഗുകൾ സൃഷ്ടിക്കുക.',
    'Compliance & Executive Posture': 'അനുസരണവും എക്സിക്യൂട്ടീവ് നിലവാരവും',
    'Posture Health  : 88 / 100 (Grade A-)': 'Posture Health  : 88 / 100 (ഗ്രേഡ് A-)',
    'NIST CSF Align  : 88% Verified': 'NIST CSF Align  : 88% പരിശോധിച്ചു',
    'MITRE Coverage  : 92% (14 Tactics)': 'MITRE Coverage  : 92% (14 തന്ത്രങ്ങൾ)',
    'Audit Export    : ReportLab PDF / CSV': 'Audit Export    : ReportLab PDF / CSV',
    'Platform performance metrics': 'പ്ലാറ്റ്ഫോം പ്രകടന മെട്രിക്സ്',
    'Random Forest classification accuracy': 'Random Forest വർഗ്ഗീകരണ കൃത്യത',
    'Events normalized per second': 'സെക്കൻഡിൽ നോർമലൈസ് ചെയ്യുന്ന ഇവന്റുകൾ',
    'Median threat detection latency': 'മീഡിയൻ ഭീഷണി നിർണ്ണയ ലാറ്റൻസി',
    'MITRE ATT&CK tactics mapped live': 'തത്സമയം മാപ്പ് ചെയ്ത MITRE ATT&CK തന്ത്രങ്ങൾ',
    '07 / TRUSTED BY SECURITY TEAMS': '07 / സുരക്ഷാ ടീമുകളുടെ വിശ്വാസം',
    'Built for high-stakes SOC shifts.': 'ഉയർന്ന ഉത്തരവാദിത്തമുള്ള SOC ഷിഫ്റ്റുകൾക്കായി നിർമ്മിച്ചത്.',
    '“Our Tier-1 triage queue dropped from 900 daily alerts to 18 verified incidents with clear XAI reasoning.”':
      '“വ്യക്തമായ XAI ന്യായീകരണത്തോടെ ഞങ്ങളുടെ Tier-1 ട്രയാജ് ക്യൂ 900 ദൈനംദിന മുന്നറിയിപ്പുകളിൽ നിന്ന് 18 പരിശോധിച്ച സംഭവങ്ങളായി കുറഞ്ഞു.”',
    'Priya Nair · Head of Security Operations, FinCore': 'പ്രിയ നായർ · സുരക്ഷാ ഓപ്പറേഷൻസ് മേധാവി, FinCore',
    '“Having the risk formula visible right alongside CVE exploitability eliminated guesswork during containment.”':
      '“CVE ചൂഷണക്ഷമതയ്ക്കൊപ്പം റിസ്ക് ഫോർമുല കാണാനായത് കണ്ടെയ്ൻമെന്റിനിടെ ഊഹങ്ങൾ ഒഴിവാക്കി.”',
    'Marcus Vance · Principal Threat Hunter, CloudGrid': 'മാർക്കസ് വാൻസ് · പ്രിൻസിപ്പൽ ത്രെറ്റ് ഹണ്ടർ, CloudGrid',
    '“Board reporting used to take two days of CSV cleanup. SentinelAI exports our compliance audit in one click.”':
      '“ബോർഡ് റിപ്പോർട്ടിംഗിന് മുമ്പ് രണ്ട് ദിവസത്തെ CSV ക്ലീനപ്പ് വേണ്ടിയിരുന്നു. SentinelAI ഞങ്ങളുടെ കംപ്ലയൻസ് ഓഡിറ്റ് ഒറ്റ ക്ലിക്കിൽ എക്സ്പോർട്ട് ചെയ്യുന്നു.”',
    'Elena Rostova · VP Information Security, Meridien': 'എലീന റോസ്ത്തോവ · വിപി ഇൻഫർമേഷൻ സെക്യൂരിറ്റി, Meridien',
    'READY FOR COMMAND': 'കമാൻഡിന് തയ്യാർ',
    'Step into the light.': 'വെളിച്ചത്തിലേക്ക് കടക്കുക.',
    'Authenticate through the SentinelAI SOC portal to inspect live telemetry, run ML anomaly detection, and execute automated containment.':
      'തത്സമയ ടെലിമെട്രി പരിശോധിക്കാനും ML അപാകത കണ്ടെത്തൽ പ്രവർത്തിപ്പിക്കാനും സ്വയംചാലിത കണ്ടെയ്ൻമെന്റ് നടപ്പാക്കാനും SentinelAI SOC പോർട്ടലിലൂടെ പ്രാമാണീകരിക്കുക.',
    'SentinelAI · Enterprise AI-Assisted Threat Detection Platform': 'SentinelAI · എന്റർപ്രൈസ് AI-സഹായത്തോടെയുള്ള ഭീഷണി നിർണ്ണയ പ്ലാറ്റ്ഫോം',
    'Modules': 'മോഡ്യൂളുകൾ',
    'Roles': 'റോളുകൾ',
    'API Docs': 'API ഡോക്സ്',
    'SOC Login': 'SOC ലോഗിൻ',
    'SentinelAI — Light Reveals Threats | AI-Assisted SOC Platform': 'SentinelAI — വെളിച്ചം ഭീഷണികളെ വെളിപ്പെടുത്തുന്നു | AI-സഹായത്തോടെയുള്ള SOC പ്ലാറ്റ്ഫോം',
    'SentinelAI — AI-Assisted Threat Detection Dashboard': 'SentinelAI — AI-സഹായത്തോടെയുള്ള ഭീഷണി നിർണ്ണയ ഡാഷ്ബോർഡ്',
    'SentinelAI — Analyst Console': 'SentinelAI — അനലിസ്റ്റ് കോൺസോൾ',
    'AUTHENTICATED ACCESS ONLY': 'പ്രാമാണീകരിച്ച പ്രവേശനം മാത്രം',
    'WELCOME BACK': 'വീണ്ടും സ്വാഗതം',
    'Your journey begins here. Illuminate your intelligence.': 'നിങ്ങളുടെ യാത്ര ഇവിടെ തുടങ്ങുന്നു. നിങ്ങളുടെ ബുദ്ധി പ്രകാശിപ്പിക്കുക.',
    'ANALYST NAME / USERNAME': 'അനലിസ്റ്റ് പേര് / ഉപയോക്തൃനാമം',
    'e.g. admin or analyst@sentinel.ai': 'ഉദാ. admin അല്ലെങ്കിൽ analyst@sentinel.ai',
    'SECURITY PASSWORD': 'സുരക്ഷാ പാസ്‌വേഡ്',
    'Forgot Password?': 'പാസ്‌വേഡ് മറന്നോ?',
    'Enter cryptographic secret': 'ക്രിപ്റ്റോഗ്രാഫിക് രഹസ്യം നൽകുക',
    'Hide password': 'പാസ്‌വേഡ് മറയ്ക്കുക',
    'Show password': 'പാസ്‌വേഡ് കാണിക്കുക',
    'Remember my credentials': 'എന്റെ ക്രെഡൻഷ്യലുകൾ ഓർക്കുക',
    'LOGIN': 'ലോഗിൻ',
    'Authenticating SOC Engine...': 'SOC എൻജിൻ പ്രാമാണീകരിക്കുന്നു...',
    'QUICK DEMO CREDENTIALS:': 'വേഗത്തിലുള്ള ഡെമോ ക്രെഡൻഷ്യലുകൾ:',
    '👑 Admin / Lead': '👑 അഡ്മിൻ / ലീഡ്',
    '👑 Admin / Lead': '👑 അഡ്മിൻ / ലീഡ്',
    '🛡️ Analyst': '🛡️ അനലിസ്റ്റ്',
    'Auto-fill Admin / Lead credentials': 'അഡ്മിൻ / ലീഡ് ക്രെഡൻഷ്യലുകൾ സ്വയം പൂരിപ്പിക്കുക',
    'Auto-fill Analyst credentials': 'അനലിസ്റ്റ് ക്രെഡൻഷ്യലുകൾ സ്വയം പൂരിപ്പിക്കുക',
    '🔒 The portal is veiled in darkness. Pull the lamp cord on the left to unlock.':
      '🔒 പോർട്ടൽ ഇരുളിൽ മൂടിയിരിക്കുന്നു. അൺലോക്ക് ചെയ്യാൻ ഇടതുവശത്തുള്ള വിളക്കിന്റെ ചരട് വലിക്കുക.',
    'SOC Credential Recovery': 'SOC ക്രെഡൻഷ്യൽ വീണ്ടെടുക്കൽ',
    'Enter your registered SOC Analyst username or secure email. A cryptographic temporary bypass key will be dispatched.':
      'നിങ്ങളുടെ രജിസ്റ്റർ ചെയ്ത SOC അനലിസ്റ്റ് ഉപയോക്തൃനാമമോ സുരക്ഷിത ഇമെയിലോ നൽകുക. ഒരു താൽക്കാലിക ക്രിപ്റ്റോഗ്രാഫിക് ബൈപാസ് കീ അയയ്ക്കും.',
    'Username or analyst@sentinel.ai': 'ഉപയോക്തൃനാമം അല്ലെങ്കിൽ analyst@sentinel.ai',
    'Dispatching...': 'അയയ്ക്കുന്നു...',
    'Send Recovery Key': 'വീണ്ടെടുക്കൽ കീ അയയ്ക്കുക',
    'Reset instructions dispatched to SOC email.': 'വീണ്ടെടുക്കൽ നിർദ്ദേശങ്ങൾ SOC ഇമെയിലിലേക്ക് അയച്ചു.',
    'Unable to dispatch reset. Contact your SOC Administrator.':
      'വീണ്ടെടുക്കൽ അയയ്ക്കാനായില്ല. നിങ്ങളുടെ SOC അഡ്മിനിസ്ട്രേറ്ററെ ബന്ധപ്പെടുക.',
    'Authentication failed. Please verify credentials.': 'പ്രാമാണീകരണം പരാജയപ്പെട്ടു. ക്രെഡൻഷ്യലുകൾ പരിശോധിക്കുക.',
    'Authentication verified. Welcome to SentinelAI SOC Console.':
      'പ്രാമാണീകരണം സ്ഥിരീകരിച്ചു. SentinelAI SOC കോൺസോളിലേക്ക് സ്വാഗതം.',
    'Invalid credentials. Access Denied.': 'അസാധുവായ ക്രെഡൻഷ്യലുകൾ. പ്രവേശനം നിഷേധിച്ചു.',
    'Please enter your SOC Analyst username or email.':
      'നിങ്ങളുടെ SOC അനലിസ്റ്റ് ഉപയോക്തൃനാമമോ ഇമെയിലോ നൽകുക.',
    'Please enter your account password.': 'നിങ്ങളുടെ അക്കൗണ്ട് പാസ്‌വേഡ് നൽകുക.',
    'Lamp Illuminated': 'വിളക്ക് തെളിഞ്ഞു',
    'Lamp Switched Off': 'വിളക്ക് അണഞ്ഞു',
    'Unmute Sound': 'ശബ്ദം വിച്ഛേദിക്കുക',
    'Mute Sound': 'ശബ്ദം നിശ്ശബ്ദമാക്കുക',
    '🔇 Audio Muted': '🔇 ഓഡിയോ നിശ്ശബ്ദം',
    '🔊 Audio Active': '🔊 ഓഡിയോ സജീവം',
    'Pull cord to toggle lamp': 'വിളക്ക് മാറ്റാൻ ചരട് വലിക്കുക',
    'Click or drag to toggle lamp': 'വിളക്ക് മാറ്റാൻ ക്ലിക്ക് ചെയ്യുക അല്ലെങ്കിൽ വലിക്കുക',
    'Pull cord again to switch OFF': 'ഓഫാക്കാൻ വീണ്ടും ചരട് വലിക്കുക',
    'Pull the cord to illuminate your experience': 'നിങ്ങളുടെ അനുഭവം പ്രകാശിപ്പിക്കാൻ ചരട് വലിക്കുക',
    'Unmute Tactical Audio Synth': 'ടാക്റ്റിക്കൽ ഓഡിയോ സിന്ത് വിച്ഛേദിക്കുക',
    'Mute Audio Synth': 'ഓഡിയോ സിന്ത് നിശ്ശബ്ദമാക്കുക',
    'Sign Out': 'സൈൻ ഔട്ട്',
    'Sign Out to Magical Lamp Login': 'മാജിക്കൽ ലാമ്പ് ലോഗിനിലേക്ക് സൈൻ ഔട്ട്',
    'Sign out of SentinelAI SOC Console': 'SentinelAI SOC കോൺസോളിൽ നിന്ന് സൈൻ ഔട്ട് ചെയ്യുക',
    'SOC Analyst': 'SOC അനലിസ്റ്റ്',
    'SOC Manager': 'SOC മാനേജർ',
    'Admin / Lead': 'അഡ്മിൻ / ലീഡ്',
    'Analyst': 'അനലിസ്റ്റ്',
    'Security Analyst': 'സുരക്ഷാ അനലിസ്റ്റ്',
    'Lead Analyst': 'ലീഡ് അനലിസ്റ്റ്',
    'Administrator': 'അഡ്മിനിസ്ട്രേറ്റർ',
    'Email': 'ഇമെയിൽ',
    'Password': 'പാസ്‌വേഡ്',
    'Sign In': 'സൈൻ ഇൻ',
    'Sign in': 'സൈൻ ഇൻ',
    'Logout': 'ലോഗ്ഔട്ട്',
    'Log out': 'ലോഗ്ഔട്ട്',
    'Log In': 'ലോഗിൻ',
    'Remember me': 'എന്നെ ഓർക്കുക',
    'System Boot Sequence': 'സിസ്റ്റം ബൂട്ട് സീക്വൻസ്',
    'SYSTEM BOOT SEQUENCE': 'സിസ്റ്റം ബൂട്ട് സീക്വൻസ്',
    'Initializing SentinelAI threat detection runtime...': 'SentinelAI ഭീഷണി നിർണ്ണയ റൺടൈം ആരംഭിക്കുന്നു...',
    'Establishing secure telemetry ingest bridges (Splunk, Palo Alto, EDR)...':
      'സുരക്ഷിത ടെലിമെട്രി ഇൻജസ്റ്റ് ബ്രിഡ്ജുകൾ സ്ഥാപിക്കുന്നു (Splunk, Palo Alto, EDR)...',
    'Synchronizing AlienVault OTX & AbuseIPDB threat feeds...':
      'AlienVault OTX & AbuseIPDB ത്രെറ്റ് ഫീഡുകൾ സിങ്ക്രണൈസ് ചെയ്യുന്നു...',
    'Ingesting MITRE ATT&CK Matrix v14 & CVE vulnerability catalog...':
      'MITRE ATT&CK മാട്രിക്സ് v14 & CVE വൾനറബിലിറ്റി കാറ്റലോഗ് ഇൻജസ്റ്റ് ചെയ്യുന്നു...',
    'Calibrating Scikit-Learn Isolation Forest & Random Forest models...':
      'Scikit-Learn Isolation Forest & Random Forest മോഡലുകൾ കാലിബ്രേറ്റ് ചെയ്യുന്നു...',
    'SOC Cyber Command Console ready. Launching console...':
      'SOC സൈബർ കമാൻഡ് കോൺസോൾ തയ്യാർ. കോൺസോൾ ആരംഭിക്കുന്നു...',
    'Redirecting to SentinelAI Analyst Dashboard...': 'SentinelAI അനലിസ്റ്റ് ഡാഷ്ബോർഡിലേക്ക് റീഡയറക്ട് ചെയ്യുന്നു...',
    'Authenticated · Entering SentinelAI Analyst Console...':
      'പ്രാമാണീകരിച്ചു · SentinelAI അനലിസ്റ്റ് കോൺസോളിലേക്ക് പ്രവേശിക്കുന്നു...',
    'SentinelAI — AI-Assisted Threat Detection Dashboard': 'SentinelAI — AI-സഹായത്തോടെയുള്ള ഭീഷണി നിർണ്ണയ ഡാഷ്ബോർഡ്',
    'SentinelAI · AI-Assisted Threat Detection Dashboard — Enterprise SOC':
      'SentinelAI · AI-സഹായത്തോടെയുള്ള ഭീഷണി നിർണ്ണയ ഡാഷ്ബോർഡ് — എന്റർപ്രൈസ് SOC',
    'SOC Analyst · Enterprise SOC': 'SOC അനലിസ്റ്റ് · എന്റർപ്രൈസ് SOC',
    'Close modal': 'മോഡൽ അടയ്ക്കുക',
    'Open settings': 'ക്രമീകരണങ്ങൾ തുറക്കുക',
    'SOC v2.4': 'SOC v2.4',
    'SentinelAI Enterprise SOC v2.4': 'SentinelAI എന്റർപ്രൈസ് SOC v2.4',
    'Overview': 'അവലോകനം',
    'Data Sources': 'ഡാറ്റാ സ്രോതസ്സുകൾ',
    'MITRE ATT&CK': 'MITRE ATT&CK',
    'Detections': 'കണ്ടെത്തലുകൾ',
    'Risk Queue': 'റിസ്ക് ക്യൂ',
    'Incident Detail': 'സംഭവ വിശദാംശം',
    'Threat Map': 'ഭീഷണി മാപ്പ്',
    'Reports': 'റിപ്പോർട്ടുകൾ',
    'Risk': 'റിസ്ക്',
    'Map': 'മാപ്പ്',
    'Hub': 'ഹബ്',
    'SOC Modules': 'SOC മോഡ്യൂളുകൾ',
    'Dashboard navigation': 'ഡാഷ്ബോർഡ് നാവിഗേഷൻ',
    'Mobile navigation': 'മൊബൈൽ നാവിഗേഷൻ',
    'Mobile filter options': 'മൊബൈൽ ഫിൽട്ടർ ഓപ്ഷനുകൾ',
    'Collapse navigation': 'നാവിഗേഷൻ ചുരുക്കുക',
    'Expand navigation': 'നാവിഗേഷൻ വികസിപ്പിക്കുക',
    'Breadcrumb': 'ബ്രെഡ്ക്രംബ്',
    'Toggle dark or light theme': 'ഡാർക്ക് അല്ലെങ്കിൽ ലൈറ്റ് തീം മാറ്റുക',
    'SENTINELAI': 'SENTINELAI',
    'SOC Command Overview': 'SOC കമാൻഡ് അവലോകനം',
    'SOC Command Overview ·': 'SOC കമാൻഡ് അവലോകനം ·',
    'View': 'കാഴ്ച',
    'Key security metrics': 'പ്രധാന സുരക്ഷാ മെട്രിക്സ്',
    'Critical Threats': 'ഗുരുതര ഭീഷണികൾ',
    'High Threats': 'ഉയർന്ന ഭീഷണികൾ',
    'Open Incidents': 'തുറന്ന സംഭവങ്ങൾ',
    'MTTD Events': 'MTTD ഇവന്റുകൾ',
    'MTTR Playbooks': 'MTTR പ്ലേബുക്കുകൾ',
    'High Risk Alerts': 'ഉയർന്ന അപകട മുന്നറിയിപ്പുകൾ',
    'Posture Compliance': 'നിലവാര അനുസരണം',
    'Security Posture': 'സുരക്ഷാ നിലവാരം',
    'Threat Severity': 'ഭീഷണി തീവ്രത',
    'Active Priority Alerts': 'സജീവ മുൻഗണനാ മുന്നറിയിപ്പുകൾ',
    'Active alerts': 'സജീവ മുന്നറിയിപ്പുകൾ',
    'Active critical alerts': 'സജീവ ഗുരുതര മുന്നറിയിപ്പുകൾ',
    'Overall Risk Score': 'മൊത്തം റിസ്ക് സ്കോർ',
    'Click any KPI card, chart bar, or asset to drill down to matching detections and raw logs.':
      'പൊരുത്തപ്പെടുന്ന കണ്ടെത്തലുകളിലേക്കും അസംസ്കൃത ലോഗുകളിലേക്കും ഡ്രിൽ ഡൗൺ ചെയ്യാൻ ഏതെങ്കിലും KPI കാർഡ്, ചാർട്ട് ബാർ അല്ലെങ്കിൽ ആസ്തിയിൽ ക്ലിക്ക് ചെയ്യുക.',
    'Attack Velocity Trend': 'ആക്രമണ വേഗതാ പ്രവണത',
    'Attack velocity trend over time': 'കാലക്രമേണ ആക്രമണ വേഗതാ പ്രവണത',
    'Threat Category Distribution': 'ഭീഷണി വിഭാഗ വിതരണം',
    'Threat category distribution chart': 'ഭീഷണി വിഭാഗ വിതരണ ചാർട്ട്',
    'Severity Breakdown (Click Bar to Drill Down)': 'തീവ്രത വിഭജനം (ഡ്രിൽ ഡൗൺ ചെയ്യാൻ ബാറിൽ ക്ലിക്ക് ചെയ്യുക)',
    'Click bar to drill into category': 'വിഭാഗത്തിലേക്ക് ഡ്രിൽ ചെയ്യാൻ ബാറിൽ ക്ലിക്ക് ചെയ്യുക',
    'Click point to filter Critical detections': 'ഗുരുതര കണ്ടെത്തലുകൾ ഫിൽട്ടർ ചെയ്യാൻ പോയിന്റിൽ ക്ലിക്ക് ചെയ്യുക',
    'Top Risky Assets': 'ഏറ്റവും അപകടകരമായ ആസ്തികൾ',
    'Click asset to isolate events': 'ഇവന്റുകൾ ഒറ്റപ്പെടുത്താൻ ആസ്തിയിൽ ക്ലിക്ക് ചെയ്യുക',
    'Weighted across assets': 'ആസ്തികളിലുടനീളം തൂക്കിച്ചത്',
    'Active filters': 'സജീവ ഫിൽട്ടറുകൾ',
    'Filter by severity': 'തീവ്രത അനുസരിച്ച് ഫിൽട്ടർ ചെയ്യുക',
    'Filter by asset': 'ആസ്തി അനുസരിച്ച് ഫിൽട്ടർ ചെയ്യുക',
    'Filter by source': 'സ്രോതസ്സ് അനുസരിച്ച് ഫിൽട്ടർ ചെയ്യുക',
    'Filter by MITRE tactic': 'MITRE തന്ത്രം അനുസരിച്ച് ഫിൽട്ടർ ചെയ്യുക',
    'Clear All': 'എല്ലാം മായ്ക്കുക',
    'Clear Technique': 'സാങ്കേതികവിദ്യ മായ്ക്കുക',
    'Severity: All': 'തീവ്രത: എല്ലാം',
    'Source: All': 'സ്രോതസ്സ്: എല്ലാം',
    'Tactic: All': 'തന്ത്രം: എല്ലാം',
    'Asset: All': 'ആസ്തി: എല്ലാം',
    'All Sources': 'എല്ലാ സ്രോതസ്സുകളും',
    'All Assets': 'എല്ലാ ആസ്തികളും',
    'All Severities': 'എല്ലാ തീവ്രതകളും',
    'All Tactics': 'എല്ലാ തന്ത്രങ്ങളും',
    '(All Techniques)': '(എല്ലാ സാങ്കേതികവിദ്യകളും)',
    'Apply Filters': 'ഫിൽട്ടറുകൾ പ്രയോഗിക്കുക',
    'Filter Telemetry': 'ടെലിമെട്രി ഫിൽട്ടർ ചെയ്യുക',
    'Search incidents, IPs, CVEs, tactics...': 'സംഭവങ്ങൾ, IP-കൾ, CVE-കൾ, തന്ത്രങ്ങൾ തിരയുക...',
    'Global search or natural language query': 'ആഗോള തിരയൽ അല്ലെങ്കിൽ സ്വാഭാവിക ഭാഷാ ക്വറി',
    'NL Query': 'NL ക്വറി',
    'NL Query Interpretation:': 'NL ക്വറി വ്യാഖ്യാനം:',
    'Try: failed logins from new countries in the last 24h':
      'ശ്രമിക്കുക: കഴിഞ്ഞ 24 മണിക്കൂറിനുള്ളിൽ പുതിയ രാജ്യങ്ങളിൽ നിന്നുള്ള പരാജയപ്പെട്ട ലോഗിനുകൾ',
    'Time range': 'സമയ പരിധി',
    'Last 1h': 'കഴിഞ്ഞ 1 മണിക്കൂർ',
    'Last 24h': 'കഴിഞ്ഞ 24 മണിക്കൂർ',
    'Last 7d': 'കഴിഞ്ഞ 7 ദിവസം',
    'Last 30d': 'കഴിഞ്ഞ 30 ദിവസം',
    'Calm Mode': 'ശാന്ത മോഡ്',
    'Calm: ON': 'ശാന്തം: ON',
    '(Calm OFF)': '(ശാന്തം OFF)',
    'Role: Analyst': 'റോൾ: അനലിസ്റ്റ്',
    'Role: Executive': 'റോൾ: എക്സിക്യൂട്ടീവ്',
    'Role: SOC Manager': 'റോൾ: SOC മാനേജർ',
    'Executive': 'എക്സിക്യൂട്ടീവ്',
    'Switch user role': 'ഉപയോക്തൃ റോൾ മാറ്റുക',
    'Open guided tour and help': 'ഗൈഡഡ് ടൂറും സഹായവും തുറക്കുക',
    'Refresh data': 'ഡാറ്റ പുതുക്കുക',
    'Data refreshed': 'ഡാറ്റ പുതുക്കി',
    'API request failed': 'API അഭ്യർത്ഥന പരാജയപ്പെട്ടു',
    'Failed to load data sources': 'ഡാറ്റാ സ്രോതസ്സുകൾ ലോഡ് ചെയ്യാനായില്ല',
    'Unable to load Data Sources.': 'ഡാറ്റാ സ്രോതസ്സുകൾ ലോഡ് ചെയ്യാനായില്ല.',
    'Unable to load SOC Overview telemetry.': 'SOC അവലോകന ടെലിമെട്രി ലോഡ് ചെയ്യാനായില്ല.',
    'Retry': 'വീണ്ടും ശ്രമിക്കുക',
    'Loading data...': 'ഡാറ്റ ലോഡ് ചെയ്യുന്നു...',
    'Security Data Aggregation & Pipeline Health (Module 1)': 'സുരക്ഷാ ഡാറ്റാ സമാഹരണവും പൈപ്പ്ലൈൻ ആരോഗ്യവും (മോഡ്യൂൾ 1)',
    'End-to-End Telemetry Ingestion Pipeline': 'എൻഡ്-ടു-എൻഡ് ടെലിമെട്രി ഇൻജെഷൻ പൈപ്പ്ലൈൻ',
    'Live Telemetry Pipeline': 'തത്സമയ ടെലിമെട്രി പൈപ്പ്ലൈൻ',
    'Live Telemetry Stream': 'തത്സമയ ടെലിമെട്രി സ്ട്രീം',
    'Real-Time Raw Ingestion Stream': 'തത്സമയ അസംസ്കൃത ഇൻജെഷൻ സ്ട്രീം',
    'Real-Time Threat Ingestion Feed': 'തത്സമയ ഭീഷണി ഇൻജെഷൻ ഫീഡ്',
    '● Debounced Live Feed': '● ഡീബൗൺസ്ഡ് ലൈവ് ഫീഡ്',
    'Ingestion throughput:': 'ഇൻജെഷൻ ത്രൂപുട്ട്:',
    'feeds healthy': 'ഫീഡുകൾ ആരോഗ്യകരം',
    'Overall': 'മൊത്തം',
    'mapping:': 'മാപ്പിംഗ്:',
    'Data Classification': 'ഡാറ്റാ വർഗ്ഗീകരണം',
    'Infrastructure Type': 'ഇൻഫ്രാസ്ട്രക്ചർ തരം',
    'Vulnerability Exposure': 'വൾനറബിലിറ്റി എക്സ്പോഷർ',
    'Vuln Exposure': 'വൾൻ എക്സ്പോഷർ',
    'Containment Status': 'കണ്ടെയ്ൻമെന്റ് നില',
    'Patch Status': 'പാച്ച് നില',
    'Crown-Jewel Asset': 'കിരീടാഭരണ ആസ്തി',
    'Associated CVE:': 'ബന്ധപ്പെട്ട CVE:',
    'Telemetry Stream Rate': 'ടെലിമെട്രി സ്ട്രീം നിരക്ക്',
    'Events normalized per second': 'സെക്കൻഡിൽ നോർമലൈസ് ചെയ്ത ഇവന്റുകൾ',
    'Active Exploit': 'സജീവ ചൂഷണം',
    'Known Exploited Vulnerabilities': 'അറിയപ്പെടുന്ന ചൂഷിത വൾനറബിലിറ്റികൾ',
    'High-Value & Crown-Jewel Asset Risk Catalog': 'ഉയർന്ന മൂല്യവും കിരീടാഭരണ ആസ്തികളുടെ അപകട കാറ്റലോഗും',
    'Exposure Status': 'എക്സ്പോഷർ നില',
    'Asset Criticality': 'ആസ്തി നിർണായകത',
    'Asset': 'ആസ്തി',
    'Assets': 'ആസ്തികൾ',
    'Affected Assets': 'ബാധിത ആസ്തികൾ',
    'Affected Asset': 'ബാധിത ആസ്തി',
    'Asset Name': 'ആസ്തിയുടെ പേര്',
    'Asset Tier': 'ആസ്തി ടിയർ',
    'Asset & Source': 'ആസ്തിയും സ്രോതസ്സും',
    'Source': 'സ്രോതസ്സ്',
    'Origin': 'ഉത്ഭവം',
    'Target': 'ലക്ഷ്യം',
    'Status:': 'നില:',
    'Severity': 'തീവ്രത',
    'Category': 'വിഭാഗം',
    'Count': 'എണ്ണം',
    'Volume': 'വോളിയം',
    'Confidence': 'വിശ്വാസ്യത',
    'Window': 'ജാലകം',
    'Rate:': 'നിരക്ക്:',
    'Latency:': 'ലേറ്റൻസി:',
    'Type:': 'തരം:',
    'Event': 'ഇവന്റ്',
    'Event ID': 'ഇവന്റ് ID',
    'Event Type': 'ഇവന്റ് തരം',
    'Signature / TTP': 'സിഗ്നേച്ചർ / TTP',
    'TTP': 'TTP',
    'Technique': 'സാങ്കേതികവിദ്യ',
    'Techniques': 'സാങ്കേതികവിദ്യകൾ',
    'MITRE Tactic': 'MITRE തന്ത്രം',
    'MITRE ATT&CK Mapping': 'MITRE ATT&CK മാപ്പിംഗ്',
    'MITRE ATT&CK Tactics and Techniques heatmap': 'MITRE ATT&CK തന്ത്രങ്ങളുടെയും സാങ്കേതികവിദ്യകളുടെയും ഹീറ്റ്മാപ്പ്',
    'MITRE ATT&CK': 'MITRE ATT&CK',
    'Click any': 'ഏതെങ്കിലും ക്ലിക്ക് ചെയ്യുക',
    'technique below to filter related events and drill into detections.':
      'ബന്ധപ്പെട്ട ഇവന്റുകൾ ഫിൽട്ടർ ചെയ്യാനും കണ്ടെത്തലുകളിലേക്ക് ഡ്രിൽ ചെയ്യാനും താഴെയുള്ള സാങ്കേതികവിദ്യ.',
    'Inspect': 'പരിശോധിക്കുക',
    'in Detections ➔': 'കണ്ടെത്തലുകളിൽ ➔',
    'MITRE ATT&CK Coverage': 'MITRE ATT&CK കവറേജ്',
    'Tactics': 'തന്ത്രങ്ങൾ',
    'Techniques': 'സാങ്കേതികവിദ്യകൾ',
    'Data Sources & Intel': 'ഡാറ്റാ സ്രോതസ്സുകളും ഇന്റലിനും',
    'ML Threat Detections & Anomaly Analysis (Module 2)': 'ML ഭീഷണി കണ്ടെത്തലും അപാകത വിശകലനവും (മോഡ്യൂൾ 2)',
    'AI Detection & Anomalies': 'AI കണ്ടെത്തലും അപാകതകളും',
    'ML Confidence': 'ML വിശ്വാസ്യത',
    'Why flagged?': 'എന്തിന് ഫ്ലാഗ് ചെയ്തു?',
    'Why flagged:': 'എന്തിന് ഫ്ലാഗ് ചെയ്തു:',
    'Hide Reasons': 'കാരണങ്ങൾ മറയ്ക്കുക',
    'Show Reasons': 'കാരണങ്ങൾ കാണിക്കുക',
    'Hide Details': 'വിശദാംശങ്ങൾ മറയ്ക്കുക',
    'Inspect Raw Log': 'അസംസ്കൃത ലോഗ് പരിശോധിക്കുക',
    'Raw Log': 'അസംസ്കൃത ലോഗ്',
    'Raw event log inspection': 'അസംസ്കൃത ഇവന്റ് ലോഗ് പരിശോധന',
    'Raw Ingested Payload': 'അസംസ്കൃത ഇൻജസ്റ്റ് ചെയ്ത പേലോഡ്',
    'Normalized & Enriched ECS Schema': 'നോർമലൈസ് ചെയ്തതും സമ്പുഷ്ടമാക്കിയതുമായ ECS സ്കീമ',
    'Enriched Telemetry:': 'സമ്പുഷ്ടമാക്കിയ ടെലിമെട്രി:',
    'Detection Model:': 'കണ്ടെത്തൽ മോഡൽ:',
    'Explainable AI (XAI): Model Decision Breakdown': 'വിശദീകരിക്കാവുന്ന AI (XAI): മോഡൽ തീരുമാന വിശകലനം',
    'Explainable AI (XAI): Top Contributing Decision Features': 'വിശദീകരിക്കാവുന്ന AI (XAI): പ്രധാന സംഭാവന നൽകുന്ന തീരുമാന സവിശേഷതകൾ',
    'Why flagged?': 'എന്തിന് ഫ്ലാഗ് ചെയ്തു?',
    'Suggest Next Steps': 'അടുത്ത ഘട്ടങ്ങൾ നിർദ്ദേശിക്കുക',
    'Detected Events': 'കണ്ടെത്തിയ ഇവന്റുകൾ',
    'Recent AI Detections': 'സമീപകാല AI കണ്ടെത്തലുകൾ',
    'No detections match the active filter criteria. Clear or adjust a filter chip above to expand results.':
      'സജീവ ഫിൽട്ടർ മാനദണ്ഡങ്ങളുമായി പൊരുത്തപ്പെടുന്ന കണ്ടെത്തലുകളില്ല. ഫലങ്ങൾ വികസിപ്പിക്കാൻ മുകളിലുള്ള ഫിൽട്ടർ ചിപ്പ് മായ്ക്കുക അല്ലെങ്കിൽ ക്രമീകരിക്കുക.',
    'Load More Detections': 'കൂടുതൽ കണ്ടെത്തലുകൾ ലോഡ് ചെയ്യുക',
    'remaining': 'ബാക്കിയുള്ളവ',
    'Risk Prioritization Queue (Module 3)': 'റിസ്ക് മുൻഗണനാ ക്യൂ (മോഡ്യൂൾ 3)',
    'Risk Prioritization Queue': 'റിസ്ക് മുൻഗണനാ ക്യൂ',
    'Prioritized Incident Investigation Queue (SOAR Kanban)': 'മുൻഗണനാ സംഭവ അന്വേഷണ ക്യൂ (SOAR കാൻബാൻ)',
    'Drill into prioritized queue': 'മുൻഗണനാ ക്യൂവിലേക്ക് ഡ്രിൽ ചെയ്യുക',
    'Open Top-Priority Incident ➔': 'ഏറ്റവും മുൻഗണനയുള്ള സംഭവം തുറക്കുക ➔',
    'Investigate Detail ➔': 'വിശദാംശം അന്വേഷിക്കുക ➔',
    'Next Step ➔': 'അടുത്ത ഘട്ടം ➔',
    'Filtered Detections by Severity': 'തീവ്രത അനുസരിച്ച് ഫിൽട്ടർ ചെയ്ത കണ്ടെത്തലുകൾ',
    'Filtered detections severity breakdown': 'ഫിൽട്ടർ ചെയ്ത കണ്ടെത്തലുകളുടെ തീവ്രത വിഭജനം',
    'No incidents match the current filters.': 'നിലവിലെ ഫിൽട്ടറുകളുമായി പൊരുത്തപ്പെടുന്ന സംഭവങ്ങളില്ല.',
    'Incident ID': 'സംഭവ ID',
    'Open Incidents': 'തുറന്ന സംഭവങ്ങൾ',
    'Risk Score': 'റിസ്ക് സ്കോർ',
    'Detection Model:': 'കണ്ടെത്തൽ മോഡൽ:',
    'Recommended Containment Playbook': 'ശുപാർശ ചെയ്ത കണ്ടെയ്ൻമെന്റ് പ്ലേബുക്ക്',
    'Recommended AI Containment Actions': 'ശുപാർശ ചെയ്ത AI കണ്ടെയ്ൻമെന്റ് നടപടികൾ',
    'Recommended Mitigation:': 'ശുപാർശ ചെയ്ത ലഘൂകരണം:',
    'Remediation Advice:': 'പരിഹാര ഉപദേശം:',
    'Remediation Advice': 'പരിഹാര ഉപദേശം',
    'Contain Host': 'ഹോസ്റ്റ് കണ്ടെയ്ൻ ചെയ്യുക',
    'Containment Status': 'കണ്ടെയ്ൻമെന്റ് നില',
    'Isolate Host from Network': 'നെറ്റ്‌വർക്കിൽ നിന്ന് ഹോസ്റ്റ് ഒറ്റപ്പെടുത്തുക',
    'Escalate IR': 'IR ഉയർത്തുക',
    'Schedule Patch': 'പാച്ച് ഷെഡ്യൂൾ ചെയ്യുക',
    'Draft Executive Report': 'എക്സിക്യൂട്ടീവ് റിപ്പോർട്ട് ഡ്രാഫ്റ്റ് ചെയ്യുക',
    'Add Note': 'കുറിപ്പ് ചേർക്കുക',
    'Add analyst note': 'അനലിസ്റ്റ് കുറിപ്പ് ചേർക്കുക',
    'Analyst Investigation Notes': 'അനലിസ്റ്റ് അന്വേഷണ കുറിപ്പുകൾ',
    'No analyst notes logged yet.': 'ഇതുവരെ അനലിസ്റ്റ് കുറിപ്പുകളൊന്നും രേഖപ്പെടുത്തിയിട്ടില്ല.',
    'Document triage findings or containment verification...': 'ട്രയാജ് കണ്ടെത്തലുകളോ കണ്ടെയ്ൻമെന്റ് പരിശോധനയോ രേഖപ്പെടുത്തുക...',
    'Send': 'അയയ്ക്കുക',
    'Saving...': 'സേവ് ചെയ്യുന്നു...',
    'Saved': 'സേവ് ചെയ്തു',
    'No exploited CVEs linked to this incident.': 'ഈ സംഭവവുമായി ബന്ധിപ്പിച്ച ചൂഷിത CVE-കളൊന്നുമില്ല.',
    'Linked CVEs': 'ബന്ധിപ്പിച്ച CVE-കൾ',
    'Attack Timeline': 'ആക്രമണ സമയരേഖ',
    'Unusual Login Timeline:': 'അസാധാരണ ലോഗിൻ സമയരേഖ:',
    'Attack Indicators:': 'ആക്രമണ സൂചകങ്ങൾ:',
    'Kill Chain Progression Timeline': 'കിൽ ചെയിൻ പുരോഗതി സമയരേഖ',
    'Forensic Entity Mapping': 'ഫോറൻസിക് എന്റിറ്റി മാപ്പിംഗ്',
    'View Scenario Graph': 'സീനാരിയോ ഗ്രാഫ് കാണുക',
    'View compliance breakdown': 'അനുസരണ വിഭജനം കാണുക',
    'Inspect Raw Log': 'അസംസ്കൃത ലോഗ് പരിശോധിക്കുക',
    'Executive Security Briefing & Compliance Reports (Module 4)':
      'എക്സിക്യൂട്ടീവ് സുരക്ഷാ ബ്രീഫിംഗും അനുസരണ റിപ്പോർട്ടുകളും (മോഡ്യൂൾ 4)',
    'Executive Summary Briefing': 'എക്സിക്യൂട്ടീവ് സംഗ്രഹ ബ്രീഫിംഗ്',
    'AI-Synthesized Security Operations Briefing (Shift Summary)':
      'AI-സംശ്ലേഷിത സുരക്ഷാ ഓപ്പറേഷൻസ് ബ്രീഫിംഗ് (ഷിഫ്റ്റ് സംഗ്രഹം)',
    'Regenerate AI Summary': 'AI സംഗ്രഹം വീണ്ടും സൃഷ്ടിക്കുക',
    'Generating executive summary...': 'എക്സിക്യൂട്ടീവ് സംഗ്രഹം സൃഷ്ടിക്കുന്നു...',
    'Generating...': 'സൃഷ്ടിക്കുന്നു...',
    'Generate Executive Summary': 'എക്സിക്യൂട്ടീവ് സംഗ്രഹം സൃഷ്ടിക്കുക',
    'Executive Summary': 'എക്സിക്യൂട്ടീവ് സംഗ്രഹം',
    'Download Audit PDF': 'ഓഡിറ്റ് PDF ഡൗൺലോഡ് ചെയ്യുക',
    'Export Forensic CSV': 'ഫോറൻസിക് CSV എക്സ്പോർട്ട് ചെയ്യുക',
    'Print / Save PDF View': 'പ്രിന്റ് / PDF കാഴ്ച സേവ് ചെയ്യുക',
    'Synthesized by SentinelAI': 'SentinelAI സംശ്ലേഷിപ്പിച്ചത്',
    'Cybersecurity Compliance Framework Alignment': 'സൈബർസുരക്ഷാ അനുസരണ ഫ്രെയിംവർക്ക് വിന്യാസം',
    'NIST Cybersecurity Framework (CSF 2.0)': 'NIST സൈബർസുരക്ഷാ ഫ്രെയിംവർക്ക് (CSF 2.0)',
    'ISO/IEC 27001:2022 Security Controls': 'ISO/IEC 27001:2022 സുരക്ഷാ നിയന്ത്രണങ്ങൾ',
    'CIS Critical Security Controls v8': 'CIS ക്രിട്ടിക്കൽ സെക്യൂരിറ്റി കൺട്രോൾസ് v8',
    'Identify, Protect, Detect, Respond, Recover': 'തിരിച്ചറിയുക, സംരക്ഷിക്കുക, കണ്ടെത്തുക, പ്രതികരിക്കുക, വീണ്ടെടുക്കുക',
    'Inventory, Access Control, Vulnerability Mgmt': 'ഇൻവെന്ററി, ആക്സസ് കൺട്രോൾ, വൾനറബിലിറ്റി മാനേജ്മെന്റ്',
    'Annex A Controls & Cryptographic Integrity': 'അനുബന്ധം A നിയന്ത്രണങ്ങളും ക്രിപ്റ്റോഗ്രാഫിക് സമഗ്രതയും',
    'Shift Incident Audit Log & Resolution Ledger': 'ഷിഫ്റ്റ് സംഭവ ഓഡിറ്റ് ലോഗും പരിഹാര ലെഡ്ജറും',
    'Printable evidentiary record for compliance archives': 'അനുസരണ ആർക്കൈവുകൾക്കുള്ള പ്രിന്റ് ചെയ്യാവുന്ന തെളിവ് രേഖ',
    'Global Threat Origin & Trajectory Map': 'ആഗോള ഭീഷണി ഉത്ഭവവും പഥ മാപ്പും',
    'Global Threat Origin Trajectories (3D WebGL)': 'ആഗോള ഭീഷണി ഉത്ഭവ പഥങ്ങൾ (3D WebGL)',
    'Attack arcs colored by severity. Toggle between interactive 3D Globe and lightweight 2D Map (auto-2D in Calm Mode).':
      'തീവ്രത അനുസരിച്ച് നിറമുള്ള ആക്രമണ ആർക്കുകൾ. ഇന്ററാക്ടീവ് 3D ഗ്ലോബിനും ലഘു 2D മാപ്പിനുമിടയിൽ മാറുക (ശാന്ത മോഡിൽ സ്വയം 2D).',
    '3D threat trajectories globe': '3D ഭീഷണി പഥ ഗ്ലോബ്',
    '2D global threat arc map': '2D ആഗോള ഭീഷണി ആർക്ക് മാപ്പ്',
    'Trajectory Detail': 'പഥ വിശദാംശം',
    'Select incident': 'സംഭവം തിരഞ്ഞെടുക്കുക',
    'SentinelAI — Analyst Dashboard Application': 'SentinelAI — അനലിസ്റ്റ് ഡാഷ്ബോർഡ് ആപ്ലിക്കേഷൻ',
    'SentinelAI Guided Tour': 'SentinelAI ഗൈഡഡ് ടൂർ',
    'Skip Tour': 'ടൂർ ഒഴിവാക്കുക',
    'Finish Tour ✓': 'ടൂർ പൂർത്തിയാക്കുക ✓',
    'Previous': 'മുൻപത്തെ',
    'Next': 'അടുത്തത്',
    'Next ➔': 'അടുത്തത് ➔',
    'Done': 'പൂർത്തിയായി',
    'Step': 'ഘട്ടം',
    'of': 'ൽ',
    'Close Tour': 'ടൂർ അടയ്ക്കുക',
    'SentinelAI Copilot Online': 'SentinelAI കോപൺ ഓൺലൈൻ',
    '🤖 SentinelAI Copilot': '🤖 SentinelAI കോപൺ',
    'AI Copilot': 'AI കോപൺ',
    'Ask AI Copilot': 'AI കോപൺ-നോട് ചോദിക്കുക',
    'Ask Copilot about this incident...': 'ഈ സംഭവത്തെക്കുറിച്ച് കോപൺ-നോട് ചോദിക്കുക...',
    'Close AI Copilot': 'AI കോപൺ അടയ്ക്കുക',
    'Hide Copilot': 'കോപൺ മറയ്ക്കുക',
    'Show Copilot': 'കോപൺ കാണിക്കുക',
    'Analyst Question': 'അനലിസ്റ്റ് ചോദ്യം',
    'AI Response': 'AI പ്രതികരണം',
    'Query': 'ക്വറി',
    'Welcome': 'സ്വാഗതം',
    'How can I help you investigate today?': 'ഇന്ന് അന്വേഷിക്കാൻ ഞാൻ എങ്ങനെ സഹായിക്കാം?',
    'Clear conversation': 'സംഭാഷണം മായ്ക്കുക',
    'Glossary': 'പദാവലി',
    'MITRE ATT&CK: Standardized knowledge base of adversary tactics and techniques.':
      'MITRE ATT&CK: എതിരാളികളുടെ തന്ത്രങ്ങളുടെയും സാങ്കേതികവിദ്യകളുടെയും മാനദണ്ഡവൽക്കരിച്ച വിജ്ഞാന കേന്ദ്രം.',
    'Common Vulnerabilities and Exposures: Public identifier for known security flaws.':
      'കോമൺ വൾനറബിലിറ്റീസ് ആൻഡ് എക്സ്പോഷേഴ്സ്: അറിയപ്പെടുന്ന സുരക്ഷാ വീഴ്ചകൾക്കുള്ള പൊതു ഐഡന്റിഫায়ർ.',
    'Tactics, Techniques, and Procedures: Behavioral patterns used by threat actors.':
      'ടാക്ടിക്സ്, ടെക്നിക്സ്, ആൻഡ് പ്രൊസീജ്യേഴ്സ്: ഭീഷണി അഭിനേതാക്കൾ ഉപയോഗിക്കുന്ന പെരുമാറ്റ മാതൃകകൾ.',
    'Mean Time to Detect: Average minutes between initial compromise indicator and alert.':
      'കണ്ടെത്താനുള്ള ശരാശരി സമയം: പ്രാരംഭ വിട്ടുവീഴ്ച സൂചകത്തിനും മുന്നറിയിപ്പിനുമിടയിലുള്ള ശരാശരി മിനിറ്റുകൾ.',
    'Mean Time to Respond: Average minutes from alert detection to verified containment.':
      'പ്രതികരിക്കാനുള്ള ശരാശരി സമയം: മുന്നറിയിപ്പ് കണ്ടെത്തൽ മുതൽ പരിശോധിച്ച കണ്ടെയ്ൻമെന്റ് വരെയുള്ള ശരാശരി മിനിറ്റുകൾ.',
    'ML Confidence Score with ± uncertainty margin from Random Forest & Isolation Forest.':
      'Random Forest & Isolation Forest-ൽ നിന്നുള്ള ± അനിശ്ചിതത്വ മാർജിനോടുകൂടിയ ML വിശ്വാസ്യത സ്കോർ.',
    'Mean Time to Detect:': 'കണ്ടെത്താനുള്ള ശരാശരി സമയം:',
    'Mean Time to Respond:': 'പ്രതികരിക്കാനുള്ള ശരാശരി സമയം:',
    'Mean time to detect': 'കണ്ടെത്താനുള്ള ശരാശരി സമയം',
    'Mean time to respond': 'പ്രതികരിക്കാനുള്ള ശരാശരി സമയം',
    'Mean Time to Detect': 'കണ്ടെത്താനുള്ള ശരാശരി സമയം',
    'Mean Time to Respond': 'പ്രതികരിക്കാനുള്ള ശരാശരി സമയം',
    'Built for your role': 'നിങ്ങളുടെ റോളിനായി നിർമ്മിച്ചത്',
    'Mapped to MITRE ATT&CK.': 'MITRE ATT&CK-ലേക്ക് മാപ്പ് ചെയ്തു.',
    'MITRE ATT&CK tactics mapped live': 'തത്സമയം മാപ്പ് ചെയ്ത MITRE ATT&CK തന്ത്രങ്ങൾ',
    'Splunk Enterprise SIEM': 'Splunk എന്റർപ്രൈസ് SIEM',
    'Splunk SIEM': 'Splunk SIEM',
    'CrowdStrike EDR': 'CrowdStrike EDR',
    'CrowdStrike Falcon EDR': 'CrowdStrike Falcon EDR',
    'Okta Identity': 'Okta ഐഡന്റിറ്റി',
    'Okta Workforce Identity': 'Okta വർക്ക്ഫോഴ്സ് ഐഡന്റിറ്റി',
    'Palo Alto NGFW': 'Palo Alto NGFW',
    'MTTD': 'MTTD',
    'MTTR': 'MTTR',
    'CVE': 'CVE',
    'TTP': 'TTP',
    'Show Accessible Data Table': 'ആക്സസിബിൾ ഡാറ്റ ടേബിൾ കാണിക്കുക',
    'Show Chart View': 'ചാർട്ട് കാഴ്ച കാണിക്കുക',
    'Dismiss': 'ഒഴിവാക്കുക',
    'Escalate': 'ഉയർത്തുക',
    'Execute': 'നടപ്പാക്കുക',
    'Contain': 'കണ്ടെയ്ൻ ചെയ്യുക',
    'Inspect': 'പരിശോധിക്കുക',
    'Explainability': 'വിശദീകരണക്ഷമത',
    'Confidence ± Range': 'വിശ്വാസ്യത ± പരിധി',
    'Attack scenario correlation graph': 'ആക്രമണ സീനാരിയോ കോറിലേഷൻ ഗ്രാഫ്',
    'Multi-source entity relationships linking external IPs, CVEs, user accounts, and internal assets.':
      'എക്സ്റ്റേണൽ IP-കൾ, CVE-കൾ, ഉപയോക്തൃ അക്കൗണ്ടുകൾ, ആന്തരിക ആസ്തികൾ എന്നിവ ബന്ധിപ്പിക്കുന്ന മൾട്ടി-സ്രോതസ്സ് എന്റിറ്റി ബന്ധങ്ങൾ.',
    'Attack Timeline': 'ആക്രമണ സമയരേഖ',
    '1/5 · Natural-Language Query Bar': '1/5 · സ്വാഭാവിക ഭാഷാ ക്വറി ബാർ',
    '2/5 · Role Switcher & Clickable Drill-Downs': '2/5 · റോൾ സ്വിച്ചറും ക്ലിക്ക് ചെയ്യാവുന്ന ഡ്രിൽ-ഡൗണുകളും',
    '3/5 · ML Explainability ("Why flagged?")': '3/5 · ML വിശദീകരണക്ഷമത ("എന്തിന് ഫ്ലാഗ് ചെയ്തു?")',
    '4/5 · Risk Formula & Playbook Execution': '4/5 · റിസ്ക് ഫോർമുലയും പ്ലേബുക്ക് പ്രവർത്തനവും',
    '5/5 · Calm Mode & AI Copilot': '5/5 · ശാന്ത മോഡും AI കോപണും',
    'Type plain English in the top search bar—like "failed logins from new countries in the last 24h"—and SentinelAI turns it into visible, editable filter chips.':
      'മുകളിലുള്ള തിരയൽ ബാറിൽ സാധാരണ ഇംഗ്ലീഷിൽ ടൈപ്പ് ചെയ്യുക—ഉദാ. "failed logins from new countries in the last 24h"—SentinelAI അതിനെ ദൃശ്യവും എഡിറ്റ് ചെയ്യാവുന്നതുമായ ഫിൽട്ടർ ചിപ്പുകളാക്കി മാറ്റുന്നു.',
    'Switch between Analyst, SOC Manager, and Executive views anytime. Every KPI card, chart bar, and asset drills straight down to matching events and raw logs.':
      'എപ്പോൾ വേണമെങ്കിലും അനലിസ്റ്റ്, SOC മാനേജർ, എക്സിക്യൂട്ടീവ് കാഴ്ചകൾക്കിടയിൽ മാറുക. എല്ലാ KPI കാർഡും, ചാർട്ട് ബാറും, ആസ്തിയും പൊരുത്തപ്പെടുന്ന ഇവന്റുകളിലേക്കും അസംസ്കൃത ലോഗുകളിലേക്കും നേരിട്ട് ഡ്രിൽ ചെയ്യുന്നു.',
    'Every ML detection shows its confidence score with ± range and a "Why flagged?" breakdown explaining the Isolation Forest & rule evidence in plain language.':
      'എല്ലാ ML കണ്ടെത്തലും ± പരിധിയോടുകൂടിയ വിശ്വാസ്യത സ്കോറും, Isolation Forest & നിയമ തെളിവുകൾ ലളിത ഭാഷയിൽ വിശദീകരിക്കുന്ന "എന്തിന് ഫ്ലാഗ് ചെയ്തു?" വിഭജനവും കാണിക്കുന്നു.',
    'Risk Prioritization ranks incidents transparently using Threat Severity × Asset Criticality × Vulnerability Exposure, with 1-click containment actions.':
      'ത്രെറ്റ് സീവെറിറ്റി × ആസ്തി നിർണായകത × വൾനറബിലിറ്റി എക്സ്പോഷർ ഉപയോഗിച്ച് റിസ്ക് മുൻഗണന സംഭവങ്ങളെ സുതാര്യമായി റാങ്ക് ചെയ്യുന്നു, ഒറ്റ ക്ലിക്ക് കണ്ടെയ്ൻമെന്റ് നടപടികളോടെ.',
    'Toggle Calm Mode to disable all 3D and motion effects, or open the right AI Copilot to summarize incidents and draft executive reports.':
      'എല്ലാ 3D, ചലന ഇഫക്റ്റുകളും പ്രവർത്തനരഹിതമാക്കാൻ ശാന്ത മോഡ് മാറ്റുക, അല്ലെങ്കിൽ സംഭവങ്ങൾ സംഗ്രഹിക്കാനും എക്സിക്യൂട്ടീവ് റിപ്പോർട്ടുകൾ ഡ്രാഫ്റ്റ് ചെയ്യാനും വലതുവശത്തുള്ള AI കോപൺ തുറക്കുക.',
    'Analyst': 'അനലിസ്റ്റ്',
    'SOC Analyst': 'SOC അനലിസ്റ്റ്',
    'Executive': 'എക്സിക്യൂട്ടീവ്',
    'Incident': 'സംഭവം',
    'Incidents': 'സംഭവങ്ങൾ',
    'Alerts': 'മുന്നറിയിപ്പുകൾ',
    'Actions': 'നടപടികൾ',
    'Filters': 'ഫിൽട്ടറുകൾ',
    'Reset': 'റീസെറ്റ്',
    'Refresh': 'പുതുക്കുക',
    'Export': 'എക്സ്പോർട്ട്',
    'Download': 'ഡൗൺലോഡ്',
    'View Details': 'വിശദാംശങ്ങൾ കാണുക',
    'Timeline': 'സമയരേഖ',
    'Assets': 'ആസ്തികൾ',
    'Events': 'ഇവന്റുകൾ',
    'Overview of': 'അവലോകനം',
    'Total': 'ആകെ',
    'High Risk': 'ഉയർന്ന അപകടസാധ്യത',
    'Medium Risk': 'ഇടത്തരം അപകടസാധ്യത',
    'Low Risk': 'കുറഞ്ഞ അപകടസാധ്യത',
    'Critical Risk': 'ഗുരുതര അപകടസാധ്യത',
    'In Progress': 'പുരോഗതിയിൽ',
    'Open': 'തുറന്നത്',
    'Enterprise AI-Powered Security Operations Center (SOC) Command Platform':
      'എന്റർപ്രൈസ് AI-ശക്തിയുള്ള സെക്യൂരിറ്റി ഓപ്പറേഷൻസ് സെന്റർ (SOC) കമാൻഡ് പ്ലാറ്റ്ഫോം',
    'See threats before they see you. SentinelAI unites security telemetry, Isolation Forest anomaly detection, and risk-ranked response for enterprise SOC teams.':
      'നിങ്ങളെ കാണുന്നതിന് മുമ്പ് ഭീഷണികളെ കാണുക. എന്റർപ്രൈസ് SOC ടീമുകൾക്കായി സുരക്ഷാ ടെലിമെട്രി, Isolation Forest അപാകത കണ്ടെത്തൽ, റിസ്ക് റാങ്ക് ചെയ്ത പ്രതികരണം എന്നിവ SentinelAI ഏകീകരിക്കുന്നു.',
    'SentinelAI Enterprise SOC Analyst Dashboard: Telemetry, MITRE ATT&CK, ML Detections, Risk Prioritization, and Executive Reporting.':
      'SentinelAI എന്റർപ്രൈസ് SOC അനലിസ്റ്റ് ഡാഷ്ബോർഡ്: ടെലിമെട്രി, MITRE ATT&CK, ML കണ്ടെത്തലുകൾ, റിസ്ക് മുൻഗണന, എക്സിക്യൂട്ടീവ് റിപ്പോർട്ടിംഗ്.',
    'See threats before they see you.': 'നിങ്ങളെ കാണുന്നതിന് മുമ്പ് ഭീഷണികളെ കാണുക.',
    'SentinelAI aggregates SIEM, firewall, and EDR telemetry, flags behavioral anomalies with Isolation Forest and Random Forest models, and focuses SOC analysts on the highest-risk threats first.':
      'SIEM, ഫയർവാൾ, EDR ടെലിമെട്രി എന്നിവ SentinelAI സമാഹരിക്കുന്നു, Isolation Forest, Random Forest മോഡലുകൾ ഉപയോഗിച്ച് പെരുമാറ്റ അപാകതകൾ ഫ്ലാഗ് ചെയ്യുന്നു, SOC അനലിസ്റ്റുകളെ ഏറ്റവും ഉയർന്ന അപകടസാധ്യതയുള്ള ഭീഷണികളിൽ ആദ്യം കേന്ദ്രീകരിക്കുന്നു.',
    'ENTERPRISE SOC': 'എന്റർപ്രൈസ് SOC',
    '2D Graph': '2D ഗ്രാഫ്',
    '2D Map': '2D മാപ്പ്',
    '? Tour': '? ടൂർ',
    'Generate shift briefings, export audit PDFs/CSVs, and drill down from any summary metric to raw logs.':
      'ഷിഫ്റ്റ് ബ്രീഫിംഗുകൾ സൃഷ്ടിക്കുക, ഓഡിറ്റ് PDF-കൾ/CSV-കൾ എക്സ്പോർട്ട് ചെയ്യുക, ഏതെങ്കിലും സംഗ്രഹ മെട്രികിൽ നിന്ന് അസംസ്കൃത ലോഗുകളിലേക്ക് ഡ്രിൽ ഡൗൺ ചെയ്യുക.',
    'Isolation Forest outlier scoring + Random Forest classification. Every row includes a plain-language':
      'Isolation Forest അൗട്ട്ലയർ സ്കോറിംഗ് + Random Forest വർഗ്ഗീകരണം. എല്ലാ വരിയിലും ലളിതമായ ഭാഷയിൽ',
    'Transparent scoring ranks crown-jewel threats first:':
      'സുതാര്യമായ സ്കോറിംഗ് കിരീടാഭരണ ഭീഷണികളെ ആദ്യം റാങ്ക് ചെയ്യുന്നു:',
    '🤖 Summarize in Copilot': '🤖 കോപണിൽ സംഗ്രഹിക്കുക',
    'Summarize in Copilot': 'കോപണിൽ സംഗ്രഹിക്കുക',
    '2D Graph / 3D Globe': '2D ഗ്രാഫ് / 3D ഗ്ലോബ്',
    '3D Globe': '3D ഗ്ലോബ്',
    'Active alerts': 'സജീവ മുന്നറിയിപ്പുകൾ',
    'No alerts': 'മുന്നറിയിപ്പുകളില്ല',
    'No data': 'ഡാറ്റയില്ല',
    'Searching...': 'തിരയുന്നു...',
    'Show more': 'കൂടുതൽ കാണിക്കുക',
    'Show less': 'കുറച്ച് കാണിക്കുക',
    'View all': 'എല്ലാം കാണുക',
    'Learn more': 'കൂടുതൽ അറിയുക',
    'Copy': 'പകർത്തുക',
    'Copied': 'പകർത്തി',
    'Select language / ഭാഷ തിരഞ്ഞെടുക്കുക': 'ഭാഷ തിരഞ്ഞെടുക്കുക',
    '· Sign Out': '· സൈൻ ഔട്ട്',
    '☀️ Light': '☀️ ലൈറ്റ്',
    '🌙 Dark': '🌙 ഡാർക്ക്',
    'Filters (': 'ഫിൽട്ടറുകൾ (',
    'Summarize': 'സംഗ്രഹിക്കുക',
    'Select any incident or use the quick actions below to summarize alerts, plan containment steps, or draft a shift briefing.':
      'അലേർട്ടുകൾ സംഗ്രഹിക്കാനും കണ്ടെയ്ൻമെന്റ് ഘട്ടങ്ങൾ ആസൂത്രണം ചെയ്യാനും ഷിഫ്റ്റ് ബ്രീഫിംഗ് ഡ്രാഫ്റ്റ് ചെയ്യാനും ഏതെങ്കിലും സംഭവം തിരഞ്ഞെടുക്കുക അല്ലെങ്കിൽ താഴെയുള്ള ദ്രുത പ്രവർത്തനങ്ങൾ ഉപയോഗിക്കുക.',
  };

  var RAW_HI = {
    "Skip to main content": "मुख्य सामग्री पर जाएँ",
    "Skip to workspace": "वर्कस्पेस पर जाएँ",
    "Close": "बंद करें",
    "Cancel": "रद्द करें",
    "Done": "पूर्ण",
    "Send": "भेजें",
    "Save": "सहेजें",
    "Saving...": "सहेजा जा रहा है...",
    "Loading...": "लोड हो रहा है...",
    "Previous": "पिछला",
    "Next": "अगला",
    "Search": "खोजें",
    "Select language / ഭാഷ തിരഞ്ഞെടുക്കുക": "भाषा चुनें",
    "Language / ഭാഷ": "भाषा",
    "Language": "भाषा",
    "Critical": "गंभीर",
    "High": "उच्च",
    "Medium": "मध्यम",
    "Low": "निम्न",
    "critical": "गंभीर",
    "high": "उच्च",
    "medium": "मध्यम",
    "low": "निम्न",
    "Severity": "गंभीरता",
    "Severity: All": "गंभीरता: सभी",
    "All Severities": "सभी गंभीरताएँ",
    "Open": "खुला",
    "open": "खुला",
    "new": "नया",
    "investigating": "जांच जारी",
    "in_progress": "प्रगति पर",
    "escalated": "एस्केलेटेड",
    "contained": "नियंत्रित",
    "Contained": "नियंत्रित",
    "resolved": "समाधानित",
    "closed": "बंद",
    "Impact": "प्रभाव",
    "Credential Access": "क्रेडेंशियल एक्सेस",
    "Initial Access": "प्रारंभिक एक्सेस",
    "Exfiltration": "डेटा एक्सफ़िल्ट्रेशन",
    "Execution": "निष्पादन",
    "Discovery": "खोज",
    "Persistence": "स्थायित्व",
    "Privilege Escalation": "प्रिविलेज एस्केलेशन",
    "Defense Evasion": "डिफेंस एवेज़न",
    "Lateral Movement": "लेटरल मूवमेंट",
    "Collection": "संग्रह",
    "Command and Control": "कमांड और कंट्रोल",
    "Reconnaissance": "रीकॉनिसेंस",
    "Resource Development": "रिसोर्स डेवलपमेंट",
    "Light Reveals Threats": "प्रकाश खतरों को उजागर करता है",
    "Primary sections": "मुख्य अनुभाग",
    "Aggregation": "डेटा समेकन",
    "AI Detection": "AI डिटेक्शन",
    "Prioritization": "प्राथमिकता",
    "Reporting": "रिपोर्टिंग",
    "Built for Roles": "भूमिकाओं के लिए",
    "Skip animation": "एनिमेशन छोड़ें",
    "Reduce motion": "मोशन कम करें",
    "Motion: Reduced": "मोशन: कम",
    "Launch Dashboard": "डैशबोर्ड खोलें",
    "Launch Dashboard ➔": "डैशबोर्ड खोलें ➔",
    "Opening SentinelAI Console...": "SentinelAI कंसोल खुल रहा है...",
    "01 / LIGHT REVEALS THREATS": "01 / प्रकाश खतरों को उजागर करता है",
    "See threats before": "खतरों को पहले देखें",
    "they see you.": "वे आपको देखें, उससे पहले।",
    "SentinelAI illuminates blind spots across SIEM, firewall, and EDR streams—turning millions of raw logs into explainable, risk-ranked detections in real time.": "SentinelAI, SIEM, फ़ायरवॉल और EDR स्ट्रीम में छिपे अंधे धब्बों को उजागर करता है—और लाखों कच्चे लॉग को वास्तविक समय में व्याख्या योग्य, जोखिम-रैंक वाले डिटेक्शन में बदल देता है।",
    "Watch how it works": "देखें यह कैसे काम करता है",
    "Lamp ignited · Pull cord or click to dim": "लैंप जल गया · कम रोशनी के लिए रस्सी खींचें या क्लिक करें",
    "Lamp dimmed · Pull cord or click to ignite": "लैंप मंद है · जलाने के लिए रस्सी खींचें या क्लिक करें",
    "Pull lamp cord to toggle illumination": "रोशनी बदलने के लिए लैंप की रस्सी खींचें",
    "↓ Pull cord (ON)": "↓ रस्सी खींचें (ON)",
    "↓ Pull cord (OFF)": "↓ रस्सी खींचें (OFF)",
    "SCAN BEAM": "स्कैन बीम",
    "ACTIVE": "सक्रिय",
    "STANDBY": "स्टैंडबाय",
    "3 ACTIVE NODES": "3 सक्रिय नोड",
    "Lamp beam illuminating threat globe": "खतरा ग्लोब को रोशन करती लैंप बीम",
    "Tap illustration to toggle beam · Global threat surface monitored across 8 telemetry feeds.": "बीम बदलने के लिए चित्र पर टैप करें · 8 टेलीमेट्री फ़ीड पर वैश्विक खतरा सतह की निगरानी।",
    "INGESTION STREAM · 6,885 EPS": "इंजेशन स्ट्रीम · 6,885 EPS",
    "Isolation Forest + Random Forest · Online": "Isolation Forest + Random Forest · ऑनलाइन",
    "02 / MODULE 1 · DATA AGGREGATION": "02 / मॉड्यूल 1 · डेटा समेकन",
    "Every signal unified.": "हर सिग्नल एकीकृत।",
    "Mapped to MITRE ATT&CK.": "MITRE ATT&CK पर मैप किया गया।",
    "Raw syslog, Palo Alto firewall traffic, CrowdStrike EDR events, and NVD CVE intelligence flow through a 5-stage pipeline—normalized to ECS and tagged automatically with MITRE tactics.": "रॉ सिसलॉग, Palo Alto फ़ायरवॉल ट्रैफ़िक, CrowdStrike EDR इवेंट और NVD CVE इंटेलिजेंस एक 5-चरणीय पाइपलाइन से गुज़रते हैं—जिसे ECS में सामान्यीकृत किया जाता है और MITRE टैक्टिक्स के साथ स्वतः टैग किया जाता है।",
    "03 / MODULE 2 · AI DETECTION": "03 / मॉड्यूल 2 · AI डिटेक्शन",
    "Spot the 0.1% anomaly": "0.1% असमानता को पहचानें",
    "with explainable confidence.": "व्याख्या योग्य विश्वास के साथ।",
    "Unsupervised Isolation Forest models baseline normal host behavior across your graph. When an account or process deviates, Random Forest classifies the attack vector and explains why.": "अनसुपरवाइज़्ड Isolation Forest मॉडल आपके ग्राफ़ में सामान्य होस्ट व्यवहार का बेसलाइन बनाते हैं। जब कोई अकाउंट या प्रोसेस विचलित होता है, तो Random Forest हमले के वेक्टर को वर्गीकृत करता है और कारण समझाता है।",
    "NODE · FIN-DB-01 (192.168.1.50)": "नोड · FIN-DB-01 (192.168.1.50)",
    "92% CONFIDENCE": "92% विश्वास",
    "Why flagged?": "क्यों फ़्लैग किया गया?",
    "Outbound byte spike (+4.8σ above baseline), shadow copy deletion command, and unverified external C2 socket within a 19-second window.": "बेसलाइन से +4.8σ ऊपर आउटबाउंड बाइट स्पाइक, शैडो कॉपी डिलीशन कमांड, और 19-सेकंड की विंडो में असत्यापित बाहरी C2 सॉकेट।",
    "Model: Isolation Forest + Random Forest (99.1% Acc)": "मॉडल: Isolation Forest + Random Forest (99.1% सटीकता)",
    "04 / MODULE 3 · RISK PRIORITIZATION": "04 / मॉड्यूल 3 · जोखिम प्राथमिकता",
    "One spotlight on": "एक स्पॉटलाइट",
    "the threat that matters most.": "सबसे महत्वपूर्ण खतरे पर।",
    "Alerts aren’t equal. SentinelAI computes transparent multi-factor risk scores so your team neutralizes crown-jewel exposure before chasing low-impact scans.": "सभी अलर्ट समान नहीं होते। SentinelAI पारदर्शी बहु-कारक जोखिम स्कोर की गणना करता है ताकि आपकी टीम कम-प्रभाव वाले स्कैन के पीछे भागने से पहले ही सबसे महत्वपूर्ण एक्सपोज़र को निष्क्रिय कर सके।",
    "Risk = Severity × Asset criticality × Exposure": "जोखिम = गंभीरता × एसेट क्रिटिकैलिटी × एक्सपोज़र",
    "Domain Controller Shadow Copy Deletion": "डोमेन कंट्रोलर शैडो कॉपी डिलीशन",
    "Anomalous DNS Tunneling Beacon": "असामान्य DNS टनलिंग बीकन",
    "Off-Hours VPN Token Reuse": "ऑफ-आवर्स VPN टोकन का पुनः उपयोग",
    "External Port Sweep on DMZ Edge": "DMZ एज पर एक्सटर्नल पोर्ट स्वीप",
    "05 / MODULE 4 · MONITORING & REPORTING": "05 / मॉड्यूल 4 · मॉनिटरिंग और रिपोर्टिंग",
    "From 3D telemetry to decisive command.": "3D टेलीमेट्री से निर्णायक कमांड तक।",
    "Every metric updates continuously inside the SentinelAI SOC Console—ready for rapid SOAR containment and one-click executive compliance exports.": "हर मेट्रिक SentinelAI SOC कंसोल में लगातार अपडेट होता है—तेज़ SOAR कंटेनमेंट और एक-क्लिक एग्ज़ीक्यूटिव अनुपालन एक्सपोर्ट के लिए तैयार।",
    "SENTINELAI SOC CONSOLE · LIVE TELEMETRY SNAPSHOT": "SENTINELAI SOC कंसोल · लाइव टेलीमेट्री स्नैपशॉट",
    "FASTAPI + ML ENGINE ONLINE": "FASTAPI + ML इंजन ऑनलाइन",
    "Active Threats": "सक्रिय खतरे",
    "Mean Time to Detect": "पहचानने का औसत समय (MTTD)",
    "Mean Time to Respond": "प्रतिक्रिया का औसत समय (MTTR)",
    "Security Posture": "सुरक्षा स्थिति",
    "Automated Containment Queue": "स्वचालित कंटेनमेंट क्यू",
    "• Host Quarantine applied on FIN-DB-01 (Risk -20 pts)": "• FIN-DB-01 पर होस्ट क्वारंटीन लागू (जोखिम -20 अंक)",
    "• Ingress IP 185.220.101.44 blackholed across Perimeter FW": "• इनग्रेस IP 185.220.101.44 को पेरिमीटर FW में ब्लैकहोल किया गया",
    "• Kerberos TGT purge queued for compromised service account": "• समझौता किए गए सर्विस अकाउंट के लिए Kerberos TGT पर्ज क्यू में",
    "Compliance Alignment": "अनुपालन संरेखण",
    "06 / BUILT FOR YOUR ROLE": "06 / आपकी भूमिका के लिए",
    "One platform. Tailored clarity for every tier.": "एक प्लेटफ़ॉर्म। हर स्तर के लिए अनुकूलित स्पष्टता।",
    "Tier-2 SOC Analyst": "टियर-2 SOC विश्लेषक",
    "Investigate in seconds, not spreadsheets.": "स्प्रेडशीट में नहीं, सेकंडों में जांच करें।",
    "Every flagged event arrives normalized in ECS schema with MITRE ATT&CK tags, SHAP feature attributions, and 1-click containment playbooks.": "हर फ़्लैग किया गया इवेंट ECS स्कीमा में सामान्यीकृत होकर आता है, साथ में MITRE ATT&CK टैग, SHAP फ़ीचर एट्रिब्यूशन और 1-क्लिक कंटेनमेंट प्लेबुक।",
    "XAI Feature Attribution · INC-2041": "XAI फ़ीचर एट्रिब्यूशन · INC-2041",
    "anomaly_score   : -0.412 (Outlier)": "anomaly_score   : -0.412 (आउटलायर)",
    "bytes_outbound  : +0.34 contribution": "bytes_outbound  : +0.34 योगदान",
    "off_hours_login : +0.28 contribution": "off_hours_login : +0.28 योगदान",
    "action          : Isolate Host [Ready]": "action          : होस्ट आइसोलेट करें [तैयार]",
    "SOC Manager": "SOC मैनेजर",
    "Focus the shift on what actually matters.": "शिफ्ट को वास्तव में महत्वपूर्ण चीज़ों पर केंद्रित करें।",
    "Transparent risk ranking separates crown-jewel threats from background noise so analysts hit sub-15-minute MTTD without alert fatigue.": "पारदर्शी जोखिम रैंकिंग सबसे महत्वपूर्ण खतरों को बैकग्राउंड शोर से अलग करती है, ताकि विश्लेषक अलर्ट थकान के बिना 15 मिनट से कम MTTD हासिल कर सकें।",
    "Queue Triage Velocity · Shift Alpha": "क्यू ट्रायाज वेलोसिटी · शिफ्ट अल्फा",
    "Critical Open   : 2 (SLA < 15m)": "Critical Open   : 2 (SLA < 15m)",
    "Auto-Contained  : 14 playbooks executed": "Auto-Contained  : 14 प्लेबुक निष्पादित",
    "False Positives : -68% vs static rules": "False Positives : स्टैटिक नियमों की तुलना में -68%",
    "Queue Backlog   : 0 unreviewed Tier-1": "Queue Backlog   : 0 समीक्षा न किए गए Tier-1",
    "CISO & Executive": "CISO और एग्ज़ीक्यूटिव",
    "Audit-ready posture in a single export.": "एक ही एक्सपोर्ट में ऑडिट-रेडी स्थिति।",
    "Track NIST CSF, ISO 27001, and CIS alignment live, and generate board-ready PDF cybersecurity briefings directly from verified telemetry.": "NIST CSF, ISO 27001 और CIS संरेखण को लाइव ट्रैक करें, और सत्यापित टेलीमेट्री से सीधे बोर्ड-रेडी PDF साइबर सुरक्षा ब्रीफ़िंग तैयार करें।",
    "Compliance & Executive Posture": "अनुपालन और एग्ज़ीक्यूटिव स्थिति",
    "Posture Health  : 88 / 100 (Grade A-)": "Posture Health  : 88 / 100 (ग्रेड A-)",
    "NIST CSF Align  : 88% Verified": "NIST CSF Align  : 88% सत्यापित",
    "MITRE Coverage  : 92% (14 Tactics)": "MITRE Coverage  : 92% (14 टैक्टिक्स)",
    "Audit Export    : ReportLab PDF / CSV": "Audit Export    : ReportLab PDF / CSV",
    "Platform performance metrics": "प्लेटफ़ॉर्म प्रदर्शन मेट्रिक्स",
    "Random Forest classification accuracy": "Random Forest वर्गीकरण सटीकता",
    "Events normalized per second": "प्रति सेकंड सामान्यीकृत इवेंट",
    "Median threat detection latency": "औसत खतरा पहचान लेटेंसी",
    "MITRE ATT&CK tactics mapped live": "लाइव मैप किए गए MITRE ATT&CK टैक्टिक्स",
    "07 / TRUSTED BY SECURITY TEAMS": "07 / सुरक्षा टीमों का भरोसा",
    "Built for high-stakes SOC shifts.": "उच्च-दांव वाली SOC शिफ्ट के लिए निर्मित।",
    "“Our Tier-1 triage queue dropped from 900 daily alerts to 18 verified incidents with clear XAI reasoning.”": "“स्पष्ट XAI तर्क के साथ हमारी Tier-1 ट्रायाज क्यू 900 दैनिक अलर्ट से घटकर 18 सत्यापित इंसिडेंट रह गई।”",
    "Priya Nair · Head of Security Operations, FinCore": "प्रिया नायर · सुरक्षा संचालन प्रमुख, FinCore",
    "“Having the risk formula visible right alongside CVE exploitability eliminated guesswork during containment.”": "“CVE शोषणक्षमता के साथ जोखिम फ़ॉर्मूला दिखने से कंटेनमेंट के दौरान अनुमान लगाने की ज़रूरत खत्म हो गई।”",
    "Marcus Vance · Principal Threat Hunter, CloudGrid": "मार्कस वेंस · प्रिंसिपल थ्रेट हंटर, CloudGrid",
    "“Board reporting used to take two days of CSV cleanup. SentinelAI exports our compliance audit in one click.”": "“बोर्ड रिपोर्टिंग में पहले CSV सफ़ाई के दो दिन लगते थे। SentinelAI हमारा अनुपालन ऑडिट एक क्लिक में एक्सपोर्ट कर देता है।”",
    "Elena Rostova · VP Information Security, Meridien": "एलेना रोस्तोवा · VP सूचना सुरक्षा, Meridien",
    "READY FOR COMMAND": "कमांड के लिए तैयार",
    "Step into the light.": "रोशनी में कदम रखें।",
    "Authenticate through the SentinelAI SOC portal to inspect live telemetry, run ML anomaly detection, and execute automated containment.": "लाइव टेलीमेट्री देखने, ML विसंगति डिटेक्शन चलाने और स्वचालित कंटेनमेंट निष्पादित करने के लिए SentinelAI SOC पोर्टल से प्रमाणित हों।",
    "SentinelAI · Enterprise AI-Assisted Threat Detection Platform": "SentinelAI · एंटरप्राइज़ AI-सहायित थ्रेट डिटेक्शन प्लेटफ़ॉर्म",
    "Modules": "मॉड्यूल",
    "Roles": "भूमिकाएँ",
    "API Docs": "API डॉक्स",
    "SOC Login": "SOC लॉगिन",
    "SentinelAI — Light Reveals Threats | AI-Assisted SOC Platform": "SentinelAI — प्रकाश खतरों को उजागर करता है | AI-सहायित SOC प्लेटफ़ॉर्म",
    "SentinelAI — AI-Assisted Threat Detection Dashboard": "SentinelAI — AI-सहायित थ्रेट डिटेक्शन डैशबोर्ड",
    "SentinelAI — Analyst Console": "SentinelAI — विश्लेषक कंसोल",
    "AUTHENTICATED ACCESS ONLY": "केवल प्रमाणित एक्सेस",
    "WELCOME BACK": "फिर से स्वागत है",
    "Your journey begins here. Illuminate your intelligence.": "आपकी यात्रा यहीं से शुरू होती है। अपनी बुद्धि को रोशन करें।",
    "ANALYST NAME / USERNAME": "विश्लेषक का नाम / यूज़रनेम",
    "e.g. admin or analyst@sentinel.ai": "उदा. admin या analyst@sentinel.ai",
    "SECURITY PASSWORD": "सुरक्षा पासवर्ड",
    "Forgot Password?": "पासवर्ड भूल गए?",
    "Enter cryptographic secret": "क्रिप्टोग्राफ़िक रहस्य दर्ज करें",
    "Hide password": "पासवर्ड छुपाएँ",
    "Show password": "पासवर्ड दिखाएँ",
    "Remember my credentials": "मेरे क्रेडेंशियल याद रखें",
    "LOGIN": "लॉगिन",
    "Authenticating SOC Engine...": "SOC इंजन प्रमाणित कर रहा है...",
    "QUICK DEMO CREDENTIALS:": "त्वरित डेमो क्रेडेंशियल:",
    "👑 Admin / Lead": "👑 एडमिन / लीड",
    "🛡️ Analyst": "🛡️ विश्लेषक",
    "Auto-fill Admin / Lead credentials": "एडमिन / लीड क्रेडेंशियल स्वतः भरें",
    "Auto-fill Analyst credentials": "विश्लेषक क्रेडेंशियल स्वतः भरें",
    "🔒 The portal is veiled in darkness. Pull the lamp cord on the left to unlock.": "🔒 पोर्टल अंधकार में है। अनलॉक करने के लिए बाईं ओर लैंप की रस्सी खींचें।",
    "SOC Credential Recovery": "SOC क्रेडेंशियल रिकवरी",
    "Enter your registered SOC Analyst username or secure email. A cryptographic temporary bypass key will be dispatched.": "अपना पंजीकृत SOC विश्लेषक यूज़रनेम या सुरक्षित ईमेल दर्ज करें। अस्थायी क्रिप्टोग्राफ़िक बायपास कुंजी भेजी जाएगी।",
    "Username or analyst@sentinel.ai": "यूज़रनेम या analyst@sentinel.ai",
    "Dispatching...": "भेजा जा रहा है...",
    "Send Recovery Key": "रिकवरी कुंजी भेजें",
    "Reset instructions dispatched to SOC email.": "रीसेट निर्देश SOC ईमेल पर भेजे गए।",
    "Unable to dispatch reset. Contact your SOC Administrator.": "रीसेट भेजने में असमर्थ। अपने SOC एडमिनिस्ट्रेटर से संपर्क करें।",
    "Authentication failed. Please verify credentials.": "प्रमाणीकरण विफल। कृपया क्रेडेंशियल जांचें।",
    "Authentication verified. Welcome to SentinelAI SOC Console.": "प्रमाणीकरण सत्यापित। SentinelAI SOC कंसोल में आपका स्वागत है।",
    "Invalid credentials. Access Denied.": "अमान्य क्रेडेंशियल। एक्सेस अस्वीकृत।",
    "Please enter your SOC Analyst username or email.": "कृपया अपना SOC विश्लेषक यूज़रनेम या ईमेल दर्ज करें।",
    "Please enter your account password.": "कृपया अपना अकाउंट पासवर्ड दर्ज करें।",
    "Lamp Illuminated": "लैंप जल रहा है",
    "Lamp Switched Off": "लैंप बंद है",
    "Unmute Sound": "ध्वनि अनम्यूट करें",
    "Mute Sound": "ध्वनि म्यूट करें",
    "🔇 Audio Muted": "🔇 ऑडियो म्यूट",
    "🔊 Audio Active": "🔊 ऑडियो सक्रिय",
    "Pull cord to toggle lamp": "लैंप बदलने के लिए रस्सी खींचें",
    "Click or drag to toggle lamp": "लैंप बदलने के लिए क्लिक या ड्रैग करें",
    "Pull cord again to switch OFF": "बंद करने के लिए फिर से रस्सी खींचें",
    "Pull the cord to illuminate your experience": "अपना अनुभव रोशन करने के लिए रस्सी खींचें",
    "Unmute Tactical Audio Synth": "टैक्टिकल ऑडियो सिंथ अनम्यूट करें",
    "Mute Audio Synth": "ऑडियो सिंथ म्यूट करें",
    "Sign Out": "साइन आउट",
    "Sign Out to Magical Lamp Login": "मैजिकल लैंप लॉगिन पर साइन आउट",
    "Sign out of SentinelAI SOC Console": "SentinelAI SOC कंसोल से साइन आउट करें",
    "SOC Analyst": "SOC विश्लेषक",
    "Admin / Lead": "एडमिन / लीड",
    "Analyst": "विश्लेषक",
    "Security Analyst": "सुरक्षा विश्लेषक",
    "Lead Analyst": "लीड विश्लेषक",
    "Administrator": "एडमिनिस्ट्रेटर",
    "Email": "ईमेल",
    "Password": "पासवर्ड",
    "Sign In": "साइन इन",
    "Sign in": "साइन इन",
    "Logout": "लॉगआउट",
    "Log out": "लॉगआउट",
    "Log In": "लॉगिन",
    "Remember me": "मुझे याद रखें",
    "System Boot Sequence": "सिस्टम बूट अनुक्रम",
    "SYSTEM BOOT SEQUENCE": "सिस्टम बूट अनुक्रम",
    "Initializing SentinelAI threat detection runtime...": "SentinelAI थ्रेट डिटेक्शन रनटाइम शुरू हो रहा है...",
    "Establishing secure telemetry ingest bridges (Splunk, Palo Alto, EDR)...": "सुरक्षित टेलीमेट्री इंजेशन ब्रिज स्थापित हो रहे हैं (Splunk, Palo Alto, EDR)...",
    "Synchronizing AlienVault OTX & AbuseIPDB threat feeds...": "AlienVault OTX और AbuseIPDB थ्रेट फ़ीड सिंक हो रहे हैं...",
    "Ingesting MITRE ATT&CK Matrix v14 & CVE vulnerability catalog...": "MITRE ATT&CK मैट्रिक्स v14 और CVE वल्नरेबिलिटी कैटलॉग इंजेस्ट हो रहा है...",
    "Calibrating Scikit-Learn Isolation Forest & Random Forest models...": "Scikit-Learn Isolation Forest और Random Forest मॉडल कैलिब्रेट हो रहे हैं...",
    "SOC Cyber Command Console ready. Launching console...": "SOC साइबर कमांड कंसोल तैयार। कंसोल लॉन्च हो रहा है...",
    "Redirecting to SentinelAI Analyst Dashboard...": "SentinelAI विश्लेषक डैशबोर्ड पर रीडायरेक्ट किया जा रहा है...",
    "Authenticated · Entering SentinelAI Analyst Console...": "प्रमाणित · SentinelAI विश्लेषक कंसोल में प्रवेश...",
    "SentinelAI · AI-Assisted Threat Detection Dashboard — Enterprise SOC": "SentinelAI · AI-सहायित थ्रेट डिटेक्शन डैशबोर्ड — एंटरप्राइज़ SOC",
    "SOC Analyst · Enterprise SOC": "SOC विश्लेषक · एंटरप्राइज़ SOC",
    "Close modal": "मोडल बंद करें",
    "Open settings": "सेटिंग्स खोलें",
    "SOC v2.4": "SOC v2.4",
    "SentinelAI Enterprise SOC v2.4": "SentinelAI एंटरप्राइज़ SOC v2.4",
    "Overview": "अवलोकन",
    "Data Sources": "डेटा स्रोत",
    "MITRE ATT&CK": "MITRE ATT&CK",
    "Detections": "डिटेक्शन",
    "Risk Queue": "रिस्क क्यू",
    "Incident Detail": "इंसिडेंट विवरण",
    "Threat Map": "थ्रेट मैप",
    "Reports": "रिपोर्ट्स",
    "Risk": "रिस्क",
    "Map": "मैप",
    "Hub": "हब",
    "SOC Modules": "SOC मॉड्यूल",
    "Dashboard navigation": "डैशबोर्ड नेविगेशन",
    "Mobile navigation": "मोबाइल नेविगेशन",
    "Mobile filter options": "मोबाइल फ़िल्टर विकल्प",
    "Collapse navigation": "नेविगेशन समेटें",
    "Expand navigation": "नेविगेशन फैलाएँ",
    "Breadcrumb": "ब्रेडक्रंब",
    "Toggle dark or light theme": "डार्क या लाइट थीम बदलें",
    "SENTINELAI": "SENTINELAI",
    "SOC Command Overview": "SOC कमांड अवलोकन",
    "SOC Command Overview ·": "SOC कमांड अवलोकन ·",
    "View": "व्यू",
    "Key security metrics": "मुख्य सुरक्षा मेट्रिक्स",
    "Critical Threats": "गंभीर खतरे",
    "High Threats": "उच्च खतरे",
    "Open Incidents": "खुले इंसिडेंट",
    "MTTD Events": "MTTD इवेंट",
    "MTTR Playbooks": "MTTR प्लेबुक",
    "High Risk Alerts": "उच्च जोखिम अलर्ट",
    "Posture Compliance": "पोस्चर अनुपालन",
    "Threat Severity": "खतरे की गंभीरता",
    "Active Priority Alerts": "सक्रिय प्राथमिकता अलर्ट",
    "Active alerts": "सक्रिय अलर्ट",
    "Active critical alerts": "सक्रिय गंभीर अलर्ट",
    "Overall Risk Score": "कुल रिस्क स्कोर",
    "Click any KPI card, chart bar, or asset to drill down to matching detections and raw logs.": "संबंधित डिटेक्शन और कच्चे लॉग तक ड्रिल डाउन करने के लिए किसी भी KPI कार्ड, चार्ट बार या एसेट पर क्लिक करें।",
    "Attack Velocity Trend": "हमला वेग प्रवृत्ति",
    "Attack velocity trend over time": "समय के साथ हमला वेग प्रवृत्ति",
    "Threat Category Distribution": "खतरा श्रेणी वितरण",
    "Threat category distribution chart": "खतरा श्रेणी वितरण चार्ट",
    "Severity Breakdown (Click Bar to Drill Down)": "गंभीरता विभाजन (ड्रिल डाउन के लिए बार पर क्लिक करें)",
    "Click bar to drill into category": "श्रेणी में ड्रिल करने के लिए बार पर क्लिक करें",
    "Click point to filter Critical detections": "गंभीर डिटेक्शन फ़िल्टर करने के लिए पॉइंट पर क्लिक करें",
    "Top Risky Assets": "सबसे जोखिम भरे एसेट",
    "Click asset to isolate events": "इवेंट अलग करने के लिए एसेट पर क्लिक करें",
    "Weighted across assets": "एसेट के अनुसार भारित",
    "Active filters": "सक्रिय फ़िल्टर",
    "Filter by severity": "गंभीरता से फ़िल्टर करें",
    "Filter by asset": "एसेट से फ़िल्टर करें",
    "Filter by source": "स्रोत से फ़िल्टर करें",
    "Filter by MITRE tactic": "MITRE टैक्टिक से फ़िल्टर करें",
    "Clear All": "सभी साफ़ करें",
    "Clear Technique": "तकनीक साफ़ करें",
    "Source: All": "स्रोत: सभी",
    "Tactic: All": "टैक्टिक: सभी",
    "Asset: All": "एसेट: सभी",
    "All Sources": "सभी स्रोत",
    "All Assets": "सभी एसेट",
    "All Tactics": "सभी टैक्टिक्स",
    "(All Techniques)": "(सभी तकनीकें)",
    "Apply Filters": "फ़िल्टर लागू करें",
    "Filter Telemetry": "टेलीमेट्री फ़िल्टर करें",
    "Search incidents, IPs, CVEs, tactics...": "इंसिडेंट, IP, CVE, टैक्टिक्स खोजें...",
    "Global search or natural language query": "वैश्विक खोज या प्राकृतिक भाषा क्वेरी",
    "NL Query": "NL क्वेरी",
    "NL Query Interpretation:": "NL क्वेरी व्याख्या:",
    "Try: failed logins from new countries in the last 24h": "आज़माएँ: पिछले 24 घंटों में नए देशों से असफल लॉगिन",
    "Time range": "समय सीमा",
    "Last 1h": "पिछला 1 घंटा",
    "Last 24h": "पिछले 24 घंटे",
    "Last 7d": "पिछले 7 दिन",
    "Last 30d": "पिछले 30 दिन",
    "Calm Mode": "कैल्म मोड",
    "Calm: ON": "कैल्म: ON",
    "(Calm OFF)": "(कैल्म OFF)",
    "Role: Analyst": "भूमिका: विश्लेषक",
    "Role: Executive": "भूमिका: एग्ज़ीक्यूटिव",
    "Role: SOC Manager": "भूमिका: SOC मैनेजर",
    "Executive": "एग्ज़ीक्यूटिव",
    "Switch user role": "यूज़र भूमिका बदलें",
    "Open guided tour and help": "गाइडेड टूर और सहायता खोलें",
    "Refresh data": "डेटा रीफ़्रेश करें",
    "Data refreshed": "डेटा रीफ़्रेश हुआ",
    "API request failed": "API अनुरोध विफल",
    "Failed to load data sources": "डेटा स्रोत लोड नहीं हो सके",
    "Unable to load Data Sources.": "डेटा स्रोत लोड नहीं हो सके।",
    "Unable to load SOC Overview telemetry.": "SOC अवलोकन टेलीमेट्री लोड नहीं हो सकी।",
    "Retry": "पुनः प्रयास करें",
    "Loading data...": "डेटा लोड हो रहा है...",
    "Security Data Aggregation & Pipeline Health (Module 1)": "सुरक्षा डेटा समेकन और पाइपलाइन स्वास्थ्य (मॉड्यूल 1)",
    "End-to-End Telemetry Ingestion Pipeline": "एंड-टू-एंड टेलीमेट्री इंजेशन पाइपलाइन",
    "Live Telemetry Pipeline": "लाइव टेलीमेट्री पाइपलाइन",
    "Live Telemetry Stream": "लाइव टेलीमेट्री स्ट्रीम",
    "Real-Time Raw Ingestion Stream": "रियल-टाइम रॉ इंजेशन स्ट्रीम",
    "Real-Time Threat Ingestion Feed": "रियल-टाइम थ्रेट इंजेशन फ़ीड",
    "● Debounced Live Feed": "● डिबाउंड लाइव फ़ीड",
    "Ingestion throughput:": "इंजेशन थ्रूपुट:",
    "feeds healthy": "फ़ीड स्वस्थ",
    "Overall": "कुल",
    "mapping:": "मैपिंग:",
    "Data Classification": "डेटा वर्गीकरण",
    "Infrastructure Type": "इंफ्रास्ट्रक्चर प्रकार",
    "Vulnerability Exposure": "वल्नरेबिलिटी एक्सपोज़र",
    "Vuln Exposure": "वल्नर एक्सपोज़र",
    "Containment Status": "कंटेनमेंट स्थिति",
    "Patch Status": "पैच स्थिति",
    "Crown-Jewel Asset": "क्राउन-ज्वेल एसेट",
    "Associated CVE:": "संबंधित CVE:",
    "Telemetry Stream Rate": "टेलीमेट्री स्ट्रीम दर",
    "Active Exploit": "सक्रिय एक्सप्लॉइट",
    "Known Exploited Vulnerabilities": "ज्ञात शोषित वल्नरेबिलिटीज़",
    "High-Value & Crown-Jewel Asset Risk Catalog": "उच्च-मूल्य और क्राउन-ज्वेल एसेट रिस्क कैटलॉग",
    "Exposure Status": "एक्सपोज़र स्थिति",
    "Asset Criticality": "एसेट क्रिटिकैलिटी",
    "Asset": "एसेट",
    "Assets": "एसेट",
    "Affected Assets": "प्रभावित एसेट",
    "Affected Asset": "प्रभावित एसेट",
    "Asset Name": "एसेट नाम",
    "Asset Tier": "एसेट टियर",
    "Asset & Source": "एसेट और स्रोत",
    "Source": "स्रोत",
    "Origin": "मूल",
    "Target": "लक्ष्य",
    "Status:": "स्थिति:",
    "Category": "श्रेणी",
    "Count": "गणना",
    "Volume": "मात्रा",
    "Confidence": "विश्वास",
    "Window": "विंडो",
    "Rate:": "दर:",
    "Latency:": "लेटेंसी:",
    "Type:": "प्रकार:",
    "Event": "इवेंट",
    "Event ID": "इवेंट ID",
    "Event Type": "इवेंट प्रकार",
    "Signature / TTP": "सिग्नेचर / TTP",
    "TTP": "TTP",
    "Technique": "तकनीक",
    "Techniques": "तकनीकें",
    "MITRE Tactic": "MITRE टैक्टिक",
    "MITRE ATT&CK Mapping": "MITRE ATT&CK मैपिंग",
    "MITRE ATT&CK Tactics and Techniques heatmap": "MITRE ATT&CK टैक्टिक्स और तकनीकें हीटमैप",
    "Click any": "किसी भी",
    "technique below to filter related events and drill into detections.": "नीचे दी गई तकनीक पर क्लिक करके संबंधित इवेंट फ़िल्टर करें और डिटेक्शन में ड्रिल करें।",
    "Inspect": "जांचें",
    "in Detections ➔": "डिटेक्शन में ➔",
    "MITRE ATT&CK Coverage": "MITRE ATT&CK कवरेज",
    "Tactics": "टैक्टिक्स",
    "Data Sources & Intel": "डेटा स्रोत और इंटेल",
    "ML Threat Detections & Anomaly Analysis (Module 2)": "ML थ्रेट डिटेक्शन और विसंगति विश्लेषण (मॉड्यूल 2)",
    "AI Detection & Anomalies": "AI डिटेक्शन और विसंगतियाँ",
    "ML Confidence": "ML विश्वास",
    "Why flagged:": "क्यों फ़्लैग किया गया:",
    "Hide Reasons": "कारण छुपाएँ",
    "Show Reasons": "कारण दिखाएँ",
    "Hide Details": "विवरण छुपाएँ",
    "Inspect Raw Log": "रॉ लॉग देखें",
    "Raw Log": "रॉ लॉग",
    "Raw event log inspection": "रॉ इवेंट लॉग निरीक्षण",
    "Raw Ingested Payload": "रॉ इंजेस्टेड पेलोड",
    "Normalized & Enriched ECS Schema": "सामान्यीकृत और संवर्धित ECS स्कीमा",
    "Enriched Telemetry:": "संवर्धित टेलीमेट्री:",
    "Detection Model:": "डिटेक्शन मॉडल:",
    "Explainable AI (XAI): Model Decision Breakdown": "व्याख्या योग्य AI (XAI): मॉडल निर्णय विश्लेषण",
    "Explainable AI (XAI): Top Contributing Decision Features": "व्याख्या योग्य AI (XAI): शीर्ष योगदान देने वाले निर्णय फ़ीचर",
    "Suggest Next Steps": "अगले कदम सुझाएँ",
    "Detected Events": "पहचाने गए इवेंट",
    "Recent AI Detections": "हाल के AI डिटेक्शन",
    "No detections match the active filter criteria. Clear or adjust a filter chip above to expand results.": "सक्रिय फ़िल्टर मानदंड से कोई डिटेक्शन मेल नहीं खाता। परिणाम बढ़ाने के लिए ऊपर कोई फ़िल्टर चिप साफ़ करें या बदलें।",
    "Load More Detections": "और डिटेक्शन लोड करें",
    "remaining": "शेष",
    "Risk Prioritization Queue (Module 3)": "जोखिम प्राथमिकता क्यू (मॉड्यूल 3)",
    "Risk Prioritization Queue": "जोखिम प्राथमिकता क्यू",
    "Prioritized Incident Investigation Queue (SOAR Kanban)": "प्राथमिकता प्राप्त इंसिडेंट जांच क्यू (SOAR कानबन)",
    "Drill into prioritized queue": "प्राथमिकता क्यू में ड्रिल करें",
    "Open Top-Priority Incident ➔": "शीर्ष-प्राथमिकता इंसिडेंट खोलें ➔",
    "Investigate Detail ➔": "विवरण जांचें ➔",
    "Next Step ➔": "अगला कदम ➔",
    "Filtered Detections by Severity": "गंभीरता के अनुसार फ़िल्टर किए गए डिटेक्शन",
    "Filtered detections severity breakdown": "फ़िल्टर किए गए डिटेक्शन का गंभीरता विभाजन",
    "No incidents match the current filters.": "वर्तमान फ़िल्टर से कोई इंसिडेंट मेल नहीं खाता।",
    "Incident ID": "इंसिडेंट ID",
    "Risk Score": "रिस्क स्कोर",
    "Recommended Containment Playbook": "अनुशंसित कंटेनमेंट प्लेबुक",
    "Recommended AI Containment Actions": "अनुशंसित AI कंटेनमेंट क्रियाएँ",
    "Recommended Mitigation:": "अनुशंसित शमन:",
    "Remediation Advice:": "उपचार सलाह:",
    "Remediation Advice": "उपचार सलाह",
    "Contain Host": "होस्ट कंटेन करें",
    "Isolate Host from Network": "होस्ट को नेटवर्क से आइसोलेट करें",
    "Escalate IR": "IR एस्केलेट करें",
    "Schedule Patch": "पैच शेड्यूल करें",
    "Draft Executive Report": "एग्ज़ीक्यूटिव रिपोर्ट का मसौदा बनाएँ",
    "Add Note": "नोट जोड़ें",
    "Add analyst note": "विश्लेषक नोट जोड़ें",
    "Analyst Investigation Notes": "विश्लेषक जांच नोट्स",
    "No analyst notes logged yet.": "अभी तक कोई विश्लेषक नोट दर्ज नहीं है।",
    "Document triage findings or containment verification...": "ट्रायाज निष्कर्ष या कंटेनमेंट सत्यापन दर्ज करें...",
    "Saved": "सहेजा गया",
    "No exploited CVEs linked to this incident.": "इस इंसिडेंट से कोई शोषित CVE लिंक नहीं है।",
    "Linked CVEs": "लिंक किए गए CVE",
    "Attack Timeline": "हमला टाइमलाइन",
    "Unusual Login Timeline:": "असामान्य लॉगिन टाइमलाइन:",
    "Attack Indicators:": "हमला संकेतक:",
    "Kill Chain Progression Timeline": "किल चेन प्रगति टाइमलाइन",
    "Forensic Entity Mapping": "फ़ोरेंसिक एंटिटी मैपिंग",
    "View Scenario Graph": "परिदृश्य ग्राफ़ देखें",
    "View compliance breakdown": "अनुपालन विवरण देखें",
    "Executive Security Briefing & Compliance Reports (Module 4)": "एग्ज़ीक्यूटिव सुरक्षा ब्रीफ़िंग और अनुपालन रिपोर्ट्स (मॉड्यूल 4)",
    "Executive Summary Briefing": "एग्ज़ीक्यूटिव सारांश ब्रीफ़िंग",
    "AI-Synthesized Security Operations Briefing (Shift Summary)": "AI-संश्लेषित सुरक्षा संचालन ब्रीफ़िंग (शिफ्ट सारांश)",
    "Regenerate AI Summary": "AI सारांश फिर से बनाएँ",
    "Generating executive summary...": "एग्ज़ीक्यूटिव सारांश बन रहा है...",
    "Generating...": "बन रहा है...",
    "Generate Executive Summary": "एग्ज़ीक्यूटिव सारांश बनाएँ",
    "Executive Summary": "एग्ज़ीक्यूटिव सारांश",
    "Download Audit PDF": "ऑडिट PDF डाउनलोड करें",
    "Export Forensic CSV": "फ़ोरेंसिक CSV एक्सपोर्ट करें",
    "Print / Save PDF View": "प्रिंट / PDF व्यू सहेजें",
    "Synthesized by SentinelAI": "SentinelAI द्वारा संश्लेषित",
    "Cybersecurity Compliance Framework Alignment": "साइबर सुरक्षा अनुपालन फ़्रेमवर्क संरेखण",
    "NIST Cybersecurity Framework (CSF 2.0)": "NIST साइबर सुरक्षा फ़्रेमवर्क (CSF 2.0)",
    "ISO/IEC 27001:2022 Security Controls": "ISO/IEC 27001:2022 सुरक्षा नियंत्रण",
    "CIS Critical Security Controls v8": "CIS क्रिटिकल सिक्योरिटी कंट्रोल्स v8",
    "Identify, Protect, Detect, Respond, Recover": "पहचानें, सुरक्षित करें, पहचानें, प्रतिक्रिया दें, रिकवर करें",
    "Inventory, Access Control, Vulnerability Mgmt": "इन्वेंटरी, एक्सेस कंट्रोल, वल्नरेबिलिटी प्रबंधन",
    "Annex A Controls & Cryptographic Integrity": "अनुबंध A नियंत्रण और क्रिप्टोग्राफ़िक अखंडता",
    "Shift Incident Audit Log & Resolution Ledger": "शिफ्ट इंसिडेंट ऑडिट लॉग और समाधान बही",
    "Printable evidentiary record for compliance archives": "अनुपालन अभिलेखों के लिए प्रिंट करने योग्य साक्ष्य रिकॉर्ड",
    "Global Threat Origin & Trajectory Map": "वैश्विक खतरा मूल और प्रक्षेपवक्र मैप",
    "Global Threat Origin Trajectories (3D WebGL)": "वैश्विक खतरा मूल प्रक्षेपवक्र (3D WebGL)",
    "Attack arcs colored by severity. Toggle between interactive 3D Globe and lightweight 2D Map (auto-2D in Calm Mode).": "हमला आर्क गंभीरता के अनुसार रंगे हुए। इंटरैक्टिव 3D ग्लोब और हल्के 2D मैप के बीच बदलें (कैल्म मोड में ऑटो-2D)।",
    "3D threat trajectories globe": "3D थ्रेट ट्रैजेक्टरी ग्लोब",
    "2D global threat arc map": "2D वैश्विक थ्रेट आर्क मैप",
    "Trajectory Detail": "प्रक्षेपवक्र विवरण",
    "Select incident": "इंसिडेंट चुनें",
    "SentinelAI — Analyst Dashboard Application": "SentinelAI — विश्लेषक डैशबोर्ड एप्लिकेशन",
    "SentinelAI Guided Tour": "SentinelAI गाइडेड टूर",
    "Skip Tour": "टूर छोड़ें",
    "Finish Tour ✓": "टूर समाप्त करें ✓",
    "Next ➔": "अगला ➔",
    "Step": "चरण",
    "of": "में से",
    "Close Tour": "टूर बंद करें",
    "SentinelAI Copilot Online": "SentinelAI Copilot ऑनलाइन",
    "🤖 SentinelAI Copilot": "🤖 SentinelAI Copilot",
    "AI Copilot": "AI Copilot",
    "Ask AI Copilot": "AI Copilot से पूछें",
    "Ask Copilot about this incident...": "इस इंसिडेंट के बारे में Copilot से पूछें...",
    "Close AI Copilot": "AI Copilot बंद करें",
    "Hide Copilot": "Copilot छुपाएँ",
    "Show Copilot": "Copilot दिखाएँ",
    "Analyst Question": "विश्लेषक प्रश्न",
    "AI Response": "AI उत्तर",
    "Query": "क्वेरी",
    "Welcome": "स्वागत है",
    "How can I help you investigate today?": "आज आपकी जांच में मैं कैसे मदद कर सकता हूँ?",
    "Clear conversation": "बातचीत साफ़ करें",
    "Glossary": "शब्दकोश",
    "MITRE ATT&CK: Standardized knowledge base of adversary tactics and techniques.": "MITRE ATT&CK: प्रतिपक्षी टैक्टिक्स और तकनीकों का मानकीकृत ज्ञानकोश।",
    "Common Vulnerabilities and Exposures: Public identifier for known security flaws.": "Common Vulnerabilities and Exposures: ज्ञात सुरक्षा खामियों के लिए सार्वजनिक पहचानकर्ता।",
    "Tactics, Techniques, and Procedures: Behavioral patterns used by threat actors.": "Tactics, Techniques, and Procedures: खतरा अभिनेताओं द्वारा उपयोग किए जाने वाले व्यवहारिक पैटर्न।",
    "Mean Time to Detect: Average minutes between initial compromise indicator and alert.": "पहचानने का औसत समय: प्रारंभिक समझौता संकेतक और अलर्ट के बीच औसत मिनट।",
    "Mean Time to Respond: Average minutes from alert detection to verified containment.": "प्रतिक्रिया का औसत समय: अलर्ट डिटेक्शन से सत्यापित कंटेनमेंट तक औसत मिनट।",
    "ML Confidence Score with ± uncertainty margin from Random Forest & Isolation Forest.": "Random Forest और Isolation Forest से ± अनिश्चितता मार्जिन के साथ ML विश्वास स्कोर।",
    "Mean Time to Detect:": "पहचानने का औसत समय:",
    "Mean Time to Respond:": "प्रतिक्रिया का औसत समय:",
    "Mean time to detect": "पहचानने का औसत समय",
    "Mean time to respond": "प्रतिक्रिया का औसत समय",
    "Built for your role": "आपकी भूमिका के लिए निर्मित",
    "Splunk Enterprise SIEM": "Splunk Enterprise SIEM",
    "Splunk SIEM": "Splunk SIEM",
    "CrowdStrike EDR": "CrowdStrike EDR",
    "CrowdStrike Falcon EDR": "CrowdStrike Falcon EDR",
    "Okta Identity": "Okta Identity",
    "Okta Workforce Identity": "Okta Workforce Identity",
    "Palo Alto NGFW": "Palo Alto NGFW",
    "MTTD": "MTTD",
    "MTTR": "MTTR",
    "CVE": "CVE",
    "Show Accessible Data Table": "सुलभ डेटा तालिका दिखाएँ",
    "Show Chart View": "चार्ट व्यू दिखाएँ",
    "Dismiss": "हटाएँ",
    "Escalate": "एस्केलेट करें",
    "Execute": "निष्पादित करें",
    "Contain": "कंटेन करें",
    "Explainability": "व्याख्यात्मकता",
    "Confidence ± Range": "विश्वास ± सीमा",
    "Attack scenario correlation graph": "हमला परिदृश्य सहसंबंध ग्राफ़",
    "Multi-source entity relationships linking external IPs, CVEs, user accounts, and internal assets.": "बाहरी IP, CVE, यूज़र अकाउंट और आंतरिक एसेट को जोड़ने वाले बहु-स्रोत एंटिटी संबंध।",
    "1/5 · Natural-Language Query Bar": "1/5 · प्राकृतिक भाषा क्वेरी बार",
    "2/5 · Role Switcher & Clickable Drill-Downs": "2/5 · भूमिका स्विचर और क्लिक करने योग्य ड्रिल-डाउन",
    "3/5 · ML Explainability (\"Why flagged?\")": "3/5 · ML व्याख्यात्मकता (\"क्यों फ़्लैग किया गया?\")",
    "4/5 · Risk Formula & Playbook Execution": "4/5 · जोखिम फ़ॉर्मूला और प्लेबुक निष्पादन",
    "5/5 · Calm Mode & AI Copilot": "5/5 · कैल्म मोड और AI Copilot",
    "Type plain English in the top search bar—like \"failed logins from new countries in the last 24h\"—and SentinelAI turns it into visible, editable filter chips.": "ऊपर दिए सर्च बार में सरल अंग्रेज़ी टाइप करें—जैसे \"failed logins from new countries in the last 24h\"—और SentinelAI उसे दृश्य, संपादन योग्य फ़िल्टर चिप में बदल देता है।",
    "Switch between Analyst, SOC Manager, and Executive views anytime. Every KPI card, chart bar, and asset drills straight down to matching events and raw logs.": "कभी भी विश्लेषक, SOC मैनेजर और एग्ज़ीक्यूटिव व्यू के बीच बदलें। हर KPI कार्ड, चार्ट बार और एसेट सीधे संबंधित इवेंट और रॉ लॉग तक ड्रिल करता है।",
    "Every ML detection shows its confidence score with ± range and a \"Why flagged?\" breakdown explaining the Isolation Forest & rule evidence in plain language.": "हर ML डिटेक्शन अपना विश्वास स्कोर ± सीमा के साथ और \"क्यों फ़्लैग किया गया?\" विवरण दिखाता है, जो Isolation Forest और नियम साक्ष्य को सरल भाषा में समझाता है।",
    "Risk Prioritization ranks incidents transparently using Threat Severity × Asset Criticality × Vulnerability Exposure, with 1-click containment actions.": "जोखिम प्राथमिकता इंसिडेंट को खतरे की गंभीरता × एसेट क्रिटिकैलिटी × वल्नरेबिलिटी एक्सपोज़र से पारदर्शी रूप से रैंक करती है, 1-क्लिक कंटेनमेंट क्रियाओं के साथ।",
    "Toggle Calm Mode to disable all 3D and motion effects, or open the right AI Copilot to summarize incidents and draft executive reports.": "सभी 3D और मोशन प्रभाव बंद करने के लिए कैल्म मोड टॉगल करें, या इंसिडेंट सारांश और एग्ज़ीक्यूटिव रिपोर्ट का मसौदा बनाने के लिए दाईं ओर AI Copilot खोलें।",
    "Incident": "इंसिडेंट",
    "Incidents": "इंसिडेंट",
    "Alerts": "अलर्ट",
    "Actions": "क्रियाएँ",
    "Filters": "फ़िल्टर",
    "Reset": "रीसेट",
    "Refresh": "रीफ़्रेश",
    "Export": "एक्सपोर्ट",
    "Download": "डाउनलोड",
    "View Details": "विवरण देखें",
    "Timeline": "टाइमलाइन",
    "Events": "इवेंट",
    "Overview of": "अवलोकन:",
    "Total": "कुल",
    "High Risk": "उच्च जोखिम",
    "Medium Risk": "मध्यम जोखिम",
    "Low Risk": "निम्न जोखिम",
    "Critical Risk": "गंभीर जोखिम",
    "In Progress": "प्रगति पर",
    "Enterprise AI-Powered Security Operations Center (SOC) Command Platform": "एंटरप्राइज़ AI-संचालित सुरक्षा संचालन केंद्र (SOC) कमांड प्लेटफ़ॉर्म",
    "See threats before they see you. SentinelAI unites security telemetry, Isolation Forest anomaly detection, and risk-ranked response for enterprise SOC teams.": "खतरों को उनके आपको देखने से पहले देखें। SentinelAI एंटरप्राइज़ SOC टीमों के लिए सुरक्षा टेलीमेट्री, Isolation Forest विसंगति डिटेक्शन और जोखिम-रैंक वाली प्रतिक्रिया को एक साथ जोड़ता है।",
    "SentinelAI Enterprise SOC Analyst Dashboard: Telemetry, MITRE ATT&CK, ML Detections, Risk Prioritization, and Executive Reporting.": "SentinelAI एंटरप्राइज़ SOC विश्लेषक डैशबोर्ड: टेलीमेट्री, MITRE ATT&CK, ML डिटेक्शन, जोखिम प्राथमिकता और एग्ज़ीक्यूटिव रिपोर्टिंग।",
    "See threats before they see you.": "खतरों को उनके आपको देखने से पहले देखें।",
    "SentinelAI aggregates SIEM, firewall, and EDR telemetry, flags behavioral anomalies with Isolation Forest and Random Forest models, and focuses SOC analysts on the highest-risk threats first.": "SentinelAI SIEM, फ़ायरवॉल और EDR टेलीमेट्री एकत्र करता है, Isolation Forest और Random Forest मॉडल से व्यवहारिक विसंगतियाँ फ़्लैग करता है, और SOC विश्लेषकों का ध्यान सबसे पहले उच्चतम-जोखिम खतरों पर केंद्रित करता है।",
    "ENTERPRISE SOC": "एंटरप्राइज़ SOC",
    "2D Graph": "2D ग्राफ़",
    "2D Map": "2D मैप",
    "? Tour": "? टूर",
    "Generate shift briefings, export audit PDFs/CSVs, and drill down from any summary metric to raw logs.": "शिफ्ट ब्रीफ़िंग बनाएँ, ऑडिट PDF/CSV एक्सपोर्ट करें, और किसी भी सारांश मेट्रिक से रॉ लॉग तक ड्रिल डाउन करें।",
    "Isolation Forest outlier scoring + Random Forest classification. Every row includes a plain-language": "Isolation Forest आउटलायर स्कोरिंग + Random Forest वर्गीकरण। हर पंक्ति में सरल भाषा में",
    "Transparent scoring ranks crown-jewel threats first:": "पारदर्शी स्कोरिंग सबसे महत्वपूर्ण खतरों को पहले रैंक करती है:",
    "🤖 Summarize in Copilot": "🤖 Copilot में सारांश बनाएँ",
    "Summarize in Copilot": "Copilot में सारांश बनाएँ",
    "2D Graph / 3D Globe": "2D ग्राफ़ / 3D ग्लोब",
    "3D Globe": "3D ग्लोब",
    "No alerts": "कोई अलर्ट नहीं",
    "No data": "कोई डेटा नहीं",
    "Searching...": "खोजा जा रहा है...",
    "Show more": "और दिखाएँ",
    "Show less": "कम दिखाएँ",
    "View all": "सभी देखें",
    "Learn more": "और जानें",
    "Copy": "कॉपी करें",
    "Copied": "कॉपी हो गया",
    "· Sign Out": "· साइन आउट",
    "☀️ Light": "☀️ लाइट",
    "🌙 Dark": "🌙 डार्क",
    "Filters (": "फ़िल्टर (",
    "Summarize": "सारांश बनाएँ",
    "Select any incident or use the quick actions below to summarize alerts, plan containment steps, or draft a shift briefing.": "सारांश बनाने, कंटेनमेंट चरणों की योजना बनाने या शिफ्ट ब्रीफ़िंग का मसौदा तैयार करने के लिए कोई भी इंसिडेंट चुनें या नीचे दिए गए त्वरित क्रियाओं का उपयोग करें।"
  };
  var LANG_EVENT = 'sentinel:languagechange';
  var currentLang = 'en';
  var DICTS = { ml: {}, hi: {} };
  var PATTERNS = {
    ml: {
      role: 'റോൾ: ',
      tactic: 'തന്ത്രം: ',
      severity: 'തീവ്രത: ',
      module: 'മോഡ്യൂൾ ',
      overview: 'SOC കമാൻഡ് അവലോകനം · ',
      overviewView: ' കാഴ്ച',
      loadMorePrefix: 'കൂടുതൽ കണ്ടെത്തലുകൾ ലോഡ് ചെയ്യുക (',
      loadMoreSuffix: ' ബാക്കി)'
    },
    hi: {
      role: 'भूमिका: ',
      tactic: 'टैक्टिक: ',
      severity: 'गंभीरता: ',
      module: 'मॉड्यूल ',
      overview: 'SOC कमांड अवलोकन · ',
      overviewView: ' व्यू',
      loadMorePrefix: 'और डिटेक्शन लोड करें (',
      loadMoreSuffix: ' शेष)'
    }
  };

  function collapse(value) {
    return String(value == null ? '' : value).replace(/\s+/g, ' ').trim();
  }

  function hasOwn(obj, key) {
    return Object.prototype.hasOwnProperty.call(obj, key);
  }

  Object.keys(RAW_ML).forEach(function (key) {
    DICTS.ml[collapse(key)] = RAW_ML[key];
  });
  Object.keys(RAW_HI).forEach(function (key) {
    DICTS.hi[collapse(key)] = RAW_HI[key];
  });

  function normalizeLang(code) {
    return code === 'ml' || code === 'hi' ? code : 'en';
  }

  function storedLang() {
    try {
      return normalizeLang(localStorage.getItem(STORAGE_KEY) || 'en');
    } catch (e) {
      return 'en';
    }
  }

  function lookupTerm(term) {
    var dict = DICTS[currentLang];
    if (!dict) return null;
    var key = collapse(term);
    return hasOwn(dict, key) ? dict[key] : null;
  }

  function translateCore(source) {
    var key = collapse(source);
    if (!key) return source;

    var dict = DICTS[currentLang];
    if (dict && hasOwn(dict, key)) {
      return dict[key];
    }

    var p = PATTERNS[currentLang];
    if (!p) return source;

    if (key.indexOf('Role: ') === 0) {
      var roleOut = lookupTerm(key.slice(6));
      if (roleOut) return p.role + roleOut;
    }

    if (key.indexOf('Tactic: ') === 0) {
      var tacticOut = lookupTerm(key.slice(8));
      if (tacticOut) return p.tactic + tacticOut;
    }

    if (key.indexOf('Severity: ') === 0) {
      var sevOut = lookupTerm(key.slice(10));
      if (sevOut) return p.severity + sevOut;
    }

    if (key.indexOf('Module ') === 0) {
      var rest = key.slice(7);
      if (rest && !isNaN(Number(rest))) return p.module + rest;
    }

    if (key.indexOf('SOC Command Overview · ') === 0) {
      var tail = key.slice(23);
      if (tail.slice(-5) === ' View') {
        var rolePart = lookupTerm(tail.slice(0, -5)) || tail.slice(0, -5);
        return p.overview + rolePart + p.overviewView;
      }
    }

    if (key.indexOf('Load More Detections (') === 0 && key.slice(-11) === ' remaining)') {
      var num = key.slice(22, -11);
      return p.loadMorePrefix + num + p.loadMoreSuffix;
    }

    return source;
  }

  function splitOuter(raw) {
    var lead = '';
    var trail = '';
    var start = 0;
    var end = raw.length;
    while (start < end && /\s/.test(raw.charAt(start))) start++;
    while (end > start && /\s/.test(raw.charAt(end - 1))) end--;
    lead = raw.slice(0, start);
    trail = raw.slice(end);
    return { lead: lead, core: raw.slice(start, end), trail: trail };
  }

  function t(text, vars) {
    if (text == null) return '';
    var raw = String(text);
    if (currentLang === 'en') return raw;
    var parts = splitOuter(raw);
    if (!parts.core) return raw;
    var out = translateCore(parts.core);
    if (vars) {
      Object.keys(vars).forEach(function (name) {
        out = out.split('{' + name + '}').join(String(vars[name]));
      });
    }
    return parts.lead + out + parts.trail;
  }

  var SKIP_TAGS = {
    SCRIPT: true, STYLE: true, NOSCRIPT: true, CODE: true, PRE: true,
    TEXTAREA: true, CANVAS: true, SVG: true, MATH: true, IFRAME: true
  };
  var ATTRS = ['placeholder', 'title', 'aria-label', 'alt'];
  var textState = new WeakMap();
  var attrState = new WeakMap();

  function shouldSkip(node) {
    if (!node) return true;
    var el = node.nodeType === 1 ? node : node.parentElement;
    if (!el || !el.tagName) return false;
    if (SKIP_TAGS[el.tagName.toUpperCase()]) return true;
    if (el.isContentEditable) return true;
    if (el.closest) {
      if (el.closest('[data-no-i18n], [translate="no"], .notranslate')) return true;
      var parentSvg = el.closest('svg, canvas, pre, code, textarea, script, style');
      if (parentSvg) return true;
    }
    return false;
  }

  function localizeTextNode(node) {
    if (!node || node.nodeType !== 3) return;
    if (shouldSkip(node)) return;
    var raw = node.nodeValue;
    if (raw == null) return;
    var state = textState.get(node);

    if (currentLang === 'en') {
      if (state && raw === state.applied) {
        if (state.lang !== 'en' && state.orig !== raw) {
          node.nodeValue = state.orig;
          state.applied = state.orig;
          state.lang = 'en';
        }
        return;
      }
      if (!state || raw !== state.orig) {
        textState.set(node, { orig: raw, applied: raw, lang: 'en' });
      }
      return;
    }

    var source;
    if (state && raw === state.applied) {
      if (state.lang === currentLang) return;
      source = state.orig;
    } else {
      source = raw;
    }
    var translated = t(source);
    if (translated !== source) {
      textState.set(node, { orig: source, applied: translated, lang: currentLang });
      if (node.nodeValue !== translated) node.nodeValue = translated;
    } else {
      textState.set(node, { orig: source, applied: source, lang: currentLang });
      if (node.nodeValue !== source) node.nodeValue = source;
    }
  }

  function localizeAttributes(el) {
    if (!el || el.nodeType !== 1) return;
    if (shouldSkip(el)) return;
    var map = attrState.get(el);
    if (!map) {
      map = {};
      attrState.set(el, map);
    }
    ATTRS.forEach(function (name) {
      if (!el.hasAttribute(name)) return;
      var raw = el.getAttribute(name);
      if (raw == null || !raw.trim()) return;
      var state = map[name];

      if (currentLang === 'en') {
        if (state && raw === state.applied) {
          if (state.lang !== 'en') {
            el.setAttribute(name, state.orig);
            state.applied = state.orig;
            state.lang = 'en';
          }
          return;
        }
        map[name] = { orig: raw, applied: raw, lang: 'en' };
        return;
      }

      var source;
      if (state && raw === state.applied) {
        if (state.lang === currentLang) return;
        source = state.orig;
      } else {
        source = raw;
      }
      var translated = t(source);
      if (translated !== source) {
        map[name] = { orig: source, applied: translated, lang: currentLang };
        el.setAttribute(name, translated);
      } else {
        map[name] = { orig: source, applied: source, lang: currentLang };
        if (raw !== source) el.setAttribute(name, source);
      }
    });
  }

  function localizeTree(root) {
    if (!root) return;
    if (root.nodeType === 3) {
      localizeTextNode(root);
      return;
    }
    if (root.nodeType !== 1 && root.nodeType !== 9 && root.nodeType !== 11) return;
    if (root.nodeType === 1) {
      if (shouldSkip(root)) return;
      localizeAttributes(root);
    }
    if (!document.createTreeWalker) return;
    var walker = document.createTreeWalker(root, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT, {
      acceptNode: function (node) {
        if (node.nodeType === 1 && shouldSkip(node)) return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      }
    }, false);
    var node;
    while ((node = walker.nextNode())) {
      if (node.nodeType === 3) localizeTextNode(node);
      else localizeAttributes(node);
    }
  }

  var titleState = { source: null, applied: null, lang: null };

  function localizeTitle() {
    var current = document.title || '';
    if (currentLang === 'en') {
      if (titleState.source === null) {
        titleState = { source: current, applied: current, lang: 'en' };
        return;
      }
      if (current === titleState.applied) {
        if (titleState.lang !== 'en' && titleState.source !== current) {
          document.title = titleState.source;
        }
        titleState.applied = titleState.source;
        titleState.lang = 'en';
        return;
      }
      titleState = { source: current, applied: current, lang: 'en' };
      return;
    }
    var source;
    if (titleState.source !== null && current === titleState.applied) {
      if (titleState.lang === currentLang) return;
      source = titleState.source;
    } else {
      source = current;
    }
    var outCore = translateCore(collapse(source));
    if (outCore !== collapse(source)) {
      titleState = { source: source, applied: outCore, lang: currentLang };
      if (document.title !== outCore) document.title = outCore;
    } else {
      titleState = { source: source, applied: source, lang: currentLang };
      if (document.title !== source) document.title = source;
    }
  }

  var metaState = { source: null, applied: null, lang: null };

  function localizeMeta() {
    var meta = document.querySelector('meta[name="description"]');
    if (!meta) return;
    var current = meta.getAttribute('content') || '';
    if (currentLang === 'en') {
      if (metaState.source === null) {
        metaState = { source: current, applied: current, lang: 'en' };
        return;
      }
      if (current === metaState.applied) {
        if (metaState.lang !== 'en' && metaState.source !== current) {
          meta.setAttribute('content', metaState.source);
        }
        metaState.applied = metaState.source;
        metaState.lang = 'en';
        return;
      }
      metaState = { source: current, applied: current, lang: 'en' };
      return;
    }
    var source;
    if (metaState.source !== null && current === metaState.applied) {
      if (metaState.lang === currentLang) return;
      source = metaState.source;
    } else {
      source = current;
    }
    var outCore = translateCore(collapse(source));
    if (outCore !== collapse(source)) {
      metaState = { source: source, applied: outCore, lang: currentLang };
      if ((meta.getAttribute('content') || '') !== outCore) meta.setAttribute('content', outCore);
    } else {
      metaState = { source: source, applied: source, lang: currentLang };
      if ((meta.getAttribute('content') || '') !== source) meta.setAttribute('content', source);
    }
  }

  var observer = null;

  function handleMutations(mutations) {
    for (var i = 0; i < mutations.length; i++) {
      var mutation = mutations[i];
      if (mutation.type === 'characterData') {
        localizeTextNode(mutation.target);
      } else if (mutation.type === 'attributes') {
        localizeAttributes(mutation.target);
      } else if (mutation.type === 'childList') {
        for (var j = 0; j < mutation.addedNodes.length; j++) {
          var added = mutation.addedNodes[j];
          if (added.nodeType === 3) localizeTextNode(added);
          else if (added.nodeType === 1) localizeTree(added);
        }
      }
    }
  }

  function startObserver() {
    if (!window.MutationObserver || !document.body || observer) return;
    observer = new MutationObserver(handleMutations);
    observer.observe(document.body, {
      childList: true,
      subtree: true,
      characterData: true,
      attributes: true,
      attributeFilter: ATTRS
    });
  }

  function applyLanguage(lang) {
    currentLang = normalizeLang(lang);
    var root = document.documentElement;
    root.setAttribute('lang', currentLang);
    if (root.classList) {
      root.classList.toggle('lang-ml', currentLang === 'ml');
      root.classList.toggle('lang-hi', currentLang === 'hi');
    }
    try {
      localStorage.setItem(STORAGE_KEY, currentLang);
    } catch (e) {}
    localizeTitle();
    localizeMeta();
    if (document.body) localizeTree(document.body);
    try {
      window.dispatchEvent(new CustomEvent(LANG_EVENT, { detail: { lang: currentLang } }));
    } catch (e) {}
    return currentLang;
  }

  function injectStyles() {
    if (!document.head || document.getElementById('sentinel-i18n-style')) return;
    var style = document.createElement('style');
    style.id = 'sentinel-i18n-style';
    style.textContent =
      '.sentinel-lang-switcher{display:inline-flex;align-items:center;gap:4px;vertical-align:middle;}' +
      '.sentinel-lang-label{font-size:13px;line-height:1;}' +
      '.sentinel-lang-select{background:rgba(10,16,28,0.7);color:#e2e8f0;border:1px solid rgba(255,215,0,0.28);' +
      'border-radius:9999px;padding:5px 8px;font-size:11px;font-weight:700;cursor:pointer;outline:none;' +
      'font-family:inherit;backdrop-filter:blur(8px);max-width:120px;}' +
      '.sentinel-lang-select:hover{border-color:rgba(255,215,0,0.6);}' +
      '.sentinel-lang-select:focus-visible{box-shadow:0 0 0 2px rgba(255,213,79,0.5);}' +
      '.sentinel-lang-select option{background:#0d1322;color:#e2e8f0;}' +
      'html.lang-ml body, html.lang-ml button, html.lang-ml input, html.lang-ml select, html.lang-ml textarea {' +
      'font-family:"Inter","Noto Sans Malayalam","Manjari",system-ui,sans-serif;}' +
      'html.lang-hi body, html.lang-hi button, html.lang-hi input, html.lang-hi select, html.lang-hi textarea {' +
      'font-family:"Inter","Noto Sans Devanagari",system-ui,sans-serif;}';
    document.head.appendChild(style);
  }

  function patchCanvas() {
    if (patchCanvas.done) return;
    patchCanvas.done = true;
    if (typeof window.CanvasRenderingContext2D === 'undefined') return;
    var proto = window.CanvasRenderingContext2D.prototype;
    ['fillText', 'strokeText'].forEach(function (name) {
      var original = proto[name];
      if (typeof original !== 'function') return;
      proto[name] = function (text) {
        var args = Array.prototype.slice.call(arguments);
        if (typeof args[0] === 'string' && currentLang !== 'en') {
          args[0] = t(args[0]);
        }
        return original.apply(this, args);
      };
    });
    var originalMeasure = proto.measureText;
    if (typeof originalMeasure === 'function') {
      proto.measureText = function (text) {
        if (typeof text === 'string' && currentLang !== 'en') {
          text = t(text);
        }
        return originalMeasure.call(this, text);
      };
    }
  }

  function LanguageSwitcher(props) {
    var R = window.React;
    if (!R) return null;
    var state = R.useState(currentLang);
    var lang = state[0];
    var setLang = state[1];

    R.useEffect(function () {
      function sync(event) {
        if (event && event.type === 'storage') {
          if (event.key === STORAGE_KEY) applyLanguage(event.newValue);
          return;
        }
        setLang(currentLang);
      }
      window.addEventListener(LANG_EVENT, sync);
      window.addEventListener('storage', sync);
      return function () {
        window.removeEventListener(LANG_EVENT, sync);
        window.removeEventListener('storage', sync);
      };
    }, []);

    var handleChange = function (e) {
      var next = e.target.value;
      setLang(applyLanguage(next));
    };

    return R.createElement('div', {
      className: 'sentinel-lang-switcher ' + (props && props.className ? props.className : ''),
      'data-no-i18n': 'true',
      'data-sentinel-i18n': 'switcher'
    },
      R.createElement('span', { className: 'sentinel-lang-label', 'aria-hidden': 'true' }, '🌐'),
      R.createElement('select', {
        className: 'sentinel-lang-select',
        value: lang,
        onChange: handleChange,
        'aria-label': 'Select language / ഭാഷ തിരഞ്ഞെടുക്കുക',
        title: 'Language / ഭാഷ',
        'data-no-i18n': 'true'
      }, LANGUAGES.map(function (language) {
        return R.createElement('option', {
          key: language.code,
          value: language.code,
          'data-no-i18n': 'true'
        }, language.nativeLabel);
      }))
    );
  }

  function useI18n() {
    var R = window.React;
    var state = R.useState(currentLang);
    var lang = state[0];
    var setLang = state[1];

    R.useEffect(function () {
      function sync(event) {
        if (event && event.type === 'storage') {
          if (event.key === STORAGE_KEY) applyLanguage(event.newValue);
          return;
        }
        setLang(currentLang);
      }
      window.addEventListener(LANG_EVENT, sync);
      window.addEventListener('storage', sync);
      return function () {
        window.removeEventListener(LANG_EVENT, sync);
        window.removeEventListener('storage', sync);
      };
    }, []);

    return {
      lang: lang,
      language: lang,
      languages: LANGUAGES,
      setLanguage: applyLanguage,
      toggleLanguage: function () {
        return applyLanguage(currentLang === 'en' ? 'ml' : currentLang === 'ml' ? 'hi' : 'en');
      },
      t: t
    };
  }

  function registerTranslations(map, lang) {
    if (!map) return;
    var targetLang = lang === 'ml' || lang === 'hi' ? lang : (currentLang === 'hi' ? 'hi' : 'ml');
    var dict = DICTS[targetLang];
    Object.keys(map).forEach(function (key) {
      dict[collapse(key)] = map[key];
    });
    if (currentLang !== 'en' && document.body) localizeTree(document.body);
    localizeTitle();
    localizeMeta();
  }

  function init() {
    injectStyles();
    patchCanvas();
    currentLang = storedLang();
    var root = document.documentElement;
    root.setAttribute('lang', currentLang);
    if (root.classList) {
      root.classList.toggle('lang-ml', currentLang === 'ml');
      root.classList.toggle('lang-hi', currentLang === 'hi');
    }
    localizeTitle();
    localizeMeta();
    if (currentLang !== 'en' && document.body) localizeTree(document.body);
    startObserver();
    try {
      window.dispatchEvent(new CustomEvent(LANG_EVENT, { detail: { lang: currentLang } }));
    } catch (e) {}
  }

  window.SentinelI18n = {
    LANGUAGES: LANGUAGES,
    STORAGE_KEY: STORAGE_KEY,
    getLanguage: function () {
      return currentLang;
    },
    setLanguage: applyLanguage,
    toggleLanguage: function () {
      return applyLanguage(currentLang === 'en' ? 'ml' : currentLang === 'ml' ? 'hi' : 'en');
    },
    t: t,
    translate: t,
    registerTranslations: registerTranslations,
    apply: function (root) {
      localizeTree(root || document.body);
    },
    LanguageSwitcher: LanguageSwitcher,
    useI18n: useI18n
  };

  if (typeof window.t !== 'function') {
    window.t = t;
  }
  if (typeof window.SentinelLanguageSwitcher !== 'function') {
    window.SentinelLanguageSwitcher = LanguageSwitcher;
  }

  currentLang = storedLang();

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
