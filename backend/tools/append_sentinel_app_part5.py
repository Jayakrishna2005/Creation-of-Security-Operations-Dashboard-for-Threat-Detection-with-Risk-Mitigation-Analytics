# append_sentinel_app_part5.py
# Appends Module 3: Risk Prioritization & Security Intelligence

part5 = r'''
/* ══════════════════════════════════════════════════════════════
   11. MODULE 3: RISK PRIORITIZATION & SECURITY INTELLIGENCE
   ══════════════════════════════════════════════════════════════ */
function RiskResponseView({ incidents, onSelectIncident, onUpdateIncidentStatus, onApplyAction }) {
  // What-If Calculator Sliders State
  const [severitySlider, setSeveritySlider] = useState(90);
  const [assetSlider, setAssetSlider] = useState(95);
  const [vulnSlider, setVulnSlider] = useState(85);

  // Transparent Normalized Formula: Risk = (Threat Severity * Asset Criticality * Vulnerability Exposure) / 10000 * 100
  const calculatedRisk = Math.min(100, Math.round((severitySlider * assetSlider * vulnSlider) / 10000));

  const columns = ['new', 'investigating', 'contained', 'resolved'];
  const columnTitles = {
    new: '🔴 Triage Queue (New)',
    investigating: '🟡 Active Investigation',
    contained: '🔵 Contained / Mitigated',
    resolved: '🟢 Closed / Hardened'
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
      {/* Module Header Banner */}
      <div className="glass-panel" style={{ padding: '16px 20px', background: 'linear-gradient(180deg, #1A1005 0%, var(--bg-surface-1) 100%)', border: '1px solid rgba(249, 115, 22, 0.35)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <span style={{ fontSize: 24 }}>⚡</span>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <h2 style={{ fontSize: 16, fontWeight: 800, color: '#FFFFFF' }}>Module 3: Risk Prioritization & Security Intelligence Module</h2>
                <span className="severity-pill pill-high">Dynamic Scoring</span>
              </div>
              <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 2 }}>
                Evaluates composite risk across threat severity, asset tier, and CVE exposure. Correlates indicators into attack scenarios with 1-click SOAR playbooks.
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', gap: 8 }}>
            <span className="severity-pill pill-critical">4 High-Impact Incidents</span>
            <span className="severity-pill pill-cyan">SOAR Playbooks Active</span>
          </div>
        </div>
      </div>

      {/* Force-Directed Event Correlation Graph */}
      <div className="glass-panel" style={{ padding: 18 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
          <div>
            <div style={{ fontSize: 13, fontWeight: 700, color: '#FFFFFF' }}>Interactive Multi-Entity Event Correlation Graph</div>
            <div style={{ fontSize: 10.5, color: 'var(--text-faint)' }}>Force-directed topological linkage connecting threat actors, CVEs, compromised hosts, and target databases</div>
          </div>
          <span style={{ fontSize: 10, color: 'var(--text-faint)' }}>🖱️ Drag nodes to inspect kill chain clusters</span>
        </div>

        <EventCorrelationGraph onNodeClick={(node) => console.log('Node selected:', node)} />
      </div>

      {/* Transparent Risk Score Formula & Interactive "What-If" Calculator */}
      <div className="glass-panel" style={{ padding: 18 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
          <div>
            <div style={{ fontSize: 13, fontWeight: 700, color: '#FFFFFF' }}>Transparent Multi-Factor Risk Formula & Interactive "What-If" Simulator</div>
            <div style={{ fontSize: 10.5, color: 'var(--text-faint)' }}>Adjust the real-time sliders below to simulate how threat severity and asset criticality impact the composite risk score</div>
          </div>
          <RadialGauge
            value={calculatedRisk}
            size={70}
            strokeWidth={7}
            color={calculatedRisk >= 75 ? '#EF4444' : calculatedRisk >= 50 ? '#F97316' : '#10B981'}
            label="RISK"
          />
        </div>

        <div style={{ background: 'var(--bg-surface-2)', padding: '10px 14px', borderRadius: 6, border: '1px solid var(--border-subtle)', marginBottom: 14 }}>
          <div style={{ fontSize: 10, fontWeight: 700, color: 'var(--cyan)', textTransform: 'uppercase', marginBottom: 2 }}>Mathematical Formulation</div>
          <code style={{ fontSize: 12, color: '#FFFFFF' }}>
            Risk Score = (Threat Severity &times; Asset Criticality &times; Vulnerability Exposure) / 100 = <span style={{ color: calculatedRisk >= 75 ? '#EF4444' : '#F97316', fontWeight: 800 }}>{calculatedRisk} / 100</span>
          </code>
        </div>

        {/* 3 Interactive Sliders */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16 }}>
          <div className="glass-card">
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11.5, marginBottom: 6 }}>
              <span style={{ fontWeight: 700, color: '#FFFFFF' }}>Threat Severity Weight</span>
              <span style={{ color: '#EF4444', fontWeight: 800, fontFamily: 'var(--font-mono)' }}>{severitySlider}%</span>
            </div>
            <input
              type="range"
              min="0"
              max="100"
              value={severitySlider}
              onChange={e => setSeveritySlider(parseInt(e.target.value))}
              style={{ width: '100%', accentColor: '#EF4444' }}
            />
            <div style={{ fontSize: 9.5, color: 'var(--text-faint)', marginTop: 4 }}>Based on CVSS exploitability & MITRE technique impact</div>
          </div>

          <div className="glass-card">
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11.5, marginBottom: 6 }}>
              <span style={{ fontWeight: 700, color: '#FFFFFF' }}>Asset Criticality Weight</span>
              <span style={{ color: '#8B5CF6', fontWeight: 800, fontFamily: 'var(--font-mono)' }}>{assetSlider}%</span>
            </div>
            <input
              type="range"
              min="0"
              max="100"
              value={assetSlider}
              onChange={e => setAssetSlider(parseInt(e.target.value))}
              style={{ width: '100%', accentColor: '#8B5CF6' }}
            />
            <div style={{ fontSize: 9.5, color: 'var(--text-faint)', marginTop: 4 }}>Crown jewel tiers: Tier 1 (100) vs Workstation (50)</div>
          </div>

          <div className="glass-card">
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11.5, marginBottom: 6 }}>
              <span style={{ fontWeight: 700, color: '#FFFFFF' }}>Vulnerability Exposure</span>
              <span style={{ color: '#22D3EE', fontWeight: 800, fontFamily: 'var(--font-mono)' }}>{vulnSlider}%</span>
            </div>
            <input
              type="range"
              min="0"
              max="100"
              value={vulnSlider}
              onChange={e => setVulnSlider(parseInt(e.target.value))}
              style={{ width: '100%', accentColor: '#22D3EE' }}
            />
            <div style={{ fontSize: 9.5, color: 'var(--text-faint)', marginTop: 4 }}>Known Exploited Vulnerability (KEV) flag status</div>
          </div>
        </div>
      </div>

      {/* Prioritized Incident Kanban Queue */}
      <div className="glass-panel" style={{ padding: 18 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
          <div>
            <div style={{ fontSize: 13, fontWeight: 700, color: '#FFFFFF' }}>Prioritized Incident Investigation Queue (SOAR Kanban)</div>
            <div style={{ fontSize: 10.5, color: 'var(--text-faint)' }}>Ranked by composite risk score. Click card to inspect evidence or advance containment status</div>
          </div>
          <span className="severity-pill pill-violet">Autonomous Triage</span>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 12 }}>
          {columns.map(col => {
            const colIncidents = incidents.filter(inc => inc.status === col);
            return (
              <div key={col} style={{ background: 'var(--bg-surface-2)', borderRadius: 8, padding: 10, border: '1px solid var(--border-subtle)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10, paddingBottom: 6, borderBottom: '1px solid var(--border-subtle)' }}>
                  <span style={{ fontSize: 11, fontWeight: 700, color: '#FFFFFF' }}>{columnTitles[col]}</span>
                  <span style={{ fontSize: 10, background: 'var(--bg-surface-3)', padding: '1px 6px', borderRadius: 4, color: 'var(--text-muted)' }}>
                    {colIncidents.length}
                  </span>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: 8, minHeight: 180 }}>
                  {colIncidents.map(inc => (
                    <div
                      key={inc.id}
                      style={{
                        background: 'var(--bg-surface-1)',
                        border: `1px solid ${inc.severity === 'critical' ? 'rgba(239, 68, 68, 0.4)' : 'var(--border-subtle)'}`,
                        borderRadius: 6,
                        padding: 10,
                        cursor: 'pointer',
                        transition: 'all 0.15s ease'
                      }}
                      onClick={() => onSelectIncident(inc)}
                      onMouseEnter={e => e.currentTarget.style.borderColor = 'var(--cyan)'}
                      onMouseLeave={e => e.currentTarget.style.borderColor = inc.severity === 'critical' ? 'rgba(239, 68, 68, 0.4)' : 'var(--border-subtle)'}
                    >
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 }}>
                        <span className={`severity-pill pill-${inc.severity}`}>{inc.severity}</span>
                        <span style={{ fontSize: 11, fontWeight: 800, color: '#EF4444', fontFamily: 'var(--font-mono)' }}>
                          Risk: {inc.riskScore}
                        </span>
                      </div>
                      <div style={{ fontSize: 11.5, fontWeight: 700, color: '#FFFFFF', marginBottom: 4 }}>{inc.title}</div>
                      <div style={{ fontSize: 10, color: 'var(--text-faint)', marginBottom: 6 }}>{inc.targetAsset}</div>

                      {/* Action transition buttons */}
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: 6, borderTop: '1px solid var(--border-subtle)' }}>
                        <code style={{ fontSize: 9.5, color: 'var(--cyan)' }}>{inc.id}</code>
                        <div style={{ display: 'flex', gap: 4 }} onClick={e => e.stopPropagation()}>
                          {col !== 'resolved' && (
                            <button
                              className="cyber-btn"
                              style={{ fontSize: 9, padding: '2px 6px' }}
                              onClick={() => {
                                soundFX.playActionConfirmed();
                                const nextStatus = col === 'new' ? 'investigating' : col === 'investigating' ? 'contained' : 'resolved';
                                onUpdateIncidentStatus(inc.id, nextStatus);
                              }}
                            >
                              Advance ➔
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Crown-Jewel Asset Risk Table */}
      <div className="glass-panel" style={{ padding: 18 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
          <div>
            <div style={{ fontSize: 13, fontWeight: 700, color: '#FFFFFF' }}>High-Value & Crown-Jewel Asset Risk Catalog</div>
            <div style={{ fontSize: 10.5, color: 'var(--text-faint)' }}>Continuous asset vulnerability posture and real-time threat exposure index</div>
          </div>
          <span className="severity-pill pill-violet">Tier 1 Flagged</span>
        </div>

        <div className="cyber-table-wrap">
          <table className="cyber-table">
            <thead>
              <tr>
                <th>Asset Name</th>
                <th>IP / Subnet</th>
                <th>Infrastructure Type</th>
                <th>Asset Tier</th>
                <th>Criticality Score</th>
                <th>Active Threats</th>
                <th>Exposure Status</th>
                <th>Data Classification</th>
              </tr>
            </thead>
            <tbody>
              {ASSETS_CATALOG.map(ast => (
                <tr key={ast.id}>
                  <td><span style={{ fontWeight: 700, color: '#FFFFFF' }}>{ast.name}</span></td>
                  <td><code style={{ color: 'var(--cyan)' }}>{ast.ip}</code></td>
                  <td style={{ color: 'var(--text-muted)' }}>{ast.type}</td>
                  <td>
                    <span className={`severity-pill ${ast.tier.includes('Tier 1') ? 'pill-violet' : 'pill-cyan'}`}>
                      {ast.tier.split(' - ')[0]}
                    </span>
                  </td>
                  <td>
                    <span style={{
                      fontWeight: 800,
                      fontFamily: 'var(--font-mono)',
                      color: ast.criticality >= 90 ? '#EF4444' : '#F97316'
                    }}>
                      {ast.criticality}/100
                    </span>
                  </td>
                  <td>
                    <span style={{ color: ast.activeThreats > 0 ? '#EF4444' : '#10B981', fontWeight: 700 }}>
                      {ast.activeThreats} active
                    </span>
                  </td>
                  <td>
                    <span className={`severity-pill ${ast.status === 'under_attack' ? 'pill-critical' : ast.status === 'compromised' ? 'pill-critical' : 'pill-low'}`}>
                      {ast.status.replace('_', ' ').toUpperCase()}
                    </span>
                  </td>
                  <td style={{ fontSize: 10.5, color: 'var(--text-muted)' }}>{ast.dataClassification}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
'''

with open("build_sentinel_app.py", "a", encoding="utf-8") as f:
    f.write(part5)

print("Part 5 appended successfully!")
