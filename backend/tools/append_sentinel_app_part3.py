# append_sentinel_app_part3.py
# Appends Module 1: Data Sources & Threat Intelligence Layer

part3 = r'''
/* ══════════════════════════════════════════════════════════════
   9. MODULE 1: SECURITY DATA AGGREGATION & THREAT INTEL
   ══════════════════════════════════════════════════════════════ */
function DataSourcesView() {
  const [activeStage, setActiveStage] = useState(PIPELINE_STAGES[0]);
  const [selectedTechnique, setSelectedTechnique] = useState(null);
  const [logSearch, setLogSearch] = useState('');
  const [enrichedMode, setEnrichedMode] = useState(true);
  const [cveFilter, setCveFilter] = useState('ALL');

  const filteredCves = cveFilter === 'ALL'
    ? CVE_CATALOG
    : CVE_CATALOG.filter(c => c.severity.toUpperCase() === cveFilter);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
      {/* Module Overview Banner */}
      <div className="glass-panel" style={{ padding: '16px 20px', background: 'linear-gradient(180deg, #091326 0%, var(--bg-surface-1) 100%)', border: '1px solid rgba(34, 211, 238, 0.3)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <span style={{ fontSize: 24 }}>🌐</span>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <h2 style={{ fontSize: 16, fontWeight: 800, color: '#FFFFFF' }}>Module 1: Security Data Aggregation & Threat Intelligence Layer</h2>
                <span className="severity-pill pill-cyan">Live Telemetry Pipeline</span>
              </div>
              <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 2 }}>
                Normalizes disparate vendor schemas into ECS standard, enriches IOCs with AlienVault & AbuseIPDB, and correlates threats against MITRE ATT&CK.
              </div>
            </div>
          </div>
          <div style={{ display: 'flex', gap: 8 }}>
            <span className="severity-pill pill-low">8 Data Feeds Online</span>
            <span className="severity-pill pill-violet">6,885 EPS Total</span>
          </div>
        </div>
      </div>

      {/* 8 Connected Telemetry Data Source Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 12 }}>
        {INITIAL_DATA_SOURCES.map(src => (
          <SpotlightCard key={src.id} className="glass-panel" style={{ padding: 14 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 6 }}>
              <div>
                <div style={{ fontSize: 12, fontWeight: 700, color: '#FFFFFF' }}>{src.name}</div>
                <div style={{ fontSize: 10, color: 'var(--text-faint)' }}>{src.protocol}</div>
              </div>
              <span className={`severity-pill ${src.status === 'online' ? 'pill-low' : 'pill-medium'}`}>
                {src.status}
              </span>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginTop: 10 }}>
              <div>
                <div style={{ fontSize: 16, fontWeight: 900, color: 'var(--cyan)', fontFamily: 'var(--font-mono)' }}>
                  {src.eventsPerSec.toLocaleString()} <span style={{ fontSize: 10, color: 'var(--text-faint)' }}>eps</span>
                </div>
                <div style={{ fontSize: 9.5, color: 'var(--text-faint)' }}>Sync: {src.lastSync}</div>
              </div>
              <div style={{ textAlign: 'right' }}>
                <div style={{ fontSize: 11, fontWeight: 700, color: '#10B981' }}>{src.health}%</div>
                <div style={{ fontSize: 9, color: 'var(--text-faint)' }}>Health</div>
              </div>
            </div>
          </SpotlightCard>
        ))}
      </div>

      {/* Animated Pipeline Visualizer: Ingest -> Normalize -> Enrich -> Map to MITRE -> Store */}
      <div className="glass-panel" style={{ padding: 18 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
          <div>
            <div style={{ fontSize: 13, fontWeight: 700, color: '#FFFFFF' }}>End-to-End Telemetry Ingestion Pipeline</div>
            <div style={{ fontSize: 10.5, color: 'var(--text-faint)' }}>Click any pipeline stage to inspect parser metrics and before/after JSON transformations</div>
          </div>
          <span className="pulse-dot pulse-dot-green" />
        </div>

        {/* Pipeline Stage Buttons */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 10, marginBottom: 14 }}>
          {PIPELINE_STAGES.map((stg, idx) => (
            <div
              key={stg.id}
              onClick={() => setActiveStage(stg)}
              style={{
                background: activeStage.id === stg.id ? 'rgba(34, 211, 238, 0.12)' : 'var(--bg-surface-2)',
                border: `1px solid ${activeStage.id === stg.id ? 'var(--cyan)' : 'var(--border-subtle)'}`,
                borderRadius: 8,
                padding: '12px 14px',
                cursor: 'pointer',
                transition: 'all 0.2s ease',
                position: 'relative'
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 }}>
                <span style={{ fontSize: 10, fontWeight: 700, color: 'var(--cyan)' }}>STAGE 0{idx + 1}</span>
                <span style={{ fontSize: 9.5, color: 'var(--text-faint)' }}>{stg.latency}</span>
              </div>
              <div style={{ fontSize: 12.5, fontWeight: 700, color: '#FFFFFF' }}>{stg.name}</div>
              <div style={{ fontSize: 10, color: 'var(--text-faint)', marginTop: 2 }}>{stg.throughput}</div>
            </div>
          ))}
        </div>

        {/* Stage Detail & JSON Inspector Box */}
        {activeStage && (
          <div style={{ background: 'var(--bg-surface-1)', border: '1px solid var(--border-subtle)', borderRadius: 8, padding: 16 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
              <div>
                <span style={{ fontSize: 13, fontWeight: 800, color: 'var(--cyan)' }}>{activeStage.label}</span>
                <span style={{ fontSize: 11, color: 'var(--text-muted)', marginLeft: 8 }}>&bull; {activeStage.desc}</span>
              </div>
              <span className="severity-pill pill-cyan">Latency: {activeStage.latency}</span>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
              <div>
                <div style={{ fontSize: 10, fontWeight: 700, color: '#EF4444', textTransform: 'uppercase', marginBottom: 4 }}>Raw Input Log (Pre-Processing)</div>
                <pre style={{ background: 'var(--bg-base)', border: '1px solid var(--border-subtle)', borderRadius: 6, padding: 10, fontSize: 10.5, color: '#94A3B8', maxHeight: 130, overflowY: 'auto' }}>
                  {JSON.stringify(activeStage.sampleRaw, null, 2)}
                </pre>
              </div>
              <div>
                <div style={{ fontSize: 10, fontWeight: 700, color: '#10B981', textTransform: 'uppercase', marginBottom: 4 }}>Normalized ECS Document (Post-Enrichment)</div>
                <pre style={{ background: 'var(--bg-base)', border: '1px solid var(--border-subtle)', borderRadius: 6, padding: 10, fontSize: 10.5, color: '#38BDF8', maxHeight: 130, overflowY: 'auto' }}>
                  {JSON.stringify(activeStage.sampleTransformed, null, 2)}
                </pre>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Raw Log Viewer Table with Enriched Toggle */}
      <div className="glass-panel" style={{ padding: 18 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12, flexWrap: 'wrap', gap: 10 }}>
          <div>
            <div style={{ fontSize: 13, fontWeight: 700, color: '#FFFFFF' }}>Real-Time Raw Ingestion Stream</div>
            <div style={{ fontSize: 10.5, color: 'var(--text-faint)' }}>Filter across telemetry logs with live Geo-IP and reputation tags</div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, background: 'var(--bg-surface-2)', padding: '4px 10px', borderRadius: 6, border: '1px solid var(--border-subtle)' }}>
              <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>Enriched Telemetry:</span>
              <button
                className={`cyber-btn ${enrichedMode ? 'cyber-btn-primary' : ''}`}
                style={{ fontSize: 10, padding: '2px 8px' }}
                onClick={() => setEnrichedMode(!enrichedMode)}
              >
                {enrichedMode ? 'ON (Geo + Reputation)' : 'OFF (Raw Only)'}
              </button>
            </div>

            <input
              type="text"
              placeholder="Search logs by IP, event, port..."
              value={logSearch}
              onChange={e => setLogSearch(e.target.value)}
              style={{
                background: 'var(--bg-surface-2)',
                border: '1px solid var(--border-subtle)',
                borderRadius: 6,
                padding: '5px 12px',
                fontSize: 11.5,
                color: '#FFFFFF',
                outline: 'none',
                width: 220
              }}
            />
          </div>
        </div>

        <div className="cyber-table-wrap" style={{ maxHeight: 250 }}>
          <table className="cyber-table">
            <thead>
              <tr>
                <th>Timestamp</th>
                <th>Event Type</th>
                <th>Severity</th>
                <th>Source IP</th>
                <th>Destination</th>
                {enrichedMode && <th>Geo-IP / ASN</th>}
                {enrichedMode && <th>Threat Intel</th>}
                <th>Message</th>
              </tr>
            </thead>
            <tbody>
              {EVENT_TEMPLATES.map((evt, idx) => (
                <tr key={idx}>
                  <td><code style={{ fontSize: 10, color: 'var(--text-faint)' }}>09:{12 + idx}:44</code></td>
                  <td><span style={{ fontWeight: 600, color: '#FFFFFF' }}>{evt.eventType}</span></td>
                  <td><span className={`severity-pill pill-${evt.severity}`}>{evt.severity}</span></td>
                  <td><code style={{ color: evt.severity === 'critical' ? '#EF4444' : 'var(--cyan)' }}>{evt.sourceIp}</code></td>
                  <td><code style={{ color: '#94A3B8' }}>{evt.destIp}:{evt.destPort}</code></td>
                  {enrichedMode && (
                    <td>
                      <span style={{ fontSize: 10.5, color: '#CBD5E1' }}>
                        {evt.sourceIp.startsWith('103.') ? '🇷🇺 St. Petersburg (AS49505)' :
                         evt.sourceIp.startsWith('185.') ? '🇩🇪 Frankfurt (Tor Exit)' :
                         evt.sourceIp.startsWith('194.') ? '🇺🇦 Kyiv (Serverius)' : '🇺🇸 Ashburn (Corporate)'}
                      </span>
                    </td>
                  )}
                  {enrichedMode && (
                    <td>
                      <span style={{ fontSize: 10, color: evt.severity === 'critical' ? '#EF4444' : 'var(--cyan)', fontWeight: 600 }}>
                        {evt.threatIntel}
                      </span>
                    </td>
                  )}
                  <td style={{ color: 'var(--text-muted)' }}>{evt.msg}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* MITRE ATT&CK Matrix Heatmap (14 Tactics) */}
      <div className="glass-panel" style={{ padding: 18 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
          <div>
            <div style={{ fontSize: 13, fontWeight: 700, color: '#FFFFFF' }}>MITRE ATT&CK Enterprise Matrix Navigator (14 Tactics)</div>
            <div style={{ fontSize: 10.5, color: 'var(--text-faint)' }}>Click any technique cell to inspect threat telemetry, associated detections, and mitigation guidance</div>
          </div>
          <span className="severity-pill pill-violet">92% Coverage</span>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 8, overflowX: 'auto', paddingBottom: 6 }}>
          {MITRE_MATRIX_DATA.slice(0, 7).map(tac => (
            <div key={tac.tacticId} style={{ background: 'var(--bg-surface-2)', border: '1px solid var(--border-subtle)', borderRadius: 6, padding: 8 }}>
              <div style={{ fontSize: 9.5, color: 'var(--text-faint)', fontWeight: 700 }}>{tac.tacticId}</div>
              <div style={{ fontSize: 11, fontWeight: 700, color: '#FFFFFF', marginBottom: 6 }}>{tac.tacticName}</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                {tac.techniques.map(tec => (
                  <div
                    key={tec.id}
                    onClick={() => setSelectedTechnique({ ...tec, tactic: tac.tacticName })}
                    style={{
                      background: 'var(--bg-surface-1)',
                      border: `1px solid ${tec.severity === 'critical' ? 'rgba(239, 68, 68, 0.4)' : 'rgba(34, 211, 238, 0.25)'}`,
                      borderRadius: 4,
                      padding: '5px 6px',
                      cursor: 'pointer',
                      transition: 'all 0.15s ease'
                    }}
                    onMouseEnter={e => e.currentTarget.style.borderColor = 'var(--cyan)'}
                    onMouseLeave={e => e.currentTarget.style.borderColor = tec.severity === 'critical' ? 'rgba(239, 68, 68, 0.4)' : 'rgba(34, 211, 238, 0.25)'}
                  >
                    <div style={{ fontSize: 9, color: 'var(--cyan)', fontWeight: 700 }}>{tec.id}</div>
                    <div style={{ fontSize: 10, color: '#CBD5E1', fontWeight: 600, lineHeight: 1.2 }}>{tec.name}</div>
                    <div style={{ fontSize: 8.5, color: tec.severity === 'critical' ? '#EF4444' : 'var(--text-faint)', marginTop: 2 }}>
                      {tec.count} detections
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Second Row of Tactics */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 8, overflowX: 'auto', marginTop: 8 }}>
          {MITRE_MATRIX_DATA.slice(7, 14).map(tac => (
            <div key={tac.tacticId} style={{ background: 'var(--bg-surface-2)', border: '1px solid var(--border-subtle)', borderRadius: 6, padding: 8 }}>
              <div style={{ fontSize: 9.5, color: 'var(--text-faint)', fontWeight: 700 }}>{tac.tacticId}</div>
              <div style={{ fontSize: 11, fontWeight: 700, color: '#FFFFFF', marginBottom: 6 }}>{tac.tacticName}</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                {tac.techniques.map(tec => (
                  <div
                    key={tec.id}
                    onClick={() => setSelectedTechnique({ ...tec, tactic: tac.tacticName })}
                    style={{
                      background: 'var(--bg-surface-1)',
                      border: `1px solid ${tec.severity === 'critical' ? 'rgba(239, 68, 68, 0.4)' : 'rgba(34, 211, 238, 0.25)'}`,
                      borderRadius: 4,
                      padding: '5px 6px',
                      cursor: 'pointer',
                      transition: 'all 0.15s ease'
                    }}
                    onMouseEnter={e => e.currentTarget.style.borderColor = 'var(--cyan)'}
                    onMouseLeave={e => e.currentTarget.style.borderColor = tec.severity === 'critical' ? 'rgba(239, 68, 68, 0.4)' : 'rgba(34, 211, 238, 0.25)'}
                  >
                    <div style={{ fontSize: 9, color: 'var(--cyan)', fontWeight: 700 }}>{tec.id}</div>
                    <div style={{ fontSize: 10, color: '#CBD5E1', fontWeight: 600, lineHeight: 1.2 }}>{tec.name}</div>
                    <div style={{ fontSize: 8.5, color: tec.severity === 'critical' ? '#EF4444' : 'var(--text-faint)', marginTop: 2 }}>
                      {tec.count} detections
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* MITRE Technique Detail Modal / Drawer */}
      {selectedTechnique && (
        <div style={{
          background: 'var(--bg-surface-1)',
          border: '1px solid var(--violet)',
          borderRadius: 8,
          padding: 16,
          boxShadow: '0 8px 30px rgba(0,0,0,0.5)'
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 8 }}>
            <div>
              <span className="severity-pill pill-violet">{selectedTechnique.tactic}</span>
              <h3 style={{ fontSize: 14, fontWeight: 800, color: '#FFFFFF', marginTop: 4 }}>
                {selectedTechnique.id}: {selectedTechnique.name}
              </h3>
            </div>
            <button onClick={() => setSelectedTechnique(null)} className="cyber-btn" style={{ padding: '2px 8px' }}>✕</button>
          </div>
          <p style={{ fontSize: 11.5, color: '#CBD5E1', marginBottom: 8 }}>{selectedTechnique.desc}</p>
          <div style={{ background: 'var(--bg-surface-2)', padding: 10, borderRadius: 6, fontSize: 11 }}>
            <span style={{ color: '#10B981', fontWeight: 700 }}>Recommended Mitigation: </span>
            <span style={{ color: 'var(--text-muted)' }}>{selectedTechnique.mitigation}</span>
          </div>
        </div>
      )}

      {/* CVE Intelligence Table */}
      <div className="glass-panel" style={{ padding: 18 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
          <div>
            <div style={{ fontSize: 13, fontWeight: 700, color: '#FFFFFF' }}>Active CVE Vulnerability Intelligence Catalog</div>
            <div style={{ fontSize: 10.5, color: 'var(--text-faint)' }}>Cross-referenced against NVD, CISA Known Exploited Vulnerabilities (KEV), and asset exposure</div>
          </div>
          <div style={{ display: 'flex', gap: 6 }}>
            {['ALL', 'CRITICAL', 'HIGH'].map(lvl => (
              <button
                key={lvl}
                className="cyber-btn"
                style={{
                  fontSize: 10,
                  padding: '3px 8px',
                  background: cveFilter === lvl ? 'var(--cyan)' : 'var(--bg-surface-2)',
                  color: cveFilter === lvl ? '#05070F' : 'var(--text-main)',
                  fontWeight: 700
                }}
                onClick={() => setCveFilter(lvl)}
              >
                {lvl}
              </button>
            ))}
          </div>
        </div>

        <div className="cyber-table-wrap">
          <table className="cyber-table">
            <thead>
              <tr>
                <th>CVE Identifier</th>
                <th>Vulnerability Description</th>
                <th>CVSS Score</th>
                <th>Affected Asset</th>
                <th>Active Exploit</th>
                <th>Patch Status</th>
                <th>Remediation Advice</th>
              </tr>
            </thead>
            <tbody>
              {filteredCves.map(cve => (
                <tr key={cve.id}>
                  <td><code style={{ color: 'var(--cyan)', fontWeight: 700 }}>{cve.id}</code></td>
                  <td><span style={{ fontWeight: 600, color: '#FFFFFF' }}>{cve.title}</span></td>
                  <td>
                    <span style={{
                      fontFamily: 'var(--font-mono)',
                      fontWeight: 800,
                      color: cve.cvss >= 9.0 ? '#EF4444' : '#F97316'
                    }}>
                      {cve.cvss.toFixed(1)}
                    </span>
                  </td>
                  <td style={{ color: '#CBD5E1' }}>{cve.asset}</td>
                  <td>
                    {cve.exploitAvailable ? (
                      <span className="severity-pill pill-critical">🚨 KEV EXPLOITED</span>
                    ) : (
                      <span className="severity-pill pill-cyan">PoC Available</span>
                    )}
                  </td>
                  <td>
                    <span style={{ fontSize: 10.5, fontWeight: 700, color: cve.patchStatus.includes('Patched') ? '#10B981' : '#F59E0B' }}>
                      {cve.patchStatus}
                    </span>
                  </td>
                  <td style={{ fontSize: 10.5, color: 'var(--text-muted)' }}>{cve.remediation}</td>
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
    f.write(part3)

print("Part 3 appended successfully!")
