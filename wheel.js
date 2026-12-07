/* Roda 3D com materiais PBR, reflexos de estúdio e freio. Desligue com LOJA.roda3d = false */
(function () {
  const cv = document.getElementById("wheel");
  if (!cv) return;
  if (!window.THREE || !LOJA.roda3d) { cv.remove(); return; }
  let r;
  try { r = new THREE.WebGLRenderer({ canvas: cv, antialias: true, alpha: true }); } catch (e) { cv.remove(); return; }
  r.setPixelRatio(Math.min(devicePixelRatio, 2));
  r.outputEncoding = THREE.sRGBEncoding; r.toneMapping = THREE.ACESFilmicToneMapping; r.toneMappingExposure = 1.15;
  const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(32, 1, .1, 60);

  /* estúdio: softboxes viram o reflexo nos metais */
  const env = new THREE.Scene();
  env.add(new THREE.Mesh(new THREE.SphereGeometry(30, 32, 16), new THREE.MeshBasicMaterial({ color: 0x05080d, side: THREE.BackSide })));
  const box = (w, h, x, y, z, c, i) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(i), side: THREE.DoubleSide })); m.position.set(x, y, z); m.lookAt(0, 0, 0); env.add(m); };
  box(14, 7, 6, 10, 8, 0xffffff, 7); box(3, 16, -12, 0, 5, 0x19f0ff, 6); box(16, 2, 0, -10, 8, 0xffb547, 3); box(10, 10, 0, 4, -14, 0xffffff, 2); box(2, 14, 12, 0, 2, 0xffffff, 3);
  const pm = new THREE.PMREMGenerator(r); scene.environment = pm.fromScene(env, .02).texture; pm.dispose();

  const rubber = new THREE.MeshStandardMaterial({ color: 0x0c0d0f, roughness: .88, metalness: 0 });
  const alloy = new THREE.MeshPhysicalMaterial({ color: 0x2a2f36, metalness: 1, roughness: .28, clearcoat: 1, clearcoatRoughness: .08 });
  const chrome = new THREE.MeshStandardMaterial({ color: 0xe8edf2, metalness: 1, roughness: .08 });
  const steel = new THREE.MeshStandardMaterial({ color: 0x8c949d, metalness: 1, roughness: .42 });
  const neon = new THREE.MeshBasicMaterial({ color: 0x19f0ff });
  const paint = new THREE.MeshPhysicalMaterial({ color: 0x0fd6e6, metalness: .3, roughness: .3, clearcoat: 1 });
  const g = new THREE.Group(), wheel = new THREE.Group(); scene.add(g); g.add(wheel);

  /* pneu: perfil real (talão, flanco, ombro, banda com sulcos) */
  const P = [[1.0,-.27],[1.05,-.31],[1.2,-.335],[1.38,-.31],[1.48,-.26],[1.525,-.2],[1.54,-.17],[1.54,-.11],[1.5,-.1],[1.5,-.08],[1.54,-.07],[1.54,.07],[1.5,.08],[1.5,.1],[1.54,.11],[1.54,.17],[1.525,.2],[1.48,.26],[1.38,.31],[1.2,.335],[1.05,.31],[1.0,.27],[.99,.2],[.99,-.2],[1.0,-.27]];
  const tireG = new THREE.LatheGeometry(P.map(p => new THREE.Vector2(p[0], p[1])), 160); tireG.rotateX(Math.PI / 2);
  wheel.add(new THREE.Mesh(tireG, rubber));
  /* barril */
  const B = [[1.03,.29],[1.04,.25],[1.0,.21],[.92,.15],[.88,0],[.92,-.15],[1.0,-.21],[1.04,-.25],[1.03,-.29]];
  const barG = new THREE.LatheGeometry(B.map(p => new THREE.Vector2(p[0], p[1])), 96); barG.rotateX(Math.PI / 2);
  wheel.add(new THREE.Mesh(barG, new THREE.MeshPhysicalMaterial({ color: 0x2a2f36, metalness: 1, roughness: .3, clearcoat: 1, side: THREE.DoubleSide })));
  const lip = new THREE.Mesh(new THREE.TorusGeometry(1.03, .022, 16, 128), chrome); lip.position.z = .285; wheel.add(lip);
  /* raios: 5 braços duplos, chanfrados */
  const blade = a => { const s = new THREE.Shape(); s.moveTo(-.045, .2); s.lineTo(.045, .2); s.lineTo(.085, .86); s.quadraticCurveTo(0, .93, -.085, .86); s.closePath();
    const m = new THREE.Mesh(new THREE.ExtrudeGeometry(s, { depth: .07, bevelEnabled: true, bevelThickness: .02, bevelSize: .018, bevelSegments: 4 }), alloy); m.rotation.z = a; m.position.z = .06; return m; };
  for (let i = 0; i < 5; i++) { const a = i / 5 * Math.PI * 2; wheel.add(blade(a + .2), blade(a - .2)); }
  /* cubo, aro neon e parafusos */
  const cap = new THREE.Mesh(new THREE.CylinderGeometry(.21, .24, .14, 48), alloy); cap.rotation.x = Math.PI / 2; cap.position.z = .15; wheel.add(cap);
  const ring = new THREE.Mesh(new THREE.TorusGeometry(.165, .012, 12, 64), neon); ring.position.z = .225; wheel.add(ring);
  for (let i = 0; i < 5; i++) { const a = i / 5 * Math.PI * 2, n = new THREE.Mesh(new THREE.CylinderGeometry(.032, .032, .05, 6), chrome); n.rotation.x = Math.PI / 2; n.position.set(Math.cos(a) * .115, Math.sin(a) * .115, .22); wheel.add(n); }
  /* disco ventilado furado */
  const ds = new THREE.Shape(); ds.absarc(0, 0, .8, 0, Math.PI * 2); const hole = new THREE.Path(); hole.absarc(0, 0, .36, 0, Math.PI * 2, true); ds.holes.push(hole);
  for (let i = 0; i < 24; i++) { const a = i / 24 * Math.PI * 2, h = new THREE.Path(); h.absarc(Math.cos(a) * .6, Math.sin(a) * .6, .028, 0, Math.PI * 2, true); ds.holes.push(h); }
  const disc = new THREE.Mesh(new THREE.ExtrudeGeometry(ds, { depth: .06, bevelEnabled: false, curveSegments: 48 }), steel); disc.position.z = -.12; wheel.add(disc);
  /* pinça (não gira com a roda) */
  const cs = new THREE.Shape(), a0 = .35, a1 = 1.15; cs.absarc(0, 0, .86, a0, a1, false); cs.absarc(0, 0, .5, a1, a0, true); cs.closePath();
  const cal = new THREE.Mesh(new THREE.ExtrudeGeometry(cs, { depth: .26, bevelEnabled: true, bevelSize: .03, bevelThickness: .03, bevelSegments: 4, curveSegments: 24 }), paint); cal.position.z = -.25; g.add(cal);

  scene.add(new THREE.HemisphereLight(0xaad8ff, 0x101820, .35));
  const key = new THREE.DirectionalLight(0xffffff, 1.4); key.position.set(3, 5, 6); scene.add(key);
  const rim = new THREE.PointLight(0x19f0ff, 4, 16); rim.position.set(-4, -1, 3); scene.add(rim);

  let tx = -.35, ty = .7, vx = 0, drag = false, px = 0, py = 0, spin = 0, sc = 0, t0 = performance.now();
  function size() { const b = cv.getBoundingClientRect(); r.setSize(b.width, b.height, false); cam.aspect = b.width / b.height; cam.position.set(0, 0, cam.aspect < .8 ? 9.4 : 7); cam.updateProjectionMatrix(); }
  addEventListener("resize", size); size();
  cv.addEventListener("pointerdown", e => { drag = true; px = e.clientX; py = e.clientY; cv.setPointerCapture(e.pointerId); });
  cv.addEventListener("pointermove", e => { if (!drag) return; vx = (e.clientX - px) * .01; ty += vx; tx = Math.max(-1, Math.min(.5, tx + (e.clientY - py) * .006)); px = e.clientX; py = e.clientY; });
  ["pointerup", "pointercancel"].forEach(n => cv.addEventListener(n, () => drag = false));
  addEventListener("scroll", () => sc = scrollY, { passive: true });
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let on = true; new IntersectionObserver(e => on = e[0].isIntersecting).observe(cv);
  (function loop(now) {
    requestAnimationFrame(loop); if (!on) return;
    const ease = Math.min(1, (now - t0) / 2200), boost = (1 - ease) ** 3 * 0.5;
    if (!drag) { vx *= .95; ty += reduce ? 0 : vx + .003; }
    spin += reduce ? 0 : .01 + boost + Math.abs(vx) * .5;
    g.rotation.y += (ty - g.rotation.y) * .08; g.rotation.x += ((tx + sc * .0004) - g.rotation.x) * .08;
    wheel.rotation.z = -spin; rim.intensity = 4 + Math.sin(now / 600); r.render(scene, cam);
  })(0);
})();
