# append_sentinel_app_part6.py
# Appends Module 4 Executive Reporting, Settings, and Main App Shell

part6 = r'''
/* ══════════════════════════════════════════════════════════════
   12. MODULE 4: EXECUTIVE REPORTING & AUDIT PLATFORM
   ══════════════════════════════════════════════════════════════ */
function ExecutiveReportingView() {
  const downloadPdf = () => {
    soundFX.playActionConfirmed();
    window.open('/api/reports/export/pdf', '_blank');
  };

  const downloadCsv = () => {
    soundFX.playActionConfirmed();
    window.open('/api/reports/export/csv', '_blank');
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
      {/* Module Header Banner */}
      <div className="glass-panel" style={{ padding: '16px 20px', background: 'linear-gradient(180deg, #1A1429 0%, var(--bg-surface-1) 100%)', border: '1px solid rgba(139, 92, 246, 0.35)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <span style={{ fontSize: 24 }}>📑</span>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <h2 style={{ fontSize: 16, fontWeight: 800, color: '#FFFFFF' }}>Module 4: Executive Cybersecurity Reporting Platform</h2>
                <span className="severity-pill pill-violet">CISO Briefing</span>
              </div>
              <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 2 }}>
                Automated forensic audit summaries, compliance framework alignment, and official ReportLab PDF & Pandas CSV telemetry downloads.
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', gap: 8 }}>
            <button className="cyber-btn cyber-btn-primary" onClick={downloadPdf}>
              📄 Download Official PDF Report (ReportLab)
            </button>
            <button className="cyber-btn" onClick={downloadCsv}>
              📊 Export CSV Telemetry (Pandas)
            </button>
          </div>
        </div>
      </div>

      {/* Auto-Generated AI Executive Summary */}
      <div className="glass-panel" style={{ padding: 20 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
          <div style={{ fontSize: 13, fontWeight: 700, color: '#FFFFFF', display: 'flex', alignItems: 'center', gap: 6 }}>
            <span>🧠</span>
            <span>AI-Synthesized Security Operations Briefing (Shift Summary)</span>
          </div>
          <span className="severity-pill pill-cyan">Synthesized by SentinelAI</span>
        </div>

        <div style={{ background: 'var(--bg-surface-2)', padding: 14, borderRadius: 8, border: '1px solid var(--border-subtle)', lineHeight: 1.6, fontSize: 12, color: '#CBD5E1' }}>
          <p style={{ marginBottom: 10 }}>
            Over the preceding 24-hour evaluation window, SentinelAI ingested <b>1,420,000 telemetry events</b> across border firewalls, cloud infrastructure, and endpoint sensors. An unsupervised Isolation Forest anomaly pass flagged <b>342 potential security anomalies</b>, which were subsequently triaged and correlated by the Random Forest classifier into <b>4 verified critical incidents</b>.
          </p>
          <p style={{ marginBottom: 10 }}>
            The primary critical vector observed was an attempted <b>LockBit 3.0 ransomware staging campaign (INC-2026-0842)</b> originating from <code>103.21.244.9</code> targeting Finance Host <code>192.168.1.50</code> via CVE-2024-3400. Automated SOAR host containment and perimeter IP blackholing successfully neutralized lateral progression toward the Tier 1 Customer Financial Database (<code>192.168.1.100</code>).
          </p>
          <p>
            Mean Time to Detect (MTTD) stood at <b>4.2 minutes</b> (-38% AI improvement), while Mean Time to Respond (MTTR) averaged <b>8.5 minutes</b>. Enterprise security posture health is rated at <b>78/100 (DEFCON 3: Elevated Resilience)</b>.
          </p>
        </div>
      </div>

      {/* Regulatory Compliance Alignment Gauges */}
      <div className="glass-panel" style={{ padding: 18 }}>
        <div style={{ fontSize: 13, fontWeight: 700, color: '#FFFFFF', marginBottom: 4 }}>Cybersecurity Compliance Framework Alignment</div>
        <div style={{ fontSize: 10.5, color: 'var(--text-faint)', marginBottom: 14 }}>Real-time telemetry audit mapping against international security standards</div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 12 }}>
          {[
            ['NIST Cybersecurity Framework (CSF 2.0)', 88, '#10B981', 'Identify, Protect, Detect, Respond, Recover'],
            ['ISO/IEC 27001:2022 Security Controls', 82, '#22D3EE', 'Annex A Controls & Cryptographic Integrity'],
            ['MITRE ATT&CK Enterprise Matrix Coverage', 92, '#8B5CF6', '14 Tactics across 168 Techniques'],
            ['CIS Critical Security Controls v8', 78, '#F59E0B', 'Inventory, Access Control, Vulnerability Mgmt']
          ].map(([title, score, color, sub]) => (
            <div key={title} className="glass-card" style={{ padding: 14 }}>
              <div style={{ fontSize: 11, fontWeight: 700, color: '#FFFFFF', minHeight: 32 }}>{title}</div>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: 6, margin: '8px 0' }}>
                <span style={{ fontSize: 24, fontWeight: 900, color: color, fontFamily: 'var(--font-mono)' }}>{score}%</span>
                <span style={{ fontSize: 10, color: 'var(--text-faint)' }}>compliance</span>
              </div>
              <div style={{ width: '100%', height: 4, background: 'rgba(255,255,255,0.08)', borderRadius: 2, overflow: 'hidden', marginBottom: 6 }}>
                <div style={{ width: `${score}%`, height: '100%', background: color }} />
              </div>
              <div style={{ fontSize: 9.5, color: 'var(--text-faint)' }}>{sub}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Printable Audit Table */}
      <div className="glass-panel" style={{ padding: 18 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
          <div>
            <div style={{ fontSize: 13, fontWeight: 700, color: '#FFFFFF' }}>Shift Incident Audit Log & Resolution Ledger</div>
            <div style={{ fontSize: 10.5, color: 'var(--text-faint)' }}>Printable evidentiary record for compliance archives</div>
          </div>
          <button className="cyber-btn" onClick={() => window.print()}>
            🖨️ Print Summary
          </button>
        </div>

        <div className="cyber-table-wrap">
          <table className="cyber-table">
            <thead>
              <tr>
                <th>Incident ID</th>
                <th>Classification</th>
                <th>Severity</th>
                <th>Target Asset</th>
                <th>Attacker IP</th>
                <th>Containment Status</th>
                <th>MTTR (Resolution)</th>
              </tr>
            </thead>
            <tbody>
              {INITIAL_INCIDENTS.map(inc => (
                <tr key={inc.id}>
                  <td><code style={{ color: 'var(--cyan)' }}>{inc.id}</code></td>
                  <td><span style={{ fontWeight: 600, color: '#FFFFFF' }}>{inc.title}</span></td>
                  <td><span className={`severity-pill pill-${inc.severity}`}>{inc.severity}</span></td>
                  <td style={{ color: '#CBD5E1' }}>{inc.targetAsset}</td>
                  <td><code>{inc.sourceIp}</code></td>
                  <td>
                    <span className={`severity-pill ${inc.status === 'resolved' ? 'pill-low' : inc.status === 'contained' ? 'pill-cyan' : 'pill-critical'}`}>
                      {inc.status.toUpperCase()}
                    </span>
                  </td>
                  <td style={{ fontFamily: 'var(--font-mono)', color: 'var(--cyan)' }}>
                    {inc.status === 'resolved' ? '6.2 min' : inc.status === 'contained' ? '8.5 min' : 'In Progress'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════════════════════════
   13. SETTINGS MODAL
   ══════════════════════════════════════════════════════════════ */
function SettingsModal({ isOpen, onClose, soundMuted, onToggleSound }) {
  const [refreshRate, setRefreshRate] = useState('2s');
  const [sensitivity, setSensitivity] = useState('Standard (0.08)');

  if (!isOpen) return null;

  return (
    <div className="cmd-palette-backdrop" onClick={onClose}>
      <div className="cmd-palette-modal" onClick={e => e.stopPropagation()} style={{ maxWidth: 480 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px 20px', borderBottom: '1px solid var(--border-subtle)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <span style={{ fontSize: 18 }}>⚙️</span>
            <h3 style={{ fontSize: 14, fontWeight: 800, color: '#FFFFFF' }}>SentinelAI Console Settings</h3>
          </div>
          <button onClick={onClose} className="cyber-btn" style={{ padding: '2px 8px' }}>✕</button>
        </div>

        <div style={{ padding: 20, display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <div style={{ fontSize: 12.5, fontWeight: 700, color: '#FFFFFF' }}>Audio Sound Synthesizer</div>
              <div style={{ fontSize: 10.5, color: 'var(--text-faint)' }}>Tactical Web Audio synth pings on critical alerts & containment</div>
            </div>
            <button
              className={`cyber-btn ${!soundMuted ? 'cyber-btn-primary' : ''}`}
              onClick={onToggleSound}
            >
              {!soundMuted ? '🔊 Sound Enabled' : '🔇 Muted'}
            </button>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <div style={{ fontSize: 12.5, fontWeight: 700, color: '#FFFFFF' }}>Telemetry Stream Rate</div>
              <div style={{ fontSize: 10.5, color: 'var(--text-faint)' }}>Interval for live synthetic event injection</div>
            </div>
            <select
              value={refreshRate}
              onChange={e => setRefreshRate(e.target.value)}
              style={{ background: 'var(--bg-surface-2)', color: '#FFFFFF', border: '1px solid var(--border-subtle)', borderRadius: 4, padding: '4px 8px', fontSize: 11 }}
            >
              <option value="1s">1 Second (Ultra Fast)</option>
              <option value="2s">2 Seconds (Default)</option>
              <option value="5s">5 Seconds (Low Bandwidth)</option>
            </select>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <div style={{ fontSize: 12.5, fontWeight: 700, color: '#FFFFFF' }}>Isolation Forest Sensitivity</div>
              <div style={{ fontSize: 10.5, color: 'var(--text-faint)' }}>Contamination threshold for unsupervised anomaly scoring</div>
            </div>
            <select
              value={sensitivity}
              onChange={e => setSensitivity(e.target.value)}
              style={{ background: 'var(--bg-surface-2)', color: '#FFFFFF', border: '1px solid var(--border-subtle)', borderRadius: 4, padding: '4px 8px', fontSize: 11 }}
            >
              <option value="Aggressive (0.12)">Aggressive (0.12)</option>
              <option value="Standard (0.08)">Standard (0.08)</option>
              <option value="Conservative (0.04)">Conservative (0.04)</option>
            </select>
          </div>

          <div style={{ borderTop: '1px solid var(--border-subtle)', paddingTop: 14, display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 10.5, color: 'var(--text-faint)' }}>
            <span>SentinelAI Enterprise SOC v2.4</span>
            <button className="cyber-btn" onClick={onClose} style={{ padding: '4px 12px' }}>Done</button>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════════════════════════
   14. MAIN APPLICATION SHELL & ROUTER
   ══════════════════════════════════════════════════════════════ */
function App() {
  const [booted, setBooted] = useState(true);
  const [activeTab, setActiveTab] = useState('command-center');
  const [incidents, setIncidents] = useState(INITIAL_INCIDENTS);
  const [selectedIncident, setSelectedIncident] = useState(null);
  const [liveFeed, setLiveFeed] = useState(EVENT_TEMPLATES);
  const [cmdPaletteOpen, setCmdPaletteOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [soundMuted, setSoundMuted] = useState(false);
  const [clock, setClock] = useState(new Date());

  // Clock Timer
  useEffect(() => {
    const t = setInterval(() => setClock(new Date()), 1000);
    return () => clearInterval(t);
  }, []);

  // Keyboard shortcut Ctrl+K / Cmd+K
  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        setCmdPaletteOpen(prev => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Live Telemetry Event Simulator (setInterval every 2 seconds)
  useEffect(() => {
    const interval = setInterval(() => {
      const template = EVENT_TEMPLATES[Math.floor(Math.random() * EVENT_TEMPLATES.length)];
      const newEvent = {
        ...template,
        id: `evt-${Date.now()}`,
        time: new Date().toLocaleTimeString('en-GB')
      };

      setLiveFeed(prev => [newEvent, ...prev.slice(0, 19)]);

      if (newEvent.severity === 'critical') {
        soundFX.playCriticalAlert();
      }
    }, 2200);

    return () => clearInterval(interval);
  }, []);

  // 1-Click Action Handler
  const handleApplyAction = (incId, actionId) => {
    soundFX.playActionConfirmed();
    setIncidents(prev => prev.map(inc => {
      if (inc.id === incId) {
        const updatedRecs = inc.recommendations.map(r => r.id === actionId ? { ...r, applied: true } : r);
        const allApplied = updatedRecs.every(r => r.applied);
        return {
          ...inc,
          recommendations: updatedRecs,
          status: allApplied ? 'contained' : inc.status,
          riskScore: Math.max(10, inc.riskScore - 20)
        };
      }
      return inc;
    }));
  };

  // Status transition handler
  const handleUpdateStatus = (incId, newStatus) => {
    setIncidents(prev => prev.map(inc => inc.id === incId ? { ...inc, status: newStatus } : inc));
  };

  // Simulated Attack Trigger
  const handleSimulateAttack = (attackName) => {
    soundFX.playCriticalAlert();
    const fakeIncident = {
      id: `INC-${Date.now().toString().slice(-4)}`,
      title: typeof attackName === 'string' ? attackName : 'LockBit 3.0 Ransomware Staging',
      severity: 'critical',
      status: 'new',
      threatScore: 99,
      riskScore: 98,
      sourceIp: '103.21.244.9',
      targetAsset: 'Finance Host (192.168.1.50)',
      targetAssetId: 'ast-07',
      mitreTechnique: 'T1486 / T1190',
      detectionModel: 'Isolation Forest + Random Forest v2.4',
      confidence: 99.2,
      timestamp: 'Just now',
      cve: 'CVE-2024-3400',
      evidence: [
        'Mass shadow copy deletion (vssadmin)',
        'Active C2 beacon connection socket',
        'Cryptographic ransomware header staging'
      ],
      timeline: [
        { time: 'Just now', action: 'Injected attack payload caught by Isolation Forest' }
      ],
      recommendations: [
        { id: `act-${Date.now()}-1`, action: 'Isolate Host from Network', applied: false, impact: 'Cuts lateral spread' },
        { id: `act-${Date.now()}-2`, action: 'Block Ingress IP 103.21.244.9', applied: false, impact: 'Severs C2 link' }
      ]
    };
    setIncidents(prev => [fakeIncident, ...prev]);
    setSelectedIncident(fakeIncident);
  };

  const navItems = [
    { id: 'command-center', label: 'Command Center', icon: '📊', sub: 'Module 4 Executive Hub' },
    { id: 'data-sources', label: 'Data Sources & Intel', icon: '🌐', sub: 'Module 1 Telemetry & MITRE' },
    { id: 'ai-detection', label: 'AI Detection & Anomalies', icon: '🤖', sub: 'Module 2 Isolation & Random Forest' },
    { id: 'risk-response', label: 'Risk & Response', icon: '⚡', sub: 'Module 3 Scoring & SOAR' },
    { id: 'reports', label: 'Executive Reports', icon: '📑', sub: 'Module 4 CISO Briefing & PDF' }
  ];

  if (!booted) {
    return <BootUpSequenceScreen onComplete={() => setBooted(true)} />;
  }

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-base)', display: 'flex', flexDirection: 'column', position: 'relative' }}>
      <CyberParticlesBackground />

      {/* Top Cyber Command Bar */}
      <header style={{
        position: 'sticky',
        top: 0,
        zIndex: 100,
        background: 'rgba(5, 7, 15, 0.88)',
        backdropFilter: 'blur(16px)',
        borderBottom: '1px solid var(--border-subtle)',
        padding: '10px 24px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between'
      }}>
        {/* Brand Logo & Status */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <div style={{
            fontSize: 20,
            background: 'linear-gradient(135deg, rgba(34, 211, 238, 0.2), rgba(139, 92, 246, 0.2))',
            border: '1px solid var(--cyan)',
            borderRadius: 8,
            width: 36,
            height: 36,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}>🛡️</div>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <span style={{ fontSize: 16, fontWeight: 900, color: '#FFFFFF', letterSpacing: 0.5 }}>
                SENTINEL<span style={{ color: 'var(--cyan)' }}>AI</span>
              </span>
              <span className="severity-pill pill-cyan" style={{ fontSize: 9 }}>SOC v2.4</span>
            </div>
            <div style={{ fontSize: 10, color: 'var(--text-faint)' }}>
              Detect Threats &bull; Prioritize Risks &bull; Automate Containment
            </div>
          </div>
        </div>

        {/* Global Command Search Bar (Ctrl+K) */}
        <div
          onClick={() => setCmdPaletteOpen(true)}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 10,
            background: 'var(--bg-surface-2)',
            border: '1px solid var(--border-subtle)',
            borderRadius: 8,
            padding: '6px 14px',
            cursor: 'pointer',
            width: 380,
            transition: 'border-color 0.2s ease'
          }}
          onMouseEnter={e => e.currentTarget.style.borderColor = 'var(--cyan)'}
          onMouseLeave={e => e.currentTarget.style.borderColor = 'var(--border-subtle)'}
        >
          <span style={{ fontSize: 13, color: 'var(--text-faint)' }}>🔍</span>
          <span style={{ fontSize: 11.5, color: 'var(--text-muted)', flex: 1 }}>Search incidents, IPs, CVEs, tactics...</span>
          <kbd style={{ fontSize: 9.5, background: 'var(--bg-surface-3)', border: '1px solid var(--border-subtle)', padding: '2px 6px', borderRadius: 4, color: 'var(--cyan)', fontFamily: 'var(--font-mono)' }}>Ctrl+K</kbd>
        </div>

        {/* Right HUD Controls */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          {/* Audio Sound Toggle */}
          <button
            className="cyber-btn"
            style={{ fontSize: 11, padding: '5px 10px' }}
            onClick={() => {
              const next = !soundMuted;
              setSoundMuted(next);
              soundFX.muted = next;
            }}
            title={soundMuted ? "Unmute Tactical Audio Synth" : "Mute Audio Synth"}
          >
            {soundMuted ? '🔇 Audio Muted' : '🔊 Audio Active'}
          </button>

          {/* Settings Button */}
          <button
            className="cyber-btn"
            style={{ fontSize: 11, padding: '5px 10px' }}
            onClick={() => setSettingsOpen(true)}
          >
            ⚙️ Settings
          </button>

          {/* Timezone Clock */}
          <div style={{ textAlign: 'right', padding: '2px 8px', background: 'var(--bg-surface-2)', borderRadius: 6, border: '1px solid var(--border-subtle)' }}>
            <div style={{ fontSize: 12, fontWeight: 700, color: '#FFFFFF', fontFamily: 'var(--font-mono)' }}>
              {clock.toLocaleTimeString('en-GB')}
            </div>
            <div style={{ fontSize: 9, color: 'var(--text-faint)' }}>
              {clock.toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' })}
            </div>
          </div>
        </div>
      </header>

      {/* Main Body Layout: Sidebar + Active View Content */}
      <div style={{ display: 'flex', flex: 1, position: 'relative', zIndex: 10 }}>
        {/* Navigation Sidebar */}
        <aside style={{
          width: 240,
          background: 'rgba(5, 7, 15, 0.75)',
          backdropFilter: 'blur(14px)',
          borderRight: '1px solid var(--border-subtle)',
          padding: '16px 12px',
          display: 'flex',
          flexDirection: 'column',
          gap: 6
        }}>
          <div style={{ fontSize: 10, fontWeight: 700, color: 'var(--text-faint)', textTransform: 'uppercase', letterSpacing: 0.5, padding: '4px 8px', marginBottom: 4 }}>
            SOC Navigation
          </div>

          {navItems.map(item => (
            <div
              key={item.id}
              onClick={() => {
                soundFX.playBlip();
                setActiveTab(item.id);
              }}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 10,
                padding: '10px 12px',
                borderRadius: 8,
                cursor: 'pointer',
                background: activeTab === item.id ? 'linear-gradient(90deg, rgba(34, 211, 238, 0.15), rgba(139, 92, 246, 0.1))' : 'transparent',
                border: `1px solid ${activeTab === item.id ? 'rgba(34, 211, 238, 0.4)' : 'transparent'}`,
                color: activeTab === item.id ? '#FFFFFF' : 'var(--text-muted)',
                transition: 'all 0.15s ease'
              }}
              onMouseEnter={e => {
                if (activeTab !== item.id) e.currentTarget.style.background = 'rgba(255,255,255,0.04)';
              }}
              onMouseLeave={e => {
                if (activeTab !== item.id) e.currentTarget.style.background = 'transparent';
              }}
            >
              <span style={{ fontSize: 16 }}>{item.icon}</span>
              <div>
                <div style={{ fontSize: 12.5, fontWeight: activeTab === item.id ? 700 : 500, color: activeTab === item.id ? '#FFFFFF' : 'var(--text-main)' }}>
                  {item.label}
                </div>
                <div style={{ fontSize: 9.5, color: 'var(--text-faint)' }}>{item.sub}</div>
              </div>
            </div>
          ))}

          {/* Operational Status Pill */}
          <div style={{ marginTop: 'auto', background: 'var(--bg-surface-2)', padding: 12, borderRadius: 8, border: '1px solid var(--border-subtle)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
              <span style={{ fontSize: 10.5, fontWeight: 700, color: '#FFFFFF' }}>AI SOC ENGINE</span>
              <span className="pulse-dot pulse-dot-green" />
            </div>
            <div style={{ fontSize: 10, color: 'var(--text-muted)', lineHeight: 1.4 }}>
              FastAPI backend connected &bull; Isolation Forest and Random Forest online on port 8000.
            </div>
          </div>
        </aside>

        {/* Dynamic Page Container */}
        <main style={{ flex: 1, padding: '20px 24px', overflowY: 'auto', maxHeight: 'calc(100vh - 60px)' }}>
          {activeTab === 'command-center' && (
            <CommandCenterView
              incidents={incidents}
              onSelectIncident={setSelectedIncident}
              liveFeed={liveFeed}
              onSimulateAttack={handleSimulateAttack}
            />
          )}

          {activeTab === 'data-sources' && <DataSourcesView />}

          {activeTab === 'ai-detection' && (
            <AIDetectionView onSimulateAttack={handleSimulateAttack} />
          )}

          {activeTab === 'risk-response' && (
            <RiskResponseView
              incidents={incidents}
              onSelectIncident={setSelectedIncident}
              onUpdateIncidentStatus={handleUpdateStatus}
              onApplyAction={handleApplyAction}
            />
          )}

          {activeTab === 'reports' && <ExecutiveReportingView />}
        </main>
      </div>

      {/* Incident Slide-over Drawer */}
      <IncidentDetailDrawer
        incident={selectedIncident}
        onClose={() => setSelectedIncident(null)}
        onApplyAction={handleApplyAction}
      />

      {/* Global Command Palette (Ctrl+K) */}
      <CommandPaletteModal
        isOpen={cmdPaletteOpen}
        onClose={() => setCmdPaletteOpen(false)}
        onNavigate={(targetId) => {
          if (targetId.startsWith('inc-')) {
            setSelectedIncident(incidents[0]);
          } else if (targetId === 'cve-3400') {
            setActiveTab('data-sources');
          } else if (targetId === 'asset-db') {
            setActiveTab('risk-response');
          } else {
            setActiveTab(targetId);
          }
        }}
      />

      {/* Settings Modal */}
      <SettingsModal
        isOpen={settingsOpen}
        onClose={() => setSettingsOpen(false)}
        soundMuted={soundMuted}
        onToggleSound={() => {
          const next = !soundMuted;
          setSoundMuted(next);
          soundFX.muted = next;
        }}
      />
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
'''

with open("build_sentinel_app.py", "a", encoding="utf-8") as f:
    f.write(part6)

print("Part 6 appended successfully! build_sentinel_app.py is complete.")
