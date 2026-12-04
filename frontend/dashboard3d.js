/* ============================================================
   SentinelAI — Lazy-Loaded 3D Visualizations
   Strictly limited to: (1) Threat Map Globe, (2) Correlation Graph
   Caps devicePixelRatio at 2 · Pauses when hidden · Clean dispose
   ============================================================ */

function loadThree() {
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
    const c = document.createElement('canvas');
    return !!(window.WebGLRenderingContext && (c.getContext('webgl') || c.getContext('experimental-webgl')));
  } catch (e) {
    return false;
  }
}

const SEV_HEX = {
  critical: 0xFF4D5E,
  high: 0xFF8A3D,
  medium: 0xF5C542,
  low: 0x4D9BFF
};

function latLonToVec3(THREE, lat, lon, radius) {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lon + 180) * (Math.PI / 180);
  return new THREE.Vector3(
    -radius * Math.sin(phi) * Math.cos(theta),
    radius * Math.cos(phi),
    radius * Math.sin(phi) * Math.sin(theta)
  );
}

/* ── 1. 3D THREAT MAP GLOBE ───────────────────────────────── */
export async function createThreatGlobe(canvas, arcs = []) {
  if (!canvas || !isWebGLAvailable()) return null;
  const THREE = await loadThree();
  if (!THREE) return null;

  const width = canvas.parentElement?.clientWidth || 720;
  const height = canvas.parentElement?.clientHeight || 420;

  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(width, height, false);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 50);
  camera.position.set(0, 0.4, 5.2);

  const group = new THREE.Group();
  scene.add(group);

  const radius = 1.65;
  group.add(new THREE.Mesh(
    new THREE.SphereGeometry(radius * 0.985, 32, 32),
    new THREE.MeshBasicMaterial({ color: 0x070B14 })
  ));
  group.add(new THREE.Mesh(
    new THREE.IcosahedronGeometry(radius, 3),
    new THREE.MeshBasicMaterial({ color: 0x3DD6F5, wireframe: true, transparent: true, opacity: 0.25 })
  ));

  // Render colored severity arcs
  arcs.forEach((arc) => {
    const start = latLonToVec3(THREE, arc.from_lat, arc.from_lon, radius);
    const end = latLonToVec3(THREE, arc.to_lat, arc.to_lon, radius);
    const mid = start.clone().add(end).multiplyScalar(0.5).normalize().multiplyScalar(radius * 1.38);

    const curve = new THREE.QuadraticBezierCurve3(start, mid, end);
    const pts = curve.getPoints(32);
    const geo = new THREE.BufferGeometry().setFromPoints(pts);
    const colorHex = SEV_HEX[(arc.severity || 'low').toLowerCase()] || 0x4D9BFF;
    const line = new THREE.Line(geo, new THREE.LineBasicMaterial({ color: colorHex, transparent: true, opacity: 0.9 }));
    group.add(line);

    const dotGeo = new THREE.SphereGeometry(0.055, 10, 10);
    const dotMat = new THREE.MeshBasicMaterial({ color: colorHex });
    const srcDot = new THREE.Mesh(dotGeo, dotMat);
    srcDot.position.copy(start);
    group.add(srcDot);

    const dstDot = new THREE.Mesh(new THREE.SphereGeometry(0.05, 10, 10), new THREE.MeshBasicMaterial({ color: 0xFFB547 }));
    dstDot.position.copy(end);
    group.add(dstDot);
  });

  let pointerX = 0;
  const onPointerMove = (e) => {
    pointerX = (e.clientX / window.innerWidth) * 2 - 1;
  };
  window.addEventListener('pointermove', onPointerMove, { passive: true });

  const onResize = () => {
    if (!canvas.parentElement) return;
    const w = canvas.parentElement.clientWidth || 720;
    const h = canvas.parentElement.clientHeight || 420;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(w, h, false);
  };
  window.addEventListener('resize', onResize);

  let disposed = false;
  let rafId = null;
  const clock = new THREE.Clock();

  const animate = () => {
    if (disposed) return;
    rafId = requestAnimationFrame(animate);
    if (document.hidden) return;
    const t = clock.getElapsedTime();
    group.rotation.y = t * 0.16 + pointerX * 0.35;
    renderer.render(scene, camera);
  };
  animate();

  return {
    dispose() {
      disposed = true;
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('resize', onResize);
      renderer.clear();
      renderer.dispose();
    }
  };
}

/* ── 2. 3D CORRELATION SCENARIO GRAPH ─────────────────────── */
export async function createCorrelationGraph3D(canvas, graphData) {
  if (!canvas || !graphData || !isWebGLAvailable()) return null;
  const THREE = await loadThree();
  if (!THREE) return null;

  const width = canvas.parentElement?.clientWidth || 640;
  const height = canvas.parentElement?.clientHeight || 320;

  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(width, height, false);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 40);
  camera.position.set(0, 0.5, 5.0);

  const group = new THREE.Group();
  scene.add(group);

  const nodes = graphData.nodes || [];
  const edges = graphData.edges || [];
  const posMap = {};

  nodes.forEach((n, idx) => {
    const angle = (idx / Math.max(1, nodes.length)) * Math.PI * 2;
    const r = 1.55;
    const pos = new THREE.Vector3(Math.cos(angle) * r, Math.sin(angle * 2) * 0.55, Math.sin(angle) * r);
    posMap[n.id] = pos;

    const col = SEV_HEX[(n.risk || 'low').toLowerCase()] || 0x3DD6F5;
    const sphere = new THREE.Mesh(
      new THREE.SphereGeometry(n.risk === 'critical' ? 0.18 : 0.13, 16, 16),
      new THREE.MeshBasicMaterial({ color: col })
    );
    sphere.position.copy(pos);
    group.add(sphere);

    const ring = new THREE.Mesh(
      new THREE.RingGeometry(0.22, 0.25, 24),
      new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: 0.45, side: THREE.DoubleSide })
    );
    ring.position.copy(pos);
    group.add(ring);
  });

  const edgePoints = [];
  edges.forEach((ed) => {
    if (posMap[ed.source] && posMap[ed.target]) {
      edgePoints.push(posMap[ed.source], posMap[ed.target]);
    }
  });
  if (edgePoints.length > 0) {
    const lineGeo = new THREE.BufferGeometry().setFromPoints(edgePoints);
    group.add(new THREE.LineSegments(lineGeo, new THREE.LineBasicMaterial({ color: 0x3DD6F5, transparent: true, opacity: 0.5 })));
  }

  let disposed = false;
  let rafId = null;
  const clock = new THREE.Clock();

  const animate = () => {
    if (disposed) return;
    rafId = requestAnimationFrame(animate);
    if (document.hidden) return;
    group.rotation.y = clock.getElapsedTime() * 0.22;
    renderer.render(scene, camera);
  };
  animate();

  return {
    dispose() {
      disposed = true;
      if (rafId) cancelAnimationFrame(rafId);
      renderer.clear();
      renderer.dispose();
    }
  };
}
