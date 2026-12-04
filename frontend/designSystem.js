/**
 * SentinelAI — Design System Component Showcase
 * Strictly follows /docs/design-notes.md and tokens.css
 * Clean, utilitarian, Linear/Datadog aesthetic.
 */

function DesignSystemShowcase({ onBackToApp }) {
  const [activeTab, setActiveTab] = useState('components');
  const [btnLoading, setBtnLoading] = useState(false);
  const [toastVisible, setToastVisible] = useState(true);

  return (
    <div style={{ maxWidth: 1200, margin: '0 auto', padding: '24px 20px', display: 'flex', flexDirection: 'column', gap: 24 }}>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', paddingBottom: 16, borderBottom: '1px solid var(--border-subtle)' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
            <span style={{ fontSize: 11, fontWeight: 600, color: 'var(--accent-primary)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
              Design Specification
            </span>
            <span style={{ color: 'var(--border-strong)' }}>/</span>
            <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>docs/design-notes.md</span>
          </div>
          <h1 style={{ fontSize: 20, fontWeight: 600, color: 'var(--text-primary)', letterSpacing: '-0.02em' }}>
            SentinelAI Design System & Component Library
          </h1>
          <p style={{ fontSize: 12.5, color: 'var(--text-muted)', marginTop: 4 }}>
            Neutral-first, dense, utilitarian design tokens engineered for enterprise tier-3 SOC workflows.
          </p>
        </div>

        {onBackToApp && (
          <button className="btn btn-primary" onClick={onBackToApp}>
            Return to SOC Console ➔
          </button>
        )}
      </div>

      {/* Tabs */}
      <div className="tabs-header">
        <button
          className={`tab-btn ${activeTab === 'components' ? 'active' : ''}`}
          onClick={() => setActiveTab('components')}
        >
          Core Components
        </button>
        <button
          className={`tab-btn ${activeTab === 'palette' ? 'active' : ''}`}
          onClick={() => setActiveTab('palette')}
        >
          Colors & Severity Scale
        </button>
        <button
          className={`tab-btn ${activeTab === 'typography' ? 'active' : ''}`}
          onClick={() => setActiveTab('typography')}
        >
          Typography & Data Tables
        </button>
        <button
          className={`tab-btn ${activeTab === 'states' ? 'active' : ''}`}
          onClick={() => setActiveTab('states')}
        >
          Feedback, Toasts & Empty States
        </button>
      </div>

      {/* TAB 1: CORE COMPONENTS */}
      {activeTab === 'components' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          {/* Buttons Section */}
          <div className="panel">
            <div className="panel-header">
              <div>
                <div className="panel-title">Buttons & Interactive Controls</div>
                <div className="panel-desc">6px radius, subtle border, weight contrast, no neon shadows</div>
              </div>
            </div>
            <div className="panel-body" style={{ display: 'flex', flexWrap: 'wrap', gap: 10, alignItems: 'center' }}>
              <button className="btn btn-primary">Primary Action</button>
              <button className="btn">Default Button</button>
              <button className="btn btn-destructive">Destructive Action</button>
              <button className="btn btn-ghost">Ghost Button</button>
              <button className="btn btn-sm">Small Button</button>
              <button
                className="btn"
                onClick={() => {
                  setBtnLoading(true);
                  setTimeout(() => setBtnLoading(false), 1200);
                }}
              >
                {btnLoading ? 'Applying...' : 'Click to Test Loading'}
              </button>
              <button className="btn" disabled>Disabled State</button>
            </div>
          </div>

          {/* Badges & Severity Chips */}
          <div className="panel">
            <div className="panel-header">
              <div>
                <div className="panel-title">Semantic Severity Badges & Status Chips</div>
                <div className="panel-desc">Muted background tint + 1px border. No saturated neon glow.</div>
              </div>
            </div>
            <div className="panel-body" style={{ display: 'flex', flexWrap: 'wrap', gap: 10, alignItems: 'center' }}>
              <span className="badge badge-critical">Critical</span>
              <span className="badge badge-high">High</span>
              <span className="badge badge-medium">Medium</span>
              <span className="badge badge-low">Low / Benign</span>
              <span className="badge badge-info">Informational</span>
              <span className="badge badge-accent">Enforced</span>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 12, color: 'var(--text-secondary)' }}>
                <span className="live-dot" /> Live Ingest Active
              </div>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 12, color: 'var(--text-secondary)' }}>
                <span className="live-dot-red" /> Breach in Progress
              </div>
            </div>
          </div>

          {/* Inputs & Form Controls */}
          <div className="panel">
            <div className="panel-header">
              <div>
                <div className="panel-title">Inputs & Filters</div>
                <div className="panel-desc">Compact 32px height, 1px subtle border, keyboard shortcut callouts</div>
              </div>
            </div>
            <div className="panel-body" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 14 }}>
              <div>
                <label style={{ display: 'block', fontSize: 11, color: 'var(--text-muted)', marginBottom: 4 }}>Filter Query</label>
                <div style={{ position: 'relative' }}>
                  <input className="input" style={{ width: '100%', paddingRight: 40 }} placeholder="Filter by IP, CIDR, hash..." />
                  <span style={{ position: 'absolute', right: 8, top: 7, fontSize: 10, color: 'var(--text-faint)', fontFamily: 'var(--font-mono)' }}>⌘K</span>
                </div>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: 11, color: 'var(--text-muted)', marginBottom: 4 }}>Time Range Selector</label>
                <select className="input" style={{ width: '100%' }}>
                  <option>Last 15 minutes</option>
                  <option>Last 1 hour</option>
                  <option>Last 24 hours</option>
                  <option>Last 7 days</option>
                </select>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: 11, color: 'var(--text-muted)', marginBottom: 4 }}>Severity Filter</label>
                <select className="input" style={{ width: '100%' }}>
                  <option>All Severities (Any)</option>
                  <option>Critical & High Only</option>
                  <option>Medium & Above</option>
                </select>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: PALETTE & SEVERITY SCALE */}
      {activeTab === 'palette' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          <div className="panel">
            <div className="panel-header">
              <div>
                <div className="panel-title">Tonal Architecture (Neutral First)</div>
                <div className="panel-desc">#0E1116 base, #151A21 panels, #1C232C raised, #262E39 1px borders</div>
              </div>
            </div>
            <div className="panel-body" style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 12 }}>
              {[
                ['Canvas Base', '#0E1116', 'App canvas background'],
                ['Panel Surface', '#151A21', 'Container cards & tables'],
                ['Raised Surface', '#1C232C', 'Table headers & dropdowns'],
                ['1px Structural Border', '#262E39', 'Clean visual dividers']
              ].map(([name, hex, desc]) => (
                <div key={name} style={{ background: 'var(--bg-raised)', border: '1px solid var(--border-subtle)', borderRadius: 6, padding: 12 }}>
                  <div style={{ width: '100%', height: 36, background: hex, border: '1px solid var(--border-subtle)', borderRadius: 4, marginBottom: 8 }} />
                  <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--text-primary)' }}>{name}</div>
                  <div style={{ fontSize: 11, fontFamily: 'var(--font-mono)', color: 'var(--text-muted)' }}>{hex}</div>
                  <div style={{ fontSize: 10.5, color: 'var(--text-faint)', marginTop: 2 }}>{desc}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="panel">
            <div className="panel-header">
              <div>
                <div className="panel-title">Restrained Brand Accent & Semantic Colors</div>
                <div className="panel-desc">Saturated color carries strict operational meaning only</div>
              </div>
            </div>
            <div className="panel-body" style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 12 }}>
              {[
                ['Brand Accent', '#3B82F6', 'Active tabs, primary actions'],
                ['Critical', '#E5484D', 'Confirmed breaches & ransomware'],
                ['High', '#F08A24', 'Brute force & privilege escalation'],
                ['Medium', '#E5B800', 'Port scans & policy anomalies'],
                ['Low / Benign', '#3FB67D', 'Routine benign ingress']
              ].map(([name, hex, desc]) => (
                <div key={name} style={{ background: 'var(--bg-raised)', border: '1px solid var(--border-subtle)', borderRadius: 6, padding: 12 }}>
                  <div style={{ width: '100%', height: 36, background: hex, borderRadius: 4, marginBottom: 8 }} />
                  <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--text-primary)' }}>{name}</div>
                  <div style={{ fontSize: 11, fontFamily: 'var(--font-mono)', color: 'var(--text-muted)' }}>{hex}</div>
                  <div style={{ fontSize: 10.5, color: 'var(--text-faint)', marginTop: 2 }}>{desc}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: TYPOGRAPHY & DATA TABLES */}
      {activeTab === 'typography' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          {/* Typography Scale */}
          <div className="panel">
            <div className="panel-header">
              <div>
                <div className="panel-title">Typographic Scale (Inter UI + JetBrains Mono)</div>
                <div className="panel-desc">Sentence-case labels, tabular-nums for numerical statistics</div>
              </div>
            </div>
            <div className="panel-body" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', borderBottom: '1px solid var(--border-subtle)', paddingBottom: 6 }}>
                <span style={{ fontSize: 24, fontWeight: 700, color: 'var(--text-primary)', fontFamily: 'var(--font-mono)' }} className="tabular-nums">
                  6,812 eps &bull; 99.4%
                </span>
                <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>Display / KPI &bull; 24px Bold Tabular</span>
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', borderBottom: '1px solid var(--border-subtle)', paddingBottom: 6 }}>
                <span style={{ fontSize: 16, fontWeight: 600, color: 'var(--text-primary)' }}>
                  LockBit 3.0 Ransomware Staging (INC-2041)
                </span>
                <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>Section Heading &bull; 16px Semibold</span>
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', borderBottom: '1px solid var(--border-subtle)', paddingBottom: 6 }}>
                <span style={{ fontSize: 13, color: 'var(--text-primary)' }}>
                  Observed parent process w3wp.exe spawning powershell.exe with encoded arguments.
                </span>
                <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>Body Text &bull; 13px Regular</span>
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                <span style={{ fontSize: 11, color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>
                  103.21.244.9:4444 ➔ 192.168.1.50:443 (TCP SYN)
                </span>
                <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>Monospace Telemetry &bull; 11px Mono</span>
              </div>
            </div>
          </div>

          {/* Compact SOC Table Component */}
          <div className="panel">
            <div className="panel-header">
              <div>
                <div className="panel-title">Compact SOC Triage Table (32px Row Height)</div>
                <div className="panel-desc">Dense, utilitarian formatting with monospace IPs and action menus</div>
              </div>
              <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>Showing 3 of 1,200 events</span>
            </div>
            <div className="table-container">
              <table className="soc-table">
                <thead>
                  <tr>
                    <th>Severity</th>
                    <th>Incident Title</th>
                    <th>Source IP</th>
                    <th>Target Host</th>
                    <th>Detection Model</th>
                    <th>Age</th>
                    <th>Status</th>
                    <th style={{ textAlign: 'right' }}>Action</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><span className="badge badge-critical">Critical</span></td>
                    <td style={{ fontWeight: 600, color: 'var(--text-primary)' }}>LockBit 3.0 Ransomware Reverse Shell</td>
                    <td><code className="font-mono" style={{ color: 'var(--sev-critical)' }}>103.21.244.9</code></td>
                    <td><code className="font-mono">fin-db-02 (192.168.1.50)</code></td>
                    <td>RandomForest v2.4</td>
                    <td style={{ color: 'var(--text-muted)' }}>3m ago</td>
                    <td><span className="badge badge-high">Investigating</span></td>
                    <td style={{ textAlign: 'right' }}>
                      <button className="btn btn-sm">Inspect ➔</button>
                    </td>
                  </tr>
                  <tr>
                    <td><span className="badge badge-high">High</span></td>
                    <td style={{ fontWeight: 600, color: 'var(--text-primary)' }}>Kerberos Pre-Auth Spray Burst</td>
                    <td><code className="font-mono">185.220.101.5</code></td>
                    <td><code className="font-mono">dc-prod-01 (192.168.1.10)</code></td>
                    <td>IsolationForest v1.8</td>
                    <td style={{ color: 'var(--text-muted)' }}>14m ago</td>
                    <td><span className="badge badge-critical">New</span></td>
                    <td style={{ textAlign: 'right' }}>
                      <button className="btn btn-sm">Inspect ➔</button>
                    </td>
                  </tr>
                  <tr>
                    <td><span className="badge badge-medium">Medium</span></td>
                    <td style={{ fontWeight: 600, color: 'var(--text-primary)' }}>Sequential SYN Port Scan (1024 Ports)</td>
                    <td><code className="font-mono">194.26.29.112</code></td>
                    <td><code className="font-mono">edge-gw-01 (10.0.0.1)</code></td>
                    <td>Rule Engine</td>
                    <td style={{ color: 'var(--text-muted)' }}>1h ago</td>
                    <td><span className="badge badge-low">Contained</span></td>
                    <td style={{ textAlign: 'right' }}>
                      <button className="btn btn-sm">Inspect ➔</button>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* TAB 4: STATES, TOASTS & EMPTY STATES */}
      {activeTab === 'states' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          {/* Notification Toast Component */}
          {toastVisible && (
            <div style={{
              background: 'var(--bg-raised)',
              border: '1px solid var(--sev-critical-border)',
              borderLeft: '3px solid var(--sev-critical)',
              borderRadius: 'var(--radius-control)',
              padding: '12px 14px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <span className="badge badge-critical">Critical Alert</span>
                <div>
                  <div style={{ fontSize: 12.5, fontWeight: 600, color: 'var(--text-primary)' }}>
                    Host Quarantine Successfully Executed
                  </div>
                  <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>
                    EDR sensor severed all outbound network sockets for host fin-db-02 (192.168.1.50).
                  </div>
                </div>
              </div>
              <button className="btn btn-sm" onClick={() => setToastVisible(false)}>Dismiss</button>
            </div>
          )}

          {/* Skeleton Loaders */}
          <div className="panel">
            <div className="panel-header">
              <div>
                <div className="panel-title">Skeleton Loading States</div>
                <div className="panel-desc">Shaped exactly like the content they replace to prevent layout shift</div>
              </div>
            </div>
            <div className="panel-body" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <div className="skeleton" style={{ width: '40%', height: 16 }} />
              <div className="skeleton" style={{ width: '100%', height: 32 }} />
              <div className="skeleton" style={{ width: '85%', height: 32 }} />
              <div className="skeleton" style={{ width: '70%', height: 32 }} />
            </div>
          </div>

          {/* Clean Empty State */}
          <div className="panel">
            <div className="panel-body" style={{ textAlign: 'center', padding: '40px 20px' }}>
              <div style={{ fontSize: 28, color: 'var(--text-muted)', marginBottom: 8 }}>🛡️</div>
              <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--text-primary)', marginBottom: 4 }}>
                No Uncontained Critical Incidents
              </div>
              <div style={{ fontSize: 12, color: 'var(--text-muted)', maxWidth: 360, margin: '0 auto 16px', lineHeight: 1.5 }}>
                All 4 active attack kill-chains have been quarantined by automated SOAR playbooks. Ingestion pipeline is operating normally.
              </div>
              <button className="btn btn-primary">Refresh Telemetry Feed</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

window.DesignSystemShowcase = DesignSystemShowcase;
