/* ============================================================
   SentinelAI — Analyst Dashboard Application
   Priority: Clarity, Speed, Trust, Delight
   Minimum 14px data text · WCAG AA · Keyboard Navigable · Calm Mode
   ============================================================ */

const { useState, useEffect, useRef, useMemo, useCallback } = React;
const SentinelLanguageSwitcher = window.SentinelLanguageSwitcher || function () { return null; };

const NAV_VIEWS = [
  { id: 'overview', label: 'Overview', icon: '📊', module: 'Hub' },
  { id: 'data-sources', label: 'Data Sources', icon: '🔌', module: 'Module 1' },
  { id: 'mitre', label: 'MITRE ATT&CK', icon: '🧭', module: 'Module 1' },
  { id: 'detections', label: 'Detections', icon: '🔍', module: 'Module 2' },
  { id: 'prioritization', label: 'Risk Queue', icon: '⚡', module: 'Module 3' },
  { id: 'incident-detail', label: 'Incident Detail', icon: '🛡️', module: 'Module 3' },
  { id: 'threat-map', label: 'Threat Map', icon: '🌐', module: '3D / 2D' },
  { id: 'reports', label: 'Reports', icon: '📄', module: 'Module 4' }
];

const JARGON_GLOSSARY = {
  MITRE: 'MITRE ATT&CK: Standardized knowledge base of adversary tactics and techniques.',
  CVE: 'Common Vulnerabilities and Exposures: Public identifier for known security flaws.',
  TTP: 'Tactics, Techniques, and Procedures: Behavioral patterns used by threat actors.',
  Confidence: 'ML Confidence Score with ± uncertainty margin from Random Forest & Isolation Forest.',
  MTTD: 'Mean Time to Detect: Average minutes between initial compromise indicator and alert.',
  MTTR: 'Mean Time to Respond: Average minutes from alert detection to verified containment.'
};

/* ── Shared Severity Badge (Color + Icon + Label) ─────────── */
function SeverityBadge({ severity }) {
  const s = (severity || 'low').toLowerCase();
  const meta = {
    critical: { icon: '⛔', label: 'Critical' },
    high: { icon: '▲', label: 'High' },
    medium: { icon: '◆', label: 'Medium' },
    low: { icon: '●', label: 'Low' }
  }[s] || { icon: '●', label: 'Low' };

  return (
    <span className={`sev-pill ${s}`} aria-label={`Severity ${meta.label}`}>
      <span aria-hidden="true">{meta.icon}</span>
      <span>{meta.label}</span>
    </span>
  );
}

/* ── Contextual Jargon Tooltip ────────────────────────────── */
function JargonTip({ term, children }) {
  const text = JARGON_GLOSSARY[term] || '';
  return (
    <span className="jargon-tip" title={text} tabIndex={0} aria-label={`${term}: ${text}`}>
      {children || term}
    </span>
  );
}

/* ── Animated Counter (Respects Calm Mode) ────────────────── */
function AnimatedMetric({ value, suffix = '', decimals = 0, calmMode }) {
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    const target = Number(value) || 0;
    if (calmMode) {
      setDisplay(target);
      return;
    }
    let start = null;
    const duration = 550;
    let rafId;
    const step = (ts) => {
      if (!start) start = ts;
      const p = Math.min(1, (ts - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      setDisplay(target * eased);
      if (p < 1) rafId = requestAnimationFrame(step);
    };
    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [value, calmMode]);

  return (
    <span>
      {decimals > 0 ? Number(display).toFixed(decimals) : Math.round(display)}
      {suffix}
    </span>
  );
}

/* ── Memoized Chart.js Component with Accessible Data Table ─ */
const AccessibleChart = React.memo(function AccessibleChart({
  type,
  data,
  options,
  height = 240,
  ariaLabel,
  tableColumns,
  tableRows,
  onPointClick
}) {
  const canvasRef = useRef(null);
  const chartRef = useRef(null);
  const [showTable, setShowTable] = useState(false);

  useEffect(() => {
    if (showTable || !canvasRef.current || !window.Chart) return;
    if (chartRef.current) chartRef.current.destroy();

    const ctx = canvasRef.current.getContext('2d');
    chartRef.current = new window.Chart(ctx, {
      type,
      data,
      options: {
        ...options,
        responsive: true,
        maintainAspectRatio: false,
        onClick: (evt, elements) => {
          if (onPointClick && elements && elements.length > 0) {
            onPointClick(elements[0]);
          }
        }
      }
    });

    return () => {
      if (chartRef.current) {
        chartRef.current.destroy();
        chartRef.current = null;
      }
    };
  }, [type, data, options, showTable, onPointClick]);

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: 8 }}>
        <button
          type="button"
          className="btn btn-sm"
          onClick={() => setShowTable(prev => !prev)}
          aria-pressed={showTable}
        >
          {showTable ? 'Show Chart View' : 'Show Accessible Data Table'}
        </button>
      </div>

      {showTable ? (
        <div className="data-table-wrap">
          <table className="data-table" aria-label={ariaLabel}>
            <thead>
              <tr>
                {tableColumns.map((c, idx) => <th key={idx}>{c}</th>)}
              </tr>
            </thead>
            <tbody>
              {tableRows.map((row, idx) => (
                <tr key={idx}>
                  {row.map((cell, ci) => <td key={ci}>{cell}</td>)}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div style={{ height, position: 'relative' }}>
          <canvas ref={canvasRef} role="img" aria-label={ariaLabel} />
        </div>
      )}
    </div>
  );
});

/* ── View 1: Overview ─────────────────────────────────────── */
function OverviewView({
  overviewData,
  loading,
  error,
  calmMode,
  role,
  onDrillDown,
  onOpenTopIncident,
  onSelectRawEvent
}) {
  if (loading) {
    return (
      <div style={{ display: 'grid', gap: 16 }}>
        <div className="kpi-grid">{[1, 2, 3, 4, 5].map(i => <div key={i} className="skeleton-box" />)}</div>
        <div className="grid-2"><div className="skeleton-box" style={{ height: 260 }} /><div className="skeleton-box" style={{ height: 260 }} /></div>
      </div>
    );
  }
  if (error || !overviewData) {
    return <div className="empty-state">Unable to load SOC Overview telemetry. {error}</div>;
  }

  const { kpis, attack_trend, threat_distribution, top_risky_assets, live_events } = overviewData;

  const trendData = useMemo(() => ({
    labels: attack_trend.labels,
    datasets: [
      {
        label: 'Critical Threats',
        data: attack_trend.critical,
        borderColor: '#FF4D5E',
        backgroundColor: 'rgba(255, 77, 94, 0.14)',
        tension: 0.3,
        fill: true
      },
      {
        label: 'High Threats',
        data: attack_trend.high,
        borderColor: '#FF8A3D',
        backgroundColor: 'rgba(255, 138, 61, 0.1)',
        tension: 0.3
      }
    ]
  }), [attack_trend]);

  const distData = useMemo(() => ({
    labels: threat_distribution.map(d => d.category),
    datasets: [
      {
        label: 'Detections',
        data: threat_distribution.map(d => d.count),
        backgroundColor: ['#FF4D5E', '#FF8A3D', '#3DD6F5', '#F5C542', '#4D9BFF'],
        borderRadius: 6
      }
    ]
  }), [threat_distribution]);

  const chartOptions = useMemo(() => ({
    animation: calmMode ? false : { duration: 400 },
    plugins: {
      legend: { labels: { color: '#93A4BE', font: { size: 13 } } }
    },
    scales: {
      x: { ticks: { color: '#93A4BE', font: { size: 12 } }, grid: { color: 'rgba(255,255,255,0.06)' } },
      y: { ticks: { color: '#93A4BE', font: { size: 12 } }, grid: { color: 'rgba(255,255,255,0.06)' } }
    }
  }), [calmMode]);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
      {/* Role Context Header Banner */}
      <div className="panel" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
        <div>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 22, fontWeight: 700 }}>
            SOC Command Overview · {role} View
          </h1>
          <p style={{ fontSize: 14, color: 'var(--text-secondary)', marginTop: 2 }}>
            Click any KPI card, chart bar, or asset to drill down to matching detections and raw logs.
          </p>
        </div>
        <button type="button" className="btn btn-primary" onClick={onOpenTopIncident}>
          Open Top-Priority Incident ➔
        </button>
      </div>

      {/* 5-KPI Strip */}
      <section className="kpi-grid" aria-label="Key security metrics">
        <button type="button" className="kpi-card" onClick={() => onDrillDown('prioritization', { label: 'Open Incidents' })}>
          <div className="kpi-card-label">Open Incidents</div>
          <div className="kpi-card-val" style={{ color: 'var(--sev-critical)' }}>
            <AnimatedMetric value={kpis.open_incidents} calmMode={calmMode} />
          </div>
          <div className="kpi-card-sub">Drill into prioritized queue</div>
        </button>

        <button type="button" className="kpi-card" onClick={() => onDrillDown('detections', { label: 'MTTD Events' })}>
          <div className="kpi-card-label"><JargonTip term="MTTD">MTTD</JargonTip></div>
          <div className="kpi-card-val" style={{ color: 'var(--accent-cyan)' }}>
            <AnimatedMetric value={kpis.mttd_minutes} suffix="m" decimals={1} calmMode={calmMode} />
          </div>
          <div className="kpi-card-sub">Mean time to detect</div>
        </button>

        <button type="button" className="kpi-card" onClick={() => onDrillDown('prioritization', { label: 'MTTR Playbooks' })}>
          <div className="kpi-card-label"><JargonTip term="MTTR">MTTR</JargonTip></div>
          <div className="kpi-card-val" style={{ color: 'var(--accent-amber)' }}>
            <AnimatedMetric value={kpis.mttr_minutes} suffix="m" decimals={1} calmMode={calmMode} />
          </div>
          <div className="kpi-card-sub">Mean time to respond</div>
        </button>

        <button type="button" className="kpi-card" onClick={() => onDrillDown('detections', { severity: 'critical', label: 'High Risk Alerts' })}>
          <div className="kpi-card-label">Overall Risk Score</div>
          <div className="kpi-card-val">
            <AnimatedMetric value={kpis.overall_risk_score} decimals={1} calmMode={calmMode} />
          </div>
          <div className="kpi-card-sub">Weighted across assets</div>
        </button>

        <button type="button" className="kpi-card" onClick={() => onDrillDown('reports', { label: 'Posture Compliance' })}>
          <div className="kpi-card-label">Security Posture</div>
          <div className="kpi-card-val" style={{ color: 'var(--status-ok)' }}>
            <AnimatedMetric value={kpis.security_posture_score} suffix="/100" decimals={0} calmMode={calmMode} />
          </div>
          <div className="kpi-card-sub">View compliance breakdown</div>
        </button>
      </section>

      {/* Attack Trend & Threat Distribution Charts */}
      <div className="grid-2">
        <div className="panel">
          <div className="panel-header">
            <h2 className="panel-title">Attack Velocity Trend</h2>
            <span style={{ fontSize: 14, color: 'var(--text-muted)' }}>Click point to filter Critical detections</span>
          </div>
          <AccessibleChart
            type="line"
            data={trendData}
            options={chartOptions}
            height={230}
            ariaLabel="Attack velocity trend over time"
            tableColumns={['Window', 'Critical', 'High']}
            tableRows={attack_trend.labels.map((lbl, idx) => [lbl, attack_trend.critical[idx], attack_trend.high[idx]])}
            onPointClick={() => onDrillDown('detections', { severity: 'critical', label: 'Trend: Critical Threats' })}
          />
        </div>

        <div className="panel">
          <div className="panel-header">
            <h2 className="panel-title">Threat Category Distribution</h2>
            <span style={{ fontSize: 14, color: 'var(--text-muted)' }}>Click bar to drill into category</span>
          </div>
          <AccessibleChart
            type="bar"
            data={distData}
            options={chartOptions}
            height={230}
            ariaLabel="Threat category distribution chart"
            tableColumns={['Category', 'Detected Events']}
            tableRows={threat_distribution.map(d => [d.category, d.count])}
            onPointClick={(el) => {
              const cat = threat_distribution[el.index]?.category;
              onDrillDown('detections', { q: cat, label: `Category: ${cat}` });
            }}
          />
        </div>
      </div>

      {/* Top Risky Assets & Live Event Feed */}
      <div className="grid-2">
        <div className="panel">
          <div className="panel-header">
            <h2 className="panel-title">Top Risky Assets</h2>
            <span style={{ fontSize: 14, color: 'var(--text-muted)' }}>Click asset to isolate events</span>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {top_risky_assets.map((item, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => onDrillDown('detections', { asset: item.asset.split(' ')[0], label: `Asset: ${item.asset.split(' ')[0]}` })}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: 12,
                  padding: '12px 14px',
                  borderRadius: 8,
                  border: '1px solid var(--border-subtle)',
                  background: 'var(--bg-elevated)',
                  color: 'var(--text-primary)',
                  cursor: 'pointer',
                  textAlign: 'left',
                  fontSize: 14
                }}
              >
                <div>
                  <div style={{ fontWeight: 600 }}>{item.asset}</div>
                  <div style={{ color: 'var(--text-muted)' }}>{item.tier} · {item.active_alerts} active alerts</div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <SeverityBadge severity={item.severity} />
                  <strong style={{ fontFamily: 'var(--font-mono)', fontSize: 16 }}>{item.risk}</strong>
                </div>
              </button>
            ))}
          </div>
        </div>

        <div className="panel">
          <div className="panel-header">
            <h2 className="panel-title">Live Telemetry Stream</h2>
            <span style={{ fontSize: 14, color: 'var(--status-ok)' }}>● Debounced Live Feed</span>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {live_events.map((ev) => (
              <button
                key={ev.event_id}
                type="button"
                onClick={() => onSelectRawEvent(ev)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: 12,
                  padding: '10px 12px',
                  borderRadius: 8,
                  border: '1px solid var(--border-subtle)',
                  background: 'var(--bg-elevated)',
                  color: 'var(--text-primary)',
                  cursor: 'pointer',
                  textAlign: 'left',
                  fontSize: 14
                }}
              >
                <div style={{ minWidth: 0 }}>
                  <div style={{ fontWeight: 600, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                    {ev.event_type}
                  </div>
                  <div style={{ color: 'var(--text-muted)', fontFamily: 'var(--font-mono)', fontSize: 14 }}>
                    {ev.event_id} · {ev.asset.split(' ')[0]} · {ev.technique}
                  </div>
                </div>
                <SeverityBadge severity={ev.severity} />
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ── View 4: Detections (Module 2 + Why Flagged?) ─────────── */
function DetectionsView({ detections, loading, onSelectRawEvent }) {
  const [expandedId, setExpandedId] = useState(null);
  const [visibleLimit, setVisibleLimit] = useState(25);

  if (loading) {
    return <div className="skeleton-box" style={{ height: 320 }} />;
  }

  if (!detections || detections.length === 0) {
    return (
      <div className="empty-state">
        No detections match the active filter criteria. Clear or adjust a filter chip above to expand results.
      </div>
    );
  }

  const visibleRows = detections.slice(0, visibleLimit);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div className="panel">
        <div className="panel-header">
          <div>
            <h1 className="panel-title">ML Threat Detections &amp; Anomaly Analysis (Module 2)</h1>
            <p style={{ fontSize: 14, color: 'var(--text-secondary)', marginTop: 2 }}>
              Isolation Forest outlier scoring + Random Forest classification. Every row includes a plain-language <JargonTip term="Confidence">Confidence ± Range</JargonTip> and &ldquo;Why flagged?&rdquo; reasoning.
            </p>
          </div>
          <span style={{ fontSize: 14, fontFamily: 'var(--font-mono)', color: 'var(--accent-cyan)' }}>
            {detections.length} matching detections
          </span>
        </div>

        {/* Unusual Login Timeline Summary Strip */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginBottom: 16, padding: 12, borderRadius: 8, background: 'var(--bg-elevated)', border: '1px solid var(--border-subtle)' }}>
          <span style={{ fontWeight: 600 }}>Unusual Login Timeline:</span>
          {detections.filter(d => d.login_status === 'Failure' || d.new_country).map(d => (
            <button
              key={d.event_id}
              type="button"
              className="btn btn-sm"
              onClick={() => setExpandedId(d.event_id)}
            >
              {d.timestamp.slice(11, 16)} · {d.username} ({d.country})
            </button>
          ))}
        </div>

        {/* Purpose-built Mobile Expandable Rows */}
        <div className="mobile-expand-list">
          {visibleRows.map((row) => {
            const isOpen = expandedId === row.event_id;
            return (
              <div key={row.event_id} style={{ padding: 12, borderRadius: 8, background: 'var(--bg-elevated)', border: '1px solid var(--border-subtle)', display: 'flex', flexDirection: 'column', gap: 8 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
                  <SeverityBadge severity={row.severity} />
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: 14, color: 'var(--text-muted)' }}>
                    {row.confidence}% ± {row.confidence_range}%
                  </span>
                </div>
                <strong style={{ fontSize: 15 }}>{row.event_type}</strong>
                <div style={{ fontSize: 14, color: 'var(--text-secondary)' }}>
                  {row.asset} · {row.tactic} ({row.technique})
                </div>
                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                  <button
                    type="button"
                    className="btn btn-sm btn-cyan"
                    aria-expanded={isOpen}
                    onClick={() => setExpandedId(isOpen ? null : row.event_id)}
                  >
                    {isOpen ? 'Hide Details' : 'Why flagged?'}
                  </button>
                  <button type="button" className="btn btn-sm" onClick={() => onSelectRawEvent(row)}>
                    Raw Log
                  </button>
                </div>
                {isOpen && (
                  <div style={{ paddingTop: 8, borderTop: '1px solid var(--border-subtle)', display: 'grid', gap: 6 }}>
                    <div style={{ fontWeight: 700, color: 'var(--accent-amber)' }}>Why flagged:</div>
                    <ul style={{ paddingLeft: 18, display: 'grid', gap: 4 }}>
                      {row.why_flagged.map((r, ri) => <li key={ri}>{r}</li>)}
                    </ul>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="data-table-wrap desktop-only-table">
          <table className="data-table">
            <thead>
              <tr>
                <th>Event</th>
                <th>Severity</th>
                <th>ML Confidence</th>
                <th>Asset &amp; Source</th>
                <th><JargonTip term="TTP">Signature / TTP</JargonTip></th>
                <th>Explainability</th>
              </tr>
            </thead>
            <tbody>
              {visibleRows.map((row) => {
                const isOpen = expandedId === row.event_id;
                return (
                  <React.Fragment key={row.event_id}>
                    <tr>
                      <td>
                        <div style={{ fontWeight: 600 }}>{row.event_type}</div>
                        <div style={{ fontFamily: 'var(--font-mono)', color: 'var(--text-muted)' }}>
                          {row.event_id} · {row.timestamp}
                        </div>
                      </td>
                      <td><SeverityBadge severity={row.severity} /></td>
                      <td>
                        <div style={{ fontFamily: 'var(--font-mono)', fontWeight: 600 }}>
                          {row.confidence}% <span style={{ color: 'var(--text-muted)' }}>± {row.confidence_range}%</span>
                        </div>
                        <div style={{ color: 'var(--text-muted)' }}>Anomaly: {row.anomaly_score}</div>
                      </td>
                      <td>
                        <div>{row.asset}</div>
                        <div style={{ color: 'var(--text-muted)' }}>{row.source}</div>
                      </td>
                      <td>
                        <div>{row.signature}</div>
                        <div style={{ fontFamily: 'var(--font-mono)', color: 'var(--accent-cyan)' }}>
                          {row.tactic} · {row.technique}
                        </div>
                      </td>
                      <td>
                        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                          <button
                            type="button"
                            className="btn btn-sm btn-cyan"
                            aria-expanded={isOpen}
                            onClick={() => setExpandedId(isOpen ? null : row.event_id)}
                          >
                            {isOpen ? 'Hide Reasons' : 'Why flagged?'}
                          </button>
                          <button
                            type="button"
                            className="btn btn-sm"
                            onClick={() => onSelectRawEvent(row)}
                          >
                            Raw Log
                          </button>
                        </div>
                      </td>
                    </tr>
                    {isOpen && (
                      <tr>
                        <td colSpan={6} style={{ background: 'var(--bg-elevated)' }}>
                          <div style={{ display: 'grid', gap: 10, padding: '6px 4px' }}>
                            <div style={{ fontWeight: 700, color: 'var(--accent-amber)' }}>
                              Why this alert was flagged ({row.event_id}):
                            </div>
                            <ul style={{ paddingLeft: 20, display: 'grid', gap: 4 }}>
                              {row.why_flagged.map((reason, ri) => (
                                <li key={ri}>{reason}</li>
                              ))}
                            </ul>
                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'center' }}>
                              <span style={{ color: 'var(--text-muted)' }}>Attack Indicators:</span>
                              {row.indicators.map((ind, ii) => (
                                <span key={ii} className="filter-chip">{ind}</span>
                              ))}
                            </div>
                          </div>
                        </td>
                      </tr>
                    )}
                  </React.Fragment>
                );
              })}
            </tbody>
          </table>
        </div>

        {detections.length > visibleLimit && (
          <div style={{ marginTop: 12, textAlign: 'center' }}>
            <button type="button" className="btn" onClick={() => setVisibleLimit(v => v + 25)}>
              Load More Detections ({detections.length - visibleLimit} remaining)
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

/* ── View 2: Data Sources (Module 1) ──────────────────────── */
function DataSourcesView({ onDrillToSource }) {
  const [data, setData] = useState(null);
  const [selectedSource, setSelectedSource] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let active = true;
    (async () => {
      try {
        const res = await fetch('/api/soc/data-sources');
        if (!res.ok) throw new Error('Failed to load data sources');
        const json = await res.json();
        if (active) {
          setData(json);
          setSelectedSource(json.sources?.[0] || null);
        }
      } catch (err) {
        if (active) setError(err.message);
      } finally {
        if (active) setLoading(false);
      }
    })();
    return () => { active = false; };
  }, []);

  if (loading) return <div className="skeleton-box" style={{ height: 320 }} />;
  if (error || !data) return <div className="empty-state">Unable to load Data Sources. {error}</div>;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div className="panel" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
        <div>
          <h1 className="panel-title">Security Data Aggregation &amp; Pipeline Health (Module 1)</h1>
          <p style={{ fontSize: 14, color: 'var(--text-secondary)', marginTop: 2 }}>
            Ingestion throughput: <strong>{data.total_eps.toLocaleString()} EPS</strong> · {data.healthy_count}/{data.sources.length} feeds healthy · Overall <JargonTip term="MITRE">MITRE</JargonTip> mapping: <strong>{data.mitre_coverage_overall}%</strong>
          </p>
        </div>
      </div>

      {/* Ingestion Health Cards */}
      <div className="grid-3">
        {data.sources.map((src) => {
          const isSel = selectedSource && selectedSource.id === src.id;
          return (
            <button
              key={src.id}
              type="button"
              onClick={() => setSelectedSource(src)}
              className="panel"
              style={{
                textAlign: 'left',
                cursor: 'pointer',
                borderColor: isSel ? 'var(--accent-amber)' : 'var(--border-subtle)',
                display: 'flex',
                flexDirection: 'column',
                gap: 10
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
                <strong style={{ fontSize: 16 }}>{src.name}</strong>
                <span style={{
                  padding: '2px 10px',
                  borderRadius: 999,
                  fontSize: 14,
                  fontWeight: 600,
                  color: src.status === 'healthy' ? 'var(--status-ok)' : 'var(--sev-medium)',
                  background: src.status === 'healthy' ? 'var(--status-ok-bg)' : 'var(--sev-medium-bg)'
                }}>
                  {src.status === 'healthy' ? '● Healthy' : '◆ Degraded'}
                </span>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, fontSize: 14, color: 'var(--text-secondary)' }}>
                <div>Type: <strong>{src.type}</strong></div>
                <div>Rate: <strong>{src.eps} EPS</strong></div>
                <div>Latency: <strong>{src.latency_ms}ms</strong></div>
                <div>MITRE: <strong>{src.mitre_coverage_pct}%</strong></div>
              </div>
              <div style={{ fontSize: 14, color: 'var(--accent-cyan)' }}>
                Normalization: {src.normalization}
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                {src.enrichment.map((tag, ti) => (
                  <span key={ti} className="filter-chip">{tag}</span>
                ))}
              </div>
            </button>
          );
        })}
      </div>

      {/* Event Schema Preview (Raw vs Normalized ECS) */}
      {selectedSource && (
        <div className="panel">
          <div className="panel-header">
            <div>
              <h2 className="panel-title">Event Schema Preview · {selectedSource.name}</h2>
              <p style={{ fontSize: 14, color: 'var(--text-secondary)' }}>
                Comparing raw telemetry payload against normalized Elastic Common Schema (ECS) &amp; MITRE enrichment.
              </p>
            </div>
            <button
              type="button"
              className="btn btn-cyan"
              onClick={() => onDrillToSource(selectedSource.name)}
            >
              View Events from {selectedSource.name} ➔
            </button>
          </div>
          <div className="grid-2">
            <div>
              <div style={{ fontWeight: 600, marginBottom: 8 }}>Raw Ingested Payload</div>
              <pre style={{
                background: 'var(--bg-canvas)',
                border: '1px solid var(--border-subtle)',
                borderRadius: 8,
                padding: 14,
                fontFamily: 'var(--font-mono)',
                fontSize: 14,
                whiteSpace: 'pre-wrap'
              }}>
                {selectedSource.sample_raw}
              </pre>
            </div>
            <div>
              <div style={{ fontWeight: 600, marginBottom: 8 }}>Normalized &amp; Enriched ECS Schema</div>
              <pre style={{
                background: 'var(--bg-canvas)',
                border: '1px solid var(--border-subtle)',
                borderRadius: 8,
                padding: 14,
                fontFamily: 'var(--font-mono)',
                fontSize: 14,
                color: 'var(--accent-cyan)',
                whiteSpace: 'pre-wrap'
              }}>
                {JSON.stringify(selectedSource.sample_ecs, null, 2)}
              </pre>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/* ── View 3: MITRE ATT&CK Interactive Matrix ──────────────── */
function MitreMatrixView({ activeTechnique, onSelectTechnique, matchingEvents, onSelectRawEvent, onOpenInDetections }) {
  const [matrix, setMatrix] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    (async () => {
      try {
        const res = await fetch('/api/soc/mitre-matrix');
        if (res.ok) {
          const json = await res.json();
          if (active) setMatrix(json);
        }
      } finally {
        if (active) setLoading(false);
      }
    })();
    return () => { active = false; };
  }, []);

  if (loading || !matrix) return <div className="skeleton-box" style={{ height: 320 }} />;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div className="panel" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
        <div>
          <h1 className="panel-title">{matrix.framework} · Interactive Coverage Heatmap</h1>
          <p style={{ fontSize: 14, color: 'var(--text-secondary)', marginTop: 2 }}>
            Click any <JargonTip term="MITRE">MITRE ATT&amp;CK</JargonTip> technique below to filter related events and drill into detections.
          </p>
        </div>
        {activeTechnique && activeTechnique !== 'all' && (
          <div style={{ display: 'flex', gap: 8 }}>
            <button type="button" className="btn btn-primary" onClick={onOpenInDetections}>
              Inspect {activeTechnique} in Detections ➔
            </button>
            <button type="button" className="btn" onClick={() => onSelectTechnique('all', 'all')}>
              Clear Technique
            </button>
          </div>
        )}
      </div>

      <div className="mitre-grid" role="region" aria-label="MITRE ATT&CK Tactics and Techniques heatmap">
        {matrix.tactics.map((col) => (
          <div key={col.tactic_id} className="mitre-col">
            <div style={{ borderBottom: '1px solid var(--border-subtle)', paddingBottom: 8 }}>
              <div style={{ fontFamily: 'var(--font-mono)', color: 'var(--accent-cyan)', fontSize: 14 }}>{col.tactic_id}</div>
              <strong style={{ fontSize: 16 }}>{col.tactic}</strong>
            </div>

            {col.techniques.map((tech) => {
              const isSelected = activeTechnique === tech.id;
              return (
                <button
                  key={tech.id}
                  type="button"
                  className={`mitre-cell ${isSelected ? 'selected' : ''}`}
                  aria-pressed={isSelected}
                  onClick={() => onSelectTechnique(isSelected ? 'all' : tech.id, isSelected ? 'all' : col.tactic)}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 }}>
                    <strong style={{ fontFamily: 'var(--font-mono)' }}>{tech.id}</strong>
                    <SeverityBadge severity={tech.severity} />
                  </div>
                  <div style={{ marginBottom: 6 }}>{tech.name}</div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-muted)', fontSize: 14 }}>
                    <span>{tech.detections} hits</span>
                    <span>{tech.coverage}% cov</span>
                  </div>
                </button>
              );
            })}
          </div>
        ))}
      </div>

      {/* Filtered Related Events Inline */}
      <div className="panel">
        <div className="panel-header">
          <h2 className="panel-title">
            Related Events {activeTechnique && activeTechnique !== 'all' ? `for ${activeTechnique}` : '(All Techniques)'}
          </h2>
          <span style={{ fontSize: 14, color: 'var(--text-muted)' }}>{matchingEvents.length} events</span>
        </div>
        {matchingEvents.length === 0 ? (
          <div className="empty-state">No seeded events mapped to {activeTechnique} under current filters.</div>
        ) : (
          <div className="data-table-wrap">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Event</th>
                  <th>Severity</th>
                  <th>Technique</th>
                  <th>Asset</th>
                  <th>Inspect</th>
                </tr>
              </thead>
              <tbody>
                {matchingEvents.map(ev => (
                  <tr key={ev.event_id}>
                    <td>
                      <strong>{ev.event_type}</strong>
                      <div style={{ fontFamily: 'var(--font-mono)', color: 'var(--text-muted)' }}>{ev.event_id} · {ev.timestamp}</div>
                    </td>
                    <td><SeverityBadge severity={ev.severity} /></td>
                    <td style={{ fontFamily: 'var(--font-mono)' }}>{ev.tactic} ({ev.technique})</td>
                    <td>{ev.asset}</td>
                    <td>
                      <button type="button" className="btn btn-sm" onClick={() => onSelectRawEvent(ev)}>Raw Log</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

/* ── View 6: Incident Detail (Timeline, CVEs, Playbook, Notes) */
function IncidentDetailView({
  incidentId,
  allIncidents,
  onSelectIncidentId,
  onSelectRawEvent,
  onDrillToMitre,
  onRefreshParent,
  onOpenCopilot
}) {
  const [detail, setDetail] = useState(null);
  const [loading, setLoading] = useState(true);
  const [noteInput, setNoteInput] = useState('');
  const [savingNote, setSavingNote] = useState(false);

  const loadDetail = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch(`/api/soc/incidents/${incidentId}`);
      if (res.ok) {
        const json = await res.json();
        setDetail(json);
      }
    } finally {
      setLoading(false);
    }
  }, [incidentId]);

  useEffect(() => {
    loadDetail();
  }, [loadDetail]);

  const handlePlaybookStep = async (step) => {
    const res = await fetch(`/api/soc/incidents/${incidentId}/action`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ playbook_id: step.id, action: step.action })
    });
    if (res.ok) {
      await loadDetail();
      onRefreshParent();
    }
  };

  const handleAddNote = async (e) => {
    e.preventDefault();
    if (!noteInput.trim()) return;
    setSavingNote(true);
    try {
      const res = await fetch(`/api/soc/incidents/${incidentId}/notes`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: noteInput.trim(), author: 'SOC Analyst' })
      });
      if (res.ok) {
        setNoteInput('');
        await loadDetail();
      }
    } finally {
      setSavingNote(false);
    }
  };

  if (loading || !detail) return <div className="skeleton-box" style={{ height: 340 }} />;
  const { incident, linked_events } = detail;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      {/* Selector & Header */}
      <div className="panel" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
            <SeverityBadge severity={incident.severity} />
            <select
              className="select-ctrl"
              aria-label="Select incident"
              value={incident.id}
              onChange={(e) => onSelectIncidentId(e.target.value)}
            >
              {allIncidents.map(i => (
                <option key={i.id} value={i.id}>{i.id} · {i.title.slice(0, 44)}</option>
              ))}
            </select>
            <span>Status: <strong>{incident.status}</strong></span>
          </div>
          <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
            <span style={{ fontFamily: 'var(--font-display)', fontSize: 22, fontWeight: 700, color: 'var(--accent-amber)' }}>
              Risk {incident.risk_score}
            </span>
            <button type="button" className="btn btn-cyan" onClick={onOpenCopilot}>
              🤖 Summarize in Copilot
            </button>
          </div>
        </div>
        <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 21, fontWeight: 700 }}>{incident.title}</h1>
        <p style={{ fontSize: 14, color: 'var(--text-secondary)' }}>{incident.summary}</p>
      </div>

      {/* Timeline + Affected Assets / CVEs / MITRE */}
      <div className="grid-2">
        <div className="panel">
          <h2 className="panel-title" style={{ marginBottom: 12 }}>Attack Timeline</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {incident.timeline.map((t, idx) => (
              <div key={idx} style={{ padding: 12, borderLeft: '3px solid var(--accent-amber)', background: 'var(--bg-elevated)', borderRadius: 6 }}>
                <div style={{ fontFamily: 'var(--font-mono)', color: 'var(--accent-amber)' }}>
                  {t.time} · {t.stage}
                </div>
                <div style={{ marginTop: 4 }}>{t.detail}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="panel" style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div>
            <h2 className="panel-title" style={{ marginBottom: 8 }}>Affected Assets</h2>
            <div style={{ display: 'grid', gap: 8 }}>
              {incident.affected_assets.map((a, idx) => (
                <div key={idx} style={{ padding: 10, borderRadius: 6, background: 'var(--bg-elevated)', border: '1px solid var(--border-subtle)' }}>
                  <strong>{a.hostname}</strong> ({a.ip}) · {a.tier} · {a.os}
                </div>
              ))}
            </div>
          </div>

          <div>
            <h2 className="panel-title" style={{ marginBottom: 8 }}><JargonTip term="CVE">Linked CVEs</JargonTip></h2>
            {incident.cves.length === 0 ? (
              <div style={{ color: 'var(--text-muted)' }}>No exploited CVEs linked to this incident.</div>
            ) : (
              incident.cves.map((c, idx) => (
                <div key={idx} style={{ padding: 10, borderRadius: 6, background: 'var(--sev-critical-bg)', border: '1px solid var(--sev-critical-border)' }}>
                  <strong>{c.id}</strong> (CVSS {c.cvss}) {c.kev ? '· CISA KEV Active' : ''} — {c.summary}
                </div>
              ))
            )}
          </div>

          <div>
            <h2 className="panel-title" style={{ marginBottom: 8 }}>MITRE ATT&amp;CK Mapping</h2>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              {incident.mitre_techniques.map(tid => (
                <button key={tid} type="button" className="btn btn-sm btn-cyan" onClick={() => onDrillToMitre(tid)}>
                  {tid} ➔
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Playbook + Analyst Notes */}
      <div className="grid-2">
        <div className="panel">
          <h2 className="panel-title" style={{ marginBottom: 12 }}>Recommended Containment Playbook</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {incident.playbook.map(step => (
              <div key={step.id} style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                gap: 12,
                padding: 12,
                borderRadius: 8,
                background: 'var(--bg-elevated)',
                border: `1px solid ${step.done ? 'var(--status-ok)' : 'var(--border-subtle)'}`
              }}>
                <div>
                  <div style={{ fontWeight: 600 }}>[{step.action}] {step.label}</div>
                  <div style={{ color: 'var(--text-muted)' }}>Impact: {step.impact}</div>
                </div>
                <button
                  type="button"
                  className={`btn btn-sm ${step.done ? '' : 'btn-primary'}`}
                  disabled={step.done}
                  onClick={() => handlePlaybookStep(step)}
                >
                  {step.done ? '✓ Executed' : 'Execute'}
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className="panel">
          <h2 className="panel-title" style={{ marginBottom: 12 }}>Analyst Investigation Notes</h2>
          <form onSubmit={handleAddNote} style={{ display: 'flex', gap: 8, marginBottom: 14 }}>
            <input
              type="text"
              className="select-ctrl"
              style={{ flex: 1 }}
              placeholder="Document triage findings or containment verification..."
              value={noteInput}
              onChange={(e) => setNoteInput(e.target.value)}
              aria-label="Add analyst note"
            />
            <button type="submit" className="btn btn-primary" disabled={savingNote}>
              {savingNote ? 'Saving...' : 'Add Note'}
            </button>
          </form>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {incident.notes.length === 0 ? (
              <div className="empty-state">No analyst notes logged yet.</div>
            ) : (
              incident.notes.map((n, idx) => (
                <div key={idx} style={{ padding: 10, borderRadius: 6, background: 'var(--bg-elevated)', border: '1px solid var(--border-subtle)' }}>
                  <div style={{ fontFamily: 'var(--font-mono)', color: 'var(--accent-cyan)' }}>{n.author} · {n.time}</div>
                  <div style={{ marginTop: 4 }}>{n.text}</div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      {/* Linked Raw Events */}
      <div className="panel">
        <h2 className="panel-title" style={{ marginBottom: 12 }}>Correlated Telemetry Events ({linked_events.length})</h2>
        <div className="data-table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th>Event</th>
                <th>Severity</th>
                <th>Source</th>
                <th>Technique</th>
                <th>Raw Log</th>
              </tr>
            </thead>
            <tbody>
              {linked_events.map(ev => (
                <tr key={ev.event_id}>
                  <td><strong>{ev.event_type}</strong> ({ev.event_id})</td>
                  <td><SeverityBadge severity={ev.severity} /></td>
                  <td>{ev.source}</td>
                  <td style={{ fontFamily: 'var(--font-mono)' }}>{ev.technique}</td>
                  <td>
                    <button type="button" className="btn btn-sm" onClick={() => onSelectRawEvent(ev)}>Inspect Raw Log</button>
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

/* ── View 8: Executive Reports (Module 4 + Print/PDF + Drill-Down) */
function ReportsView({ overviewData, incidents, detections, calmMode, onDrillToDetections, onSelectRawEvent }) {
  const [draftText, setDraftText] = useState('');
  const [drafting, setDrafting] = useState(false);

  const generateExecutiveDraft = async () => {
    setDrafting(true);
    try {
      const res = await fetch('/api/soc/copilot', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'draft_report' })
      });
      if (res.ok) {
        const json = await res.json();
        setDraftText(json.content);
      }
    } finally {
      setDrafting(false);
    }
  };

  useEffect(() => {
    generateExecutiveDraft();
  }, []);

  const sevCounts = useMemo(() => {
    const counts = { critical: 0, high: 0, medium: 0, low: 0 };
    detections.forEach(d => {
      const s = (d.severity || 'low').toLowerCase();
      if (counts[s] !== undefined) counts[s] += 1;
    });
    return counts;
  }, [detections]);

  const chartData = useMemo(() => ({
    labels: ['Critical', 'High', 'Medium', 'Low'],
    datasets: [{
      label: 'Filtered Detections by Severity',
      data: [sevCounts.critical, sevCounts.high, sevCounts.medium, sevCounts.low],
      backgroundColor: ['#FF4D5E', '#FF8A3D', '#F5C542', '#4D9BFF'],
      borderRadius: 6
    }]
  }), [sevCounts]);

  const chartOptions = useMemo(() => ({
    animation: calmMode ? false : { duration: 400 },
    plugins: { legend: { display: false } },
    scales: {
      x: { ticks: { color: '#93A4BE', font: { size: 13 } } },
      y: { ticks: { color: '#93A4BE', font: { size: 13 } } }
    }
  }), [calmMode]);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div className="panel" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
        <div>
          <h1 className="panel-title">Executive Security Briefing &amp; Compliance Reports (Module 4)</h1>
          <p style={{ fontSize: 14, color: 'var(--text-secondary)', marginTop: 2 }}>
            Generate shift briefings, export audit PDFs/CSVs, and drill down from any summary metric to raw logs.
          </p>
        </div>
        <div className="no-print" style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          <button type="button" className="btn btn-cyan" onClick={generateExecutiveDraft} disabled={drafting}>
            {drafting ? 'Generating...' : 'Regenerate AI Summary'}
          </button>
          <button type="button" className="btn btn-primary" onClick={() => window.print()}>
            Print / Save PDF View
          </button>
          <a href="/api/reports/export/pdf" className="btn" style={{ textDecoration: 'none' }}>Download Audit PDF</a>
          <a href="/api/reports/export/csv" className="btn" style={{ textDecoration: 'none' }}>Export Forensic CSV</a>
        </div>
      </div>

      <div className="grid-2">
        <div className="panel">
          <h2 className="panel-title" style={{ marginBottom: 10 }}>Executive Summary Briefing</h2>
          <pre style={{
            fontFamily: 'var(--font-sans)',
            fontSize: 14,
            whiteSpace: 'pre-wrap',
            lineHeight: 1.65,
            background: 'var(--bg-elevated)',
            padding: 16,
            borderRadius: 8,
            border: '1px solid var(--border-subtle)'
          }}>
            {draftText || 'Generating executive summary...'}
          </pre>
        </div>

        <div className="panel">
          <div className="panel-header">
            <h2 className="panel-title">Severity Breakdown (Click Bar to Drill Down)</h2>
          </div>
          <AccessibleChart
            type="bar"
            data={chartData}
            options={chartOptions}
            height={220}
            ariaLabel="Filtered detections severity breakdown"
            tableColumns={['Severity', 'Count']}
            tableRows={[
              ['Critical', sevCounts.critical],
              ['High', sevCounts.high],
              ['Medium', sevCounts.medium],
              ['Low', sevCounts.low]
            ]}
            onPointClick={(el) => {
              const sev = ['critical', 'high', 'medium', 'low'][el.index];
              if (sev) onDrillToDetections(sev);
            }}
          />
        </div>
      </div>

      <div className="panel">
        <h2 className="panel-title" style={{ marginBottom: 12 }}>Report Audit Appendix — Filtered Events ({detections.length})</h2>
        <div className="data-table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th>Event ID</th>
                <th>Severity</th>
                <th>Category</th>
                <th>Asset</th>
                <th>Raw Log</th>
              </tr>
            </thead>
            <tbody>
              {detections.map(ev => (
                <tr key={ev.event_id}>
                  <td style={{ fontFamily: 'var(--font-mono)' }}>{ev.event_id}</td>
                  <td><SeverityBadge severity={ev.severity} /></td>
                  <td>{ev.threat_category}</td>
                  <td>{ev.asset}</td>
                  <td>
                    <button type="button" className="btn btn-sm" onClick={() => onSelectRawEvent(ev)}>Inspect Raw Log</button>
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

/* ── Guided First-Run Tour (Max 5 Steps, Skippable) ───────── */
function GuidedTourModal({ isOpen, onClose }) {
  const [step, setStep] = useState(0);
  if (!isOpen) return null;

  const steps = [
    {
      title: '1/5 · Natural-Language Query Bar',
      body: 'Type plain English in the top search bar—like "failed logins from new countries in the last 24h"—and SentinelAI turns it into visible, editable filter chips.'
    },
    {
      title: '2/5 · Role Switcher & Clickable Drill-Downs',
      body: 'Switch between Analyst, SOC Manager, and Executive views anytime. Every KPI card, chart bar, and asset drills straight down to matching events and raw logs.'
    },
    {
      title: '3/5 · ML Explainability ("Why flagged?")',
      body: 'Every ML detection shows its confidence score with ± range and a "Why flagged?" breakdown explaining the Isolation Forest & rule evidence in plain language.'
    },
    {
      title: '4/5 · Risk Formula & Playbook Execution',
      body: 'Risk Prioritization ranks incidents transparently using Threat Severity × Asset Criticality × Vulnerability Exposure, with 1-click containment actions.'
    },
    {
      title: '5/5 · Calm Mode & AI Copilot',
      body: 'Toggle Calm Mode to disable all 3D and motion effects, or open the right AI Copilot to summarize incidents and draft executive reports.'
    }
  ];

  const current = steps[step];

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-card" onClick={e => e.stopPropagation()} role="dialog" aria-label="SentinelAI Guided Tour">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h2 className="panel-title">{current.title}</h2>
          <button type="button" className="btn btn-sm" onClick={onClose}>Skip Tour</button>
        </div>
        <p style={{ fontSize: 15, color: 'var(--text-secondary)', lineHeight: 1.6 }}>{current.body}</p>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 8 }}>
          <button type="button" className="btn" disabled={step === 0} onClick={() => setStep(s => s - 1)}>
            Previous
          </button>
          {step < steps.length - 1 ? (
            <button type="button" className="btn btn-primary" onClick={() => setStep(s => s + 1)}>
              Next Step ➔
            </button>
          ) : (
            <button type="button" className="btn btn-primary" onClick={onClose}>
              Finish Tour ✓
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

/* ── Helper: Safe **bold** formatter for Copilot output ─── */
function renderCopilotText(text) {
  if (!text) return null;
  const parts = String(text).split(/(\*\*.*?\*\*)/g);
  return parts.map((part, i) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return <strong key={i}>{part.slice(2, -2)}</strong>;
    }
    return <React.Fragment key={i}>{part}</React.Fragment>;
  });
}

/* ── View 7: Threat Map (Lazy 3D Globe + 2D Map Toggle) ───── */
function ThreatMapView({ severityFilter, timeRange, calmMode, onFilterBySeverity }) {
  const [arcs, setArcs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [mode, setMode] = useState(() => (calmMode || window.innerWidth <= 768 ? '2d' : '3d'));
  const canvasRef = useRef(null);
  const globeCtrlRef = useRef(null);

  useEffect(() => {
    if (calmMode) setMode('2d');
  }, [calmMode]);

  useEffect(() => {
    let active = true;
    (async () => {
      setLoading(true);
      try {
        const params = new URLSearchParams();
        if (severityFilter && severityFilter !== 'all') params.set('severity', severityFilter);
        if (timeRange && timeRange !== 'all') params.set('time_range', timeRange);
        const qs = params.toString() ? `?${params.toString()}` : '';
        const res = await fetch(`/api/soc/threat-map${qs}`);
        if (res.ok) {
          const json = await res.json();
          if (active) setArcs(json.arcs || []);
        }
      } finally {
        if (active) setLoading(false);
      }
    })();
    return () => { active = false; };
  }, [severityFilter, timeRange]);

  useEffect(() => {
    let active = true;
    if (mode !== '3d' || calmMode || !canvasRef.current || arcs.length === 0) {
      if (globeCtrlRef.current) {
        globeCtrlRef.current.dispose();
        globeCtrlRef.current = null;
      }
      return;
    }

    (async () => {
      try {
        const mod = await import('/dashboard3d.js');
        if (!active || !canvasRef.current) return;
        if (!mod.isWebGLAvailable()) {
          setMode('2d');
          return;
        }
        const ctrl = await mod.createThreatGlobe(canvasRef.current, arcs);
        if (!active) {
          if (ctrl) ctrl.dispose();
          return;
        }
        globeCtrlRef.current = ctrl;
      } catch (e) {
        if (active) setMode('2d');
      }
    })();

    return () => {
      active = false;
      if (globeCtrlRef.current) {
        globeCtrlRef.current.dispose();
        globeCtrlRef.current = null;
      }
    };
  }, [mode, calmMode, arcs]);

  if (loading) return <div className="skeleton-box" style={{ height: 400 }} />;

  // Project lat/lon onto 760x360 equirectangular SVG
  const project = (lat, lon) => ({
    x: ((lon + 180) / 360) * 760,
    y: ((90 - lat) / 180) * 360
  });
  const sevColor = { critical: '#FF4D5E', high: '#FF8A3D', medium: '#F5C542', low: '#4D9BFF' };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div className="panel" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
        <div>
          <h1 className="panel-title">Global Threat Origin &amp; Trajectory Map</h1>
          <p style={{ fontSize: 14, color: 'var(--text-secondary)', marginTop: 2 }}>
            Attack arcs colored by severity. Toggle between interactive 3D Globe and lightweight 2D Map (auto-2D in Calm Mode).
          </p>
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          <button
            type="button"
            className={`btn btn-sm ${mode === '3d' ? 'btn-primary' : ''}`}
            disabled={calmMode}
            onClick={() => setMode('3d')}
            aria-pressed={mode === '3d'}
          >
            3D Globe {calmMode ? '(Calm OFF)' : ''}
          </button>
          <button
            type="button"
            className={`btn btn-sm ${mode === '2d' ? 'btn-primary' : ''}`}
            onClick={() => setMode('2d')}
            aria-pressed={mode === '2d'}
          >
            2D Map
          </button>
        </div>
      </div>

      <div className="panel">
        {mode === '3d' && !calmMode ? (
          <div style={{ height: 420, width: '100%', position: 'relative', borderRadius: 10, background: 'var(--bg-canvas)', overflow: 'hidden' }}>
            <canvas ref={canvasRef} style={{ width: '100%', height: '100%', display: 'block' }} aria-label="3D threat trajectories globe" />
          </div>
        ) : (
          <div style={{ width: '100%', borderRadius: 10, background: 'var(--bg-canvas)', padding: 12, border: '1px solid var(--border-subtle)' }}>
            <svg viewBox="0 0 760 360" role="img" aria-label="2D global threat arc map" style={{ width: '100%', height: 'auto', display: 'block' }}>
              <rect x="0" y="0" width="760" height="360" fill="none" />
              {[60, 120, 180, 240, 300].map(y => (
                <line key={y} x1="0" y1={y} x2="760" y2={y} stroke="rgba(61,214,245,0.12)" strokeWidth="1" />
              ))}
              {[95, 190, 285, 380, 475, 570, 665].map(x => (
                <line key={x} x1={x} y1="0" x2={x} y2="360" stroke="rgba(61,214,245,0.12)" strokeWidth="1" />
              ))}
              {arcs.map((arc) => {
                const p1 = project(arc.from_lat, arc.from_lon);
                const p2 = project(arc.to_lat, arc.to_lon);
                const cx = (p1.x + p2.x) / 2;
                const cy = Math.min(p1.y, p2.y) - 48;
                const col = sevColor[arc.severity] || '#4D9BFF';
                return (
                  <g key={arc.id}>
                    <path d={`M ${p1.x},${p1.y} Q ${cx},${cy} ${p2.x},${p2.y}`} fill="none" stroke={col} strokeWidth="2.2" strokeOpacity="0.88" />
                    <circle cx={p1.x} cy={p1.y} r="5" fill={col} />
                    <circle cx={p2.x} cy={p2.y} r="4.5" fill="#FFB547" />
                  </g>
                );
              })}
            </svg>
          </div>
        )}
      </div>

      {/* Accessible Arc Table Alternative */}
      <div className="panel">
        <div className="panel-header">
          <h2 className="panel-title">Observed Trajectory Arcs ({arcs.length})</h2>
        </div>
        <div className="data-table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th>Origin</th>
                <th>Target</th>
                <th>Severity</th>
                <th>Trajectory Detail</th>
                <th>Volume</th>
              </tr>
            </thead>
            <tbody>
              {arcs.map(a => (
                <tr key={a.id} onClick={() => onFilterBySeverity(a.severity)} style={{ cursor: 'pointer' }}>
                  <td>{a.from_city}</td>
                  <td>{a.to_city}</td>
                  <td><SeverityBadge severity={a.severity} /></td>
                  <td>{a.label}</td>
                  <td style={{ fontFamily: 'var(--font-mono)' }}>{a.volume}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

/* ── View 5: Risk Prioritization (Module 3 + Correlation Graph) */
function RiskPrioritizationView({
  incidents,
  formulaText,
  loading,
  calmMode,
  onInvestigateIncident,
  onExecuteAction
}) {
  const [selectedGraphInc, setSelectedGraphInc] = useState(null);
  const [graphMode, setGraphMode] = useState('2d');
  const graphCanvasRef = useRef(null);
  const graphCtrlRef = useRef(null);

  useEffect(() => {
    if (calmMode) setGraphMode('2d');
  }, [calmMode]);

  useEffect(() => {
    if (incidents && incidents.length > 0 && !selectedGraphInc) {
      setSelectedGraphInc(incidents[0]);
    }
  }, [incidents, selectedGraphInc]);

  const activeGraphInc = selectedGraphInc || (incidents && incidents[0]);

  useEffect(() => {
    let active = true;
    if (graphMode !== '3d' || calmMode || !graphCanvasRef.current || !activeGraphInc?.correlation_graph) {
      if (graphCtrlRef.current) {
        graphCtrlRef.current.dispose();
        graphCtrlRef.current = null;
      }
      return;
    }

    (async () => {
      try {
        const mod = await import('/dashboard3d.js');
        if (!active || !graphCanvasRef.current || !mod.isWebGLAvailable()) {
          if (active) setGraphMode('2d');
          return;
        }
        const ctrl = await mod.createCorrelationGraph3D(graphCanvasRef.current, activeGraphInc.correlation_graph);
        if (!active) {
          if (ctrl) ctrl.dispose();
          return;
        }
        graphCtrlRef.current = ctrl;
      } catch (e) {
        if (active) setGraphMode('2d');
      }
    })();

    return () => {
      active = false;
      if (graphCtrlRef.current) {
        graphCtrlRef.current.dispose();
        graphCtrlRef.current = null;
      }
    };
  }, [graphMode, calmMode, activeGraphInc]);

  if (loading) {
    return <div className="skeleton-box" style={{ height: 320 }} />;
  }
  if (!incidents || incidents.length === 0) {
    return <div className="empty-state">No incidents match the current filters.</div>;
  }

  const graphNodes = activeGraphInc?.correlation_graph?.nodes || [];
  const graphEdges = activeGraphInc?.correlation_graph?.edges || [];
  const sevCol = { critical: '#FF4D5E', high: '#FF8A3D', medium: '#F5C542', low: '#4D9BFF' };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div className="panel" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
        <div>
          <h1 className="panel-title">Risk Prioritization Queue (Module 3)</h1>
          <p style={{ fontSize: 14, color: 'var(--text-secondary)' }}>
            Transparent scoring ranks crown-jewel threats first: <strong>{formulaText}</strong>
          </p>
        </div>
      </div>

      {/* Correlated Multi-Source Attack Scenario Graph */}
      {activeGraphInc && (
        <div className="panel">
          <div className="panel-header">
            <div>
              <h2 className="panel-title">Attack Scenario Correlation Graph · {activeGraphInc.id}</h2>
              <p style={{ fontSize: 14, color: 'var(--text-secondary)' }}>
                Multi-source entity relationships linking external IPs, CVEs, user accounts, and internal assets.
              </p>
            </div>
            <div style={{ display: 'flex', gap: 8 }}>
              <button
                type="button"
                className={`btn btn-sm ${graphMode === '2d' ? 'btn-primary' : ''}`}
                onClick={() => setGraphMode('2d')}
              >
                2D Graph
              </button>
              <button
                type="button"
                className={`btn btn-sm ${graphMode === '3d' ? 'btn-primary' : ''}`}
                disabled={calmMode}
                onClick={() => setGraphMode('3d')}
              >
                3D Graph {calmMode ? '(Calm OFF)' : ''}
              </button>
            </div>
          </div>

          {graphMode === '3d' && !calmMode ? (
            <div style={{ height: 300, width: '100%', background: 'var(--bg-canvas)', borderRadius: 8, overflow: 'hidden' }}>
              <canvas ref={graphCanvasRef} style={{ width: '100%', height: '100%', display: 'block' }} aria-label="3D attack correlation graph" />
            </div>
          ) : (
            <div style={{ background: 'var(--bg-canvas)', borderRadius: 8, padding: 12, border: '1px solid var(--border-subtle)' }}>
              <svg viewBox="0 0 720 220" role="img" aria-label="Attack scenario correlation graph" style={{ width: '100%', height: 'auto', display: 'block' }}>
                {graphEdges.map((ed, idx) => {
                  const si = graphNodes.findIndex(n => n.id === ed.source);
                  const ti = graphNodes.findIndex(n => n.id === ed.target);
                  if (si < 0 || ti < 0) return null;
                  const x1 = 70 + si * (580 / Math.max(1, graphNodes.length - 1));
                  const y1 = si % 2 === 0 ? 70 : 150;
                  const x2 = 70 + ti * (580 / Math.max(1, graphNodes.length - 1));
                  const y2 = ti % 2 === 0 ? 70 : 150;
                  return (
                    <g key={idx}>
                      <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="#3DD6F5" strokeOpacity="0.55" strokeWidth="2" />
                      <text x={(x1 + x2) / 2} y={(y1 + y2) / 2 - 6} fill="#93A4BE" fontSize="11" textAnchor="middle">{ed.label}</text>
                    </g>
                  );
                })}
                {graphNodes.map((n, idx) => {
                  const x = 70 + idx * (580 / Math.max(1, graphNodes.length - 1));
                  const y = idx % 2 === 0 ? 70 : 150;
                  const col = sevCol[n.risk] || '#3DD6F5';
                  return (
                    <g key={n.id}>
                      <circle cx={x} cy={y} r="18" fill="#111A2E" stroke={col} strokeWidth="2.5" />
                      <text x={x} y={y + 34} fill="#F4F7FB" fontSize="12" textAnchor="middle">{n.label}</text>
                    </g>
                  );
                })}
              </svg>
            </div>
          )}
        </div>
      )}

      {incidents.map((inc) => {
        const rb = inc.risk_breakdown || { threat_severity: 8, asset_criticality: 0.8, vulnerability_exposure: 0.8 };
        const sevPct = Math.round((rb.threat_severity / 10) * 100);
        const assetPct = Math.round(rb.asset_criticality * 100);
        const vulnPct = Math.round(rb.vulnerability_exposure * 100);

        return (
          <article key={inc.id} className="panel" style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 12 }}>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap', marginBottom: 6 }}>
                  <SeverityBadge severity={inc.severity} />
                  <span style={{ fontFamily: 'var(--font-mono)', color: 'var(--text-muted)' }}>{inc.id}</span>
                  <span style={{ padding: '2px 10px', borderRadius: 6, background: 'var(--bg-elevated)', border: '1px solid var(--border-subtle)' }}>
                    Status: <strong>{inc.status}</strong>
                  </span>
                </div>
                <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 18, fontWeight: 700 }}>{inc.title}</h2>
                <p style={{ fontSize: 14, color: 'var(--text-secondary)', marginTop: 4 }}>{inc.summary}</p>
              </div>

              <div style={{ textAlign: 'right', minWidth: 120 }}>
                <div style={{ fontSize: 14, color: 'var(--text-muted)' }}>Risk Score</div>
                <div style={{ fontFamily: 'var(--font-display)', fontSize: 30, fontWeight: 700, color: 'var(--accent-amber)' }}>
                  {inc.risk_score}
                </div>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: 14, color: 'var(--text-muted)' }}>
                  {rb.formula_text}
                </div>
              </div>
            </div>

            {/* Visible Formula Breakdown Bar */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 12, padding: 12, background: 'var(--bg-elevated)', borderRadius: 8 }}>
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                  <span>Threat Severity</span>
                  <strong>{rb.threat_severity}/10</strong>
                </div>
                <div style={{ height: 8, borderRadius: 4, background: 'var(--bg-canvas)', overflow: 'hidden' }}>
                  <div style={{ width: `${sevPct}%`, height: '100%', background: 'var(--sev-critical)' }} />
                </div>
              </div>
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                  <span>Asset Criticality</span>
                  <strong>{rb.asset_criticality}</strong>
                </div>
                <div style={{ height: 8, borderRadius: 4, background: 'var(--bg-canvas)', overflow: 'hidden' }}>
                  <div style={{ width: `${assetPct}%`, height: '100%', background: 'var(--accent-amber)' }} />
                </div>
              </div>
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                  <span>Vuln Exposure</span>
                  <strong>{rb.vulnerability_exposure}</strong>
                </div>
                <div style={{ height: 8, borderRadius: 4, background: 'var(--bg-canvas)', overflow: 'hidden' }}>
                  <div style={{ width: `${vulnPct}%`, height: '100%', background: 'var(--accent-cyan)' }} />
                </div>
              </div>
            </div>

            {/* AI Recommended Actions */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, justifyContent: 'space-between', alignItems: 'center' }}>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                <button type="button" className="btn btn-primary" onClick={() => onInvestigateIncident(inc.id)}>
                  Investigate Detail ➔
                </button>
                <button type="button" className="btn btn-cyan" onClick={() => onExecuteAction(inc.id, 'Contain')}>
                  Contain Host
                </button>
                <button type="button" className="btn" onClick={() => onExecuteAction(inc.id, 'Patch')}>
                  Schedule Patch
                </button>
                <button type="button" className="btn" onClick={() => onExecuteAction(inc.id, 'Escalate')}>
                  Escalate IR
                </button>
                <button type="button" className="btn" onClick={() => setSelectedGraphInc(inc)}>
                  View Scenario Graph
                </button>
              </div>
              <span style={{ fontFamily: 'var(--font-mono)', color: 'var(--text-muted)' }}>
                MITRE: {inc.mitre_techniques.join(', ')}
              </span>
            </div>
          </article>
        );
      })}
    </div>
  );
}

/* ── Main Dashboard App Shell ─────────────────────────────── */
function DashboardApp() {
  const [theme, setTheme] = useState(() => localStorage.getItem('sentinel_dash_theme') || 'dark');
  const [calmMode, setCalmMode] = useState(() => {
    return window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });
  const [role, setRole] = useState('Analyst');
  const [activeView, setActiveView] = useState(() => {
    const params = new URLSearchParams(window.location.search);
    return params.get('view') || 'overview';
  });
  const [navCollapsed, setNavCollapsed] = useState(false);
  const [copilotOpen, setCopilotOpen] = useState(false);
  const [alertsOpen, setAlertsOpen] = useState(false);
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  // Persistent Filters synced to URL query params
  const [filters, setFilters] = useState(() => {
    const params = new URLSearchParams(window.location.search);
    return {
      severity: params.get('severity') || 'all',
      asset: params.get('asset') || 'all',
      source: params.get('source') || 'all',
      tactic: params.get('tactic') || 'all',
      technique: params.get('technique') || 'all',
      login_status: params.get('login_status') || 'all',
      new_country: params.get('new_country') || 'all',
      time_range: params.get('time_range') || '24h',
      q: params.get('q') || ''
    };
  });

  const [breadcrumbs, setBreadcrumbs] = useState([{ label: 'Overview', view: 'overview' }]);
  const [rawLogModalEvent, setRawLogModalEvent] = useState(null);
  const [selectedIncidentId, setSelectedIncidentId] = useState('INC-2026-1042');
  const [nlInput, setNlInput] = useState('');
  const [nlInterpretation, setNlInterpretation] = useState('');
  const [tourOpen, setTourOpen] = useState(() => localStorage.getItem('sentinel_tour_done') !== '1');
  const [copilotMessages, setCopilotMessages] = useState([
    {
      role: 'assistant',
      title: 'SentinelAI Copilot Online',
      text: 'Select any incident or use the quick actions below to summarize alerts, plan containment steps, or draft a shift briefing.'
    }
  ]);
  const [copilotPrompt, setCopilotPrompt] = useState('');
  const [copilotBusy, setCopilotBusy] = useState(false);

  // Data States
  const [overviewData, setOverviewData] = useState(null);
  const [detections, setDetections] = useState([]);
  const [incidentsData, setIncidentsData] = useState({ formula: '', incidents: [] });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [currentUser] = useState(() => {
    try {
      const saved = localStorage.getItem('sentinel_user');
      return saved ? JSON.parse(saved) : { username: 'admin', role: 'SOC Analyst' };
    } catch (e) {
      return { username: 'admin', role: 'SOC Analyst' };
    }
  });

  // Sync Theme & Calm Mode
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('sentinel_dash_theme', theme);
  }, [theme]);

  useEffect(() => {
    if (calmMode) document.body.classList.add('calm-mode');
    else document.body.classList.remove('calm-mode');
  }, [calmMode]);

  // Sync URL query parameters on filter/view changes
  useEffect(() => {
    const params = new URLSearchParams();
    params.set('view', activeView);
    Object.entries(filters).forEach(([k, v]) => {
      if (v && v !== 'all') params.set(k, v);
    });
    const newUrl = `${window.location.pathname}?${params.toString()}`;
    window.history.replaceState({}, '', newUrl);
  }, [activeView, filters]);

  // Fetch Backend Data
  const fetchDashboardData = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const qs = new URLSearchParams();
      Object.entries(filters).forEach(([k, v]) => {
        if (v && v !== 'all') qs.set(k, v);
      });
      const qStr = qs.toString();

      const [ovRes, detRes, incRes] = await Promise.all([
        fetch(`/api/soc/overview?${qStr}`),
        fetch(`/api/soc/detections?${qStr}`),
        fetch(`/api/soc/incidents?${qStr}`)
      ]);
      if (!ovRes.ok || !detRes.ok || !incRes.ok) throw new Error('API request failed');

      const [ovJson, detJson, incJson] = await Promise.all([ovRes.json(), detRes.json(), incRes.json()]);
      setOverviewData(ovJson);
      setDetections(detJson.detections || []);
      setIncidentsData(incJson);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [filters]);

  useEffect(() => {
    fetchDashboardData();
  }, [fetchDashboardData]);

  // Debounced Live Feed Polling (every 6s, scoped to active time_range)
  useEffect(() => {
    const timer = setInterval(async () => {
      try {
        const qs = filters.time_range ? `?time_range=${encodeURIComponent(filters.time_range)}` : '';
        const res = await fetch(`/api/soc/live-events${qs}`);
        if (!res.ok) return;
        const data = await res.json();
        if (data.event) {
          setOverviewData(prev => {
            if (!prev) return prev;
            return { ...prev, live_events: [data.event, ...prev.live_events.slice(0, 5)] };
          });
        }
      } catch (e) {}
    }, 6000);
    return () => clearInterval(timer);
  }, [filters.time_range]);

  const handleRoleSwitch = (nextRole) => {
    setRole(nextRole);
    const defaultMap = {
      Analyst: 'detections',
      'SOC Manager': 'prioritization',
      Executive: 'overview'
    };
    const targetView = defaultMap[nextRole] || 'overview';
    setActiveView(targetView);
    setBreadcrumbs([{ label: `${nextRole} Home`, view: targetView }]);
  };

  const handleDrillDown = (targetView, filterUpdates = {}) => {
    const { label, ...rest } = filterUpdates;
    setFilters(prev => ({ ...prev, ...rest }));
    setActiveView(targetView);
    setBreadcrumbs(prev => [...prev.slice(0, 2), { label: label || targetView, view: targetView }]);
  };

  const handleInvestigateIncident = (incId) => {
    setSelectedIncidentId(incId);
    setActiveView('incident-detail');
    setBreadcrumbs(prev => [...prev.slice(0, 2), { label: incId, view: 'incident-detail' }]);
  };

  const handleExecuteIncidentAction = async (incId, actionType) => {
    try {
      const res = await fetch(`/api/soc/incidents/${incId}/action`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: actionType })
      });
      if (res.ok) {
        fetchDashboardData();
      }
    } catch (e) {}
  };

  const handleSignOut = () => {
    localStorage.removeItem('sentinel_auth_token');
    localStorage.removeItem('sentinel_user');
    window.location.href = '/login';
  };

  const handleCloseTour = () => {
    localStorage.setItem('sentinel_tour_done', '1');
    setTourOpen(false);
  };

  const handleNlQuerySubmit = async (e) => {
    e.preventDefault();
    if (!nlInput.trim()) {
      setNlInterpretation('');
      setFilters(prev => ({ ...prev, q: '', login_status: 'all', new_country: 'all' }));
      return;
    }
    try {
      const res = await fetch('/api/soc/nl-query', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query: nlInput })
      });
      if (res.ok) {
        const parsed = await res.json();
        setNlInterpretation(parsed.interpretation || '');
        const f = parsed.filters || {};
        setFilters(prev => ({
          ...prev,
          severity: f.severity || 'all',
          asset: f.asset || 'all',
          source: f.source || 'all',
          tactic: f.tactic || 'all',
          login_status: f.login_status || 'all',
          new_country: f.new_country || 'all',
          time_range: f.time_range || prev.time_range,
          q: f.q || ''
        }));
        setActiveView('detections');
        setBreadcrumbs([{ label: 'NL Query', view: 'detections' }]);
      }
    } catch (err) {}
  };

  const runCopilotAction = async (action, questionText = '') => {
    setCopilotBusy(true);
    setCopilotOpen(true);
    if (questionText) {
      setCopilotMessages(prev => [...prev, { role: 'user', title: 'Analyst Question', text: questionText }]);
    }
    try {
      const res = await fetch('/api/soc/copilot', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action, incident_id: selectedIncidentId, question: questionText })
      });
      if (res.ok) {
        const data = await res.json();
        setCopilotMessages(prev => [...prev, { role: 'assistant', title: data.title, text: data.content }]);
      }
    } finally {
      setCopilotBusy(false);
    }
  };

  const activeFilterEntries = Object.entries(filters).filter(([k, v]) => v && v !== 'all' && k !== 'time_range');

  return (
    <div className={`dash-shell ${navCollapsed ? 'nav-collapsed' : ''}`}>
      {/* Left Icon Nav */}
      <aside className="dash-sidenav" aria-label="Dashboard navigation">
        <div className="sidenav-brand">
          <div className="brand-pill">
            <span className="brand-badge">S/</span>
            <span className="brand-text">SENTINELAI</span>
          </div>
          <button
            type="button"
            className="btn btn-sm"
            onClick={() => setNavCollapsed(c => !c)}
            aria-label={navCollapsed ? 'Expand navigation' : 'Collapse navigation'}
          >
            {navCollapsed ? '»' : '«'}
          </button>
        </div>

        <div className="nav-section-caption" style={{ fontSize: 14, color: 'var(--text-muted)', padding: '2px 10px' }}>
          SOC Modules
        </div>

        {NAV_VIEWS.map(item => (
          <button
            key={item.id}
            type="button"
            className={`nav-item-btn ${activeView === item.id ? 'active' : ''}`}
            onClick={() => {
              setActiveView(item.id);
              setBreadcrumbs([{ label: item.label, view: item.id }]);
            }}
            aria-current={activeView === item.id ? 'page' : undefined}
          >
            <span className="nav-item-icon" aria-hidden="true">{item.icon}</span>
            <span className="nav-item-label">{item.label}</span>
          </button>
        ))}

        <div style={{ marginTop: 'auto', paddingTop: 12, borderTop: '1px solid var(--border-subtle)' }}>
          <button type="button" className="nav-item-btn" onClick={() => setCopilotOpen(o => !o)}>
            <span className="nav-item-icon" aria-hidden="true">🤖</span>
            <span className="nav-item-label">{copilotOpen ? 'Hide Copilot' : 'AI Copilot'}</span>
          </button>
        </div>
      </aside>

      {/* Top Bar */}
      <header className="dash-topbar">
        <form
          className="nl-search-form"
          onSubmit={handleNlQuerySubmit}
        >
          <span aria-hidden="true">🔎</span>
          <input
            type="search"
            className="nl-search-input"
            placeholder="Try: failed logins from new countries in the last 24h"
            aria-label="Global search or natural language query"
            value={nlInput}
            onChange={(e) => setNlInput(e.target.value)}
          />
          <button type="submit" className="btn btn-sm btn-primary">Query</button>
        </form>

        <div className="topbar-controls">
          <SentinelLanguageSwitcher />
          <select
            className="select-ctrl"
            aria-label="Time range"
            value={filters.time_range}
            onChange={(e) => setFilters(prev => ({ ...prev, time_range: e.target.value }))}
          >
            <option value="1h">Last 1h</option>
            <option value="24h">Last 24h</option>
            <option value="7d">Last 7d</option>
            <option value="30d">Last 30d</option>
          </select>

          <select
            className="select-ctrl"
            aria-label="Switch user role"
            value={role}
            onChange={(e) => handleRoleSwitch(e.target.value)}
          >
            <option value="Analyst">Role: Analyst</option>
            <option value="SOC Manager">Role: SOC Manager</option>
            <option value="Executive">Role: Executive</option>
          </select>

          <button
            type="button"
            className="btn btn-sm hide-on-mobile"
            aria-pressed={calmMode}
            onClick={() => setCalmMode(c => !c)}
          >
            {calmMode ? 'Calm: ON' : 'Calm Mode'}
          </button>

          <button
            type="button"
            className="btn btn-sm"
            onClick={() => setTheme(t => (t === 'dark' ? 'light' : 'dark'))}
            aria-label="Toggle dark or light theme"
          >
            {theme === 'dark' ? '☀️ Light' : '🌙 Dark'}
          </button>

          <button
            type="button"
            className="btn btn-sm hide-on-mobile"
            onClick={() => setTourOpen(true)}
            aria-label="Open guided tour and help"
          >
            ? Tour
          </button>

          <button
            type="button"
            className="btn btn-sm hide-on-mobile"
            onClick={() => setAlertsOpen(a => !a)}
            aria-label="Active alerts"
          >
            🔔 {incidentsData.incidents.filter(i => i.status !== 'Contained').length}
          </button>

          <button type="button" className="btn btn-sm" onClick={handleSignOut}>
            {currentUser.username} · Sign Out
          </button>
        </div>
      </header>

      {/* Main Workspace */}
      <main id="dash-main" className="dash-main">
        {/* Breadcrumbs & Persistent Filter Controls */}
        <div className="breadcrumb-bar">
          <nav aria-label="Breadcrumb" style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
            {breadcrumbs.map((b, idx) => (
              <React.Fragment key={idx}>
                {idx > 0 && <span aria-hidden="true" style={{ color: 'var(--text-muted)' }}>/</span>}
                <button
                  type="button"
                  onClick={() => setActiveView(b.view)}
                  style={{
                    background: 'transparent',
                    border: 'none',
                    color: idx === breadcrumbs.length - 1 ? 'var(--accent-amber)' : 'var(--text-secondary)',
                    fontWeight: idx === breadcrumbs.length - 1 ? 700 : 500,
                    fontSize: 14,
                    cursor: 'pointer'
                  }}
                >
                  {b.label}
                </button>
              </React.Fragment>
            ))}
          </nav>

          <div className="desktop-filter-selects" style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
            <select
              className="select-ctrl"
              aria-label="Filter by severity"
              value={filters.severity}
              onChange={(e) => setFilters(prev => ({ ...prev, severity: e.target.value }))}
            >
              <option value="all">Severity: All</option>
              <option value="critical">Critical</option>
              <option value="high">High</option>
              <option value="medium">Medium</option>
              <option value="low">Low</option>
            </select>

            <select
              className="select-ctrl"
              aria-label="Filter by source"
              value={filters.source}
              onChange={(e) => setFilters(prev => ({ ...prev, source: e.target.value }))}
            >
              <option value="all">Source: All</option>
              <option value="CrowdStrike Falcon EDR">CrowdStrike EDR</option>
              <option value="Okta Workforce Identity">Okta Identity</option>
              <option value="Palo Alto NGFW">Palo Alto NGFW</option>
              <option value="Splunk Enterprise SIEM">Splunk SIEM</option>
            </select>

            <select
              className="select-ctrl"
              aria-label="Filter by asset"
              value={filters.asset}
              onChange={(e) => setFilters(prev => ({ ...prev, asset: e.target.value }))}
            >
              <option value="all">Asset: All</option>
              <option value="ws-finance-50">ws-finance-50</option>
              <option value="corp-dc-01">corp-dc-01</option>
              <option value="edge-gw-01">edge-gw-01</option>
              <option value="eng-k8s-04">eng-k8s-04</option>
              <option value="hr-sso-gw">hr-sso-gw</option>
            </select>

            <select
              className="select-ctrl"
              aria-label="Filter by MITRE tactic"
              value={filters.tactic}
              onChange={(e) => setFilters(prev => ({ ...prev, tactic: e.target.value }))}
            >
              <option value="all">Tactic: All</option>
              <option value="Impact">Impact</option>
              <option value="Credential Access">Credential Access</option>
              <option value="Initial Access">Initial Access</option>
              <option value="Exfiltration">Exfiltration</option>
              <option value="Execution">Execution</option>
              <option value="Discovery">Discovery</option>
            </select>
          </div>

          <button type="button" className="btn btn-sm mobile-filter-trigger" onClick={() => setMobileFilterOpen(true)}>
            Filters ({activeFilterEntries.length})
          </button>
        </div>

        {/* NL Query Transparent Interpretation Banner */}
        {nlInterpretation && (
          <div className="panel" style={{ padding: '10px 14px', borderColor: 'var(--accent-cyan)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
            <span><strong>NL Query Interpretation:</strong> {nlInterpretation}</span>
            <button type="button" className="btn btn-sm" onClick={() => setNlInterpretation('')}>Dismiss</button>
          </div>
        )}

        {/* Active Filter Chips */}
        {activeFilterEntries.length > 0 && (
          <div className="filter-strip" aria-label="Active filters">
            {activeFilterEntries.map(([k, v]) => (
              <span key={k} className="filter-chip">
                <span>{k}: <strong>{v}</strong></span>
                <button
                  type="button"
                  onClick={() => setFilters(prev => ({ ...prev, [k]: k === 'q' ? '' : 'all' }))}
                  style={{ background: 'transparent', border: 'none', color: 'inherit', cursor: 'pointer', fontSize: 14 }}
                  aria-label={`Remove ${k} filter`}
                >
                  ✕
                </button>
              </span>
            ))}
            <button
              type="button"
              className="btn btn-sm"
              onClick={() => {
                setNlInput('');
                setNlInterpretation('');
                setFilters({ severity: 'all', asset: 'all', source: 'all', tactic: 'all', technique: 'all', login_status: 'all', new_country: 'all', time_range: '24h', q: '' });
              }}
            >
              Clear All
            </button>
          </div>
        )}

        {/* Active View Router */}
        {activeView === 'overview' && (
          <OverviewView
            overviewData={overviewData}
            loading={loading}
            error={error}
            calmMode={calmMode}
            role={role}
            onDrillDown={handleDrillDown}
            onOpenTopIncident={() => {
              const top = incidentsData.incidents[0];
              handleInvestigateIncident(top ? top.id : 'INC-2026-1042');
            }}
            onSelectRawEvent={(ev) => setRawLogModalEvent(ev)}
          />
        )}

        {activeView === 'detections' && (
          <DetectionsView
            detections={detections}
            loading={loading}
            onSelectRawEvent={(ev) => setRawLogModalEvent(ev)}
          />
        )}

        {activeView === 'prioritization' && (
          <RiskPrioritizationView
            incidents={incidentsData.incidents}
            formulaText={incidentsData.formula}
            loading={loading}
            calmMode={calmMode}
            onInvestigateIncident={handleInvestigateIncident}
            onExecuteAction={handleExecuteIncidentAction}
          />
        )}

        {activeView === 'data-sources' && (
          <DataSourcesView
            onDrillToSource={(srcName) => handleDrillDown('detections', { source: srcName, label: `Source: ${srcName}` })}
          />
        )}

        {activeView === 'mitre' && (
          <MitreMatrixView
            activeTechnique={filters.technique}
            onSelectTechnique={(techId, tacticName) => {
              setFilters(prev => ({
                ...prev,
                technique: techId,
                tactic: techId === 'all' ? 'all' : tacticName
              }));
            }}
            matchingEvents={detections}
            onSelectRawEvent={(ev) => setRawLogModalEvent(ev)}
            onOpenInDetections={() => setActiveView('detections')}
          />
        )}

        {activeView === 'incident-detail' && (
          <IncidentDetailView
            incidentId={selectedIncidentId}
            allIncidents={incidentsData.incidents}
            onSelectIncidentId={(id) => setSelectedIncidentId(id)}
            onSelectRawEvent={(ev) => setRawLogModalEvent(ev)}
            onDrillToMitre={(tid) => handleDrillDown('mitre', { technique: tid, label: `MITRE: ${tid}` })}
            onRefreshParent={fetchDashboardData}
            onOpenCopilot={() => runCopilotAction('summarize')}
          />
        )}

        {activeView === 'reports' && (
          <ReportsView
            overviewData={overviewData}
            incidents={incidentsData.incidents}
            detections={detections}
            calmMode={calmMode}
            onDrillToDetections={(sev) => handleDrillDown('detections', { severity: sev, label: `Report: ${sev}` })}
            onSelectRawEvent={(ev) => setRawLogModalEvent(ev)}
          />
        )}

        {activeView === 'threat-map' && (
          <ThreatMapView
            severityFilter={filters.severity}
            timeRange={filters.time_range}
            calmMode={calmMode}
            onFilterBySeverity={(sev) => handleDrillDown('detections', { severity: sev, label: `Threat Map: ${sev}` })}
          />
        )}
      </main>

      {/* Collapsible Right AI Copilot Panel */}
      <aside className={`dash-copilot ${copilotOpen ? '' : 'closed'}`} aria-label="AI Copilot">
        <div style={{ padding: 14, borderBottom: '1px solid var(--border-subtle)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <strong style={{ fontSize: 16 }}>🤖 SentinelAI Copilot</strong>
          <button type="button" className="btn btn-sm" onClick={() => setCopilotOpen(false)} aria-label="Close AI Copilot">✕</button>
        </div>
        <div style={{ padding: 12, borderBottom: '1px solid var(--border-subtle)', display: 'flex', flexDirection: 'column', gap: 8 }}>
          <button type="button" className="btn btn-sm btn-cyan" onClick={() => runCopilotAction('summarize')} disabled={copilotBusy}>
            Summarize {selectedIncidentId}
          </button>
          <button type="button" className="btn btn-sm" onClick={() => runCopilotAction('next_steps')} disabled={copilotBusy}>
            Suggest Next Steps
          </button>
          <button type="button" className="btn btn-sm" onClick={() => runCopilotAction('draft_report')} disabled={copilotBusy}>
            Draft Executive Report
          </button>
        </div>
        <div className="copilot-messages">
          {copilotMessages.map((m, idx) => (
            <div key={idx} className={`copilot-msg ${m.role === 'user' ? 'user' : ''}`}>
              <div style={{ fontWeight: 700, marginBottom: 4, color: m.role === 'user' ? 'var(--accent-cyan)' : 'var(--accent-amber)' }}>
                {m.title}
              </div>
              <div>{renderCopilotText(m.text)}</div>
            </div>
          ))}
        </div>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (!copilotPrompt.trim()) return;
            const q = copilotPrompt.trim();
            setCopilotPrompt('');
            runCopilotAction('chat', q);
          }}
          style={{ padding: 12, borderTop: '1px solid var(--border-subtle)', display: 'flex', gap: 8 }}
        >
          <input
            type="text"
            className="select-ctrl"
            style={{ flex: 1, minWidth: 0 }}
            placeholder="Ask Copilot about this incident..."
            aria-label="Ask AI Copilot"
            value={copilotPrompt}
            onChange={(e) => setCopilotPrompt(e.target.value)}
          />
          <button type="submit" className="btn btn-sm btn-primary" disabled={copilotBusy}>Send</button>
        </form>
      </aside>

      <GuidedTourModal isOpen={tourOpen} onClose={handleCloseTour} />

      {/* Mobile Bottom Navigation */}
      <nav className="mobile-bottom-nav" aria-label="Mobile navigation">
        {[
          { id: 'overview', label: 'Overview', icon: '📊' },
          { id: 'detections', label: 'Detections', icon: '🔍' },
          { id: 'prioritization', label: 'Risk', icon: '⚡' },
          { id: 'mitre', label: 'MITRE', icon: '🧭' },
          { id: 'threat-map', label: 'Map', icon: '🌐' }
        ].map(item => (
          <button
            key={item.id}
            type="button"
            className={`mobile-bottom-btn ${activeView === item.id ? 'active' : ''}`}
            onClick={() => setActiveView(item.id)}
          >
            <span aria-hidden="true">{item.icon}</span>
            <span>{item.label}</span>
          </button>
        ))}
      </nav>

      {/* Alerts Popover Modal */}
      {alertsOpen && (
        <div className="modal-backdrop" onClick={() => setAlertsOpen(false)}>
          <div className="modal-card" onClick={e => e.stopPropagation()} role="dialog" aria-label="Active critical alerts">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h2 className="panel-title">Active Priority Alerts</h2>
              <button type="button" className="btn btn-sm" onClick={() => setAlertsOpen(false)}>✕</button>
            </div>
            {incidentsData.incidents.slice(0, 3).map(inc => (
              <button
                key={inc.id}
                type="button"
                className="btn"
                style={{ justifyContent: 'space-between', width: '100%' }}
                onClick={() => {
                  setAlertsOpen(false);
                  handleInvestigateIncident(inc.id);
                }}
              >
                <span>{inc.id} · {inc.title.slice(0, 36)}...</span>
                <SeverityBadge severity={inc.severity} />
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Raw Log Drill-Down Modal */}
      {rawLogModalEvent && (
        <div className="modal-backdrop" onClick={() => setRawLogModalEvent(null)}>
          <div className="modal-card" onClick={e => e.stopPropagation()} role="dialog" aria-label="Raw event log inspection">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h2 className="panel-title">Raw Event Record · {rawLogModalEvent.event_id}</h2>
              <button type="button" className="btn btn-sm" onClick={() => setRawLogModalEvent(null)}>✕</button>
            </div>
            <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
              <SeverityBadge severity={rawLogModalEvent.severity} />
              <span style={{ fontFamily: 'var(--font-mono)' }}>{rawLogModalEvent.tactic} · {rawLogModalEvent.technique}</span>
            </div>
            <pre style={{
              background: 'var(--bg-canvas)',
              border: '1px solid var(--border-subtle)',
              borderRadius: 8,
              padding: 14,
              fontFamily: 'var(--font-mono)',
              fontSize: 14,
              overflowX: 'auto',
              whiteSpace: 'pre-wrap'
            }}>
              {rawLogModalEvent.raw_log}
            </pre>
            <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
              <button type="button" className="btn btn-primary" onClick={() => setRawLogModalEvent(null)}>Close</button>
            </div>
          </div>
        </div>
      )}

      {/* Mobile Bottom Sheet Filters */}
      {mobileFilterOpen && (
        <div className="modal-backdrop" onClick={() => setMobileFilterOpen(false)}>
          <div className="modal-card" onClick={e => e.stopPropagation()} role="dialog" aria-label="Mobile filter options">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h2 className="panel-title">Filter Telemetry</h2>
              <button type="button" className="btn btn-sm" onClick={() => setMobileFilterOpen(false)}>✕</button>
            </div>
            <label>
              <span style={{ display: 'block', marginBottom: 4 }}>Severity</span>
              <select
                className="select-ctrl"
                style={{ width: '100%' }}
                value={filters.severity}
                onChange={(e) => setFilters(prev => ({ ...prev, severity: e.target.value }))}
              >
                <option value="all">All Severities</option>
                <option value="critical">Critical</option>
                <option value="high">High</option>
                <option value="medium">Medium</option>
                <option value="low">Low</option>
              </select>
            </label>
            <label>
              <span style={{ display: 'block', marginBottom: 4 }}>Source</span>
              <select
                className="select-ctrl"
                style={{ width: '100%' }}
                value={filters.source}
                onChange={(e) => setFilters(prev => ({ ...prev, source: e.target.value }))}
              >
                <option value="all">All Sources</option>
                <option value="CrowdStrike Falcon EDR">CrowdStrike EDR</option>
                <option value="Okta Workforce Identity">Okta Identity</option>
                <option value="Palo Alto NGFW">Palo Alto NGFW</option>
                <option value="Splunk Enterprise SIEM">Splunk SIEM</option>
              </select>
            </label>
            <label>
              <span style={{ display: 'block', marginBottom: 4 }}>Asset</span>
              <select
                className="select-ctrl"
                style={{ width: '100%' }}
                value={filters.asset}
                onChange={(e) => setFilters(prev => ({ ...prev, asset: e.target.value }))}
              >
                <option value="all">All Assets</option>
                <option value="ws-finance-50">ws-finance-50</option>
                <option value="corp-dc-01">corp-dc-01</option>
                <option value="edge-gw-01">edge-gw-01</option>
                <option value="eng-k8s-04">eng-k8s-04</option>
                <option value="hr-sso-gw">hr-sso-gw</option>
              </select>
            </label>
            <label>
              <span style={{ display: 'block', marginBottom: 4 }}>MITRE Tactic</span>
              <select
                className="select-ctrl"
                style={{ width: '100%' }}
                value={filters.tactic}
                onChange={(e) => setFilters(prev => ({ ...prev, tactic: e.target.value }))}
              >
                <option value="all">All Tactics</option>
                <option value="Impact">Impact</option>
                <option value="Credential Access">Credential Access</option>
                <option value="Initial Access">Initial Access</option>
                <option value="Exfiltration">Exfiltration</option>
                <option value="Execution">Execution</option>
              </select>
            </label>
            <button type="button" className="btn btn-primary" onClick={() => setMobileFilterOpen(false)}>Apply Filters</button>
          </div>
        </div>
      )}
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<DashboardApp />);
