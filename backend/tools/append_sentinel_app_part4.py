# append_sentinel_app_part4.py
# Appends Module 2: AI Detection & Anomaly Engine

part4 = r'''
/* ══════════════════════════════════════════════════════════════
   10. MODULE 2: AI-BASED THREAT DETECTION & ANOMALY ENGINE
   ══════════════════════════════════════════════════════════════ */
function AIDetectionView({ onSimulateAttack }) {
  const [selectedIncident, setSelectedIncident] = useState(INITIAL_INCIDENTS[0]);
  const [activeSimulation, setActiveSimulation] = useState(null);

  // Anomaly Timeline Canvas Ref
  const timelineCanvasRef = useRef(null);
  const timelineChartInstance = useRef(null);

  // Render Anomaly Timeline Chart (Isolation Forest)
  useEffect(() => {
    if (!timelineCanvasRef.current || typeof Chart === 'undefined') return;
    if (timelineChartInstance.current) timelineChartInstance.current.destroy();

    const labels = ANOMALY_TIMELINE_DATA.map(d => d.time);
    const baselineData = ANOMALY_TIMELINE_DATA.map(d => d.baseline);
    const observedData = ANOMALY_TIMELINE_DATA.map(d => d.observed);
    const pointColors = ANOMALY_TIMELINE_DATA.map(d => d.isAnomaly ? '#EF4444' : '#22D3EE');
    const pointRadius = ANOMALY_TIMELINE_DATA.map(d => d.isAnomaly ? 6 : 2);

    timelineChartInstance.current = new Chart(timelineCanvasRef.current, {
      type: 'line',
      data: {
        labels: labels,
        datasets: [
          {
            label: 'Observed Telemetry Volume (EPS)',
            data: observedData,
            borderColor: '#22D3EE',
            backgroundColor: 'rgba(34, 211, 238, 0.08)',
            fill: true,
            tension: 0.3,
            borderWidth: 2,
            pointBackgroundColor: pointColors,
            pointBorderColor: '#FFFFFF',
            pointRadius: pointRadius,
            pointHoverRadius: 8
          },
          {
            label: 'Expected Baseline (Isolation Forest Threshold)',
            data: baselineData,
            borderColor: '#64748B',
            borderDash: [5, 5],
            fill: false,
            tension: 0.3,
            borderWidth: 1.5,
            pointRadius: 0
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        animation: { duration: 700 },
        plugins: {
          legend: {
            position: 'top',
            labels: { color: '#94A3B8', boxWidth: 10, font: { size: 10.5 } }
          },
          tooltip: {
            backgroundColor: '#05070F',
            borderColor: 'rgba(34, 211, 238, 0.3)',
            borderWidth: 1,
            titleColor: '#FFFFFF',
            bodyColor: '#94A3B8',
            callbacks: {
              afterLabel: function(ctx) {
                const item = ANOMALY_TIMELINE_DATA[ctx.dataIndex];
                return item && item.isAnomaly ? `⚠️ ANOMALY DETECTED: ${item.label}` : '';
              }
            }
          }
        },
        scales: {
          x: { ticks: { color: '#64748B', font: { size: 9.5 } }, grid: { color: 'rgba(255,255,255,0.04)' } },
          y: { ticks: { color: '#64748B', font: { size: 9.5 } }, grid: { color: 'rgba(255,255,255,0.04)' } }
        }
      }
    });

    return () => {
      if (timelineChartInstance.current) timelineChartInstance.current.destroy();
    };
  }, []);

  const triggerAttackSim = (attackType) => {
    soundFX.playCriticalAlert();
    setActiveSimulation(attackType);
    if (onSimulateAttack) onSimulateAttack(attackType);
    setTimeout(() => setActiveSimulation(null), 4000);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
      {/* Module Header Banner */}
      <div className="glass-panel" style={{ padding: '16px 20px', background: 'linear-gradient(180deg, #130C26 0%, var(--bg-surface-1) 100%)', border: '1px solid rgba(139, 92, 246, 0.35)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <span style={{ fontSize: 24 }}>🤖</span>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <h2 style={{ fontSize: 16, fontWeight: 800, color: '#FFFFFF' }}>Module 2: AI-Based Threat Detection & Anomaly Analysis Engine</h2>
                <span className="severity-pill pill-violet">ML Powered</span>
              </div>
              <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 2 }}>
                Dual-layer detection: Scikit-Learn Isolation Forest identifies statistical outliers; Random Forest classifies attack signatures with Explainable AI (XAI) feature attribution.
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', gap: 8 }}>
            <button
              className="cyber-btn cyber-btn-danger"
              onClick={() => triggerAttackSim('LockBit 3.0 Ransomware Attack')}
            >
              ⚡ Test Ransomware Exploit
            </button>
            <button
              className="cyber-btn"
              onClick={() => triggerAttackSim('DNS Data Exfiltration Burst')}
            >
              ⚡ Test DNS Tunneling
            </button>
          </div>
        </div>
      </div>

      {activeSimulation && (
        <div style={{
          background: 'rgba(239, 68, 68, 0.15)',
          border: '1px solid #EF4444',
          borderRadius: 8,
          padding: '12px 16px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          animation: 'slideInDown 0.3s ease'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <span className="pulse-dot pulse-dot-red" />
            <div>
              <div style={{ fontSize: 13, fontWeight: 800, color: '#EF4444' }}>SIMULATED ATTACK INJECTED: {activeSimulation}</div>
              <div style={{ fontSize: 11, color: '#CBD5E1' }}>Isolation Forest flagged anomaly (+410% above threshold). Random Forest confirmed threat with 97.4% confidence.</div>
            </div>
          </div>
          <span className="severity-pill pill-critical">AI DETECTED</span>
        </div>
      )}

      {/* Anomaly Timeline Chart (Baseline vs Anomalies) */}
      <div className="glass-panel" style={{ padding: 18 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
          <div>
            <div style={{ fontSize: 13, fontWeight: 700, color: '#FFFFFF' }}>Isolation Forest Anomaly Detection Timeline</div>
            <div style={{ fontSize: 10.5, color: 'var(--text-faint)' }}>Red points indicate unsupervised outlier spikes exceeding the dynamic contamination threshold (0.08)</div>
          </div>
          <div style={{ display: 'flex', gap: 10, fontSize: 10, color: 'var(--text-faint)' }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}><span style={{ width: 8, height: 8, borderRadius: '50%', background: '#EF4444' }} /> Flagged Anomaly</span>
            <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}><span style={{ width: 8, height: 8, borderRadius: '50%', background: '#22D3EE' }} /> Normal Baseline</span>
          </div>
        </div>

        <div style={{ height: 230 }}>
          <canvas ref={timelineCanvasRef} />
        </div>
      </div>

      {/* Detection Cards & Explainable AI (XAI) Panel */}
      <div style={{ display: 'grid', gridTemplateColumns: '5fr 7fr', gap: 16 }}>
        {/* Detection Card Selection */}
        <div className="glass-panel" style={{ padding: 18 }}>
          <div style={{ fontSize: 13, fontWeight: 700, color: '#FFFFFF', marginBottom: 4 }}>Recent AI Detections</div>
          <div style={{ fontSize: 10.5, color: 'var(--text-faint)', marginBottom: 12 }}>Click an alert to view its Explainable AI (XAI) feature attribution weights</div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {INITIAL_INCIDENTS.map(inc => (
              <div
                key={inc.id}
                onClick={() => setSelectedIncident(inc)}
                style={{
                  background: selectedIncident.id === inc.id ? 'rgba(34, 211, 238, 0.1)' : 'var(--bg-surface-2)',
                  border: `1px solid ${selectedIncident.id === inc.id ? 'var(--cyan)' : 'var(--border-subtle)'}`,
                  borderRadius: 6,
                  padding: 12,
                  cursor: 'pointer',
                  transition: 'all 0.15s ease'
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 }}>
                  <span className={`severity-pill pill-${inc.severity}`}>{inc.severity}</span>
                  <span style={{ fontSize: 11, fontWeight: 800, color: '#EF4444', fontFamily: 'var(--font-mono)' }}>
                    Score: {inc.threatScore}/100
                  </span>
                </div>
                <div style={{ fontSize: 12.5, fontWeight: 700, color: '#FFFFFF', marginBottom: 2 }}>{inc.title}</div>
                <div style={{ fontSize: 10, color: 'var(--text-faint)' }}>{inc.targetAsset} &bull; Model: {inc.detectionModel}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Explainable AI (XAI) Feature Importance View */}
        <div className="glass-panel" style={{ padding: 18 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 }}>
            <div>
              <div style={{ fontSize: 13, fontWeight: 700, color: '#FFFFFF' }}>Explainable AI (XAI): Model Decision Breakdown</div>
              <div style={{ fontSize: 10.5, color: 'var(--text-faint)' }}>
                Feature contributions (SHAP-inspired weights) explaining why <b style={{ color: 'var(--cyan)' }}>{selectedIncident.id}</b> was flagged
              </div>
            </div>
            <RadialGauge value={selectedIncident.threatScore} size={64} strokeWidth={6} color="#EF4444" label="RISK" />
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginTop: 10 }}>
            {(XAI_FEATURE_CONTRIBUTIONS[selectedIncident.id] || XAI_FEATURE_CONTRIBUTIONS['INC-2026-0842']).map((feat, idx) => (
              <div key={idx} style={{ background: 'var(--bg-surface-2)', padding: '10px 12px', borderRadius: 6, border: '1px solid var(--border-subtle)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 }}>
                  <span style={{ fontSize: 11.5, fontWeight: 600, color: '#FFFFFF' }}>{feat.feature}</span>
                  <span style={{
                    fontSize: 11,
                    fontWeight: 800,
                    fontFamily: 'var(--font-mono)',
                    color: feat.direction === 'positive' ? '#EF4444' : '#10B981'
                  }}>
                    {feat.direction === 'positive' ? '+' : ''}{(feat.weight * 100).toFixed(0)}%
                  </span>
                </div>
                <div style={{ width: '100%', height: 4, background: 'rgba(255,255,255,0.06)', borderRadius: 2, overflow: 'hidden', marginBottom: 4 }}>
                  <div style={{
                    width: `${Math.abs(feat.weight) * 100}%`,
                    height: '100%',
                    background: feat.direction === 'positive' ? 'linear-gradient(90deg, #F97316, #EF4444)' : '#10B981'
                  }} />
                </div>
                <div style={{ fontSize: 10, color: 'var(--text-faint)' }}>{feat.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Model Health & Confusion Matrix Panel */}
      <div className="glass-panel" style={{ padding: 18 }}>
        <div style={{ fontSize: 13, fontWeight: 700, color: '#FFFFFF', marginBottom: 4 }}>Machine Learning Model Health & Calibration Status</div>
        <div style={{ fontSize: 10.5, color: 'var(--text-faint)', marginBottom: 14 }}>Evaluated against 142,000 labeled test records with cross-validation</div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 12, marginBottom: 14 }}>
          <div className="glass-card" style={{ textAlign: 'center', padding: 12 }}>
            <div style={{ fontSize: 10.5, color: 'var(--text-faint)' }}>CLASSIFIER PRECISION</div>
            <div style={{ fontSize: 22, fontWeight: 900, color: '#10B981', fontFamily: 'var(--font-mono)', marginTop: 2 }}>{ML_HEALTH_METRICS.randomForest.precision}%</div>
            <div style={{ fontSize: 9.5, color: 'var(--text-faint)' }}>Low false alarm rate</div>
          </div>
          <div className="glass-card" style={{ textAlign: 'center', padding: 12 }}>
            <div style={{ fontSize: 10.5, color: 'var(--text-faint)' }}>DETECTION RECALL</div>
            <div style={{ fontSize: 22, fontWeight: 900, color: '#22D3EE', fontFamily: 'var(--font-mono)', marginTop: 2 }}>{ML_HEALTH_METRICS.randomForest.recall}%</div>
            <div style={{ fontSize: 9.5, color: 'var(--text-faint)' }}>Minimizes missed attacks</div>
          </div>
          <div className="glass-card" style={{ textAlign: 'center', padding: 12 }}>
            <div style={{ fontSize: 10.5, color: 'var(--text-faint)' }}>F1-SCORE COMPOSITE</div>
            <div style={{ fontSize: 22, fontWeight: 900, color: '#8B5CF6', fontFamily: 'var(--font-mono)', marginTop: 2 }}>{ML_HEALTH_METRICS.randomForest.f1Score}%</div>
            <div style={{ fontSize: 9.5, color: 'var(--text-faint)' }}>Balanced harmonic mean</div>
          </div>
          <div className="glass-card" style={{ textAlign: 'center', padding: 12 }}>
            <div style={{ fontSize: 10.5, color: 'var(--text-faint)' }}>FALSE POSITIVE RATE</div>
            <div style={{ fontSize: 22, fontWeight: 900, color: '#F59E0B', fontFamily: 'var(--font-mono)', marginTop: 2 }}>{ML_HEALTH_METRICS.randomForest.falsePositiveRate}%</div>
            <div style={{ fontSize: 9.5, color: 'var(--text-faint)' }}>Industry target &lt; 1.5%</div>
          </div>
        </div>

        {/* Confusion Matrix Heatmap */}
        <div style={{ background: 'var(--bg-surface-2)', padding: 14, borderRadius: 8, border: '1px solid var(--border-subtle)' }}>
          <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--cyan)', marginBottom: 8 }}>Random Forest Confusion Matrix</div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8, textAlign: 'center', fontSize: 11 }}>
            <div style={{ padding: 8, color: 'var(--text-faint)', fontWeight: 700 }}>ACTUAL \ PREDICTED</div>
            <div style={{ padding: 8, background: 'var(--bg-surface-1)', borderRadius: 4, fontWeight: 700, color: '#10B981' }}>PRED: NORMAL</div>
            <div style={{ padding: 8, background: 'var(--bg-surface-1)', borderRadius: 4, fontWeight: 700, color: '#EF4444' }}>PRED: MALICIOUS</div>

            <div style={{ padding: 8, background: 'var(--bg-surface-1)', borderRadius: 4, fontWeight: 700, color: '#10B981' }}>ACTUAL: NORMAL</div>
            <div style={{ padding: 8, background: 'rgba(16, 185, 129, 0.2)', border: '1px solid #10B981', borderRadius: 4, fontWeight: 800, fontFamily: 'var(--font-mono)' }}>1,840 (TN)</div>
            <div style={{ padding: 8, background: 'rgba(239, 68, 68, 0.1)', border: '1px solid #EF4444', borderRadius: 4, fontWeight: 800, fontFamily: 'var(--font-mono)', color: '#EF4444' }}>12 (FP)</div>

            <div style={{ padding: 8, background: 'var(--bg-surface-1)', borderRadius: 4, fontWeight: 700, color: '#EF4444' }}>ACTUAL: MALICIOUS</div>
            <div style={{ padding: 8, background: 'rgba(239, 68, 68, 0.1)', border: '1px solid #EF4444', borderRadius: 4, fontWeight: 800, fontFamily: 'var(--font-mono)', color: '#EF4444' }}>18 (FN)</div>
            <div style={{ padding: 8, background: 'rgba(16, 185, 129, 0.2)', border: '1px solid #10B981', borderRadius: 4, fontWeight: 800, fontFamily: 'var(--font-mono)' }}>1,130 (TP)</div>
          </div>
        </div>
      </div>
    </div>
  );
}
'''

with open("build_sentinel_app.py", "a", encoding="utf-8") as f:
    f.write(part4)

print("Part 4 appended successfully!")
