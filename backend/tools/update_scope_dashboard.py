# Python script to update build_clean_dashboard.py with ProjectScopeCard and enhanced module labels

with open("build_clean_dashboard.py", "r", encoding="utf-8") as f:
    content = f.read()

# 1. Update NAV_TABS
old_nav_tabs = """const NAV_TABS = [
  { id: 'overview', icon: '🏠', label: 'Executive SOC Overview', desc: 'Unified dashboard uniting all 4 internship modules' },
  { id: 'module1', icon: '🌐', label: 'Module 1: Threat Intelligence & Data', desc: 'Security data aggregation, CVE intelligence, MITRE ATT&CK' },
  { id: 'module2', icon: '🤖', label: 'Module 2: AI Threat Detection & Files', desc: 'Random Forest classifier, Isolation Forest, log file risk analyzer', isNew: true },
  { id: 'module3', icon: '⚡', label: 'Module 3: Risk Prioritization & Defense', desc: 'Dynamic weighted risk scoring formula & 1-click containment' },
  { id: 'module4', icon: '📊', label: 'Module 4: Security Monitoring & Reports', desc: 'Executive CISO reporting platform with ReportLab PDF export' }
];"""

new_nav_tabs = """const NAV_TABS = [
  { id: 'overview', icon: '🏠', label: 'Executive SOC Overview', desc: 'Unified project statement, live posture health & architecture' },
  { id: 'module1', icon: '🌐', label: 'Module 1: Security Data Aggregation & Threat Intel', desc: 'Telemetry ingestion, CVE intelligence, MITRE ATT&CK mapping' },
  { id: 'module2', icon: '🤖', label: 'Module 2: AI-Based Threat Detection & Anomalies', desc: 'Random Forest, Isolation Forest, 1-click log risk analyzer', isNew: true },
  { id: 'module3', icon: '⚡', label: 'Module 3: Risk Prioritization & Intelligence', desc: 'Multi-source correlation, dynamic risk scoring & containment' },
  { id: 'module4', icon: '📊', label: 'Module 4: Threat Monitoring & Security Reports', desc: 'Real-time attack trends, executive CISO ReportLab PDF export' }
];"""

if old_nav_tabs in content:
    content = content.replace(old_nav_tabs, new_nav_tabs)
    print("Replaced NAV_TABS")
else:
    print("WARNING: old_nav_tabs not found")

# 2. Add ProjectScopeCard component before OverviewPage
project_scope_code = """/* ── Project Statement & 5 Key Outcomes Showcase ── */
function ProjectScopeCard({ onSwitchTab }) {
  const [expanded, setExpanded] = useState(true);

  const outcomes = [
    {
      id: 1,
      icon: '🤖',
      title: 'AI Threat Identification & Prioritization',
      tech: 'Random Forest & Scikit-Learn',
      status: 'VERIFIED',
      desc: 'Multi-class attack classification (Ransomware, Brute-Force, C2, Port Scans) trained on 1,200 events.',
      moduleTab: 'module2'
    },
    {
      id: 2,
      icon: '⚖️',
      title: 'Automated Threat Scoring & Risk Assessment',
      tech: 'Dynamic Weighted Formula (0–100)',
      status: 'VERIFIED',
      desc: 'Normalized scoring: 35% Threat Severity + 25% Asset Tier + 20% Anomaly + 20% CVE Exposure.',
      moduleTab: 'module3'
    },
    {
      id: 3,
      icon: '🔍',
      title: 'Abnormal Security Activity Detection',
      tech: 'Isolation Forest (Contamination=0.15)',
      status: 'VERIFIED',
      desc: 'Unsupervised outlier engine detecting unusual login bursts, port scans, and data transfers.',
      moduleTab: 'module2'
    },
    {
      id: 4,
      icon: '🛡️',
      title: 'Real-Time Posture Health Visibility',
      tech: 'Live Health Dial (74 → 100/100)',
      status: 'LIVE DEMO',
      desc: 'Continuous enterprise health tracking with 3 dynamic 1-click remediation buttons to simulate posture hardening.',
      moduleTab: 'overview'
    },
    {
      id: 5,
      icon: '⚡',
      title: 'Actionable Intelligence & Response',
      tech: '1-Click SOAR & ReportLab PDF',
      status: 'VERIFIED',
      desc: 'Instant host quarantine, threat IP blocking, and automated executive CISO PDF & Pandas CSV report exports.',
      moduleTab: 'module4'
    }
  ];

  return (
    <div className="card" style={{
      background: 'linear-gradient(180deg, #0b1a30 0%, #0d1f3b 100%)',
      border: '1px solid rgba(59,130,246,0.35)',
      padding: '16px 18px',
      boxShadow: '0 4px 20px rgba(0,0,0,0.25)'
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{
            fontSize: 22,
            background: 'rgba(59,130,246,0.15)',
            border: '1px solid rgba(59,130,246,0.3)',
            borderRadius: 8,
            width: 38,
            height: 38,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}>🎯</div>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
              <h2 style={{ fontSize: 15, fontWeight: 800, color: '#f1f5f9', letterSpacing: 0.3, margin: 0 }}>
                PROJECT: AI-ASSISTED THREAT DETECTION DASHBOARD
              </h2>
              <span className="pill p-blue" style={{ fontSize: 10 }}>Infosys Internship Project</span>
            </div>
            <div style={{ fontSize: 11, color: '#94a3b8', marginTop: 2 }}>
              Tagline: <i style={{ color: '#60a5fa' }}>"Detect Threats. Analyze Risks. Secure Systems."</i> &bull; 4 Core Syllabus Modules Fully Implemented
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <button
            className="tbtn"
            style={{ fontSize: 11, padding: '5px 12px', background: 'var(--s2)', border: '1px solid var(--b)' }}
            onClick={() => setExpanded(!expanded)}
          >
            {expanded ? '▲ Collapse Project Statement' : '▼ View Statement & 5 Outcomes'}
          </button>
        </div>
      </div>

      {expanded && (
        <div style={{ marginTop: 14, paddingTop: 14, borderTop: '1px solid rgba(255,255,255,0.06)' }}>
          <div style={{
            background: 'rgba(15, 23, 42, 0.65)',
            borderLeft: '3px solid #3b82f6',
            borderRadius: '0 6px 6px 0',
            padding: '10px 14px',
            marginBottom: 14
          }}>
            <div style={{ fontSize: 10, fontWeight: 700, color: '#60a5fa', textTransform: 'uppercase', letterSpacing: 0.5, marginBottom: 3 }}>
              📋 Official Project Statement & Objective
            </div>
            <div style={{ fontSize: 11.5, color: '#cbd5e1', lineHeight: 1.55 }}>
              An AI-powered cybersecurity monitoring and threat detection platform that assists security analysts in identifying, prioritizing, and responding to potential cyber threats through intelligent analytics and real-time security monitoring. By leveraging machine learning algorithms (Random Forest, Isolation Forest), threat intelligence feeds, anomaly detection, and event analytics, the platform provides actionable insights into organizational cybersecurity risks.
            </div>
          </div>

          <div style={{ marginBottom: 12 }}>
            <div style={{ fontSize: 11, fontWeight: 700, color: '#94a3b8', marginBottom: 8, display: 'flex', alignItems: 'center', gap: 6 }}>
              <span>🏆</span>
              <span>5 Core Project Outcomes (100% Implemented & Verified):</span>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 10 }}>
              {outcomes.map(o => (
                <div
                  key={o.id}
                  onClick={() => o.moduleTab && onSwitchTab(o.moduleTab)}
                  style={{
                    background: 'var(--s1)',
                    border: '1px solid var(--b)',
                    borderRadius: 6,
                    padding: '10px',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    cursor: o.moduleTab ? 'pointer' : 'default',
                    transition: 'all 0.2s ease'
                  }}
                >
                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 }}>
                      <span style={{ fontSize: 16 }}>{o.icon}</span>
                      <span style={{ fontSize: 8.5, fontWeight: 800, padding: '1px 5px', borderRadius: 3, background: 'rgba(34,197,94,0.15)', color: '#22c55e', border: '1px solid rgba(34,197,94,0.3)' }}>
                        ✓ DONE
                      </span>
                    </div>
                    <div style={{ fontSize: 11, fontWeight: 700, color: '#f1f5f9', lineHeight: 1.3, marginBottom: 4 }}>
                      {o.title}
                    </div>
                    <div style={{ fontSize: 9.5, color: '#60a5fa', fontWeight: 600, marginBottom: 4 }}>
                      {o.tech}
                    </div>
                    <div style={{ fontSize: 9.5, color: '#94a3b8', lineHeight: 1.35 }}>
                      {o.desc}
                    </div>
                  </div>
                  {o.moduleTab && (
                    <div style={{ marginTop: 8, fontSize: 9, color: '#38bdf8', fontWeight: 600, display: 'flex', alignItems: 'center', gap: 3 }}>
                      <span>Test in Module</span> ➔
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap', paddingTop: 8, borderTop: '1px solid rgba(255,255,255,0.04)' }}>
            <span style={{ fontSize: 10.5, fontWeight: 700, color: '#64748b' }}>Key Technologies:</span>
            {[
              ['🤖 Scikit-Learn ML', '#22c55e'],
              ['🌲 Isolation Forest (Anomalies)', '#22c55e'],
              ['🌳 Random Forest (Classifier)', '#22c55e'],
              ['⚡ FastAPI Backend (Port 8000)', '#60a5fa'],
              ['🛡️ MITRE ATT&CK Matrix', '#f59e0b'],
              ['🔒 CVE / NVD Intelligence', '#ef4444'],
              ['📄 ReportLab PDF Reports', '#c084fc'],
              ['📊 Pandas Forensics', '#38bdf8']
            ].map(([lbl, clr]) => (
              <span key={lbl} style={{
                fontSize: 9.5,
                padding: '2px 8px',
                background: 'var(--s2)',
                border: '1px solid var(--b)',
                borderRadius: 4,
                color: clr,
                fontWeight: 600
              }}>
                {lbl}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

"""

overview_marker = "/* ══════════════════════════════════════════════════════════════\n   TAB 1: EXECUTIVE SOC OVERVIEW (COMBINES ALL 4 MODULES)\n   ══════════════════════════════════════════════════════════════ */\nfunction OverviewPage({ onSwitchTab }) {"
if overview_marker in content:
    content = content.replace(overview_marker, overview_marker[:overview_marker.find("function OverviewPage")] + project_scope_code + "function OverviewPage({ onSwitchTab }) {")
    print("Added ProjectScopeCard component")
else:
    print("WARNING: overview_marker not found")

# 3. Add <ProjectScopeCard onSwitchTab={onSwitchTab} /> inside OverviewPage
card_marker = """  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
      {/* Executive Command Center */}
      <PostureCommandCenter />"""

card_replacement = """  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
      {/* Project Scope & 5 Outcomes Hero */}
      <ProjectScopeCard onSwitchTab={onSwitchTab} />

      {/* Executive Command Center */}
      <PostureCommandCenter />"""

if card_marker in content:
    content = content.replace(card_marker, card_replacement)
    print("Added <ProjectScopeCard /> to OverviewPage")
else:
    print("WARNING: card_marker not found")

# 4. Update the 4 Module Cards inside OverviewPage with exact prompt names
old_module_cards = """      {/* 4 Core Internship Modules Navigation Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 12 }}>
        <div
          onClick={() => onSwitchTab('module1')}
          className="card"
          style={{ cursor: 'pointer', transition: 'all 0.2s ease', border: '1px solid rgba(59,130,246,0.3)', padding: 14 }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 }}>
            <span style={{ fontSize: 20 }}>🌐</span>
            <span className="pill p-blue">Module 1</span>
          </div>
          <div style={{ fontSize: 13, fontWeight: 700, color: '#f1f5f9' }}>Threat Intelligence & Data Layer</div>
          <div style={{ fontSize: 11, color: '#94a3b8', marginTop: 3 }}>
            Security logs, MITRE ATT&CK mapping, and CVE vulnerability intelligence.
          </div>
          <div style={{ marginTop: 8, fontSize: 10.5, color: '#60a5fa', fontWeight: 600 }}>Explore Module 1 ➔</div>
        </div>

        <div
          onClick={() => onSwitchTab('module2')}
          className="card"
          style={{ cursor: 'pointer', transition: 'all 0.2s ease', border: '1px solid rgba(34,197,94,0.3)', padding: 14 }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 }}>
            <span style={{ fontSize: 20 }}>🤖</span>
            <span className="pill p-green">Module 2</span>
          </div>
          <div style={{ fontSize: 13, fontWeight: 700, color: '#f1f5f9' }}>AI Threat Detection & File Scanner</div>
          <div style={{ fontSize: 11, color: '#94a3b8', marginTop: 3 }}>
            Random Forest classifier, Isolation Forest anomaly outlier detection.
          </div>
          <div style={{ marginTop: 8, fontSize: 10.5, color: '#22c55e', fontWeight: 600 }}>Scan Log Files ➔</div>
        </div>

        <div
          onClick={() => onSwitchTab('module3')}
          className="card"
          style={{ cursor: 'pointer', transition: 'all 0.2s ease', border: '1px solid rgba(249,115,22,0.3)', padding: 14 }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 }}>
            <span style={{ fontSize: 20 }}>⚡</span>
            <span className="pill p-orange">Module 3</span>
          </div>
          <div style={{ fontSize: 13, fontWeight: 700, color: '#f1f5f9' }}>Risk Prioritization & Defense</div>
          <div style={{ fontSize: 11, color: '#94a3b8', marginTop: 3 }}>
            Transparent weighted risk score formula (0-100) and 1-click containment.
          </div>
          <div style={{ marginTop: 8, fontSize: 10.5, color: '#f97316', fontWeight: 600 }}>Inspect Risks ➔</div>
        </div>

        <div
          onClick={() => onSwitchTab('module4')}
          className="card"
          style={{ cursor: 'pointer', transition: 'all 0.2s ease', border: '1px solid rgba(168,85,247,0.3)', padding: 14 }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 }}>
            <span style={{ fontSize: 20 }}>📊</span>
            <span className="pill p-purple">Module 4</span>
          </div>
          <div style={{ fontSize: 13, fontWeight: 700, color: '#f1f5f9' }}>Security Monitoring & Reports</div>
          <div style={{ fontSize: 11, color: '#94a3b8', marginTop: 3 }}>
            Executive CISO reporting suite, 1-click PDF download via ReportLab.
          </div>
          <div style={{ marginTop: 8, fontSize: 10.5, color: '#c084fc', fontWeight: 600 }}>Export PDF Report ➔</div>
        </div>
      </div>"""

new_module_cards = """      {/* 4 Core Internship Modules Navigation Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 12 }}>
        <div
          onClick={() => onSwitchTab('module1')}
          className="card"
          style={{ cursor: 'pointer', transition: 'all 0.2s ease', border: '1px solid rgba(59,130,246,0.3)', padding: 14 }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 }}>
            <span style={{ fontSize: 20 }}>🌐</span>
            <span className="pill p-blue">Module 1</span>
          </div>
          <div style={{ fontSize: 13, fontWeight: 700, color: '#f1f5f9' }}>Security Data & Threat Intelligence</div>
          <div style={{ fontSize: 11, color: '#94a3b8', marginTop: 3 }}>
            Log collection, normalization, CVE intelligence, and MITRE ATT&CK framework mapping.
          </div>
          <div style={{ marginTop: 8, fontSize: 10.5, color: '#60a5fa', fontWeight: 600 }}>Explore Module 1 ➔</div>
        </div>

        <div
          onClick={() => onSwitchTab('module2')}
          className="card"
          style={{ cursor: 'pointer', transition: 'all 0.2s ease', border: '1px solid rgba(34,197,94,0.3)', padding: 14 }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 }}>
            <span style={{ fontSize: 20 }}>🤖</span>
            <span className="pill p-green">Module 2</span>
          </div>
          <div style={{ fontSize: 13, fontWeight: 700, color: '#f1f5f9' }}>AI Threat Detection & Anomalies</div>
          <div style={{ fontSize: 11, color: '#94a3b8', marginTop: 3 }}>
            Isolation Forest anomalies, Random Forest classifier, and 1-click forensic log scanner.
          </div>
          <div style={{ marginTop: 8, fontSize: 10.5, color: '#22c55e', fontWeight: 600 }}>Scan Log Files ➔</div>
        </div>

        <div
          onClick={() => onSwitchTab('module3')}
          className="card"
          style={{ cursor: 'pointer', transition: 'all 0.2s ease', border: '1px solid rgba(249,115,22,0.3)', padding: 14 }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 }}>
            <span style={{ fontSize: 20 }}>⚡</span>
            <span className="pill p-orange">Module 3</span>
          </div>
          <div style={{ fontSize: 13, fontWeight: 700, color: '#f1f5f9' }}>Risk Prioritization & Intelligence</div>
          <div style={{ fontSize: 11, color: '#94a3b8', marginTop: 3 }}>
            Multi-source correlation, dynamic risk score formula (0-100), and 1-click containment.
          </div>
          <div style={{ marginTop: 8, fontSize: 10.5, color: '#f97316', fontWeight: 600 }}>Inspect Risks ➔</div>
        </div>

        <div
          onClick={() => onSwitchTab('module4')}
          className="card"
          style={{ cursor: 'pointer', transition: 'all 0.2s ease', border: '1px solid rgba(168,85,247,0.3)', padding: 14 }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 }}>
            <span style={{ fontSize: 20 }}>📊</span>
            <span className="pill p-purple">Module 4</span>
          </div>
          <div style={{ fontSize: 13, fontWeight: 700, color: '#f1f5f9' }}>Threat Monitoring & Reporting</div>
          <div style={{ fontSize: 11, color: '#94a3b8', marginTop: 3 }}>
            Real-time attack trends, executive CISO suite, and ReportLab PDF & Pandas CSV export.
          </div>
          <div style={{ marginTop: 8, fontSize: 10.5, color: '#c084fc', fontWeight: 600 }}>Export PDF Report ➔</div>
        </div>
      </div>"""

if old_module_cards in content:
    content = content.replace(old_module_cards, new_module_cards)
    print("Updated 4 Module Cards in OverviewPage")
else:
    print("WARNING: old_module_cards not found")

# 5. Update Sidebar branding text
old_branding = """        <div className="sidebar-logo">
          <div className="logo-mark">🛡️</div>
          <div className="logo-text">
            <h2>CYBERGUARD AI</h2>
            <p>Infosys Internship Project</p>
          </div>
        </div>"""

new_branding = """        <div className="sidebar-logo">
          <div className="logo-mark">🛡️</div>
          <div className="logo-text">
            <h2>CYBERGUARD AI</h2>
            <p style={{ color: '#38bdf8', fontWeight: 600 }}>AI Threat Detection</p>
          </div>
        </div>"""

if old_branding in content:
    content = content.replace(old_branding, new_branding)
    print("Updated Sidebar branding")
else:
    print("WARNING: old_branding not found")

with open("build_clean_dashboard.py", "w", encoding="utf-8") as f:
    f.write(content)

print("build_clean_dashboard.py updated successfully!")
