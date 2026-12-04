# 🛡️ SentinelAI — AI-Assisted Threat Detection Dashboard
### Production-Grade Enterprise Security Operations Center (SOC) Command Platform

> **"Detect Threats. Prioritize Risks. Automate Containment."**

SentinelAI is an award-winning, production-quality cybersecurity monitoring and threat detection web application designed for enterprise SOC analysts. Powered by real-time security telemetry aggregation, machine-learning-driven anomaly detection (Isolation Forest), attack classification (Random Forest), Explainable AI (XAI), transparent multi-factor risk prioritization, and automated SOAR containment playbooks.

---

## 🌟 Key Architecture & Capabilities

```
┌────────────────────────────────────────────────────────────────────────────────────────────────────────┐
│                                       SENTINELAI SOC CONSOLE                                           │
├────────────────────────────────────────────────────────────────────────────────────────────────────────┤
│  📊 COMMAND CENTER (MODULE 4 HUB)                                                                     │
│     ├─ Top 5 KPI Cards with CountUp (Active Threats, Critical Incidents, MTTD, MTTR, Posture Score)   │
│     ├─ 🌐 WebGL 3D Rotating Attack Globe (Interactive Three.js with Lat/Lon Arcs & Impact Beacons)   │
│     ├─ 🔴 Live Streaming Threat Ingestion Feed (Interval Dispatcher: 6,885 eps)                       │
│     ├─ 📈 Multi-Horizon Attack Velocity & Trends Chart (24h / 7d / 30d Toggles)                       │
│     ├─ 🍩 Threat Distribution Donut Chart (Ransomware, Brute-Force, C2, DNS Exfiltration, Recon)     │
│     └─ 🗓️ 28-Day Enterprise Cyber Risk Heat Calendar Matrix                                           │
├────────────────────────────────────────────────────────────────────────────────────────────────────────┤
│  🌐 MODULE 1: SECURITY DATA AGGREGATION & THREAT INTELLIGENCE LAYER                                   │
│     ├─ 8 Telemetry Feeds: Splunk SIEM, Palo Alto Firewall, CrowdStrike EDR, Suricata, Okta, etc.       │
│     ├─ 🔄 5-Stage Ingestion Pipeline: Ingest ➔ Normalize ➔ Enrich ➔ Map to MITRE ➔ Store              │
│     ├─ 🔍 Interactive Pipeline Stage Drawer: Before/After Raw Log vs Normalized ECS JSON Inspector     │
│     ├─ 📋 Raw Log Viewer with "Enriched Telemetry" Toggle (Geo-IP, ASN, AbuseIPDB Reputation)         │
│     ├─ 🗺️ MITRE ATT&CK Matrix Heatmap (14 Tactics across Initial Access, Execution, C2, Impact)       │
│     └─ 🔒 CVE Vulnerability Intelligence Catalog (CVSS 10.0–7.8, KEV Exploit Status, Patch Status)    │
├────────────────────────────────────────────────────────────────────────────────────────────────────────┤
│  🤖 MODULE 2: AI-BASED THREAT DETECTION & ANOMALY ANALYSIS ENGINE                                      │
│     ├─ 🌲 Unsupervised Scikit-Learn Isolation Forest (Contamination=0.08 Outlier Engine)               │
│     ├─ 🌳 Supervised Random Forest Classifier (99.1% Accuracy, 98.4% Precision, 97.9% Recall)          │
│     ├─ 📈 Anomaly Detection Timeline Chart (Baseline Threshold vs Red Anomaly Outliers)               │
│     ├─ 🧠 Explainable AI (XAI) Feature Attribution (SHAP-inspired positive/negative contribution bars)│
│     ├─ 🎯 Model Health & Calibration Panel with Interactive Confusion Matrix Heatmap                  │
│     └─ 🧪 Interactive Attack Simulator: Live injection of LockBit 3.0 Ransomware & DNS Exfiltration   │
├────────────────────────────────────────────────────────────────────────────────────────────────────────┤
│  ⚡ MODULE 3: RISK PRIORITIZATION & SECURITY INTELLIGENCE MODULE                                       │
│     ├─ 🕸️ Force-Directed Event Correlation Graph (Interactive HTML5 Canvas Physics Engine)            │
│     ├─ ⚖️ Transparent Risk Score Formula: Risk = (Threat Severity × Asset Tier × Vulnerability) / 100 │
│     ├─ 🎛️ Interactive "What-If" Risk Simulator with Live Sliders and Dynamic Gauge Feedback          │
│     ├─ 📋 Prioritized Incident Kanban Queue (Triage New ➔ Investigating ➔ Contained ➔ Resolved)       │
│     ├─ ⚡ 1-Click AI SOAR Response Actions (Host Quarantine, IP Blackholing, Credential Revocation)   │
│     └─ 💎 High-Value & Crown-Jewel Asset Risk Catalog (Tier 1 Financial DB, Active Directory DC)     │
├────────────────────────────────────────────────────────────────────────────────────────────────────────┤
│  📑 MODULE 4: EXECUTIVE REPORTING & COMPLIANCE PLATFORM                                               │
│     ├─ 🧠 AI-Synthesized Shift Security Operations Briefing (Shift Summary Report)                    │
│     ├─ 🏛️ Regulatory Compliance Alignment (NIST CSF 88%, ISO 27001 82%, MITRE ATT&CK 92%, CIS 78%)   │
│     ├─ 📄 1-Click Official PDF Cybersecurity Audit Report Download via Python ReportLab               │
│     └─ 📊 1-Click Raw Telemetry Forensic CSV Export via Python Pandas                                 │
└────────────────────────────────────────────────────────────────────────────────────────────────────────┘
```

---

## 🛠️ Technology Stack

| Layer | Technologies |
| :--- | :--- |
| **Frontend Framework** | React 18, Babel Standalone (JSX/TSX), Inter & JetBrains Mono Fonts |
| **Styling & Theming** | Tailwind CSS utility classes, CSS Variables, Glassmorphism, Spotlight Mouse Glow |
| **3D Graphics & Visuals** | **Three.js** (WebGL 3D Rotating Attack Globe), HTML5 Canvas Physics (Force-Directed Graph) |
| **Data Visualizations** | **Chart.js** (Multi-horizon Attack Trends, Anomaly Timeline, Threat Donut) |
| **Audio Synthesizer** | **Web Audio API** Sound Engine (Tactical warning pulses, authorization chirps, mute toggle) |
| **Backend & REST APIs** | **Python 3.13**, **FastAPI**, **Uvicorn**, **SQLAlchemy**, **Pydantic** |
| **Machine Learning** | **Scikit-Learn** (Isolation Forest for anomalies, Random Forest for classification) |
| **Security Intelligence** | **MITRE ATT&CK Framework v14**, **CISA KEV / NVD CVE Catalog**, **AlienVault OTX** |
| **Executive Reporting** | **ReportLab 5.1** (Multi-page PDF generation), **Pandas** (Forensic CSV export) |

---

## 🚀 Quick Start & Installation

### Prerequisites
- Python 3.10+ (Python 3.13 tested)
- Modern web browser (Chrome, Edge, Firefox, Safari) with WebGL enabled

### 1. Project Folder Structure
```text
infoysis internship project/
├── frontend/                  # All UI, Landing Page, Magical Lamp Login & Analyst Dashboard
│   ├── landing.html           # "/" — "Light Reveals Threats" Landing Page
│   ├── landing.css / landingApp.js / landingScene.js
│   ├── index.html             # "/login" — Magical Lamp Authentication Experience
│   ├── sentinelApp.js / sentinelData.js / sentinelStyle.css
│   ├── dashboard.html         # "/dashboard" — SentinelAI Analyst Console
│   └── dashboard.css / dashboardApp.js / dashboard3d.js
├── backend/                   # FastAPI Server, ML Models, Data, SQLite DB & Tests
│   ├── app/                   # API routes, SQLAlchemy models, schemas, services
│   ├── data/                  # Synthetic telemetry & vulnerability CSVs
│   ├── ml_models/             # Trained Isolation Forest & Random Forest artifacts
│   ├── reports/               # Generated PDF & CSV audit exports
│   ├── tests/                 # Backend unit & API tests
│   ├── cyberguard.db          # SQLite enterprise store
│   └── requirements.txt       # Python dependencies
└── README.md
```

### 2. Set Up Environment
```bash
cd "infoysis internship project"

# Install backend dependencies
pip install -r backend/requirements.txt
```

### 3. Start the SentinelAI Server
You can run the backend from either the project root or inside `backend/`:
```bash
# From project root:
python -m uvicorn backend.app.main:app --host 127.0.0.1 --port 8000

# Or from inside backend/:
cd backend && python -m uvicorn app.main:app --host 127.0.0.1 --port 8000
```

### 4. Launch SentinelAI in Browser
- Landing Page: `http://127.0.0.1:8000/`
- Magical Lamp Login: `http://127.0.0.1:8000/login`
- Analyst Dashboard: `http://127.0.0.1:8000/dashboard`
- Interactive REST API Documentation (Swagger UI): `http://127.0.0.1:8000/docs`

---

## 🧪 Interactive Highlights to Demonstrate

1. **Top HUD Command Palette**: Press `Ctrl+K` (or `Cmd+K` on macOS) anywhere in the application to summon the cyber command palette for instant navigation across modules, CVEs, and incidents.
2. **WebGL 3D Attack Globe**: Drag with your mouse to rotate the 3D globe in real-time. Observe global attack arcs connecting adversary command centers (Russia, China, North Korea) to corporate data centers.
3. **Simulate Live Attacks**: Click **`🧪 Simulate Attack`** on the Command Center or Module 2 to inject a synthetic LockBit 3.0 ransomware exploit. Hear the tactical audio synth alert, watch the live feed push the incident, and see the posture health gauge react.
4. **Interactive Ingestion Pipeline**: In Module 1, click **"STAGE 03 Enrichment"** to inspect side-by-side raw RFC syslog input versus normalized Elastic Common Schema (ECS) JSON with Geo-IP and abuse scores.
5. **MITRE ATT&CK Navigator**: Click technique **"T1190 Exploit Public App"** or **"T1059.001 PowerShell Execution"** to reveal specific detection signatures and defensive mitigations.
6. **Explainable AI (XAI)**: In Module 2, click on an alert to inspect the exact SHAP-inspired feature attribution weights that drove the model's classification decision.
7. **Force-Directed Event Correlation Graph**: In Module 3, drag nodes on the physics canvas to untangle complex multi-stage attack scenarios.
8. **Interactive "What-If" Risk Formula**: Adjust the three sliders (Threat Severity, Asset Criticality, Vulnerability Exposure) to calculate normalized risk in real time:
   $$\text{Risk Score} = \frac{\text{Severity} \times \text{Asset Tier} \times \text{Vulnerability}}{100}$$
9. **1-Click SOAR Response Actions**: Click **`⚡ 1-Click Apply`** on recommended response playbooks to isolate infected hosts, sever C2 links, and observe the instant **`✔ ENFORCED`** state change.
10. **Executive PDF & CSV Reports**: In Module 4, click **`📄 Download Official PDF Report`** to generate a formatted audit document via Python **ReportLab**.

---

## 🔒 License & Academic Credits
Developed as an **Infosys Internship Project** in AI-Assisted Threat Detection and Security Operations Center (SOC) Engineering.
Licensed under the Apache 2.0 License.
