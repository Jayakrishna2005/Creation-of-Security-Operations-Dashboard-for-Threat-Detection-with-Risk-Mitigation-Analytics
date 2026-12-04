# Script to add the 6 missing components to build_clean_dashboard.py

components_code = """
/* ══════════════════════════════════════════════════════════════
   MODULE 1 SUB-COMPONENTS: CVE, MITRE, THREAT FEEDS & GEOMAP
   ══════════════════════════════════════════════════════════════ */
function CVETable() {
  const [filter, setFilter] = useState('ALL');
  const filtered = filter === 'ALL' ? CVES : CVES.filter(c => c.severity.toUpperCase() === filter);

  return (
    <div className="card">
      <div className="card-hdr" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div className="card-ttl"><span className="ic">🛡️</span>Active CVE Vulnerability Intelligence</div>
        <div style={{ display: 'flex', gap: 6 }}>
          {['ALL', 'CRITICAL', 'HIGH'].map(lvl => (
            <button
              key={lvl}
              onClick={() => setFilter(lvl)}
              className="tbtn"
              style={{
                fontSize: 10.5,
                padding: '3px 8px',
                background: filter === lvl ? 'var(--blue)' : 'var(--s2)',
                color: filter === lvl ? '#fff' : 'var(--t2)',
                borderColor: filter === lvl ? 'var(--blue)' : 'var(--b)'
              }}
            >
              {lvl}
            </button>
          ))}
        </div>
      </div>
      <div className="tbl-wrap">
        <table>
          <thead>
            <tr>
              <th>CVE ID</th>
              <th>Vulnerability Title</th>
              <th>CVSS</th>
              <th>Severity</th>
              <th>Affected Platforms</th>
              <th>Exploit Status</th>
              <th>Patch Status</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map(c => (
              <tr key={c.id}>
                <td><code style={{ color: '#60a5fa', fontWeight: 700 }}>{c.id}</code></td>
                <td style={{ fontWeight: 600, color: '#f1f5f9' }}>{c.name}</td>
                <td>
                  <span style={{
                    fontFamily: 'monospace',
                    fontWeight: 800,
                    color: c.cvss >= 9.0 ? '#ef4444' : '#f97316'
                  }}>
                    {c.cvss.toFixed(1)}
                  </span>
                </td>
                <td>
                  <span className={`pill ${c.severity === 'critical' ? 'p-red' : 'p-orange'}`}>
                    {c.severity.toUpperCase()}
                  </span>
                </td>
                <td style={{ fontSize: 11, color: '#94a3b8' }}>{c.affected}</td>
                <td>
                  {c.exploited ? (
                    <span className="pill p-red" style={{ fontSize: 9.5 }}>🚨 ACTIVELY EXPLOITED</span>
                  ) : (
                    <span className="pill p-blue" style={{ fontSize: 9.5 }}>POC AVAILABLE</span>
                  )}
                </td>
                <td>
                  <span style={{
                    fontSize: 10.5,
                    fontWeight: 700,
                    color: c.status === 'Patched' ? '#22c55e' : '#eab308'
                  }}>
                    {c.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function MitreMatrix() {
  const [selectedTactic, setSelectedTactic] = useState(MITRE[0].id);
  const activeTac = MITRE.find(m => m.id === selectedTactic) || MITRE[0];

  return (
    <div className="card">
      <div className="card-hdr">
        <div className="card-ttl"><span className="ic">🗺️</span>MITRE ATT&CK Enterprise Matrix Navigator</div>
        <span className="pill p-purple">92% Coverage</span>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 8, marginBottom: 14 }}>
        {MITRE.map(m => (
          <div
            key={m.id}
            onClick={() => setSelectedTactic(m.id)}
            style={{
              background: selectedTactic === m.id ? 'rgba(168,85,247,0.15)' : 'var(--s2)',
              border: `1px solid ${selectedTactic === m.id ? '#a855f7' : 'var(--b)'}`,
              borderRadius: 5,
              padding: '8px 10px',
              cursor: 'pointer',
              transition: 'all 0.15s ease'
            }}
          >
            <div style={{ fontSize: 9.5, color: '#94a3b8', fontWeight: 600 }}>{m.id}</div>
            <div style={{ fontSize: 11, fontWeight: 700, color: '#f1f5f9', marginTop: 2 }}>{m.name}</div>
            <div style={{ fontSize: 9, color: '#c084fc', marginTop: 4 }}>{m.count} Active Indicators</div>
          </div>
        ))}
      </div>

      <div style={{ background: 'var(--s2)', border: '1px solid var(--b)', borderRadius: 6, padding: 14 }}>
        <div style={{ fontSize: 12, fontWeight: 700, color: '#f1f5f9', marginBottom: 8 }}>
          Techniques Observed for: <span style={{ color: '#c084fc' }}>{activeTac.name} ({activeTac.id})</span>
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
          {activeTac.techniques.map(t => (
            <div key={t} style={{
              background: 'var(--s1)',
              border: '1px solid rgba(168,85,247,0.3)',
              borderRadius: 4,
              padding: '6px 12px',
              fontSize: 11,
              color: '#f1f5f9',
              fontWeight: 600,
              display: 'flex',
              alignItems: 'center',
              gap: 6
            }}>
              <span style={{ color: '#a855f7' }}>⚡</span>
              <span>{t}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function ThreatIntelFeed() {
  return (
    <div className="card">
      <div className="card-hdr">
        <div className="card-ttl"><span className="ic">📡</span>Threat Intelligence Telemetry Feeds</div>
        <span className="live-ind">SYNCED</span>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        {TI_FEEDS.map(f => (
          <div key={f.name} style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            background: 'var(--s2)',
            border: '1px solid var(--b)',
            borderRadius: 5,
            padding: '10px 12px'
          }}>
            <div>
              <div style={{ fontSize: 11.5, fontWeight: 700, color: '#f1f5f9' }}>{f.name}</div>
              <div style={{ fontSize: 10, color: '#64748b', marginTop: 2 }}>
                Updated {f.updated} &bull; Health: {f.health}%
              </div>
            </div>
            <div style={{ textAlign: 'right' }}>
              <div style={{ fontSize: 12, fontWeight: 800, color: '#60a5fa', fontFamily: 'monospace' }}>
                {f.iocs.toLocaleString()} IOCs
              </div>
              <span className="pill p-green" style={{ fontSize: 9 }}>ACTIVE</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function GeoMap() {
  return (
    <div style={{ padding: 10 }}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        {GEO.map(g => (
          <div key={g.country} style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            background: 'var(--s2)',
            border: '1px solid var(--b)',
            borderRadius: 5,
            padding: '8px 12px'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <span style={{ width: 8, height: 8, borderRadius: '50%', background: g.color }} />
              <span style={{ fontSize: 11.5, fontWeight: 700, color: '#f1f5f9' }}>{g.country}</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <span style={{ fontSize: 11, fontWeight: 800, color: '#f1f5f9', fontFamily: 'monospace' }}>
                {g.count} Ingress Sweeps
              </span>
              <span className="pill p-orange" style={{ fontSize: 9 }}>FLAGGED</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════════════════════════
   MODULE 3 SUB-COMPONENTS: ASSET RISK & SOAR RECOMMENDATIONS
   ══════════════════════════════════════════════════════════════ */
function RiskScorePanel() {
  return (
    <div className="card">
      <div className="card-hdr">
        <div className="card-ttl"><span className="ic">🎯</span>Asset Criticality & Risk Distribution</div>
        <span className="pill p-orange">7 Key Infrastructure Assets</span>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        {ASSETS.map(a => (
          <div key={a.name} style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            background: 'var(--s2)',
            border: '1px solid var(--b)',
            borderRadius: 5,
            padding: '10px 12px'
          }}>
            <div>
              <div style={{ fontSize: 12, fontWeight: 700, color: '#f1f5f9' }}>{a.name}</div>
              <div style={{ fontSize: 10, color: '#64748b', marginTop: 2 }}>
                Criticality Tier &bull; Impact Weight: 0.25
              </div>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <span style={{ fontSize: 10, fontWeight: 700, color: a.change.startsWith('+') ? '#ef4444' : '#22c55e' }}>
                {a.change} pts
              </span>
              <div style={{
                fontSize: 14,
                fontWeight: 900,
                color: a.score >= 75 ? '#ef4444' : a.score >= 50 ? '#f97316' : '#22c55e',
                fontFamily: 'monospace',
                minWidth: 40,
                textAlign: 'right'
              }}>
                {a.score}/100
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function Recommendations() {
  const [recsState, setRecsState] = useState(RECS);

  const toggleAction = (id) => {
    setRecsState(prev => prev.map(r => r.id === id ? { ...r, applied: !r.applied } : r));
  };

  return (
    <div className="card">
      <div className="card-hdr">
        <div className="card-ttl"><span className="ic">⚡</span>1-Click Security Response Actions</div>
        <span className="pill p-green">SOAR Playbooks</span>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        {recsState.map(r => (
          <div key={r.id} style={{
            background: r.applied ? 'rgba(34,197,94,0.06)' : 'var(--s2)',
            border: `1px solid ${r.applied ? 'rgba(34,197,94,0.4)' : 'var(--b)'}`,
            borderRadius: 6,
            padding: '12px 14px'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 10, marginBottom: 6 }}>
              <div>
                <span className={`pill ${r.priority === 'CRITICAL' ? 'p-red' : r.priority === 'HIGH' ? 'p-orange' : 'p-blue'}`} style={{ fontSize: 9, marginBottom: 4 }}>
                  {r.priority}
                </span>
                <div style={{ fontSize: 12, fontWeight: 700, color: '#f1f5f9', marginTop: 2 }}>{r.title}</div>
              </div>
              <button
                className={r.applied ? "tbtn primary" : "tbtn"}
                style={{ fontSize: 10.5, padding: '4px 10px', whiteSpace: 'nowrap' }}
                onClick={() => toggleAction(r.id)}
              >
                {r.applied ? '✔ ENFORCED' : '⚡ 1-Click Contain'}
              </button>
            </div>
            <div style={{ fontSize: 11, color: '#94a3b8', lineHeight: 1.4 }}>{r.desc}</div>
            <div style={{ display: 'flex', gap: 12, marginTop: 8, fontSize: 10, color: '#64748b' }}>
              <span>Effort: <b style={{ color: '#cbd5e1' }}>{r.effort}</b></span>
              <span>Impact: <b style={{ color: '#38bdf8' }}>{r.impact}</b></span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
"""

with open("build_clean_dashboard.py", "r", encoding="utf-8") as f:
    content = f.read()

target = "function Module1ThreatIntelPage() {"

if target in content:
    content = content.replace(target, components_code + "\n" + target)
    with open("build_clean_dashboard.py", "w", encoding="utf-8") as f:
        f.write(content)
    print("Successfully added 6 missing components to build_clean_dashboard.py!")
else:
    print("ERROR: Target marker not found in build_clean_dashboard.py")
