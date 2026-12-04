# append_sentinel_app.py
# Writes the rest of sentinelApp.js

part2 = r'''
/* ══════════════════════════════════════════════════════════════
   8. MODULE 4 HUB: COMMAND CENTER (HOME / BENTO GRID)
   ══════════════════════════════════════════════════════════════ */
function CommandCenterView({ incidents, onSelectIncident, liveFeed, onSimulateAttack }) {
  const [trendRange, setTrendRange] = useState('24h');
  const [globePaused, setGlobePaused] = useState(false);

  // Line Chart Ref
  const lineCanvasRef = useRef(null);
  const lineChartInstance = useRef(null);

  // Donut Chart Ref
  const donutCanvasRef = useRef(null);
  const donutChartInstance = useRef(null);

  // Attack Trends Line Chart
  useEffect(() => {
    if (!lineCanvasRef.current || typeof Chart === 'undefined') return;
    if (lineChartInstance.current) lineChartInstance.current.destroy();

    const data = ATTACK_TRENDS[trendRange];
    lineChartInstance.current = new Chart(lineCanvasRef.current, {
      type: 'line',
      data: {
        labels: data.labels,
        datasets: [
          {
            label: 'Critical Threats',
            data: data.critical,
            borderColor: '#EF4444',
            backgroundColor: 'rgba(239, 68, 68, 0.1)',
            fill: true,
            tension: 0.35,
            borderWidth: 2,
            pointRadius: 2
          },
          {
            label: 'High Severity',
            data: data.high,
            borderColor: '#F97316',
            backgroundColor: 'rgba(249, 115, 22, 0.05)',
            fill: true,
            tension: 0.35,
            borderWidth: 1.5,
            pointRadius: 1
          },
          {
            label: 'Medium Severity',
            data: data.medium,
            borderColor: '#38BDF8',
            backgroundColor: 'transparent',
            tension: 0.35,
            borderWidth: 1.5,
            pointRadius: 0
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        animation: { duration: 600 },
        plugins: {
          legend: {
            position: 'top',
            labels: { color: '#94A3B8', boxWidth: 10, font: { size: 10 } }
          },
          tooltip: {
            backgroundColor: '#05070F',
            borderColor: 'rgba(255,255,255,0.15)',
            borderWidth: 1,
            titleColor: '#FFFFFF',
            bodyColor: '#94A3B8',
            padding: 8
          }
        },
        scales: {
          x: { ticks: { color: '#64748B', font: { size: 9.5 } }, grid: { color: 'rgba(255,255,255,0.04)' } },
          y: { ticks: { color: '#64748B', font: { size: 9.5 } }, grid: { color: 'rgba(255,255,255,0.04)' } }
        }
      }
    });

    return () => {
      if (lineChartInstance.current) lineChartInstance.current.destroy();
    };
  }, [trendRange]);

  // Threat Distribution Donut Chart
  useEffect(() => {
    if (!donutCanvasRef.current || typeof Chart === 'undefined') return;
    if (donutChartInstance.current) donutChartInstance.current.destroy();

    donutChartInstance.current = new Chart(donutCanvasRef.current, {
      type: 'doughnut',
      data: {
        labels: THREAT_DISTRIBUTION.map(d => d.name),
        datasets: [{
          data: THREAT_DISTRIBUTION.map(d => d.count),
          backgroundColor: THREAT_DISTRIBUTION.map(d => d.color),
          borderColor: '#05070F',
          borderWidth: 2
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        cutout: '72%',
        animation: { duration: 800 },
        plugins: {
          legend: {
            position: 'right',
            labels: { color: '#94A3B8', boxWidth: 10, font: { size: 10 }, padding: 10 }
          },
          tooltip: {
            backgroundColor: '#05070F',
            borderColor: 'rgba(255,255,255,0.15)',
            borderWidth: 1
          }
        }
      }
    });

    return () => {
      if (donutChartInstance.current) donutChartInstance.current.destroy();
    };
  }, []);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      {/* Top 5 KPI Cards with CountUp */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 12 }}>
        <SpotlightCard className="glass-panel" style={{ padding: 16 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
            <span style={{ fontSize: 10.5, color: 'var(--text-faint)', textTransform: 'uppercase', fontWeight: 700 }}>ACTIVE THREATS</span>
            <span className="severity-pill pill-critical">LIVE</span>
          </div>
          <div style={{ fontSize: 26, fontWeight: 900, color: '#FFFFFF', fontFamily: 'var(--font-mono)' }}>
            <CountUp end={342} />
          </div>
          <div style={{ fontSize: 10.5, color: '#EF4444', marginTop: 4, display: 'flex', alignItems: 'center', gap: 4 }}>
            <span>▲ +12%</span>
            <span style={{ color: 'var(--text-faint)' }}>vs last 4-hour window</span>
          </div>
        </SpotlightCard>

        <SpotlightCard className="glass-panel" style={{ padding: 16 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
            <span style={{ fontSize: 10.5, color: 'var(--text-faint)', textTransform: 'uppercase', fontWeight: 700 }}>CRITICAL INCIDENTS</span>
            <span className="pulse-dot pulse-dot-red" />
          </div>
          <div style={{ fontSize: 26, fontWeight: 900, color: '#EF4444', fontFamily: 'var(--font-mono)' }}>
            <CountUp end={4} />
          </div>
          <div style={{ fontSize: 10.5, color: '#EF4444', marginTop: 4 }}>
            Ransomware & C2 active
          </div>
        </SpotlightCard>

        <SpotlightCard className="glass-panel" style={{ padding: 16 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
            <span style={{ fontSize: 10.5, color: 'var(--text-faint)', textTransform: 'uppercase', fontWeight: 700 }}>MEAN TIME TO DETECT</span>
            <span className="severity-pill pill-cyan">AI BOOST</span>
          </div>
          <div style={{ fontSize: 26, fontWeight: 900, color: '#22D3EE', fontFamily: 'var(--font-mono)' }}>
            <CountUp end={4.2} decimals={1} suffix=" min" />
          </div>
          <div style={{ fontSize: 10.5, color: '#10B981', marginTop: 4 }}>
            ▼ -38% vs industry avg (15m)
          </div>
        </SpotlightCard>

        <SpotlightCard className="glass-panel" style={{ padding: 16 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
            <span style={{ fontSize: 10.5, color: 'var(--text-faint)', textTransform: 'uppercase', fontWeight: 700 }}>MEAN TIME TO RESPOND</span>
            <span className="severity-pill pill-violet">SOAR</span>
          </div>
          <div style={{ fontSize: 26, fontWeight: 900, color: '#8B5CF6', fontFamily: 'var(--font-mono)' }}>
            <CountUp end={8.5} decimals={1} suffix=" min" />
          </div>
          <div style={{ fontSize: 10.5, color: '#10B981', marginTop: 4 }}>
            Automated host isolation
          </div>
        </SpotlightCard>

        <SpotlightCard className="glass-panel" style={{ padding: 16, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div>
            <div style={{ fontSize: 10.5, color: 'var(--text-faint)', textTransform: 'uppercase', fontWeight: 700 }}>SECURITY POSTURE</div>
            <div style={{ fontSize: 22, fontWeight: 900, color: '#22D3EE', fontFamily: 'var(--font-mono)', marginTop: 2 }}>
              <CountUp end={78} suffix="/100" />
            </div>
            <div style={{ fontSize: 10, color: '#F59E0B', marginTop: 2 }}>DEFCON 3: ELEVATED</div>
          </div>
          <RadialGauge value={78} size={64} strokeWidth={6} color="#22D3EE" label="HEALTH" />
        </SpotlightCard>
      </div>

      {/* Row 2: 3D Attack Globe + Live Threat Feed */}
      <div style={{ display: 'grid', gridTemplateColumns: '7fr 5fr', gap: 16 }}>
        {/* 3D Attack Globe Card */}
        <div className="glass-panel" style={{ padding: 18 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <span style={{ fontSize: 16 }}>🌐</span>
              <span style={{ fontSize: 13, fontWeight: 700, color: '#FFFFFF' }}>Global Threat Origin Trajectories (3D WebGL)</span>
            </div>
            <div style={{ display: 'flex', gap: 8 }}>
              <button
                className="cyber-btn"
                style={{ fontSize: 10.5, padding: '3px 8px' }}
                onClick={() => setGlobePaused(!globePaused)}
              >
                {globePaused ? '▶ Resume Rotation' : '⏸ Pause'}
              </button>
              <button
                className="cyber-btn cyber-btn-danger"
                style={{ fontSize: 10.5, padding: '3px 8px' }}
                onClick={onSimulateAttack}
              >
                🧪 Simulate Attack
              </button>
            </div>
          </div>

          <AttackGlobe3D arcs={GLOBE_ATTACK_ARCS} />

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 12, paddingTop: 10, borderTop: '1px solid var(--border-subtle)', fontSize: 11 }}>
            <span style={{ color: 'var(--text-muted)' }}>Top Adversary ASN: <b style={{ color: '#EF4444' }}>Serverius (RU) &bullet; Chinanet (CN)</b></span>
            <span style={{ color: 'var(--text-muted)' }}>Protected Assets: <b style={{ color: '#22D3EE' }}>Ashburn Data Center &bullet; San Jose SaaS</b></span>
          </div>
        </div>

        {/* Live Threat Feed (Animated List) */}
        <div className="glass-panel" style={{ padding: 18, display: 'flex', flexDirection: 'column' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <span className="pulse-dot pulse-dot-red" />
              <span style={{ fontSize: 13, fontWeight: 700, color: '#FFFFFF' }}>Real-Time Threat Ingestion Feed</span>
            </div>
            <span style={{ fontSize: 10.5, color: 'var(--cyan)', fontFamily: 'var(--font-mono)' }}>6,885 eps streaming</span>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 8, maxHeight: 310, overflowY: 'auto' }}>
            {liveFeed.slice(0, 7).map((item, idx) => (
              <div
                key={item.id || idx}
                className="feed-item-new"
                style={{
                  background: 'var(--bg-surface-2)',
                  border: `1px solid ${item.severity === 'critical' ? 'rgba(239, 68, 68, 0.3)' : 'var(--border-subtle)'}`,
                  borderRadius: 6,
                  padding: '10px 12px',
                  cursor: 'pointer',
                  transition: 'all 0.15s ease'
                }}
                onClick={() => onSelectIncident(incidents[0])}
                onMouseEnter={e => e.currentTarget.style.borderColor = 'var(--cyan)'}
                onMouseLeave={e => e.currentTarget.style.borderColor = item.severity === 'critical' ? 'rgba(239, 68, 68, 0.3)' : 'var(--border-subtle)'}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                    <span className={`severity-pill pill-${item.severity}`}>{item.severity}</span>
                    <span style={{ fontSize: 12, fontWeight: 700, color: '#FFFFFF' }}>{item.eventType}</span>
                  </div>
                  <span style={{ fontSize: 10, color: 'var(--text-faint)', fontFamily: 'var(--font-mono)' }}>{item.time || 'Just now'}</span>
                </div>
                <div style={{ fontSize: 11, color: 'var(--text-muted)', lineHeight: 1.35, marginBottom: 4 }}>{item.msg}</div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 10, color: 'var(--text-faint)' }}>
                  <span>Src: <code style={{ color: '#F1F5F9' }}>{item.sourceIp}</code> ➔ Dst: <code style={{ color: '#F1F5F9' }}>{item.destIp}:{item.destPort}</code></span>
                  <code style={{ color: 'var(--violet)' }}>{item.mitre}</code>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Row 3: Attack Trends + Threat Distribution Donut */}
      <div style={{ display: 'grid', gridTemplateColumns: '7fr 5fr', gap: 16 }}>
        {/* Trends Chart */}
        <div className="glass-panel" style={{ padding: 18 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
            <div>
              <div style={{ fontSize: 13, fontWeight: 700, color: '#FFFFFF' }}>Multi-Horizon Attack Velocity & Trends</div>
              <div style={{ fontSize: 10.5, color: 'var(--text-faint)' }}>Normalized telemetry ingress across border sensors</div>
            </div>
            <div style={{ display: 'flex', gap: 4 }}>
              {['24h', '7d', '30d'].map(r => (
                <button
                  key={r}
                  className="cyber-btn"
                  style={{
                    fontSize: 10,
                    padding: '3px 8px',
                    background: trendRange === r ? 'var(--cyan)' : 'var(--bg-surface-2)',
                    color: trendRange === r ? '#05070F' : 'var(--text-main)',
                    fontWeight: 700
                  }}
                  onClick={() => setTrendRange(r)}
                >
                  {r.toUpperCase()}
                </button>
              ))}
            </div>
          </div>
          <div style={{ height: 210 }}>
            <canvas ref={lineCanvasRef} />
          </div>
        </div>

        {/* Donut Chart */}
        <div className="glass-panel" style={{ padding: 18 }}>
          <div style={{ fontSize: 13, fontWeight: 700, color: '#FFFFFF', marginBottom: 4 }}>Threat Category Breakdown</div>
          <div style={{ fontSize: 10.5, color: 'var(--text-faint)', marginBottom: 10 }}>Classified by Scikit-Learn Random Forest Engine</div>
          <div style={{ height: 200 }}>
            <canvas ref={donutCanvasRef} />
          </div>
        </div>
      </div>

      {/* Row 4: 28-Day Risk Heat Calendar */}
      <div className="glass-panel" style={{ padding: 18 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
          <div>
            <div style={{ fontSize: 13, fontWeight: 700, color: '#FFFFFF' }}>28-Day Enterprise Cyber Risk Heat Calendar</div>
            <div style={{ fontSize: 10.5, color: 'var(--text-faint)' }}>Daily composite risk level based on aggregated anomalies and confirmed kill-chains</div>
          </div>
          <div style={{ display: 'flex', gap: 12, fontSize: 10, color: 'var(--text-faint)' }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}><span style={{ width: 8, height: 8, borderRadius: 2, background: '#10B981' }} /> Normal (&lt;30)</span>
            <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}><span style={{ width: 8, height: 8, borderRadius: 2, background: '#F59E0B' }} /> Elevated (30-50)</span>
            <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}><span style={{ width: 8, height: 8, borderRadius: 2, background: '#F97316' }} /> High (50-75)</span>
            <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}><span style={{ width: 8, height: 8, borderRadius: 2, background: '#EF4444' }} /> Critical (&gt;75)</span>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(14, 1fr)', gap: 8 }}>
          {RISK_HEAT_CALENDAR.map((d, i) => (
            <div
              key={i}
              style={{
                background:
                  d.level === 'critical' ? 'rgba(239, 68, 68, 0.25)' :
                  d.level === 'high' ? 'rgba(249, 115, 22, 0.2)' :
                  d.level === 'medium' ? 'rgba(245, 158, 11, 0.15)' : 'rgba(16, 185, 129, 0.12)',
                border: `1px solid ${
                  d.level === 'critical' ? '#EF4444' :
                  d.level === 'high' ? '#F97316' :
                  d.level === 'medium' ? '#F59E0B' : '#10B981'
                }`,
                borderRadius: 6,
                padding: '8px 4px',
                textAlign: 'center',
                transition: 'transform 0.15s ease'
              }}
              onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.05)'}
              onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
            >
              <div style={{ fontSize: 9, color: 'var(--text-faint)' }}>{d.day}</div>
              <div style={{ fontSize: 13, fontWeight: 800, color: '#FFFFFF', fontFamily: 'var(--font-mono)' }}>{d.score}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
'''

with open("build_sentinel_app.py", "a", encoding="utf-8") as f:
    f.write(part2)

print("Part 2 appended successfully!")
