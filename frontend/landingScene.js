/* ============================================================
   SentinelAI — Lazy-Loaded Persistent 3D Scene ("Light Reveals Threats")
   Single Three.js WebGL Canvas: Lamp, Volumetric Beam, Threat Globe,
   Instanced Particle Funnel, AI Network Graph & Risk Depth Layers
   ============================================================ */

function loadThreeScript() {
  if (window.THREE) return Promise.resolve(window.THREE);
  return new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = 'https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js';
    script.crossOrigin = 'anonymous';
    script.onload = () => resolve(window.THREE);
    script.onerror = reject;
    document.head.appendChild(script);
  });
}

export function isWebGLAvailable() {
  try {
    const canvas = document.createElement('canvas');
    return !!(window.WebGLRenderingContext && (canvas.getContext('webgl') || canvas.getContext('experimental-webgl')));
  } catch (e) {
    return false;
  }
}

export async function createSentinelScene(canvas, options = {}) {
  if (!canvas || !isWebGLAvailable()) return null;
  const THREE = await loadThreeScript();
  if (!THREE) return null;

  const isTablet = window.innerWidth <= 1024;
  const particleCount = isTablet ? 90 : 220;

  // Renderer capped at DPR 2 for crisp 60fps performance
  const renderer = new THREE.WebGLRenderer({
    canvas,
    alpha: true,
    antialias: true,
    powerPreference: 'high-performance'
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(window.innerWidth, window.innerHeight, false);
  renderer.setClearColor(0x070B14, 0);

  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0x070B14, 0.045);

  const camera = new THREE.PerspectiveCamera(44, window.innerWidth / window.innerHeight, 0.1, 60);
  camera.position.set(0, 0.4, 9.2);

  // Scene Root for gentle mouse parallax
  const sceneRoot = new THREE.Group();
  scene.add(sceneRoot);

  // Lighting
  const ambientLight = new THREE.AmbientLight(0x94a3b8, 0.35);
  scene.add(ambientLight);

  const cyanFill = new THREE.PointLight(0x3DD6F5, 1.1, 18);
  cyanFill.position.set(-4.5, -1.5, 4.0);
  scene.add(cyanFill);

  const amberLampLight = new THREE.PointLight(0xFFB547, 2.4, 18);
  amberLampLight.position.set(1.85, 2.8, 1.0);
  scene.add(amberLampLight);

  // ── 1. ARCHITECTURAL HANGING LAMP ──────────────────────────
  const lampGroup = new THREE.Group();
  lampGroup.position.set(1.85, 3.05, 0.0);
  sceneRoot.add(lampGroup);

  // Suspension cable
  const cordGeo = new THREE.CylinderGeometry(0.018, 0.018, 3.2, 8);
  const cordMat = new THREE.MeshBasicMaterial({ color: 0x334155 });
  const cordMesh = new THREE.Mesh(cordGeo, cordMat);
  cordMesh.position.y = 1.65;
  lampGroup.add(cordMesh);

  // Brass collar + shade
  const brassMat = new THREE.MeshStandardMaterial({
    color: 0xd99b38,
    metalness: 0.78,
    roughness: 0.28
  });
  const shadeOuterMat = new THREE.MeshStandardMaterial({
    color: 0x101829,
    metalness: 0.6,
    roughness: 0.42,
    side: THREE.DoubleSide
  });

  const socketMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.16, 0.28, 18), brassMat);
  socketMesh.position.y = 0.14;
  lampGroup.add(socketMesh);

  const shadeGeo = new THREE.ConeGeometry(0.62, 0.52, 32, 1, true);
  const shadeMesh = new THREE.Mesh(shadeGeo, shadeOuterMat);
  shadeMesh.position.y = -0.14;
  lampGroup.add(shadeMesh);

  const shadeRim = new THREE.Mesh(new THREE.TorusGeometry(0.62, 0.018, 10, 40), brassMat);
  shadeRim.rotation.x = Math.PI / 2;
  shadeRim.position.y = -0.4;
  lampGroup.add(shadeRim);

  // Glowing bulb core
  const bulbMat = new THREE.MeshBasicMaterial({ color: 0xFFB547 });
  const bulbMesh = new THREE.Mesh(new THREE.SphereGeometry(0.14, 18, 18), bulbMat);
  bulbMesh.position.y = -0.25;
  lampGroup.add(bulbMesh);

  // Pull cord & brass acorn
  const pullCordGroup = new THREE.Group();
  pullCordGroup.position.set(-0.22, -0.02, 0.05);
  const pullLine = new THREE.Mesh(
    new THREE.CylinderGeometry(0.008, 0.008, 1.05, 6),
    new THREE.MeshBasicMaterial({ color: 0xFFB547 })
  );
  pullLine.position.y = -0.52;
  pullCordGroup.add(pullLine);

  const pullKnob = new THREE.Mesh(new THREE.SphereGeometry(0.045, 12, 12), brassMat);
  pullKnob.position.y = -1.06;
  pullCordGroup.add(pullKnob);
  lampGroup.add(pullCordGroup);

  // Volumetric Amber Light Cone (vertex-color gradient fade)
  const coneHeight = 6.8;
  const coneGeo = new THREE.ConeGeometry(2.55, coneHeight, 40, 16, true);
  const posAttr = coneGeo.attributes.position;
  const colors = [];
  for (let i = 0; i < posAttr.count; i++) {
    const y = posAttr.getY(i);
    // Normalize y from top (+coneHeight/2) to bottom (-coneHeight/2)
    const t = 1 - (y + coneHeight / 2) / coneHeight;
    const alpha = Math.pow(1 - t, 1.6);
    colors.push(1.0 * alpha, 0.71 * alpha, 0.28 * alpha);
  }
  coneGeo.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));

  const beamMat = new THREE.MeshBasicMaterial({
    vertexColors: true,
    transparent: true,
    opacity: 0.22,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    side: THREE.DoubleSide
  });

  const beamGroup = new THREE.Group();
  beamGroup.position.set(0, -0.28, 0);
  const beamMesh = new THREE.Mesh(coneGeo, beamMat);
  beamMesh.position.y = -coneHeight / 2;
  beamGroup.add(beamMesh);
  lampGroup.add(beamGroup);

  // ── 2. GLOWING WIREFRAME GLOBE & THREAT NODES (HERO) ──────
  const globeGroup = new THREE.Group();
  globeGroup.position.set(1.85, -0.45, 0.0);
  sceneRoot.add(globeGroup);

  const globeRadius = 1.65;
  const globeCore = new THREE.Mesh(
    new THREE.SphereGeometry(globeRadius * 0.985, 32, 32),
    new THREE.MeshBasicMaterial({ color: 0x070B14, transparent: true, opacity: 0.92 })
  );
  globeGroup.add(globeCore);

  const globeWireMat = new THREE.MeshBasicMaterial({
    color: 0x3DD6F5,
    wireframe: true,
    transparent: true,
    opacity: 0.26
  });
  const globeWire = new THREE.Mesh(new THREE.IcosahedronGeometry(globeRadius, 3), globeWireMat);
  globeGroup.add(globeWire);

  // Equatorial & radar rings
  const ringMat = new THREE.MeshBasicMaterial({
    color: 0x3DD6F5,
    transparent: true,
    opacity: 0.28,
    side: THREE.DoubleSide
  });
  const orbitRing1 = new THREE.Mesh(new THREE.RingGeometry(globeRadius * 1.24, globeRadius * 1.255, 72), ringMat);
  orbitRing1.rotation.x = Math.PI / 2.3;
  globeGroup.add(orbitRing1);

  const orbitRing2 = new THREE.Mesh(new THREE.RingGeometry(globeRadius * 1.38, globeRadius * 1.39, 72), ringMat);
  orbitRing2.rotation.x = Math.PI / 1.8;
  orbitRing2.rotation.y = 0.45;
  globeGroup.add(orbitRing2);

  // Threat Nodes on Globe Surface
  const threatCoords = [
    { lat: 36, lon: -78, color: 0xFF4D5E, scale: 1.3 },
    { lat: 55, lon: 37, color: 0xFF4D5E, scale: 1.25 },
    { lat: 31, lon: 121, color: 0xFF8A3D, scale: 1.1 },
    { lat: 19, lon: 72, color: 0x3DD6F5, scale: 0.95 },
    { lat: 51, lon: -0.1, color: 0xFFB547, scale: 1.05 },
    { lat: -23, lon: -46, color: 0xFF8A3D, scale: 1.0 },
    { lat: 37, lon: -122, color: 0x3DD6F5, scale: 0.95 }
  ];

  const threatNodes = [];
  threatCoords.forEach((n, idx) => {
    const phi = (90 - n.lat) * (Math.PI / 180);
    const theta = (n.lon + 180) * (Math.PI / 180);
    const x = -globeRadius * Math.sin(phi) * Math.cos(theta);
    const z = globeRadius * Math.sin(phi) * Math.sin(theta);
    const y = globeRadius * Math.cos(phi);

    const dot = new THREE.Mesh(
      new THREE.SphereGeometry(0.055 * n.scale, 12, 12),
      new THREE.MeshBasicMaterial({ color: n.color })
    );
    dot.position.set(x, y, z);
    globeGroup.add(dot);

    const pulseRing = new THREE.Mesh(
      new THREE.RingGeometry(0.08, 0.115, 24),
      new THREE.MeshBasicMaterial({ color: n.color, transparent: true, opacity: 0.65, side: THREE.DoubleSide })
    );
    pulseRing.position.set(x * 1.015, y * 1.015, z * 1.015);
    pulseRing.lookAt(x * 2, y * 2, z * 2);
    globeGroup.add(pulseRing);

    threatNodes.push({ dot, pulseRing, phase: idx * 0.9 });
  });

  // ── 3. INSTANCED PARTICLE STREAM (BEAM DUST + LOG FUNNEL) ──
  const particleGeo = new THREE.BoxGeometry(0.042, 0.042, 0.042);
  const particleMat = new THREE.MeshBasicMaterial({
    color: 0xffffff,
    transparent: true,
    opacity: 0.85
  });
  const particleMesh = new THREE.InstancedMesh(particleGeo, particleMat, particleCount);
  sceneRoot.add(particleMesh);

  const dummy = new THREE.Object3D();
  const particleData = [];
  const colorAmber = new THREE.Color(0xFFB547);
  const colorCyan = new THREE.Color(0x3DD6F5);
  const colorCritical = new THREE.Color(0xFF4D5E);

  for (let i = 0; i < particleCount; i++) {
    const angle = Math.random() * Math.PI * 2;
    const radius = 0.2 + Math.random() * 2.2;
    const y = -2.8 + Math.random() * 5.2;
    particleData.push({
      angle,
      radius,
      y,
      speed: 0.25 + Math.random() * 0.6,
      wobble: Math.random() * Math.PI * 2
    });
    particleMesh.setColorAt(i, i % 5 === 0 ? colorCyan : colorAmber);
  }
  if (particleMesh.instanceColor) particleMesh.instanceColor.needsUpdate = true;

  // ── 4. AI DETECTION 3D NETWORK GRAPH (MODULE 2) ───────────
  const graphGroup = new THREE.Group();
  graphGroup.position.set(1.85, -0.35, -3.5);
  graphGroup.visible = false;
  sceneRoot.add(graphGroup);

  const graphNodes = [];
  const nodeGeoNormal = new THREE.SphereGeometry(0.085, 14, 14);
  const nodeGeoAnomaly = new THREE.SphereGeometry(0.145, 16, 16);
  const normalNodeMat = new THREE.MeshBasicMaterial({ color: 0x3DD6F5, transparent: true, opacity: 0.42 });
  const anomalyNodeMat = new THREE.MeshBasicMaterial({ color: 0xFF4D5E });

  for (let i = 0; i < 22; i++) {
    const isAnomaly = i === 4 || i === 11 || i === 17;
    const mesh = new THREE.Mesh(isAnomaly ? nodeGeoAnomaly : nodeGeoNormal, isAnomaly ? anomalyNodeMat : normalNodeMat);
    const phi = Math.acos(1 - (2 * (i + 0.5)) / 22);
    const theta = Math.PI * (1 + Math.sqrt(5)) * i;
    const r = isAnomaly ? 1.05 : 1.35 + (i % 3) * 0.25;
    mesh.position.set(
      r * Math.sin(phi) * Math.cos(theta),
      r * Math.cos(phi) * 0.78,
      r * Math.sin(phi) * Math.sin(theta)
    );
    graphGroup.add(mesh);
    graphNodes.push({ mesh, isAnomaly, phase: i * 0.7 });
  }

  // Edges connecting network graph
  const edgePositions = [];
  for (let i = 0; i < graphNodes.length; i++) {
    for (let j = i + 1; j < graphNodes.length; j++) {
      if (graphNodes[i].mesh.position.distanceTo(graphNodes[j].mesh.position) < 1.65) {
        edgePositions.push(
          graphNodes[i].mesh.position.x, graphNodes[i].mesh.position.y, graphNodes[i].mesh.position.z,
          graphNodes[j].mesh.position.x, graphNodes[j].mesh.position.y, graphNodes[j].mesh.position.z
        );
      }
    }
  }
  const edgeGeo = new THREE.BufferGeometry();
  edgeGeo.setAttribute('position', new THREE.Float32BufferAttribute(edgePositions, 3));
  const edgeMat = new THREE.LineBasicMaterial({ color: 0x3DD6F5, transparent: true, opacity: 0.18 });
  graphGroup.add(new THREE.LineSegments(edgeGeo, edgeMat));

  // ── 5. RANKED RISK DEPTH LAYERS (MODULE 3) ────────────────
  const layersGroup = new THREE.Group();
  layersGroup.position.set(1.75, -0.35, -6.5);
  layersGroup.visible = false;
  sceneRoot.add(layersGroup);

  const layerColors = [0xFFB547, 0xFF8A3D, 0xF5C542, 0x4D9BFF];
  const layerMeshes = layerColors.map((col, idx) => {
    const plane = new THREE.Mesh(
      new THREE.PlaneGeometry(2.4 - idx * 0.15, 0.62),
      new THREE.MeshBasicMaterial({
        color: col,
        transparent: true,
        opacity: idx === 0 ? 0.3 : 0.08,
        side: THREE.DoubleSide
      })
    );
    plane.position.set(0, 0.85 - idx * 0.62, -idx * 0.65);
    const border = new THREE.LineSegments(
      new THREE.EdgesGeometry(new THREE.PlaneGeometry(2.4 - idx * 0.15, 0.62)),
      new THREE.LineBasicMaterial({ color: col, transparent: true, opacity: idx === 0 ? 0.95 : 0.28 })
    );
    plane.add(border);
    layersGroup.add(plane);
    return plane;
  });

  // ── STATE & ANIMATION LOOP ─────────────────────────────────
  const state = {
    lampOn: options.initialLampOn !== undefined ? options.initialLampOn : true,
    lampIntensity: 1,
    pullBounce: 0,
    pointerX: 0,
    pointerY: 0,
    // Scroll-driven narrative controls (0 -> 1 across chapters)
    stage: 'hero', // 'hero' | 'aggregation' | 'detection' | 'prioritization' | 'reporting' | 'cta'
    scrollProgress: 0,
    funnelMix: 0,
    graphMix: 0,
    layersMix: 0,
    flattenMix: 0
  };

  const onPointerMove = (e) => {
    state.pointerX = (e.clientX / window.innerWidth) * 2 - 1;
    state.pointerY = (e.clientY / window.innerHeight) * 2 - 1;
  };
  window.addEventListener('pointermove', onPointerMove, { passive: true });

  const onResize = () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(window.innerWidth, window.innerHeight, false);
  };
  window.addEventListener('resize', onResize);

  let animId = null;
  let clock = new THREE.Clock();
  let disposed = false;

  const animate = () => {
    if (disposed) return;
    animId = requestAnimationFrame(animate);
    if (document.hidden) return;

    const elapsed = clock.getElapsedTime();

    // Smooth lamp ignition / dim transition
    const targetLamp = state.lampOn ? 1.0 : 0.06;
    state.lampIntensity += (targetLamp - state.lampIntensity) * 0.08;

    amberLampLight.intensity = 2.4 * state.lampIntensity;
    beamMat.opacity = 0.22 * state.lampIntensity * (1 - state.flattenMix * 0.85);
    bulbMat.color.setHex(state.lampOn ? 0xFFB547 : 0x334155);

    // Pull cord micro-bounce
    state.pullBounce *= 0.88;
    pullCordGroup.position.y = -0.02 - state.pullBounce * 0.35;

    // Mouse parallax (gentle & restrained)
    sceneRoot.rotation.y += (state.pointerX * 0.075 - sceneRoot.rotation.y) * 0.05;
    sceneRoot.rotation.x += (-state.pointerY * 0.045 - sceneRoot.rotation.x) * 0.05;

    // Beam sweep in Hero, narrowing in Detection/Prioritization
    const heroSweep = Math.sin(elapsed * 0.65) * 0.16 * (1 - state.layersMix);
    beamGroup.rotation.z = heroSweep;
    const beamScaleXZ = 1 + state.funnelMix * 0.28 - state.layersMix * 0.42;
    beamGroup.scale.set(beamScaleXZ, 1, beamScaleXZ);

    // Rotate Globe & Pulse Threat Nodes
    globeGroup.rotation.y = elapsed * 0.14;
    globeWireMat.opacity = 0.26 * (1 - state.graphMix * 0.85) * (1 - state.flattenMix);
    globeGroup.visible = state.flattenMix < 0.96 && state.graphMix < 0.95;

    threatNodes.forEach(node => {
      const pulse = 0.85 + 0.45 * Math.sin(elapsed * 2.6 + node.phase);
      node.pulseRing.scale.setScalar(pulse);
      node.pulseRing.material.opacity = (0.75 - (pulse - 0.85) * 1.1) * (1 - state.graphMix);
    });

    // Update Instanced Particle Stream (Hero motes -> Aggregation Funnel)
    for (let i = 0; i < particleCount; i++) {
      const p = particleData[i];
      p.angle += p.speed * 0.016 * (1 + state.funnelMix * 1.8);
      p.y -= p.speed * 0.01 * (0.4 + state.funnelMix * 2.2);
      if (p.y < -2.6) p.y = 2.4;

      const funnelT = Math.max(0, Math.min(1, (2.4 - p.y) / 5.0));
      const baseR = state.funnelMix > 0.1
        ? p.radius * (1 - funnelT * 0.72)
        : p.radius * (0.45 + funnelT * 0.55);

      const x = 1.85 + Math.cos(p.angle) * baseR;
      const z = Math.sin(p.angle) * baseR * 0.7;
      dummy.position.set(x, p.y, z);
      const s = (0.7 + 0.4 * Math.sin(elapsed * 2 + p.wobble)) * (1 - state.flattenMix * 0.9);
      dummy.scale.set(s, s, s);
      dummy.rotation.y = p.angle;
      dummy.updateMatrix();
      particleMesh.setMatrixAt(i, dummy.matrix);

      if (state.funnelMix > 0.4 && funnelT > 0.65) {
        particleMesh.setColorAt(i, colorCyan);
      } else if (i % 11 === 0) {
        particleMesh.setColorAt(i, colorCritical);
      } else {
        particleMesh.setColorAt(i, i % 4 === 0 ? colorCyan : colorAmber);
      }
    }
    particleMesh.instanceMatrix.needsUpdate = true;
    if (particleMesh.instanceColor) particleMesh.instanceColor.needsUpdate = true;

    // Network Graph animation (Module 2)
    graphGroup.visible = state.graphMix > 0.05 && state.layersMix < 0.9;
    if (graphGroup.visible) {
      graphGroup.rotation.y = elapsed * 0.18;
      graphGroup.position.z = -3.5 + state.graphMix * 3.5;
      graphNodes.forEach(n => {
        if (n.isAnomaly) {
          const s = 1 + 0.35 * Math.sin(elapsed * 4.2 + n.phase);
          n.mesh.scale.setScalar(s);
        }
      });
    }

    // Ranked Risk Depth Layers (Module 3)
    layersGroup.visible = state.layersMix > 0.05 && state.flattenMix < 0.9;
    if (layersGroup.visible) {
      layersGroup.position.z = -6.5 + state.layersMix * 6.5;
      layerMeshes.forEach((plane, idx) => {
        plane.rotation.y = Math.sin(elapsed * 0.5 + idx * 0.4) * 0.06;
      });
    }

    renderer.render(scene, camera);
  };

  animate();

  return {
    setLampOn(on, withBounce = false) {
      state.lampOn = on;
      if (withBounce) state.pullBounce = 1.0;
    },
    setScrollProgress({ progress = 0, funnelMix = 0, graphMix = 0, layersMix = 0, flattenMix = 0, lampOn }) {
      state.scrollProgress = progress;
      state.funnelMix = funnelMix;
      state.graphMix = graphMix;
      state.layersMix = layersMix;
      state.flattenMix = flattenMix;
      if (lampOn !== undefined) state.lampOn = lampOn;

      // Smooth continuous camera path along Z & Y
      camera.position.y = 0.4 - progress * 0.45;
      camera.position.z = 9.2 - graphMix * 2.2 + flattenMix * 1.4;
      camera.lookAt(0.55 - flattenMix * 0.55, -0.15, 0);
    },
    dispose() {
      disposed = true;
      if (animId) cancelAnimationFrame(animId);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('resize', onResize);
      renderer.clear();
      renderer.dispose();
    }
  };
}
