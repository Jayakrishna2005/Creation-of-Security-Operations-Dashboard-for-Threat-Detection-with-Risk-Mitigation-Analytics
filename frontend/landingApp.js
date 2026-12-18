/* ============================================================
   SentinelAI — "Light Reveals Threats" Landing Page Application
   Step 1 Skeleton + Real Copy + Accessibility & Navigation
   ============================================================ */

const { useState, useEffect, useRef } = React;
const SentinelLanguageSwitcher = window.SentinelLanguageSwitcher || function () { return null; };

const AGGREGATION_TOKENS = [
  { raw: '2026-12-04T08:41:02Z splunk-siem src=185.220.101.44 user=admin auth=FAIL', mitre: 'T1110 · Brute Force', tone: 'amber' },
  { raw: 'CVE-2024-3400 CVSS 10.0 pan-os GlobalProtect cmd-injection active-kev', mitre: 'T1190 · Public App', tone: 'cyan' },
  { raw: 'edr-crowdstrike host=FIN-DB-01 proc=vssadmin.exe args="delete shadows"', mitre: 'T1486 · Impact', tone: 'amber' },
  { raw: 'okta-iam session=anomaly geo=RU->US token_reuse=true acct=svc_billing', mitre: 'T1078 · Valid Accounts', tone: 'cyan' }
];

const RISK_LAYERS = [
  {
    id: 'INC-2041',
    title: 'Domain Controller Shadow Copy Deletion',
    asset: 'FIN-CORE-DB01 (Tier 1)',
    score: 96.4,
    severity: 'critical',
    formula: '9.8 × 1.0 × 0.98'
  },
  {
    id: 'INC-2039',
    title: 'Anomalous DNS Tunneling Beacon',
    asset: 'ENG-K8S-NODE04 (Tier 2)',
    score: 78.2,
    severity: 'high',
    formula: '8.1 × 0.8 × 0.92'
  },
  {
    id: 'INC-2034',
    title: 'Off-Hours VPN Token Reuse',
    asset: 'CORP-VPN-GW (Tier 2)',
    score: 54.0,
    severity: 'medium',
    formula: '6.0 × 0.7 × 0.75'
  },
  {
    id: 'INC-2028',
    title: 'External Port Sweep on DMZ Edge',
    asset: 'EDGE-FW-02 (Tier 3)',
    score: 28.5,
    severity: 'low',
    formula: '3.5 × 0.5 × 0.60'
  }
];

const ROLE_PANELS = [
  {
    role: 'Tier-2 SOC Analyst',
    title: 'Investigate in seconds, not spreadsheets.',
    summary: 'Every flagged event arrives normalized in ECS schema with MITRE ATT&CK tags, SHAP feature attributions, and 1-click containment playbooks.',
    cropTitle: 'XAI Feature Attribution · INC-2041',
    cropLines: [
      'anomaly_score   : -0.412 (Outlier)',
      'bytes_outbound  : +0.34 contribution',
      'off_hours_login : +0.28 contribution',
      'action          : Isolate Host [Ready]'
    ]
  },
  {
    role: 'SOC Manager',
    title: 'Focus the shift on what actually matters.',
    summary: 'Transparent risk ranking separates crown-jewel threats from background noise so analysts hit sub-15-minute MTTD without alert fatigue.',
    cropTitle: 'Queue Triage Velocity · Shift Alpha',
    cropLines: [
      'Critical Open   : 2 (SLA < 15m)',
      'Auto-Contained  : 14 playbooks executed',
      'False Positives : -68% vs static rules',
      'Queue Backlog   : 0 unreviewed Tier-1'
    ]
  },
  {
    role: 'CISO & Executive',
    title: 'Audit-ready posture in a single export.',
    summary: 'Track NIST CSF, ISO 27001, and CIS alignment live, and generate board-ready PDF cybersecurity briefings directly from verified telemetry.',
    cropTitle: 'Compliance & Executive Posture',
    cropLines: [
      'Posture Health  : 88 / 100 (Grade A-)',
      'NIST CSF Align  : 88% Verified',
      'MITRE Coverage  : 92% (14 Tactics)',
      'Audit Export    : ReportLab PDF / CSV'
    ]
  }
];

function LandingApp() {
  const [lampOn, setLampOn] = useState(true);
  const [reduceMotion, setReduceMotion] = useState(() => {
    return window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });
  const [isMobile, setIsMobile] = useState(() => window.innerWidth <= 768);
  const [webglReady, setWebglReady] = useState(false);
  const [transitioning, setTransitioning] = useState(false);
  const [finalCtaLit, setFinalCtaLit] = useState(true);

  const canvasRef = useRef(null);
  const sceneCtrlRef = useRef(null);
  const cursorGlowRef = useRef(null);

  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth <= 768);
    window.addEventListener('resize', onResize, { passive: true });
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const restoreStaticCounters = () => {
    document.querySelectorAll('#reporting [data-count-to]').forEach(el => {
      const targetVal = el.getAttribute('data-count-to') || '0';
      const suffix = el.getAttribute('data-count-suffix') || '';
      el.textContent = `${targetVal}${suffix}`;
    });
    document.querySelectorAll('.stats-band [data-stat-to]').forEach(el => {
      const targetVal = parseFloat(el.getAttribute('data-stat-to') || '0');
      const decimals = parseInt(el.getAttribute('data-stat-decimals') || '0', 10);
      const suffix = el.getAttribute('data-stat-suffix') || '';
      const comma = el.getAttribute('data-stat-comma') === 'true';
      const numStr = decimals > 0
        ? targetVal.toFixed(decimals)
        : (comma ? Math.round(targetVal).toLocaleString('en-US') : `${Math.round(targetVal)}`);
      el.textContent = `${numStr}${suffix}`;
    });
  };

  useEffect(() => {
    if (reduceMotion) {
      document.body.classList.add('reduce-motion');
      restoreStaticCounters();
    } else {
      document.body.classList.remove('reduce-motion');
    }
  }, [reduceMotion]);

  // Lazy-load Persistent 3D Scene (Desktop/Tablet + Motion Enabled)
  useEffect(() => {
    let active = true;
    if (isMobile || reduceMotion) {
      if (sceneCtrlRef.current) {
        sceneCtrlRef.current.dispose();
        sceneCtrlRef.current = null;
      }
      setWebglReady(false);
      return;
    }

    (async () => {
      try {
        const mod = await import('/landingScene.js');
        if (!active || !canvasRef.current) return;
        if (!mod.isWebGLAvailable()) {
          setWebglReady(false);
          return;
        }
        const ctrl = await mod.createSentinelScene(canvasRef.current, { initialLampOn: lampOn });
        if (!active) {
          if (ctrl) ctrl.dispose();
          return;
        }
        if (ctrl) {
          sceneCtrlRef.current = ctrl;
          setWebglReady(true);
        }
      } catch (err) {
        setWebglReady(false);
      }
    })();

    return () => {
      active = false;
      if (sceneCtrlRef.current) {
        sceneCtrlRef.current.dispose();
        sceneCtrlRef.current = null;
      }
    };
  }, [isMobile, reduceMotion]);

  // Sync lamp toggle to 3D scene
  const handleToggleLamp = () => {
    const next = !lampOn;
    setLampOn(next);
    if (sceneCtrlRef.current) {
      sceneCtrlRef.current.setLampOn(next, true);
    }
  };

  // Cursor-follow glow (landing page desktop only)
  useEffect(() => {
    const el = cursorGlowRef.current;
    if (!el || isMobile || reduceMotion) {
      if (el) el.classList.remove('active');
      return;
    }
    const onMove = (e) => {
      el.classList.add('active');
      el.style.left = `${e.clientX}px`;
      el.style.top = `${e.clientY}px`;
    };
    const onLeave = () => el.classList.remove('active');
    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    return () => {
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, [isMobile, reduceMotion]);

  // Magnetic primary buttons
  useEffect(() => {
    if (isMobile || reduceMotion) return;
    const btns = Array.from(document.querySelectorAll('[data-magnetic]'));
    const cleanups = btns.map(btn => {
      const onMove = (e) => {
        const rect = btn.getBoundingClientRect();
        const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.22;
        const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.22;
        btn.style.transform = `translate3d(${dx}px, ${dy}px, 0)`;
      };
      const onLeave = () => {
        btn.style.transform = 'translate3d(0, 0, 0)';
      };
      btn.addEventListener('mousemove', onMove);
      btn.addEventListener('mouseleave', onLeave);
      return () => {
        btn.removeEventListener('mousemove', onMove);
        btn.removeEventListener('mouseleave', onLeave);
      };
    });
    return () => cleanups.forEach(fn => fn());
  }, [isMobile, reduceMotion]);

  // Step 3: Lenis Smooth Scroll + GSAP ScrollTrigger Camera Path & Reveals
  useEffect(() => {
    if (isMobile || reduceMotion || !window.gsap || !window.ScrollTrigger) {
      return;
    }

    const gsap = window.gsap;
    const ScrollTrigger = window.ScrollTrigger;
    gsap.registerPlugin(ScrollTrigger);

    let lenis = null;
    let rafCb = null;

    if (window.Lenis) {
      lenis = new window.Lenis({
        duration: 1.15,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true
      });
      lenis.on('scroll', ScrollTrigger.update);
      rafCb = (time) => lenis.raf(time * 1000);
      gsap.ticker.add(rafCb);
      gsap.ticker.lagSmoothing(0);
    }

    const ctx = gsap.context(() => {
      // Hero entrance reveal
      gsap.from('.hero-copy .line-mask-inner', {
        yPercent: 100,
        opacity: 0,
        duration: 0.85,
        stagger: 0.12,
        ease: 'expo.out',
        clearProps: 'transform,opacity'
      });

      // Continuous 3D Camera Path across Hero -> Modules 1-4
      const scrollModel = {
        progress: 0,
        funnelMix: 0,
        graphMix: 0,
        layersMix: 0,
        flattenMix: 0
      };

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: '#main-content',
          start: 'top top',
          end: () => {
            const rep = document.getElementById('reporting');
            return rep ? `+=${rep.offsetTop + rep.offsetHeight * 0.4}` : '+=3600';
          },
          scrub: 0.65,
          onUpdate: () => {
            if (sceneCtrlRef.current) {
              sceneCtrlRef.current.setScrollProgress(scrollModel);
            }
          }
        }
      });

      tl.to(scrollModel, { progress: 0.25, funnelMix: 1, duration: 0.25, ease: 'none' })
        .to(scrollModel, { progress: 0.50, funnelMix: 0.15, graphMix: 1, duration: 0.25, ease: 'none' })
        .to(scrollModel, { progress: 0.75, graphMix: 0.1, layersMix: 1, duration: 0.25, ease: 'none' })
        .to(scrollModel, { progress: 1.0, layersMix: 0.1, flattenMix: 1, duration: 0.25, ease: 'none' });

      // Module 1: Line mask + Token stream subtle glide
      gsap.from('#aggregation .line-mask-inner', {
        yPercent: 100,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: 'expo.out',
        clearProps: 'transform,opacity',
        scrollTrigger: { trigger: '#aggregation', start: 'top 76%', once: true }
      });

      // Module 2: Line mask + Why flagged callout
      gsap.from('#detection .line-mask-inner', {
        yPercent: 100,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: 'expo.out',
        clearProps: 'transform,opacity',
        scrollTrigger: { trigger: '#detection', start: 'top 76%', once: true }
      });

      gsap.from('#detection .why-flagged-card', {
        y: 26,
        opacity: 0,
        duration: 0.85,
        ease: 'expo.out',
        clearProps: 'transform,opacity',
        scrollTrigger: { trigger: '#detection', start: 'top 68%', once: true }
      });

      // Module 3: Line mask reveal
      gsap.from('#prioritization .line-mask-inner', {
        yPercent: 100,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: 'expo.out',
        clearProps: 'transform,opacity',
        scrollTrigger: { trigger: '#prioritization', start: 'top 76%', once: true }
      });

      // Module 4: Product transition + KPI counters
      gsap.from('#reporting .dashboard-frame', {
        scale: 0.95,
        y: 28,
        opacity: 0,
        duration: 0.9,
        ease: 'expo.out',
        clearProps: 'transform,opacity',
        scrollTrigger: { trigger: '#reporting', start: 'top 78%', once: true }
      });

      document.querySelectorAll('#reporting [data-count-to]').forEach(el => {
        const targetVal = parseFloat(el.getAttribute('data-count-to') || '0');
        const suffix = el.getAttribute('data-count-suffix') || '';
        const counter = { val: 0 };
        let started = false;
        gsap.to(counter, {
          val: targetVal,
          duration: 1.0,
          ease: 'expo.out',
          scrollTrigger: {
            trigger: '#reporting',
            start: 'top 75%',
            once: true,
            onEnter: () => { started = true; }
          },
          onUpdate: () => {
            if (started) el.textContent = `${Math.round(counter.val)}${suffix}`;
          }
        });
      });

      // Step 4: Horizontal Scroll Moment ("Built for your role") on Desktop (> 1120px)
      const rolesTrack = document.querySelector('.roles-track');
      const rolesViewport = document.querySelector('.roles-viewport');
      const rolesFill = document.querySelector('.roles-progress-fill');
      if (window.innerWidth > 1120 && rolesTrack && rolesViewport) {
        const getScrollDist = () => Math.max(0, rolesTrack.scrollWidth - rolesViewport.clientWidth);
        if (getScrollDist() > 20) {
          gsap.to(rolesTrack, {
            x: () => -getScrollDist(),
            ease: 'none',
            scrollTrigger: {
              trigger: '#roles',
              start: 'top 14%',
              end: () => `+=${getScrollDist() + 260}`,
              pin: true,
              scrub: 0.7,
              invalidateOnRefresh: true,
              onUpdate: (self) => {
                if (rolesFill) {
                  rolesFill.style.width = `${33 + self.progress * 67}%`;
                }
              }
            }
          });
        }
      }

      // Step 4: Stats Band Animated Counters
      document.querySelectorAll('.stats-band [data-stat-to]').forEach(el => {
        const targetVal = parseFloat(el.getAttribute('data-stat-to') || '0');
        const decimals = parseInt(el.getAttribute('data-stat-decimals') || '0', 10);
        const suffix = el.getAttribute('data-stat-suffix') || '';
        const comma = el.getAttribute('data-stat-comma') === 'true';
        const counter = { val: 0 };
        let started = false;
        gsap.to(counter, {
          val: targetVal,
          duration: 1.0,
          ease: 'expo.out',
          scrollTrigger: {
            trigger: '.stats-band',
            start: 'top 82%',
            once: true,
            onEnter: () => { started = true; }
          },
          onUpdate: () => {
            if (!started) return;
            const numStr = decimals > 0
              ? counter.val.toFixed(decimals)
              : (comma ? Math.round(counter.val).toLocaleString('en-US') : `${Math.round(counter.val)}`);
            el.textContent = `${numStr}${suffix}`;
          }
        });
      });

      // Step 4: Testimonials Stagger Reveal
      gsap.from('.testimonial-card', {
        y: 22,
        opacity: 0,
        duration: 0.75,
        stagger: 0.12,
        ease: 'expo.out',
        clearProps: 'transform,opacity',
        scrollTrigger: { trigger: '.testimonials-section', start: 'top 80%', once: true }
      });

      // Step 4: Final CTA Lamp Dim & Re-Ignite
      ScrollTrigger.create({
        trigger: '.final-cta-section',
        start: 'top 75%',
        onEnter: () => {
          setFinalCtaLit(false);
          if (sceneCtrlRef.current) {
            sceneCtrlRef.current.setScrollProgress({ progress: 1, funnelMix: 0, graphMix: 0, layersMix: 0, flattenMix: 0.15, lampOn: false });
          }
          setTimeout(() => {
            setFinalCtaLit(true);
            if (sceneCtrlRef.current) {
              sceneCtrlRef.current.setLampOn(true, true);
            }
          }, 320);
        },
        onLeaveBack: () => {
          setFinalCtaLit(true);
          if (sceneCtrlRef.current) {
            sceneCtrlRef.current.setLampOn(true, false);
          }
        }
      });
      // Refresh ScrollTrigger once web fonts settle
      if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(() => {
          if (window.ScrollTrigger) window.ScrollTrigger.refresh();
        });
      }
    });

    return () => {
      ctx.revert();
      if (rafCb) gsap.ticker.remove(rafCb);
      if (lenis) lenis.destroy();
    };
  }, [isMobile, reduceMotion]);

  // Step 4: Restrained 3D Tilt on Role Cards ONLY (3 cards)
  useEffect(() => {
    if (isMobile || reduceMotion) return;
    const cards = Array.from(document.querySelectorAll('[data-tilt-card="true"]'));
    const cleanups = cards.map(card => {
      const onMove = (e) => {
        const rect = card.getBoundingClientRect();
        const px = (e.clientX - rect.left) / rect.width - 0.5;
        const py = (e.clientY - rect.top) / rect.height - 0.5;
        card.style.transform = `perspective(900px) rotateX(${(-py * 5).toFixed(2)}deg) rotateY(${(px * 6).toFixed(2)}deg)`;
      };
      const onLeave = () => {
        card.style.transform = 'perspective(900px) rotateX(0deg) rotateY(0deg)';
      };
      card.addEventListener('mousemove', onMove);
      card.addEventListener('mouseleave', onLeave);
      return () => {
        card.removeEventListener('mousemove', onMove);
        card.removeEventListener('mouseleave', onLeave);
      };
    });
    return () => cleanups.forEach(fn => fn());
  }, [isMobile, reduceMotion]);

  const handleLaunchDashboard = (e) => {
    if (e) e.preventDefault();
    if (reduceMotion) {
      window.location.href = '/login';
      return;
    }
    setTransitioning(true);
    setTimeout(() => {
      window.location.href = '/login';
    }, 420);
  };

  const handleSkipAnimation = () => {
    if (window.gsap) {
      window.gsap.globalTimeline.progress(1);
    }
    restoreStaticCounters();
    document.querySelectorAll('.line-mask-inner, .why-flagged-card, .dashboard-frame, .testimonial-card').forEach(el => {
      el.style.opacity = '1';
      el.style.transform = 'none';
    });
    const target = document.getElementById('aggregation');
    if (target) {
      target.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' });
    }
  };

  return (
    <>
      {/* Persistent Fixed 3D WebGL Scene Behind Content */}
      <div className="scene-backdrop" aria-hidden="true">
        <canvas
          ref={canvasRef}
          className="scene-canvas"
          style={{ display: webglReady && !reduceMotion && !isMobile ? 'block' : 'none' }}
        />
      </div>

      {/* Subtle Landing-Only Cursor Follow Glow */}
      <div ref={cursorGlowRef} className="cursor-glow" aria-hidden="true" />

      <div className={`page-transition-curtain ${transitioning ? 'active' : ''}`} aria-hidden="true">
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: 13, color: 'var(--amber)' }}>
          Opening SentinelAI Console...
        </span>
      </div>

      {/* Top Navigation */}
      <header className="top-nav">
        <a href="#hero" className="brand-mark">
          <span className="brand-icon">S/</span>
          <span className="brand-name">SENTINEL<span>AI</span></span>
        </a>

        <nav aria-label="Primary sections">
          <ul className="nav-links">
            <li><a href="#aggregation">Aggregation</a></li>
            <li><a href="#detection">AI Detection</a></li>
            <li><a href="#prioritization">Prioritization</a></li>
            <li><a href="#reporting">Reporting</a></li>
            <li><a href="#roles">Built for Roles</a></li>
          </ul>
        </nav>

        <div className="nav-actions">
          <SentinelLanguageSwitcher />
          <button
            type="button"
            className="control-pill hide-mobile"
            onClick={handleSkipAnimation}
          >
            Skip animation
          </button>
          <button
            type="button"
            className="control-pill"
            aria-pressed={reduceMotion}
            onClick={() => setReduceMotion(prev => !prev)}
          >
            {reduceMotion ? 'Motion: Reduced' : 'Reduce motion'}
          </button>
          <a
            href="/login"
            onClick={handleLaunchDashboard}
            className="btn-primary btn-sm"
          >
            Launch Dashboard
          </a>
        </div>
      </header>

      <main id="main-content" className="landing-main">
        {/* SECTION 1: HERO */}
        <section id="hero" className="hero-section">
          <div className="container hero-grid">
            <div className="hero-copy">
              <div className="eyebrow">
                <span>01 / LIGHT REVEALS THREATS</span>
              </div>
              <h1 className="display-title">
                <span className="line-mask">
                  <span className="line-mask-inner">See threats before</span>
                </span>
                <span className="line-mask">
                  <span className="line-mask-inner">they see you.</span>
                </span>
              </h1>
              <p className="lead-copy">
                SentinelAI illuminates blind spots across SIEM, firewall, and EDR streams—turning millions of raw logs into explainable, risk-ranked detections in real time.
              </p>

              <div className="hero-actions">
                <a
                  href="/login"
                  onClick={handleLaunchDashboard}
                  className="btn-primary"
                  data-magnetic="true"
                >
                  Launch Dashboard ➔
                </a>
                <a href="#aggregation" className="btn-secondary">
                  Watch how it works
                </a>
              </div>

              <button
                type="button"
                className="lamp-pull-bar"
                onClick={handleToggleLamp}
                aria-pressed={lampOn}
              >
                <span className={`lamp-dot ${lampOn ? '' : 'off'}`} />
                <span>{lampOn ? 'Lamp ignited · Pull cord or click to dim' : 'Lamp dimmed · Pull cord or click to ignite'}</span>
              </button>
            </div>

            <div className="hero-stage-spacer">
              {webglReady && (
                <button
                  type="button"
                  className="hero-cord-hotspot"
                  onClick={handleToggleLamp}
                  aria-label="Pull lamp cord to toggle illumination"
                >
                  <span>{lampOn ? '↓ Pull cord (ON)' : '↓ Pull cord (OFF)'}</span>
                </button>
              )}

              {/* Mobile / Static / Reduced-Motion Lightweight Lamp & Globe Illustration */}
              <div
                className="mobile-lamp-illustration"
                style={!isMobile && !webglReady ? { display: 'block', width: '100%' } : undefined}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--amber)' }}>
                    SCAN BEAM {lampOn ? 'ACTIVE' : 'STANDBY'}
                  </span>
                  <span className="sev-badge sev-critical">3 ACTIVE NODES</span>
                </div>
                <svg
                  viewBox="0 0 280 180"
                  role="img"
                  aria-label="Lamp beam illuminating threat globe"
                  style={{ width: '100%', height: 'auto', display: 'block', marginBottom: 10, cursor: 'pointer' }}
                  onClick={handleToggleLamp}
                >
                  <defs>
                    <linearGradient id="mobBeam" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#FFB547" stopOpacity={lampOn ? 0.38 : 0.04} />
                      <stop offset="100%" stopColor="#FFB547" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                  <line x1="140" y1="0" x2="140" y2="28" stroke="#64748b" strokeWidth="2" />
                  <polygon points="118,44 162,44 150,28 130,28" fill="#101829" stroke="#FFB547" strokeWidth="1.2" />
                  <circle cx="140" cy="46" r="5" fill={lampOn ? '#FFB547' : '#334155'} />
                  <polygon points="132,48 148,48 228,176 52,176" fill="url(#mobBeam)" />
                  <circle cx="140" cy="126" r="42" fill="#070B14" stroke="#3DD6F5" strokeOpacity="0.45" strokeWidth="1.2" />
                  <ellipse cx="140" cy="126" rx="42" ry="15" fill="none" stroke="#3DD6F5" strokeOpacity="0.3" />
                  <ellipse cx="140" cy="126" rx="18" ry="42" fill="none" stroke="#3DD6F5" strokeOpacity="0.25" />
                  <circle cx="122" cy="114" r="3.5" fill="#FF4D5E" />
                  <circle cx="158" cy="122" r="3.5" fill="#FF8A3D" />
                  <circle cx="136" cy="142" r="3" fill="#3DD6F5" />
                </svg>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)' }}>
                  Tap illustration to toggle beam · Global threat surface monitored across 8 telemetry feeds.
                </p>
              </div>

              <div className="hero-live-badge">
                <span style={{ color: 'var(--cyan)' }}>INGESTION STREAM · 6,885 EPS</span>
                <span>Isolation Forest + Random Forest · Online</span>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 2: DATA AGGREGATION (MODULE 1) */}
        <section id="aggregation" className="chapter-section">
          <div className="container chapter-grid">
            <div className="chapter-pinned-copy">
              <div className="eyebrow eyebrow-cyan">02 / MODULE 1 · DATA AGGREGATION</div>
              <h2 className="section-title">
                <span className="line-mask">
                  <span className="line-mask-inner">Every signal unified.</span>
                </span>
                <span className="line-mask">
                  <span className="line-mask-inner">Mapped to MITRE ATT&amp;CK.</span>
                </span>
              </h2>
              <p className="lead-copy">
                Raw syslog, Palo Alto firewall traffic, CrowdStrike EDR events, and NVD CVE intelligence flow through a 5-stage pipeline—normalized to ECS and tagged automatically with MITRE tactics.
              </p>
            </div>

            <div className="chapter-visual-stage">
              <div className="token-stream-panel">
                {AGGREGATION_TOKENS.map((item, idx) => (
                  <div className="token-row" key={idx}>
                    <span className="token-raw">
                      {item.raw}
                    </span>
                    <span className={`mitre-tag ${item.tone === 'amber' ? 'amber' : ''}`}>
                      {item.mitre}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 3: AI DETECTION (MODULE 2) */}
        <section id="detection" className="chapter-section">
          <div className="container chapter-grid">
            <div className="chapter-pinned-copy">
              <div className="eyebrow">03 / MODULE 2 · AI DETECTION</div>
              <h2 className="section-title">
                <span className="line-mask">
                  <span className="line-mask-inner">Spot the 0.1% anomaly</span>
                </span>
                <span className="line-mask">
                  <span className="line-mask-inner">with explainable confidence.</span>
                </span>
              </h2>
              <p className="lead-copy">
                Unsupervised Isolation Forest models baseline normal host behavior across your graph. When an account or process deviates, Random Forest classifies the attack vector and explains why.
              </p>
            </div>

            <div className="chapter-visual-stage">
              <div className="why-flagged-card">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--text-muted)' }}>
                    NODE · FIN-DB-01 (192.168.1.50)
                  </span>
                  <span className="confidence-pill">92% CONFIDENCE</span>
                </div>
                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 18, marginBottom: 8 }}>
                  Why flagged?
                </h3>
                <p style={{ fontSize: 14, color: 'var(--text-secondary)', marginBottom: 12 }}>
                  Outbound byte spike (+4.8σ above baseline), shadow copy deletion command, and unverified external C2 socket within a 19-second window.
                </p>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--cyan)' }}>
                  Model: Isolation Forest + Random Forest (99.1% Acc)
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 4: RISK PRIORITIZATION (MODULE 3) */}
        <section id="prioritization" className="chapter-section">
          <div className="container chapter-grid">
            <div className="chapter-pinned-copy">
              <div className="eyebrow">04 / MODULE 3 · RISK PRIORITIZATION</div>
              <h2 className="section-title">
                <span className="line-mask">
                  <span className="line-mask-inner">One spotlight on</span>
                </span>
                <span className="line-mask">
                  <span className="line-mask-inner">the threat that matters most.</span>
                </span>
              </h2>
              <p className="lead-copy">
                Alerts aren’t equal. SentinelAI computes transparent multi-factor risk scores so your team neutralizes crown-jewel exposure before chasing low-impact scans.
              </p>
              <div className="formula-chip">
                Risk = Severity × Asset criticality × Exposure
              </div>
            </div>

            <div className="chapter-visual-stage">
              <div className="risk-layer-stack">
                {RISK_LAYERS.map((layer, index) => (
                  <div
                    key={layer.id}
                    className={`risk-layer-item ${index === 0 ? 'spotlight' : 'receded'}`}
                  >
                    <div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 4 }}>
                        <span className={`sev-badge sev-${layer.severity}`}>{layer.severity}</span>
                        <span style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--text-muted)' }}>{layer.id}</span>
                      </div>
                      <div style={{ fontWeight: 600, fontSize: 15 }}>{layer.title}</div>
                      <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{layer.asset}</div>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                      <div style={{ fontFamily: 'var(--font-display)', fontSize: 24, fontWeight: 700, color: index === 0 ? 'var(--amber)' : 'var(--text-secondary)' }}>
                        {layer.score}
                      </div>
                      <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--text-muted)' }}>
                        {layer.formula}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 5: MONITORING & REPORTING (MODULE 4) */}
        <section id="reporting" className="product-section">
          <div className="container">
            <div className="section-header-centered">
              <div className="eyebrow eyebrow-cyan">05 / MODULE 4 · MONITORING &amp; REPORTING</div>
              <h2 className="section-title">From 3D telemetry to decisive command.</h2>
              <p className="lead-copy" style={{ textAlign: 'center' }}>
                Every metric updates continuously inside the SentinelAI SOC Console—ready for rapid SOAR containment and one-click executive compliance exports.
              </p>
            </div>

            <div className="dashboard-frame">
              <div className="dashboard-frame-bar">
                <span>SENTINELAI SOC CONSOLE · LIVE TELEMETRY SNAPSHOT</span>
                <span style={{ color: 'var(--cyan)' }}>FASTAPI + ML ENGINE ONLINE</span>
              </div>
              <div className="kpi-mock-grid">
                <div className="kpi-mock-card">
                  <div className="kpi-label">Active Threats</div>
                  <div className="kpi-value" style={{ color: 'var(--sev-critical)' }} data-count-to="14">14</div>
                </div>
                <div className="kpi-mock-card">
                  <div className="kpi-label">Mean Time to Detect</div>
                  <div className="kpi-value" style={{ color: 'var(--cyan)' }} data-count-to="14" data-count-suffix="m">14m</div>
                </div>
                <div className="kpi-mock-card">
                  <div className="kpi-label">Mean Time to Respond</div>
                  <div className="kpi-value" style={{ color: 'var(--amber)' }} data-count-to="28" data-count-suffix="m">28m</div>
                </div>
                <div className="kpi-mock-card">
                  <div className="kpi-label">Security Posture</div>
                  <div className="kpi-value">
                    <span data-count-to="88">88</span><span style={{ fontSize: 16, color: 'var(--text-muted)' }}>/100</span>
                  </div>
                </div>
              </div>
              <div className="dashboard-lower-grid">
                <div className="mock-subpanel">
                  <div style={{ fontSize: 13, fontWeight: 600, marginBottom: 8 }}>Automated Containment Queue</div>
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--text-secondary)', display: 'grid', gap: 8 }}>
                    <div>• Host Quarantine applied on FIN-DB-01 (Risk -20 pts)</div>
                    <div>• Ingress IP 185.220.101.44 blackholed across Perimeter FW</div>
                    <div>• Kerberos TGT purge queued for compromised service account</div>
                  </div>
                </div>
                <div className="mock-subpanel">
                  <div style={{ fontSize: 13, fontWeight: 600, marginBottom: 8 }}>Compliance Alignment</div>
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--cyan)', display: 'grid', gap: 6 }}>
                    <div>NIST CSF v2.0 ........ 88%</div>
                    <div>MITRE ATT&amp;CK v14 ...... 92%</div>
                    <div>ISO 27001:2022 ........ 82%</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 6: BUILT FOR YOUR ROLE */}
        <section id="roles" className="roles-section">
          <div className="container">
            <div className="roles-header-row">
              <div>
                <div className="eyebrow">06 / BUILT FOR YOUR ROLE</div>
                <h2 className="section-title">One platform. Tailored clarity for every tier.</h2>
              </div>
              <div className="roles-progress-track" aria-hidden="true">
                <div className="roles-progress-fill" />
              </div>
            </div>

            <div className="roles-viewport">
              <div className="roles-track">
                {ROLE_PANELS.map((panel, idx) => (
                  <article className="role-panel" data-tilt-card="true" key={idx}>
                    <div>
                      <div className="eyebrow eyebrow-cyan" style={{ marginBottom: 8 }}>{panel.role}</div>
                      <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 22, lineHeight: 1.2, marginBottom: 12 }}>
                        {panel.title}
                      </h3>
                      <p style={{ fontSize: 14, color: 'var(--text-secondary)' }}>{panel.summary}</p>
                    </div>
                    <div className="role-crop-box">
                      <div style={{ color: 'var(--amber)', marginBottom: 8, fontWeight: 600 }}>{panel.cropTitle}</div>
                      {panel.cropLines.map((line, i) => (
                        <div key={i} style={{ padding: '2px 0' }}>{line}</div>
                      ))}
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 7: STATS BAND, TESTIMONIALS, FINAL CTA */}
        <section className="stats-band" aria-label="Platform performance metrics">
          <div className="container stats-grid">
            <div className="stat-item">
              <span className="stat-num" data-stat-to="99.1" data-stat-decimals="1" data-stat-suffix="%">99.1%</span>
              <span className="stat-desc">Random Forest classification accuracy</span>
            </div>
            <div className="stat-item">
              <span className="stat-num" data-stat-to="6885" data-stat-comma="true">6,885</span>
              <span className="stat-desc">Events normalized per second</span>
            </div>
            <div className="stat-item">
              <span className="stat-num" data-stat-to="14" data-stat-suffix="m">14m</span>
              <span className="stat-desc">Median threat detection latency</span>
            </div>
            <div className="stat-item">
              <span className="stat-num" data-stat-to="14">14</span>
              <span className="stat-desc">MITRE ATT&amp;CK tactics mapped live</span>
            </div>
          </div>
        </section>

        <section className="testimonials-section">
          <div className="container">
            <div className="eyebrow">07 / TRUSTED BY SECURITY TEAMS</div>
            <h2 className="section-title">Built for high-stakes SOC shifts.</h2>

            <div className="testimonials-grid">
              <blockquote className="testimonial-card">
                <p className="testimonial-quote">
                  “Our Tier-1 triage queue dropped from 900 daily alerts to 18 verified incidents with clear XAI reasoning.”
                </p>
                <footer className="testimonial-author">Priya Nair · Head of Security Operations, FinCore</footer>
              </blockquote>
              <blockquote className="testimonial-card">
                <p className="testimonial-quote">
                  “Having the risk formula visible right alongside CVE exploitability eliminated guesswork during containment.”
                </p>
                <footer className="testimonial-author">Marcus Vance · Principal Threat Hunter, CloudGrid</footer>
              </blockquote>
              <blockquote className="testimonial-card">
                <p className="testimonial-quote">
                  “Board reporting used to take two days of CSV cleanup. SentinelAI exports our compliance audit in one click.”
                </p>
                <footer className="testimonial-author">Elena Rostova · VP Information Security, Meridien</footer>
              </blockquote>
            </div>
          </div>
        </section>

        <section className="final-cta-section">
          <div className="container">
            <div className={`final-cta-card ${finalCtaLit ? 'reignited' : ''}`}>
              <div className="eyebrow">READY FOR COMMAND</div>
              <h2 className="section-title">Step into the light.</h2>
              <p className="lead-copy" style={{ textAlign: 'center' }}>
                Authenticate through the SentinelAI SOC portal to inspect live telemetry, run ML anomaly detection, and execute automated containment.
              </p>
              <a
                href="/login"
                onClick={handleLaunchDashboard}
                className="btn-primary"
                data-magnetic="true"
              >
                Launch Dashboard ➔
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <div>SentinelAI · Enterprise AI-Assisted Threat Detection Platform</div>
          <div className="footer-links">
            <a href="#aggregation">Modules</a>
            <a href="#roles">Roles</a>
            <a href="/docs">API Docs</a>
            <a href="/login" onClick={handleLaunchDashboard}>SOC Login</a>
          </div>
        </div>
      </footer>
    </>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<LandingApp />);
