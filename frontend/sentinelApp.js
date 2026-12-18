/* ============================================================
   SentinelAI — AI-Assisted Threat Detection Dashboard
   Production-grade SOC Cyber Command Center
   React 18 · Tailwind · Three.js 3D Globe · Force-Directed Graph · XAI
   ============================================================ */

const { useState, useEffect, useRef, useMemo, useCallback } = React;
const SentinelLanguageSwitcher = window.SentinelLanguageSwitcher || function () { return null; };

/* ══════════════════════════════════════════════════════════════
   1. AUDIO SYNTHESIS SOUND ENGINE (Web Audio API)
   ══════════════════════════════════════════════════════════════ */
class CyberSoundEngine {
  constructor() {
    this.ctx = null;
    this.muted = false;
  }

  init() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) this.ctx = new AudioCtx();
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  playCriticalAlert() {
    if (this.muted) return;
    this.init();
    if (!this.ctx) return;
    try {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(880, this.ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(440, this.ctx.currentTime + 0.18);
      gain.gain.setValueAtTime(0.12, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.2);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start();
      osc.stop(this.ctx.currentTime + 0.22);
    } catch (e) {}
  }

  playActionConfirmed() {
    if (this.muted) return;
    this.init();
    if (!this.ctx) return;
    try {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(523.25, this.ctx.currentTime); // C5
      osc.frequency.exponentialRampToValueAtTime(659.25, this.ctx.currentTime + 0.12); // E5
      gain.gain.setValueAtTime(0.1, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.15);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start();
      osc.stop(this.ctx.currentTime + 0.16);
    } catch (e) {}
  }

  playBlip() {
    if (this.muted) return;
    this.init();
    if (!this.ctx) return;
    try {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(950, this.ctx.currentTime);
      gain.gain.setValueAtTime(0.04, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.05);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start();
      osc.stop(this.ctx.currentTime + 0.06);
    } catch (e) {}
  }

  playSwitchClick() {
    if (this.muted) return;
    this.init();
    if (!this.ctx) return;
    try {
      const now = this.ctx.currentTime;
      // High transient mechanical snap
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(1400, now);
      osc.frequency.exponentialRampToValueAtTime(120, now + 0.045);
      gain.gain.setValueAtTime(0.25, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.05);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(now);
      osc.stop(now + 0.055);

      // Metallic body secondary click
      const osc2 = this.ctx.createOscillator();
      const gain2 = this.ctx.createGain();
      osc2.type = 'sine';
      osc2.frequency.setValueAtTime(340, now + 0.015);
      osc2.frequency.exponentialRampToValueAtTime(70, now + 0.07);
      gain2.gain.setValueAtTime(0.18, now + 0.015);
      gain2.gain.exponentialRampToValueAtTime(0.001, now + 0.08);
      osc2.connect(gain2);
      gain2.connect(this.ctx.destination);
      osc2.start(now + 0.015);
      osc2.stop(now + 0.085);
    } catch (e) {}
  }

  playFilamentHum() {
    if (this.muted) return;
    this.init();
    if (!this.ctx) return;
    try {
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(65.4, now); // C2 deep warm vintage hum
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.08, now + 0.08);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.85);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(now);
      osc.stop(now + 0.9);
    } catch (e) {}
  }
}

const soundFX = new CyberSoundEngine();

/* ══════════════════════════════════════════════════════════════
   2. REACT BITS EFFECTS: PARTICLES, DECRYPTED TEXT, COUNTUP
   ══════════════════════════════════════════════════════════════ */

// Interactive Cyber Particle Starfield Canvas
function CyberParticlesBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animId;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const onResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', onResize);

    const count = Math.min(80, Math.floor((width * height) / 18000));
    const particles = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.4,
      vy: (Math.random() - 0.5) * 0.4,
      radius: Math.random() * 1.5 + 0.6,
      color: Math.random() > 0.4 ? 'rgba(34, 211, 238, 0.45)' : 'rgba(139, 92, 246, 0.4)'
    }));

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // Render subtle connections
      for (let i = 0; i < count; i++) {
        for (let j = i + 1; j < count; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 110) {
            ctx.beginPath();
            ctx.strokeStyle = `rgba(34, 211, 238, ${0.12 * (1 - dist / 110)})`;
            ctx.lineWidth = 0.6;
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
          }
        }
      }

      // Render particles
      particles.forEach(p => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;
        if (p.y < 0) p.y = height;
        if (p.y > height) p.y = 0;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.fill();
      });

      animId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', onResize);
      cancelAnimationFrame(animId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        zIndex: 0,
        opacity: 0.8
      }}
    />
  );
}

// React Bits: Decrypted Text Effect
function DecryptedText({ text, speed = 40, maxIterations = 8, className = "" }) {
  const [displayText, setDisplayText] = useState(text);
  const chars = "!@#$%^&*()_+-=[]{}|;:,.<>?/0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ";

  useEffect(() => {
    let iteration = 0;
    const interval = setInterval(() => {
      setDisplayText(prev =>
        text
          .split("")
          .map((letter, index) => {
            if (index < iteration) return text[index];
            return chars[Math.floor(Math.random() * chars.length)];
          })
          .join("")
      );

      iteration += 1 / (maxIterations / text.length);
      if (iteration >= text.length) {
        clearInterval(interval);
        setDisplayText(text);
      }
    }, speed);

    return () => clearInterval(interval);
  }, [text, speed, maxIterations]);

  return <span className={className}>{displayText}</span>;
}

// React Bits: CountUp Animated Numbers
function CountUp({ end, duration = 1200, decimals = 0, prefix = "", suffix = "" }) {
  const [val, setVal] = useState(0);

  useEffect(() => {
    let startTimestamp = null;
    const step = (timestamp) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      const current = progress * end;
      setVal(decimals > 0 ? parseFloat(current.toFixed(decimals)) : Math.floor(current));
      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        setVal(end);
      }
    };
    requestAnimationFrame(step);
  }, [end, duration, decimals]);

  return (
    <span>
      {prefix}
      {typeof val === 'number' ? val.toLocaleString(undefined, { minimumFractionDigits: decimals, maximumFractionDigits: decimals }) : val}
      {suffix}
    </span>
  );
}

// React Bits: Spotlight Card with Mouse Follower
function SpotlightCard({ children, className = "", onClick, style = {} }) {
  const cardRef = useRef(null);

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    cardRef.current.style.setProperty('--mouse-x', `${x}px`);
    cardRef.current.style.setProperty('--mouse-y', `${y}px`);
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onClick={onClick}
      className={`spotlight-card ${className}`}
      style={style}
    >
      {children}
    </div>
  );
}

// Radial Threat Gauge Component
function RadialGauge({ value, size = 100, strokeWidth = 8, color = "#22D3EE", label = "SCORE" }) {
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (value / 100) * circumference;

  return (
    <div style={{ position: 'relative', width: size, height: size, display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>
      <svg width={size} height={size} style={{ transform: 'rotate(-90deg)' }}>
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke="rgba(255, 255, 255, 0.08)"
          strokeWidth={strokeWidth}
          fill="none"
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke={color}
          strokeWidth={strokeWidth}
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          strokeLinecap="round"
          fill="none"
          style={{ transition: 'stroke-dashoffset 0.8s ease' }}
        />
      </svg>
      <div style={{ position: 'absolute', textAlign: 'center' }}>
        <div style={{ fontSize: size * 0.24, fontWeight: 900, color: '#FFFFFF', fontFamily: 'var(--font-mono)' }}>
          {value}
        </div>
        <div style={{ fontSize: size * 0.1, color: 'var(--text-faint)', textTransform: 'uppercase', letterSpacing: 0.5, fontWeight: 700 }}>
          {label}
        </div>
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════════════════════════
   3. THREE.JS 3D ROTATING ATTACK GLOBE
   ══════════════════════════════════════════════════════════════ */
function AttackGlobe3D({ arcs = GLOBE_ATTACK_ARCS, onSelectArc }) {
  const mountRef = useRef(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container || typeof THREE === 'undefined') return;

    const width = container.clientWidth;
    const height = container.clientHeight || 280;

    // Scene, Camera, Renderer
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
    camera.position.z = 210;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    // Globe Core Sphere
    const sphereRadius = 75;
    const sphereGeo = new THREE.SphereGeometry(sphereRadius, 32, 32);
    const sphereMat = new THREE.MeshBasicMaterial({
      color: 0x071124,
      transparent: true,
      opacity: 0.9,
      wireframe: false
    });
    const globe = new THREE.Mesh(sphereGeo, sphereMat);
    scene.add(globe);

    // Wireframe Grid Overlay
    const wireMat = new THREE.MeshBasicMaterial({
      color: 0x0e3a5a,
      wireframe: true,
      transparent: true,
      opacity: 0.35
    });
    const wireSphere = new THREE.Mesh(new THREE.SphereGeometry(sphereRadius + 0.2, 24, 24), wireMat);
    scene.add(wireSphere);

    // Latitude & Longitude to 3D Coordinates converter
    const latLonToVector3 = (lat, lon, radius) => {
      const phi = (90 - lat) * (Math.PI / 180);
      const theta = (lon + 180) * (Math.PI / 180);
      const x = -(radius * Math.sin(phi) * Math.cos(theta));
      const z = radius * Math.sin(phi) * Math.sin(theta);
      const y = radius * Math.cos(phi);
      return new THREE.Vector3(x, y, z);
    };

    // Render Attack Arcs
    const arcGroup = new THREE.Group();
    arcs.forEach(arc => {
      const vFrom = latLonToVector3(arc.from.lat, arc.from.lon, sphereRadius);
      const vTo = latLonToVector3(arc.to.lat, arc.to.lon, sphereRadius);

      // Arc curve with peak altitude
      const distance = vFrom.distanceTo(vTo);
      const midPoint = new THREE.Vector3().addVectors(vFrom, vTo).multiplyScalar(0.5);
      const altitude = distance * 0.35;
      midPoint.setLength(sphereRadius + altitude);

      const curve = new THREE.QuadraticBezierCurve3(vFrom, midPoint, vTo);
      const points = curve.getPoints(36);
      const curveGeo = new THREE.BufferGeometry().setFromPoints(points);

      const arcColor = arc.severity === 'critical' ? 0xef4444 : arc.severity === 'high' ? 0xf97316 : 0x22d3ee;
      const arcMat = new THREE.LineBasicMaterial({
        color: arcColor,
        transparent: true,
        opacity: 0.75,
        linewidth: 1.5
      });
      const arcLine = new THREE.Line(curveGeo, arcMat);
      arcGroup.add(arcLine);

      // Origin Beacon Dot
      const dotGeo = new THREE.SphereGeometry(1.4, 8, 8);
      const dotMat = new THREE.MeshBasicMaterial({ color: arcColor });
      const originMesh = new THREE.Mesh(dotGeo, dotMat);
      originMesh.position.copy(vFrom);
      arcGroup.add(originMesh);

      // Destination Beacon Dot
      const destMat = new THREE.MeshBasicMaterial({ color: 0x38bdf8 });
      const destMesh = new THREE.Mesh(dotGeo, destMat);
      destMesh.position.copy(vTo);
      arcGroup.add(destMesh);
    });
    scene.add(arcGroup);

    // Drag to Rotate interaction
    let isDragging = false;
    let prevMousePos = { x: 0, y: 0 };

    const onMouseDown = (e) => {
      isDragging = true;
      prevMousePos = { x: e.clientX, y: e.clientY };
    };

    const onMouseMove = (e) => {
      if (!isDragging) return;
      const deltaX = e.clientX - prevMousePos.x;
      const deltaY = e.clientY - prevMousePos.y;
      globe.rotation.y += deltaX * 0.005;
      wireSphere.rotation.y += deltaX * 0.005;
      arcGroup.rotation.y += deltaX * 0.005;
      globe.rotation.x += deltaY * 0.005;
      wireSphere.rotation.x += deltaY * 0.005;
      arcGroup.rotation.x += deltaY * 0.005;
      prevMousePos = { x: e.clientX, y: e.clientY };
    };

    const onMouseUp = () => { isDragging = false; };

    container.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseup', onMouseUp);

    // Animation Loop
    let animId;
    const animate = () => {
      if (!isDragging) {
        globe.rotation.y += 0.002;
        wireSphere.rotation.y += 0.002;
        arcGroup.rotation.y += 0.002;
      }
      renderer.render(scene, camera);
      animId = requestAnimationFrame(animate);
    };
    animate();

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight || 280;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animId);
      container.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseup', onMouseUp);
      window.removeEventListener('resize', handleResize);
      renderer.dispose();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [arcs]);

  return (
    <div className="globe-container">
      <div ref={mountRef} className="globe-canvas" />
      <div style={{ position: 'absolute', bottom: 8, left: 12, fontSize: 10, color: 'var(--text-faint)', pointerEvents: 'none' }}>
        <span>🖱️ Drag to rotate globe &bull; Live attack telemetry</span>
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════════════════════════
   4. FORCE-DIRECTED EVENT CORRELATION GRAPH (HTML5 Canvas)
   ══════════════════════════════════════════════════════════════ */
function EventCorrelationGraph({ onNodeClick }) {
  const canvasRef = useRef(null);
  const [selectedNode, setSelectedNode] = useState(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const width = (canvas.width = canvas.parentElement.clientWidth);
    const height = (canvas.height = 360);

    // Initial node positioning
    const nodes = CORRELATION_GRAPH.nodes.map((n, i) => ({
      ...n,
      x: width / 2 + Math.cos((i / CORRELATION_GRAPH.nodes.length) * 2 * Math.PI) * (width * 0.32),
      y: height / 2 + Math.sin((i / CORRELATION_GRAPH.nodes.length) * 2 * Math.PI) * (height * 0.32),
      vx: 0,
      vy: 0
    }));

    const links = CORRELATION_GRAPH.links.map(l => ({
      ...l,
      sourceNode: nodes.find(n => n.id === l.source),
      targetNode: nodes.find(n => n.id === l.target)
    })).filter(l => l.sourceNode && l.targetNode);

    let animId;
    let draggedNode = null;

    // Physics Simulation step
    const step = () => {
      // Repulsion between nodes
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const dx = nodes[j].x - nodes[i].x;
          const dy = nodes[j].y - nodes[i].y;
          const dist = Math.sqrt(dx * dx + dy * dy) || 1;
          if (dist < 180) {
            const force = (180 - dist) / dist * 0.45;
            nodes[i].vx -= (dx / dist) * force;
            nodes[i].vy -= (dy / dist) * force;
            nodes[j].vx += (dx / dist) * force;
            nodes[j].vy += (dy / dist) * force;
          }
        }
      }

      // Spring attraction along links
      links.forEach(l => {
        const dx = l.targetNode.x - l.sourceNode.x;
        const dy = l.targetNode.y - l.sourceNode.y;
        const dist = Math.sqrt(dx * dx + dy * dy) || 1;
        const targetDist = 110;
        const force = (dist - targetDist) * 0.02;
        l.sourceNode.vx += (dx / dist) * force;
        l.sourceNode.vy += (dy / dist) * force;
        l.targetNode.vx -= (dx / dist) * force;
        l.targetNode.vy -= (dy / dist) * force;
      });

      // Center gravity & damping
      nodes.forEach(n => {
        if (n === draggedNode) return;
        n.vx += (width / 2 - n.x) * 0.005;
        n.vy += (height / 2 - n.y) * 0.005;
        n.vx *= 0.88;
        n.vy *= 0.88;
        n.x += n.vx;
        n.y += n.vy;

        // Boundaries
        n.x = Math.max(n.radius + 10, Math.min(width - n.radius - 10, n.x));
        n.y = Math.max(n.radius + 10, Math.min(height - n.radius - 10, n.y));
      });

      // Render
      ctx.clearRect(0, 0, width, height);

      // Draw Links
      links.forEach(l => {
        ctx.beginPath();
        ctx.moveTo(l.sourceNode.x, l.sourceNode.y);
        ctx.lineTo(l.targetNode.x, l.targetNode.y);
        ctx.strokeStyle = l.severity === 'critical' ? 'rgba(239, 68, 68, 0.45)' : 'rgba(56, 189, 248, 0.3)';
        ctx.lineWidth = l.severity === 'critical' ? 2 : 1;
        ctx.stroke();

        // Edge label
        const mx = (l.sourceNode.x + l.targetNode.x) / 2;
        const my = (l.sourceNode.y + l.targetNode.y) / 2;
        ctx.fillStyle = '#64748b';
        ctx.font = '8.5px JetBrains Mono';
        ctx.fillText(l.label, mx - 10, my - 4);
      });

      // Draw Nodes
      nodes.forEach(n => {
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.radius, 0, Math.PI * 2);

        const nodeColor =
          n.severity === 'critical' ? '#ef4444' :
          n.severity === 'high' ? '#f97316' :
          n.group === 'crown_jewel' ? '#8b5cf6' : '#22d3ee';

        ctx.fillStyle = nodeColor;
        ctx.shadowColor = nodeColor;
        ctx.shadowBlur = n.severity === 'critical' ? 14 : 8;
        ctx.fill();
        ctx.shadowBlur = 0;

        ctx.strokeStyle = '#FFFFFF';
        ctx.lineWidth = n === selectedNode ? 2.5 : 1;
        ctx.stroke();

        // Node Label
        ctx.fillStyle = '#f1f5f9';
        ctx.font = '9.5px Inter, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(n.label, n.x, n.y + n.radius + 13);
      });

      animId = requestAnimationFrame(step);
    };

    step();

    // Mouse interactions
    const getNodeAt = (mx, my) => {
      return nodes.find(n => {
        const dx = n.x - mx;
        const dy = n.y - my;
        return Math.sqrt(dx * dx + dy * dy) <= n.radius + 4;
      });
    };

    const handleMouseDown = (e) => {
      const rect = canvas.getBoundingClientRect();
      const mx = e.clientX - rect.left;
      const my = e.clientY - rect.top;
      const node = getNodeAt(mx, my);
      if (node) {
        draggedNode = node;
        setSelectedNode(node);
        if (onNodeClick) onNodeClick(node);
      }
    };

    const handleMouseMove = (e) => {
      if (!draggedNode) return;
      const rect = canvas.getBoundingClientRect();
      draggedNode.x = e.clientX - rect.left;
      draggedNode.y = e.clientY - rect.top;
    };

    const handleMouseUp = () => {
      draggedNode = null;
    };

    canvas.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleMouseUp);

    return () => {
      cancelAnimationFrame(animId);
      canvas.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, [onNodeClick, selectedNode]);

  return (
    <div style={{ position: 'relative', width: '100%', height: 360, background: 'var(--bg-surface-1)', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-subtle)', overflow: 'hidden' }}>
      <canvas ref={canvasRef} style={{ width: '100%', height: '100%' }} />
      <div style={{ position: 'absolute', top: 10, right: 12, display: 'flex', gap: 10, fontSize: 10, color: 'var(--text-faint)' }}>
        <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}><span style={{ width: 8, height: 8, borderRadius: '50%', background: '#ef4444' }} /> Attacker / Incident</span>
        <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}><span style={{ width: 8, height: 8, borderRadius: '50%', background: '#8b5cf6' }} /> Crown-Jewel Asset</span>
        <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}><span style={{ width: 8, height: 8, borderRadius: '50%', background: '#22d3ee' }} /> Gateway / Identity</span>
      </div>
      {selectedNode && (
        <div style={{ position: 'absolute', bottom: 10, left: 12, background: 'var(--bg-glass-card)', padding: '6px 12px', borderRadius: 6, border: '1px solid var(--cyan)', fontSize: 11 }}>
          Active Node: <b style={{ color: '#22d3ee' }}>{selectedNode.label}</b> ({selectedNode.type}) &bull; Severity: <span style={{ textTransform: 'uppercase', color: selectedNode.severity === 'critical' ? '#ef4444' : '#f97316' }}>{selectedNode.severity}</span>
        </div>
      )}
    </div>
  );
}

/* ══════════════════════════════════════════════════════════════
   5. COMMAND PALETTE MODAL (Ctrl + K)
   ══════════════════════════════════════════════════════════════ */
function CommandPaletteModal({ isOpen, onClose, onNavigate }) {
  const [query, setQuery] = useState('');
  const inputRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const quickNav = [
    { label: 'Command Center (Executive SOC)', id: 'command-center', icon: '📊', category: 'Pages' },
    { label: 'Module 1: Data Sources & Ingestion', id: 'data-sources', icon: '🌐', category: 'Pages' },
    { label: 'Module 2: AI Anomaly & Threat Detection', id: 'ai-detection', icon: '🤖', category: 'Pages' },
    { label: 'Module 3: Risk Prioritization & Response', id: 'risk-response', icon: '⚡', category: 'Pages' },
    { label: 'Module 4: Executive Reporting & CISO Brief', id: 'reports', icon: '📑', category: 'Pages' },
    { label: 'LockBit 3.0 Ransomware Incident (INC-2026-0842)', id: 'inc-lockbit', icon: '🚨', category: 'Incidents' },
    { label: 'Palo Alto PAN-OS Zero-Day (CVE-2024-3400)', id: 'cve-3400', icon: '🔒', category: 'Vulnerabilities' },
    { label: 'Customer Financial Database (192.168.1.100)', id: 'asset-db', icon: '💎', category: 'Assets' }
  ];

  const filtered = quickNav.filter(item =>
    item.label.toLowerCase().includes(query.toLowerCase()) ||
    item.category.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="cmd-palette-backdrop" onClick={onClose}>
      <div className="cmd-palette-modal" onClick={e => e.stopPropagation()}>
        <div style={{ display: 'flex', alignItems: 'center', padding: '14px 18px', borderBottom: '1px solid var(--border-subtle)', gap: 10 }}>
          <span style={{ fontSize: 18 }}>🔍</span>
          <input
            ref={inputRef}
            type="text"
            placeholder="Search commands, pages, CVEs, IPs, incidents... (Esc to close)"
            value={query}
            onChange={e => setQuery(e.target.value)}
            style={{
              width: '100%',
              background: 'transparent',
              border: 'none',
              outline: 'none',
              color: '#FFFFFF',
              fontSize: 14,
              fontFamily: 'var(--font-sans)'
            }}
          />
          <kbd style={{ fontSize: 10, background: 'var(--bg-surface-3)', padding: '2px 6px', borderRadius: 4, color: 'var(--text-faint)' }}>ESC</kbd>
        </div>

        <div style={{ maxHeight: 340, overflowY: 'auto', padding: '10px 8px' }}>
          {filtered.length === 0 ? (
            <div style={{ padding: 24, textAlign: 'center', color: 'var(--text-muted)', fontSize: 13 }}>
              No matching commands or entities found for "{query}"
            </div>
          ) : (
            filtered.map((item, idx) => (
              <div
                key={idx}
                onClick={() => {
                  onNavigate(item.id);
                  onClose();
                }}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '10px 14px',
                  borderRadius: 6,
                  cursor: 'pointer',
                  transition: 'background 0.15s ease'
                }}
                onMouseEnter={e => e.currentTarget.style.background = 'rgba(34, 211, 238, 0.08)'}
                onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <span style={{ fontSize: 16 }}>{item.icon}</span>
                  <span style={{ fontSize: 13, color: '#f1f5f9', fontWeight: 500 }}>{item.label}</span>
                </div>
                <span className="severity-pill pill-cyan" style={{ fontSize: 9 }}>{item.category}</span>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════════════════════════
   6. BOOT-UP SEQUENCE & LANDING HERO
   ══════════════════════════════════════════════════════════════ */
function BootUpSequenceScreen({ onComplete }) {
  const [step, setStep] = useState(0);
  const [booting, setBooting] = useState(false);

  const steps = [
    'Initializing SentinelAI threat detection runtime...',
    'Establishing secure telemetry ingest bridges (Splunk, Palo Alto, EDR)...',
    'Ingesting MITRE ATT&CK Matrix v14 & CVE vulnerability catalog...',
    'Calibrating Scikit-Learn Isolation Forest & Random Forest models...',
    'Synchronizing AlienVault OTX & AbuseIPDB threat feeds...',
    'SOC Cyber Command Console ready. Launching console...'
  ];

  const startBoot = () => {
    soundFX.playActionConfirmed();
    setBooting(true);
  };

  useEffect(() => {
    if (!booting) return;
    if (step < steps.length - 1) {
      const timer = setTimeout(() => {
        soundFX.playBlip();
        setStep(s => s + 1);
      }, 500);
      return () => clearTimeout(timer);
    } else {
      const timer = setTimeout(() => {
        onComplete();
      }, 600);
      return () => clearTimeout(timer);
    }
  }, [booting, step, steps.length, onComplete]);

  return (
    <div style={{
      position: 'fixed',
      inset: 0,
      background: 'radial-gradient(circle at center, #0B132B 0%, #05070F 80%)',
      zIndex: 1000,
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      padding: 20
    }}>
      <CyberParticlesBackground />

      <div style={{
        position: 'relative',
        zIndex: 10,
        maxWidth: 620,
        width: '100%',
        textAlign: 'center',
        background: 'rgba(11, 15, 25, 0.85)',
        border: '1px solid rgba(34, 211, 238, 0.3)',
        borderRadius: 16,
        padding: '36px 32px',
        boxShadow: '0 20px 50px rgba(0,0,0,0.8), 0 0 30px rgba(34, 211, 238, 0.15)'
      }}>
        <div style={{ fontSize: 44, marginBottom: 12 }}>🛡️</div>

        <h1 style={{ fontSize: 28, fontWeight: 900, color: '#FFFFFF', letterSpacing: 1, marginBottom: 6 }}>
          SENTINEL<span style={{ color: '#22D3EE' }}>AI</span>
        </h1>

        <div style={{ fontSize: 13, color: '#94A3B8', marginBottom: 24 }}>
          <DecryptedText text="AI-Assisted Threat Detection Dashboard · Enterprise SOC" speed={30} />
        </div>

        {!booting ? (
          <div>
            <p style={{ fontSize: 12.5, color: '#CBD5E1', lineHeight: 1.6, marginBottom: 24 }}>
              Autonomous security telemetry aggregation, machine-learning-driven threat anomaly detection, transparent risk prioritization, and automated SOAR containment.
            </p>

            <button
              onClick={startBoot}
              className="cyber-btn cyber-btn-primary"
              style={{ fontSize: 14, padding: '12px 28px', width: '100%', borderRadius: 8 }}
            >
              ⚡ Enter SOC Command Center
            </button>
          </div>
        ) : (
          <div style={{ textAlign: 'left', background: 'rgba(0,0,0,0.5)', padding: 16, borderRadius: 8, border: '1px solid rgba(255,255,255,0.08)' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
              <span style={{ fontSize: 11, color: '#22D3EE', fontWeight: 700, fontFamily: 'var(--font-mono)' }}>SYSTEM BOOT SEQUENCE</span>
              <span className="pulse-dot pulse-dot-green" />
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 8, minHeight: 140 }}>
              {steps.slice(0, step + 1).map((s, idx) => (
                <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 11.5, color: idx === step ? '#22D3EE' : '#94A3B8', fontFamily: 'var(--font-mono)' }}>
                  <span>{idx === step ? '➔' : '✔'}</span>
                  <span>{s}</span>
                </div>
              ))}
            </div>

            <div style={{ marginTop: 14, width: '100%', height: 4, background: 'rgba(255,255,255,0.1)', borderRadius: 2, overflow: 'hidden' }}>
              <div style={{ height: '100%', width: `${((step + 1) / steps.length) * 100}%`, background: 'linear-gradient(90deg, #22D3EE, #8B5CF6)', transition: 'width 0.4s ease' }} />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════════════════════════
   7. INCIDENT DETAIL SLIDE-OVER DRAWER
   ══════════════════════════════════════════════════════════════ */
function IncidentDetailDrawer({ incident, onClose, onApplyAction }) {
  if (!incident) return null;

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      right: 0,
      bottom: 0,
      width: '100%',
      maxWidth: 540,
      background: 'var(--bg-surface-1)',
      borderLeft: '1px solid rgba(34, 211, 238, 0.3)',
      boxShadow: '-10px 0 40px rgba(0,0,0,0.8)',
      zIndex: 999,
      display: 'flex',
      flexDirection: 'column',
      overflowY: 'auto'
    }}>
      {/* Header */}
      <div style={{ padding: '20px 24px', borderBottom: '1px solid var(--border-subtle)', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
            <span className={`severity-pill pill-${incident.severity}`}>{incident.severity}</span>
            <code style={{ fontSize: 11, color: 'var(--cyan)' }}>{incident.id}</code>
            <span style={{ fontSize: 11, color: 'var(--text-faint)' }}>{incident.timestamp}</span>
          </div>
          <h2 style={{ fontSize: 16, fontWeight: 800, color: '#FFFFFF' }}>{incident.title}</h2>
        </div>
        <button onClick={onClose} className="cyber-btn" style={{ padding: '4px 8px' }}>✕</button>
      </div>

      <div style={{ padding: '20px 24px', display: 'flex', flexDirection: 'column', gap: 18 }}>
        {/* Metric Badges */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 10 }}>
          <div className="glass-card" style={{ padding: 10, textAlign: 'center' }}>
            <div style={{ fontSize: 10, color: 'var(--text-faint)' }}>THREAT SCORE</div>
            <div style={{ fontSize: 18, fontWeight: 900, color: '#EF4444', fontFamily: 'var(--font-mono)' }}>{incident.threatScore}/100</div>
          </div>
          <div className="glass-card" style={{ padding: 10, textAlign: 'center' }}>
            <div style={{ fontSize: 10, color: 'var(--text-faint)' }}>AI CONFIDENCE</div>
            <div style={{ fontSize: 18, fontWeight: 900, color: '#22D3EE', fontFamily: 'var(--font-mono)' }}>{incident.confidence}%</div>
          </div>
          <div className="glass-card" style={{ padding: 10, textAlign: 'center' }}>
            <div style={{ fontSize: 10, color: 'var(--text-faint)' }}>TARGET STATUS</div>
            <div style={{ fontSize: 18, fontWeight: 900, color: '#F97316', fontFamily: 'var(--font-mono)' }}>CRITICAL</div>
          </div>
        </div>

        {/* Target Asset & Source IP */}
        <div className="glass-card">
          <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--cyan)', marginBottom: 8, textTransform: 'uppercase' }}>Forensic Entity Mapping</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6, fontSize: 12 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: 'var(--text-muted)' }}>Attacker Source IP:</span>
              <code style={{ color: '#EF4444', fontWeight: 700 }}>{incident.sourceIp}</code>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: 'var(--text-muted)' }}>Target Host / Asset:</span>
              <span style={{ color: '#FFFFFF', fontWeight: 600 }}>{incident.targetAsset}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: 'var(--text-muted)' }}>MITRE ATT&CK Tactic:</span>
              <code style={{ color: 'var(--violet)' }}>{incident.mitreTechnique}</code>
            </div>
            {incident.cve && (
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: 'var(--text-muted)' }}>Associated CVE:</span>
                <code style={{ color: '#F59E0B' }}>{incident.cve}</code>
              </div>
            )}
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: 'var(--text-muted)' }}>Detection Model:</span>
              <span style={{ color: 'var(--text-main)' }}>{incident.detectionModel}</span>
            </div>
          </div>
        </div>

        {/* Explainable AI (XAI) Feature Importance */}
        {XAI_FEATURE_CONTRIBUTIONS[incident.id] && (
          <div className="glass-card">
            <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--violet)', marginBottom: 10, textTransform: 'uppercase' }}>
              Explainable AI (XAI): Top Contributing Decision Features
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {XAI_FEATURE_CONTRIBUTIONS[incident.id].map((feat, idx) => (
                <div key={idx}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, marginBottom: 3 }}>
                    <span style={{ color: '#CBD5E1' }}>{feat.feature}</span>
                    <span style={{ color: feat.direction === 'positive' ? '#EF4444' : '#10B981', fontWeight: 700, fontFamily: 'var(--font-mono)' }}>
                      {(feat.weight * 100).toFixed(0)}%
                    </span>
                  </div>
                  <div style={{ width: '100%', height: 4, background: 'rgba(255,255,255,0.06)', borderRadius: 2, overflow: 'hidden' }}>
                    <div style={{
                      width: `${Math.abs(feat.weight) * 100}%`,
                      height: '100%',
                      background: feat.direction === 'positive' ? '#EF4444' : '#10B981',
                      borderRadius: 2
                    }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Forensic Timeline */}
        <div className="glass-card">
          <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--cyan)', marginBottom: 10, textTransform: 'uppercase' }}>Kill Chain Progression Timeline</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {incident.timeline.map((t, idx) => (
              <div key={idx} style={{ display: 'flex', gap: 10, fontSize: 11.5 }}>
                <code style={{ color: 'var(--cyan)', minWidth: 55 }}>{t.time}</code>
                <span style={{ color: '#CBD5E1' }}>{t.action}</span>
              </div>
            ))}
          </div>
        </div>

        {/* 1-Click Containment Recommendations */}
        <div className="glass-card" style={{ border: '1px solid rgba(239, 68, 68, 0.4)' }}>
          <div style={{ fontSize: 11, fontWeight: 700, color: '#EF4444', marginBottom: 10, textTransform: 'uppercase', display: 'flex', alignItems: 'center', gap: 6 }}>
            <span>⚡</span>
            <span>Recommended AI Containment Actions</span>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {incident.recommendations.map(rec => (
              <div key={rec.id} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: 8, background: 'var(--bg-surface-2)', borderRadius: 6 }}>
                <div>
                  <div style={{ fontSize: 12, fontWeight: 600, color: '#FFFFFF' }}>{rec.action}</div>
                  <div style={{ fontSize: 10, color: 'var(--text-faint)' }}>{rec.impact}</div>
                </div>
                <button
                  className={rec.applied ? "cyber-btn" : "cyber-btn cyber-btn-danger"}
                  style={{ fontSize: 10, padding: '4px 8px', whiteSpace: 'nowrap' }}
                  onClick={() => onApplyAction(incident.id, rec.id)}
                >
                  {rec.applied ? '✔ ENFORCED' : '⚡ 1-Click Apply'}
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}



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
   13.5 MAGICAL VINTAGE LAMP LOGIN COMPONENTS
   ══════════════════════════════════════════════════════════════ */

// Floating Golden Dust Motes Canvas in the Light Beam
function DustParticlesCanvas({ lampOn }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animId;
    let width = (canvas.width = canvas.parentElement.clientWidth || 600);
    let height = (canvas.height = canvas.parentElement.clientHeight || 700);

    const onResize = () => {
      if (!canvas || !canvas.parentElement) return;
      width = canvas.width = canvas.parentElement.clientWidth;
      height = canvas.height = canvas.parentElement.clientHeight;
    };
    window.addEventListener('resize', onResize);

    const particles = Array.from({ length: 45 }, () => ({
      x: width * 0.5 + (Math.random() - 0.5) * 220,
      y: 140 + Math.random() * (height - 180),
      radius: 0.8 + Math.random() * 1.6,
      vx: (Math.random() - 0.5) * 0.35,
      vy: 0.15 + Math.random() * 0.35,
      alpha: 0.1 + Math.random() * 0.65,
      pulse: Math.random() * Math.PI * 2,
      pulseSpeed: 0.02 + Math.random() * 0.03
    }));

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      if (lampOn) {
        particles.forEach(p => {
          p.x += p.vx;
          p.y += p.vy;
          p.pulse += p.pulseSpeed;

          if (p.y > height - 30) p.y = 150;
          if (p.x < width * 0.25) p.x = width * 0.75;
          if (p.x > width * 0.75) p.x = width * 0.25;

          const currentAlpha = Math.max(0.05, Math.min(0.9, p.alpha + Math.sin(p.pulse) * 0.25));

          ctx.beginPath();
          ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(255, 224, 130, ${currentAlpha})`;
          ctx.shadowColor = '#ffb300';
          ctx.shadowBlur = 6;
          ctx.fill();
        });
      }

      animId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', onResize);
    };
  }, [lampOn]);

  return <canvas ref={canvasRef} className="dust-canvas" />;
}

// Vintage Hanging Lamp with Interactive Spring Pull Cord
function VintageHangingLamp({ lampOn, onToggleLamp, soundMuted }) {
  const [isDragging, setIsDragging] = useState(false);
  const [cordOffset, setCordOffset] = useState(0);
  const [flickering, setFlickering] = useState(false);
  const dragStartY = useRef(0);
  const hasTriggeredThisPull = useRef(false);

  const handleToggle = useCallback(() => {
    soundFX.playSwitchClick();
    if (!lampOn) {
      soundFX.playFilamentHum();
      setFlickering(true);
      setTimeout(() => setFlickering(false), 800);
    }
    onToggleLamp();
  }, [lampOn, onToggleLamp]);

  // Spring release damped harmonic oscillation
  const springRelease = (initialY) => {
    let start = null;
    const duration = 550;
    const damping = 7.2;
    const frequency = 22;

    const animate = (time) => {
      if (!start) start = time;
      const elapsed = (time - start) / 1000;
      if (elapsed < duration / 1000) {
        const current = initialY * Math.exp(-damping * elapsed) * Math.cos(frequency * elapsed);
        setCordOffset(current);
        requestAnimationFrame(animate);
      } else {
        setCordOffset(0);
      }
    };
    requestAnimationFrame(animate);
  };

  const handlePointerDown = (e) => {
    e.preventDefault();
    setIsDragging(true);
    dragStartY.current = e.clientY;
    hasTriggeredThisPull.current = false;
  };

  useEffect(() => {
    const handlePointerMove = (e) => {
      if (!isDragging) return;
      const deltaY = Math.max(0, Math.min(100, e.clientY - dragStartY.current));
      setCordOffset(deltaY);

      if (deltaY > 52 && !hasTriggeredThisPull.current) {
        hasTriggeredThisPull.current = true;
        handleToggle();
      }
    };

    const handlePointerUp = () => {
      if (!isDragging) return;
      setIsDragging(false);
      if (!hasTriggeredThisPull.current && cordOffset > 24) {
        handleToggle();
      }
      springRelease(cordOffset);
    };

    if (isDragging) {
      window.addEventListener('pointermove', handlePointerMove);
      window.addEventListener('pointerup', handlePointerUp);
      window.addEventListener('pointercancel', handlePointerUp);
    }
    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerup', handlePointerUp);
      window.removeEventListener('pointercancel', handlePointerUp);
    };
  }, [isDragging, cordOffset, handleToggle]);

  // Dynamic quadratic bezier coordinates for pull cord
  const originX = 142;
  const originY = 168;
  const restY = 345;
  const handleY = restY + cordOffset;
  const handleX = originX + (cordOffset * 0.12);
  const ctrlX = originX + (cordOffset * 0.06);
  const ctrlY = (originY + handleY) / 2;

  // Discrete brass beads along the cord
  const beadCount = 14;
  const beads = [];
  for (let i = 1; i < beadCount; i++) {
    const t = i / beadCount;
    const bx = (1 - t) * (1 - t) * originX + 2 * (1 - t) * t * ctrlX + t * t * handleX;
    const by = (1 - t) * (1 - t) * originY + 2 * (1 - t) * t * ctrlY + t * t * handleY;
    beads.push({ x: bx, y: by, id: i });
  }

  return (
    <div className="lamp-stage">
      <div className="light-cone" />
      <div className="light-pool" />
      <DustParticlesCanvas lampOn={lampOn} />

      <svg
        viewBox="0 0 350 560"
        style={{
          width: '100%',
          maxWidth: 360,
          height: 'auto',
          overflow: 'visible',
          filter: 'drop-shadow(0 15px 35px rgba(0,0,0,0.6))'
        }}
      >
        <defs>
          <linearGradient id="brassGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#8d6e63" />
            <stop offset="30%" stopColor="#f59e0b" />
            <stop offset="60%" stopColor="#fde68a" />
            <stop offset="85%" stopColor="#d97706" />
            <stop offset="100%" stopColor="#78350f" />
          </linearGradient>

          <linearGradient id="brassDarkGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#451a03" />
            <stop offset="40%" stopColor="#b45309" />
            <stop offset="70%" stopColor="#d97706" />
            <stop offset="100%" stopColor="#3d1502" />
          </linearGradient>

          <linearGradient id="brassScrewGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#78350f" />
            <stop offset="50%" stopColor="#f59e0b" />
            <stop offset="100%" stopColor="#451a03" />
          </linearGradient>

          <radialGradient id="bulbOnGradient" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="rgba(255, 253, 231, 0.95)" />
            <stop offset="30%" stopColor="rgba(255, 224, 130, 0.75)" />
            <stop offset="65%" stopColor="rgba(255, 179, 0, 0.45)" />
            <stop offset="90%" stopColor="rgba(255, 143, 0, 0.2)" />
            <stop offset="100%" stopColor="rgba(255, 111, 0, 0.05)" />
          </radialGradient>

          <radialGradient id="ambientGlowGradient" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="rgba(255, 213, 79, 0.65)" />
            <stop offset="35%" stopColor="rgba(255, 160, 0, 0.35)" />
            <stop offset="70%" stopColor="rgba(255, 111, 0, 0.12)" />
            <stop offset="100%" stopColor="rgba(255, 111, 0, 0)" />
          </radialGradient>

          <filter id="filamentBloom" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur in="SourceGraphic" stdDeviation="2.5" result="blur1" />
            <feGaussianBlur in="SourceGraphic" stdDeviation="6" result="blur2" />
            <feMerge>
              <feMergeNode in="blur2" />
              <feMergeNode in="blur1" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {lampOn && (
          <circle
            cx="175"
            cy="270"
            r="135"
            fill="url(#ambientGlowGradient)"
            style={{
              transition: 'opacity 0.6s ease',
              opacity: flickering ? 0.7 : 1
            }}
          />
        )}

        {/* Ceiling Mount Canopy */}
        <g id="ceiling-canopy">
          <rect x="125" y="0" width="100" height="14" rx="4" fill="url(#brassGradient)" />
          <rect x="160" y="14" width="30" height="10" rx="2" fill="url(#brassDarkGradient)" />
          <circle cx="175" cy="24" r="5" fill="#f59e0b" />
        </g>

        {/* Suspension Cord */}
        <line x1="175" y1="24" x2="175" y2="120" stroke="#0f172a" strokeWidth="4.5" strokeLinecap="round" />
        <line x1="174" y1="24" x2="174" y2="120" stroke="#334155" strokeWidth="1" strokeDasharray="2,3" />

        {/* Vintage Socket Holder Assembly */}
        <g id="socket-assembly">
          <rect x="152" y="120" width="46" height="14" rx="3" fill="url(#brassGradient)" />
          <rect x="155" y="134" width="40" height="42" rx="4" fill="url(#brassDarkGradient)" />
          <line x1="155" y1="142" x2="195" y2="142" stroke="#fcd34d" strokeWidth="1.2" opacity="0.7" />
          <line x1="155" y1="150" x2="195" y2="150" stroke="#fcd34d" strokeWidth="1.2" opacity="0.7" />
          <line x1="155" y1="158" x2="195" y2="158" stroke="#fcd34d" strokeWidth="1.2" opacity="0.7" />
          <line x1="155" y1="166" x2="195" y2="166" stroke="#fcd34d" strokeWidth="1.2" opacity="0.7" />

          {/* Rotary Key */}
          <path d="M 195,148 L 208,146 L 210,154 L 195,152 Z" fill="url(#brassGradient)" />
          <circle cx="210" cy="150" r="3.5" fill="#f59e0b" />

          {/* Pull cord socket eyelet grommet */}
          <circle cx="142" cy="168" r="4.5" fill="url(#brassGradient)" stroke="#451a03" strokeWidth="1" />
          <circle cx="142" cy="168" r="2" fill="#0b0f19" />
        </g>

        {/* Vintage Edison Bulb Envelope */}
        <g id="edison-bulb">
          <rect x="163" y="176" width="24" height="18" fill="url(#brassScrewGradient)" rx="2" />
          <line x1="163" y1="181" x2="187" y2="183" stroke="#fef08a" strokeWidth="1" />
          <line x1="163" y1="187" x2="187" y2="189" stroke="#fef08a" strokeWidth="1" />

          {/* Glass Teardrop Envelope */}
          <path
            d="M 175,194 C 148,194 126,224 126,268 C 126,306 150,344 175,349 C 200,344 224,306 224,268 C 224,224 202,194 175,194 Z"
            fill={lampOn ? 'url(#bulbOnGradient)' : 'rgba(255, 255, 255, 0.03)'}
            stroke={lampOn ? 'rgba(255, 224, 130, 0.75)' : 'rgba(255, 255, 255, 0.2)'}
            strokeWidth={lampOn ? 2 : 1.2}
            style={{
              transition: 'fill 0.5s ease, stroke 0.5s ease'
            }}
          />

          {/* Specular glass reflection curve */}
          <path
            d="M 136,240 C 132,260 134,290 148,318"
            fill="none"
            stroke="rgba(255, 255, 255, 0.45)"
            strokeWidth="2.5"
            strokeLinecap="round"
          />

          {/* Filament stem mount */}
          <line x1="175" y1="194" x2="175" y2="238" stroke="#475569" strokeWidth="2.5" />
          <circle cx="175" cy="238" r="3" fill="#64748b" />
          <line x1="175" y1="238" x2="159" y2="246" stroke="#94a3b8" strokeWidth="1.2" />
          <line x1="175" y1="238" x2="191" y2="246" stroke="#94a3b8" strokeWidth="1.2" />

          {/* Tungsten Coiled Filament */}
          <path
            d="M 159,246 Q 163,288 167,248 Q 171,290 175,250 Q 179,290 183,248 Q 187,288 191,246"
            fill="none"
            stroke={lampOn ? '#ffffff' : '#334155'}
            strokeWidth={lampOn ? 2.8 : 1.6}
            strokeLinecap="round"
            filter={lampOn ? 'url(#filamentBloom)' : 'none'}
            className={flickering ? 'filament-igniting' : ''}
            style={{
              transition: 'stroke 0.4s ease, filter 0.4s ease'
            }}
          />
        </g>

        {/* ── INTERACTIVE PULL CORD & BEADS ── */}
        <g id="interactive-pull-cord">
          <path
            d={`M ${originX},${originY} Q ${ctrlX},${ctrlY} ${handleX},${handleY}`}
            fill="none"
            stroke="#b45309"
            strokeWidth="2.5"
            strokeLinecap="round"
          />

          {beads.map(b => (
            <circle
              key={b.id}
              cx={b.x}
              cy={b.y}
              r="2.2"
              className="pull-chain-bead"
            />
          ))}

          {/* Brass Acorn Knob */}
          <g
            className="pull-knob-handle"
            transform={`translate(${handleX}, ${handleY})`}
            onPointerDown={handlePointerDown}
            onClick={e => {
              e.stopPropagation();
              if (cordOffset < 5) {
                handleToggle();
                springRelease(50);
              }
            }}
            tabIndex={0}
            role="button"
            aria-label="Pull cord to toggle lamp"
            onKeyDown={e => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                handleToggle();
                springRelease(50);
              }
            }}
          >
            <ellipse cx="0" cy="24" rx="7" ry="3" fill="rgba(0,0,0,0.5)" filter="blur(2px)" />
            <rect x="-4" y="-3" width="8" height="5" rx="1.5" fill="url(#brassGradient)" stroke="#78350f" strokeWidth="0.5" />
            <path
              d="M -6,2 C -6,-1 6,-1 6,2 C 8,12 4,22 0,26 C -4,22 -8,12 -6,2 Z"
              fill="url(#brassGradient)"
              stroke="#78350f"
              strokeWidth="0.8"
            />
            <line x1="-5.5" y1="7" x2="5.5" y2="7" stroke="#451a03" strokeWidth="0.8" />
            <line x1="-5" y1="11" x2="5" y2="11" stroke="#451a03" strokeWidth="0.8" />
            <line x1="-4" y1="15" x2="4" y2="15" stroke="#451a03" strokeWidth="0.8" />
            <circle cx="1.5" cy="5" r="1.5" fill="#ffffff" opacity="0.8" />

            {(isDragging || cordOffset > 10) && (
              <circle cx="0" cy="12" r="14" fill="rgba(255, 215, 0, 0.25)" filter="blur(4px)" pointerEvents="none" />
            )}
          </g>
        </g>
      </svg>

      <div
        className="cord-instruction"
        onClick={() => {
          handleToggle();
          springRelease(50);
        }}
        title="Click or drag to toggle lamp"
      >
        <span>{lampOn ? '💡' : '✨'}</span>
        <span>{lampOn ? 'Pull cord again to switch OFF' : 'Pull the cord to illuminate your experience'}</span>
        <span style={{ fontSize: 13, transform: isDragging ? 'translateY(4px)' : 'none', transition: 'transform 0.15s' }}>
          {lampOn ? '↑' : '↓'}
        </span>
      </div>
    </div>
  );
}

// Forgot Password Modal
function ForgotPasswordModal({ isOpen, onClose }) {
  const [inputVal, setInputVal] = useState('');
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState(null);

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!inputVal.trim()) return;
    setLoading(true);
    try {
      const res = await fetch('/api/auth/forgot-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username_or_email: inputVal.trim() })
      });
      const data = await res.json();
      setMsg({ type: 'success', text: data.message || 'Reset instructions dispatched to SOC email.' });
    } catch (err) {
      setMsg({ type: 'error', text: 'Unable to dispatch reset. Contact your SOC Administrator.' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{
      position: 'fixed',
      inset: 0,
      zIndex: 1000,
      background: 'rgba(3, 6, 13, 0.85)',
      backdropFilter: 'blur(12px)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: 20
    }}>
      <div style={{
        width: '100%',
        maxWidth: 440,
        background: '#0d1322',
        border: '1px solid rgba(255, 215, 0, 0.3)',
        borderRadius: 16,
        padding: '28px 26px',
        boxShadow: '0 25px 60px rgba(0,0,0,0.8), 0 0 30px rgba(245, 158, 11, 0.15)'
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <span style={{ fontSize: 18 }}>🔑</span>
            <span style={{ fontSize: 15, fontWeight: 700, color: '#fcd34d' }}>SOC Credential Recovery</span>
          </div>
          <button
            onClick={onClose}
            style={{ background: 'transparent', border: 'none', color: '#94a3b8', fontSize: 18, cursor: 'pointer' }}
          >
            ✕
          </button>
        </div>

        <p style={{ fontSize: 12, color: '#94a3b8', marginBottom: 18, lineHeight: 1.5 }}>
          Enter your registered SOC Analyst username or secure email. A cryptographic temporary bypass key will be dispatched.
        </p>

        {msg && (
          <div style={{
            padding: '10px 14px',
            borderRadius: 8,
            marginBottom: 16,
            fontSize: 12,
            background: msg.type === 'success' ? 'rgba(16, 185, 129, 0.15)' : 'rgba(239, 68, 68, 0.15)',
            border: `1px solid ${msg.type === 'success' ? '#10b981' : '#ef4444'}`,
            color: msg.type === 'success' ? '#6ee7b7' : '#fca5a5'
          }}>
            {msg.text}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="golden-input-group">
            <div className="golden-input-wrapper">
              <span className="golden-input-icon">✉️</span>
              <input
                type="text"
                className="golden-input"
                placeholder="Username or analyst@sentinel.ai"
                value={inputVal}
                onChange={e => setInputVal(e.target.value)}
                required
              />
            </div>
          </div>

          <div style={{ display: 'flex', gap: 10, marginTop: 20 }}>
            <button
              type="button"
              className="cyber-btn"
              onClick={onClose}
              style={{ flex: 1, padding: '10px' }}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="golden-login-btn"
              disabled={loading}
              style={{ flex: 2, padding: '10px' }}
            >
              {loading ? 'Dispatching...' : 'Send Recovery Key'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

// Full Magical Lamp Login Page Component
function MagicalLampLogin({ onLoginSuccess, soundMuted, onToggleSound }) {
  const [lampOn, setLampOn] = useState(false);
  const [username, setUsername] = useState(() => localStorage.getItem('sentinel_remembered_user') || '');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(() => localStorage.getItem('sentinel_remembered_user') !== null);
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const [forgotModalOpen, setForgotModalOpen] = useState(false);
  const usernameInputRef = useRef(null);

  useEffect(() => {
    if (lampOn) {
      setTimeout(() => {
        if (usernameInputRef.current) usernameInputRef.current.focus();
      }, 400);
    }
  }, [lampOn]);

  const handleToggleLamp = useCallback(() => {
    setLampOn(prev => !prev);
  }, []);

  const handleQuickFillDemo = (user, pass) => {
    soundFX.playBlip();
    setUsername(user);
    setPassword(pass);
    setErrorMessage('');
  };

  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage('');
    setSuccessMessage('');

    if (!username.trim()) {
      setErrorMessage('Please enter your SOC Analyst username or email.');
      soundFX.playCriticalAlert();
      return;
    }
    if (!password) {
      setErrorMessage('Please enter your account password.');
      soundFX.playCriticalAlert();
      return;
    }

    setIsLoading(true);

    try {
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          username: username.trim(),
          password: password,
          remember_me: rememberMe
        })
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.detail || data.message || 'Invalid credentials. Access Denied.');
      }

      soundFX.playActionConfirmed();
      setSuccessMessage('Authentication verified. Welcome to SentinelAI SOC Console.');

      if (data.token) {
        localStorage.setItem('sentinel_auth_token', data.token);
      }
      if (data.user) {
        localStorage.setItem('sentinel_user', JSON.stringify(data.user));
      }

      if (rememberMe) {
        localStorage.setItem('sentinel_remembered_user', username.trim());
      } else {
        localStorage.removeItem('sentinel_remembered_user');
      }

      setTimeout(() => {
        onLoginSuccess(data.user || { username: username.trim(), role: 'SOC Analyst' });
      }, 700);

    } catch (err) {
      soundFX.playCriticalAlert();
      setErrorMessage(err.message || 'Authentication failed. Please verify credentials.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className={`magical-room-container ${lampOn ? 'lamp-on' : 'lamp-off'}`}>
      <div className="room-backdrop" />

      {/* Top Floating Control Bar */}
      <div style={{
        position: 'absolute',
        top: 18,
        left: 24,
        right: 24,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        zIndex: 50
      }}>
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: 10,
          background: 'rgba(10, 16, 28, 0.7)',
          backdropFilter: 'blur(12px)',
          padding: '6px 14px',
          borderRadius: 9999,
          border: '1px solid rgba(255, 215, 0, 0.2)'
        }}>
          <span style={{ fontSize: 16 }}>🛡️</span>
          <span style={{ fontSize: 13, fontWeight: 900, color: '#FFFFFF', letterSpacing: 0.5 }}>
            SENTINEL<span style={{ color: '#ffd54f' }}>AI</span>
          </span>
          <span style={{
            fontSize: 9.5,
            padding: '2px 8px',
            background: 'rgba(255, 193, 7, 0.15)',
            border: '1px solid rgba(255, 193, 7, 0.3)',
            borderRadius: 4,
            color: '#ffd54f',
            fontWeight: 700
          }}>
            ENTERPRISE SOC
          </span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <SentinelLanguageSwitcher />
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: 6,
            padding: '6px 12px',
            background: 'rgba(10, 16, 28, 0.7)',
            backdropFilter: 'blur(12px)',
            borderRadius: 9999,
            border: `1px solid ${lampOn ? 'rgba(255, 215, 0, 0.4)' : 'rgba(255, 255, 255, 0.1)'}`,
            fontSize: 11,
            color: lampOn ? '#fcd34d' : '#94a3b8'
          }}>
            <span style={{
              width: 8,
              height: 8,
              borderRadius: '50%',
              background: lampOn ? '#ffd54f' : '#64748b',
              boxShadow: lampOn ? '0 0 10px #ffd54f' : 'none'
            }} />
            <span>{lampOn ? 'Lamp Illuminated' : 'Lamp Switched Off'}</span>
          </div>

          <button
            className="cyber-btn"
            style={{
              padding: '6px 12px',
              fontSize: 11,
              borderRadius: 9999,
              background: 'rgba(10, 16, 28, 0.7)',
              borderColor: 'rgba(255, 215, 0, 0.2)'
            }}
            onClick={onToggleSound}
            title={soundMuted ? "Unmute Sound" : "Mute Sound"}
          >
            {soundMuted ? '🔇 Audio Muted' : '🔊 Audio Active'}
          </button>
        </div>
      </div>

      <div className="magical-layout">
        <VintageHangingLamp
          lampOn={lampOn}
          onToggleLamp={handleToggleLamp}
          soundMuted={soundMuted}
        />

        <div className="login-stage">
          <div className="magical-login-card">
            <div style={{ marginBottom: 26, textAlign: 'left' }}>
              <div style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 6,
                padding: '4px 10px',
                background: 'rgba(245, 158, 11, 0.12)',
                border: '1px solid rgba(245, 158, 11, 0.25)',
                borderRadius: 9999,
                fontSize: 10,
                fontWeight: 700,
                color: '#fcd34d',
                letterSpacing: 0.8,
                marginBottom: 12
              }}>
                <span>⚡</span>
                <span>AUTHENTICATED ACCESS ONLY</span>
              </div>
              <h1 style={{
                fontSize: 28,
                fontWeight: 900,
                letterSpacing: 0.8,
                color: '#ffffff',
                lineHeight: 1.2,
                marginBottom: 6
              }}>
                WELCOME BACK
              </h1>
              <p style={{
                fontSize: 13,
                color: '#94a3b8',
                lineHeight: 1.4
              }}>
                Your journey begins here. Illuminate your intelligence.
              </p>
            </div>

            {errorMessage && (
              <div style={{
                padding: '12px 14px',
                borderRadius: 10,
                marginBottom: 20,
                fontSize: 12.5,
                background: 'rgba(239, 68, 68, 0.15)',
                border: '1px solid #ef4444',
                color: '#fca5a5',
                display: 'flex',
                alignItems: 'center',
                gap: 10
              }}>
                <span>⚠️</span>
                <span>{errorMessage}</span>
              </div>
            )}

            {successMessage && (
              <div style={{
                padding: '12px 14px',
                borderRadius: 10,
                marginBottom: 20,
                fontSize: 12.5,
                background: 'rgba(16, 185, 129, 0.15)',
                border: '1px solid #10b981',
                color: '#6ee7b7',
                display: 'flex',
                alignItems: 'center',
                gap: 10
              }}>
                <span>✓</span>
                <span>{successMessage}</span>
              </div>
            )}

            <form onSubmit={handleLoginSubmit}>
              <div className="golden-input-group">
                <label className="golden-input-label">ANALYST NAME / USERNAME</label>
                <div className="golden-input-wrapper">
                  <span className="golden-input-icon">👤</span>
                  <input
                    ref={usernameInputRef}
                    type="text"
                    className="golden-input"
                    placeholder="e.g. admin or analyst@sentinel.ai"
                    value={username}
                    onChange={e => setUsername(e.target.value)}
                    disabled={!lampOn || isLoading}
                    required
                  />
                </div>
              </div>

              <div className="golden-input-group">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                  <label className="golden-input-label" style={{ marginBottom: 0 }}>SECURITY PASSWORD</label>
                  <button
                    type="button"
                    onClick={() => setForgotModalOpen(true)}
                    style={{
                      background: 'transparent',
                      border: 'none',
                      color: '#fcd34d',
                      fontSize: 11,
                      cursor: 'pointer',
                      fontWeight: 600,
                      padding: 0
                    }}
                  >
                    Forgot Password?
                  </button>
                </div>
                <div className="golden-input-wrapper">
                  <span className="golden-input-icon">🔒</span>
                  <input
                    type={showPassword ? 'text' : 'password'}
                    className="golden-input"
                    placeholder="Enter cryptographic secret"
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    disabled={!lampOn || isLoading}
                    required
                  />
                  <button
                    type="button"
                    className="golden-btn-toggle-eye"
                    onClick={() => setShowPassword(prev => !prev)}
                    title={showPassword ? "Hide password" : "Show password"}
                  >
                    {showPassword ? '👁️' : '👁️‍🗨️'}
                  </button>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 24 }}>
                <label className="custom-checkbox-label">
                  <input
                    type="checkbox"
                    className="custom-checkbox-input"
                    checked={rememberMe}
                    onChange={e => setRememberMe(e.target.checked)}
                    disabled={!lampOn || isLoading}
                  />
                  <span>Remember my credentials</span>
                </label>
              </div>

              <button
                type="submit"
                className="golden-login-btn"
                disabled={!lampOn || isLoading}
              >
                {isLoading ? (
                  <>
                    <span className="pulse-dot pulse-dot-green" />
                    <span>Authenticating SOC Engine...</span>
                  </>
                ) : (
                  <>
                    <span>LOGIN</span>
                    <span>➔</span>
                  </>
                )}
              </button>
            </form>

            <div style={{
              marginTop: 24,
              paddingTop: 18,
              borderTop: '1px solid rgba(255, 255, 255, 0.08)',
              display: 'flex',
              flexDirection: 'column',
              gap: 8
            }}>
              <div style={{ fontSize: 10.5, color: '#94a3b8', fontWeight: 600 }}>
                QUICK DEMO CREDENTIALS:
              </div>
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                <button
                  type="button"
                  onClick={() => handleQuickFillDemo('admin', 'sentinel@2026')}
                  disabled={!lampOn}
                  style={{
                    flex: 1,
                    padding: '6px 10px',
                    background: 'rgba(255, 215, 0, 0.08)',
                    border: '1px solid rgba(255, 215, 0, 0.25)',
                    borderRadius: 6,
                    color: '#fde68a',
                    fontSize: 10.5,
                    cursor: lampOn ? 'pointer' : 'default',
                    textAlign: 'left',
                    transition: 'all 0.2s'
                  }}
                  title="Auto-fill Admin / Lead credentials"
                >
                  <div style={{ fontWeight: 700 }}>👑 Admin / Lead</div>
                  <div style={{ fontSize: 9.5, color: '#cbd5e1' }}>admin · sentinel@2026</div>
                </button>

                <button
                  type="button"
                  onClick={() => handleQuickFillDemo('analyst', 'analyst@2026')}
                  disabled={!lampOn}
                  style={{
                    flex: 1,
                    padding: '6px 10px',
                    background: 'rgba(56, 189, 248, 0.08)',
                    border: '1px solid rgba(56, 189, 248, 0.25)',
                    borderRadius: 6,
                    color: '#bae6fd',
                    fontSize: 10.5,
                    cursor: lampOn ? 'pointer' : 'default',
                    textAlign: 'left',
                    transition: 'all 0.2s'
                  }}
                  title="Auto-fill Analyst credentials"
                >
                  <div style={{ fontWeight: 700 }}>🛡️ Analyst</div>
                  <div style={{ fontSize: 9.5, color: '#cbd5e1' }}>analyst · analyst@2026</div>
                </button>
              </div>
            </div>

            {!lampOn && (
              <div style={{
                marginTop: 18,
                textAlign: 'center',
                fontSize: 11,
                color: '#f59e0b',
                background: 'rgba(245, 158, 11, 0.1)',
                padding: '6px 12px',
                borderRadius: 6,
                border: '1px dashed rgba(245, 158, 11, 0.3)'
              }}>
                🔒 The portal is veiled in darkness. Pull the lamp cord on the left to unlock.
              </div>
            )}
          </div>
        </div>
      </div>

      <ForgotPasswordModal
        isOpen={forgotModalOpen}
        onClose={() => setForgotModalOpen(false)}
      />
    </div>
  );
}

/* ══════════════════════════════════════════════════════════════
   14. MAIN APPLICATION SHELL & ROUTER
   ══════════════════════════════════════════════════════════════ */

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    return localStorage.getItem('sentinel_auth_token') !== null;
  });
  const [currentUser, setCurrentUser] = useState(() => {
    try {
      const saved = localStorage.getItem('sentinel_user');
      return saved ? JSON.parse(saved) : null;
    } catch (e) {
      return null;
    }
  });

  const [booted, setBooted] = useState(true);
  const [activeTab, setActiveTab] = useState('command-center');
  const [incidents, setIncidents] = useState(INITIAL_INCIDENTS);
  const [selectedIncident, setSelectedIncident] = useState(null);
  const [liveFeed, setLiveFeed] = useState(EVENT_TEMPLATES);
  const [cmdPaletteOpen, setCmdPaletteOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [soundMuted, setSoundMuted] = useState(false);
  const [clock, setClock] = useState(new Date());

  const [transitionToConsole, setTransitionToConsole] = useState(false);

  const handleLoginSuccess = (userData) => {
    setCurrentUser(userData);
    setTransitionToConsole(true);
    setTimeout(() => {
      setIsAuthenticated(true);
      window.location.href = '/dashboard';
    }, 550);
  };

  useEffect(() => {
    if (isAuthenticated) {
      window.location.href = '/dashboard';
    }
  }, [isAuthenticated]);

  const handleSignOut = () => {
    soundFX.playBlip();
    localStorage.removeItem('sentinel_auth_token');
    localStorage.removeItem('sentinel_user');
    setCurrentUser(null);
    setIsAuthenticated(false);
  };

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

  if (!isAuthenticated) {
    return (
      <div style={{ position: 'relative' }}>
        <MagicalLampLogin
          onLoginSuccess={handleLoginSuccess}
          soundMuted={soundMuted}
          onToggleSound={() => {
            const next = !soundMuted;
            setSoundMuted(next);
            soundFX.muted = next;
          }}
        />
        {transitionToConsole && (
          <div style={{
            position: 'fixed',
            inset: 0,
            zIndex: 9999,
            background: 'radial-gradient(circle at 50% 45%, rgba(255, 181, 71, 0.16), #070B14 68%)',
            backdropFilter: 'blur(12px)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 14,
            animation: 'fadeIn 0.35s ease forwards'
          }}>
            <div style={{ width: 42, height: 42, borderRadius: 10, border: '1px solid #FFB547', display: 'grid', placeItems: 'center', color: '#FFB547', fontWeight: 800 }}>S/</div>
            <div style={{ fontSize: 15, fontWeight: 600, color: '#F4F7FB', letterSpacing: 0.4 }}>
              Authenticated · Entering SentinelAI Analyst Console...
            </div>
          </div>
        )}
      </div>
    );
  }

  return (
    <div style={{ minHeight: '100vh', background: '#070B14', color: '#F4F7FB', display: 'grid', placeItems: 'center', fontFamily: 'Inter, sans-serif' }}>
      Redirecting to SentinelAI Analyst Dashboard...
    </div>
  );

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
          {/* User Profile Pill & Sign Out */}
          {currentUser && (
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              padding: '4px 10px',
              background: 'rgba(245, 158, 11, 0.12)',
              border: '1px solid rgba(245, 158, 11, 0.3)',
              borderRadius: 8
            }}>
              <span style={{ fontSize: 13 }}>👤</span>
              <div>
                <div style={{ fontSize: 11, fontWeight: 700, color: '#fcd34d' }}>{currentUser.username}</div>
                <div style={{ fontSize: 9, color: 'var(--text-faint)' }}>{currentUser.role || 'SOC Analyst'}</div>
              </div>
              <button
                onClick={handleSignOut}
                style={{
                  marginLeft: 4,
                  background: 'rgba(239, 68, 68, 0.15)',
                  border: '1px solid rgba(239, 68, 68, 0.35)',
                  color: '#f87171',
                  borderRadius: 4,
                  padding: '3px 8px',
                  fontSize: 10,
                  fontWeight: 600,
                  cursor: 'pointer',
                  transition: 'all 0.2s'
                }}
                title="Sign Out to Magical Lamp Login"
              >
                Sign Out
              </button>
            </div>
          )}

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