// ============================================================================
// 🏎️ PARIS RACING 3D — LIVE GAME ENGINE (wired directly into index.html!)
// Edit this file, save (Cmd+S), and refresh http://localhost:8095/index.html!
// ============================================================================
window.addEventListener('error', (ev) => {
  try {
    let b = document.getElementById('parisErrBox');
    if (!b && document.body) {
      b = document.createElement('div');
      b.id = 'parisErrBox';
      b.style.cssText = 'position:fixed;top:12px;left:12px;right:12px;z-index:999999;background:#7f1d1d;color:#fef2f2;border:2px solid #fca5a5;border-radius:12px;padding:10px 14px;font:900 12px monospace;';
      document.body.appendChild(b);
    }
    if (b) b.textContent = 'JS ERROR: ' + (ev.message || '') + ' @ line ' + (ev.lineno || '?');
  } catch (e) {}
});

// =========================================================================
// FORZA HORIZON 6 — FREE-ROAM 3D JAPAN OPEN WORLD (360° DRIVING, DRIFT, 5 CARS!)
// =========================================================================
const car3DContainer = document.getElementById('car3DContainer');
const FH6_CARS = [
  { name: 'Ferrari F40 GT',   col: '#e50000', stripe: '#0f172a', maxKmh: 324, accel: 2.15, style: 13, gears: 5, plate: 'F40-GT-LM', price: 300 },
  { name: 'F40 Competizione', col: '#cbd5e1', stripe: '#0f172a', maxKmh: 367, accel: 2.42, style: 14, gears: 5, plate: 'F40-COMP',  price: 550 },
  { name: 'Ferrari SF-24 F1', col: '#dc2626', stripe: '#facc15', maxKmh: 365, accel: 2.45, style: 12, gears: 5, plate: 'F1-SF24',   price: 650 },
  { name: 'Tesla Cybertruck', col: '#cbd5e1', stripe: '#0f172a', maxKmh: 215, accel: 1.85, style: 11, gears: 5, plate: 'CYBR-TRK',  price: 180 },
  { name: 'AMG G63 G-Wagon',  col: '#111827', stripe: '#e2e8f0', maxKmh: 240, accel: 1.55, style: 10, gears: 5, plate: 'AMG-G63-P', price: 220 },
  { name: 'Jesko Absolut',    col: '#475569', stripe: '#f97316', maxKmh: 500, accel: 2.35, style: 5,  gears: 5, plate: 'KG-500-AB', price: 1000 },
  { name: 'Lambo Revuelto',   col: '#ea580c', stripe: '#0f172a', maxKmh: 350, accel: 2.08, style: 6,  gears: 5, plate: 'LB-V12-RV', price: 480 },
  { name: 'Ford GT 2022',     col: '#0369a1', stripe: '#f8fafc', maxKmh: 347, accel: 1.98, style: 7,  gears: 5, plate: 'FD-GT-LM',  price: 380 },
  { name: 'Pagani Huayra R',  col: '#1e293b', stripe: '#eab308', maxKmh: 350, accel: 2.05, style: 8,  gears: 5, plate: 'PG-V12-R',  price: 520 },
  { name: 'McLaren P1',       col: '#facc15', stripe: '#0f172a', maxKmh: 349, accel: 2.04, style: 9,  gears: 5, plate: 'MC-P1-HY',  price: 440 },
  { name: 'Ferrari 488',      col: '#d90429', stripe: '#f8fafc', maxKmh: 335, accel: 1.82, style: 0,  gears: 5, plate: 'F-488-GT',  price: 280 },
  { name: 'Nissan GT-R',      col: '#0284c7', stripe: '#e0f2fe', maxKmh: 315, accel: 1.68, style: 1,  gears: 5, plate: 'GT-R35-75', price: 140 },
  { name: 'Huracan EVO',      col: '#eab308', stripe: '#1e293b', maxKmh: 340, accel: 1.86, style: 2,  gears: 5, plate: 'LB-610-FR', price: 320 },
  { name: 'Porsche GT3',      col: '#f8fafc', stripe: '#dc2626', maxKmh: 320, accel: 1.74, style: 3,  gears: 5, plate: 'GT3-911-P', price: 180 },
  { name: 'GR Supra',         col: '#1e293b', stripe: '#f97316', maxKmh: 305, accel: 1.62, style: 4,  gears: 5, plate: 'GR-90-PAR', price: 60 },
  { name: 'Bugatti Chiron',   col: '#1d4ed8', stripe: '#0f172a', maxKmh: 420, accel: 2.15, style: 2,  gears: 5, plate: 'BG-1500-F', price: 800 },
  { name: 'McLaren 720S',     col: '#f97316', stripe: '#0f172a', maxKmh: 345, accel: 1.90, style: 0,  gears: 5, plate: 'MC-720-75', price: 360 },
  { name: 'Aston Martin DBS', col: '#065f46', stripe: '#fde047', maxKmh: 335, accel: 1.78, style: 4,  gears: 5, plate: 'AM-715-FR', price: 260 },
  { name: 'BMW M4 Comp',      col: '#0f766e', stripe: '#ef4444', maxKmh: 310, accel: 1.66, style: 1,  gears: 5, plate: 'BM-M4-75',  price: 100 },
  { name: 'AMG GT R',         col: '#16a34a', stripe: '#0f172a', maxKmh: 325, accel: 1.76, style: 3,  gears: 5, plate: 'AM-GTR-75', price: 200 },
  { name: 'Audi R8 V10',      col: '#64748b', stripe: '#dc2626', maxKmh: 330, accel: 1.80, style: 2,  gears: 5, plate: 'AU-R8-75',  price: 220 },
  { name: 'Corvette Z06',     col: '#b91c1c', stripe: '#f8fafc', maxKmh: 320, accel: 1.75, style: 4,  gears: 5, plate: 'CV-Z06-75', price: 150 }
];
function getOwnedCarsList() {
  let list = [];
  try {
    const raw = JSON.parse(localStorage.getItem('parisOwnedCars_v2') || '[]');
    if (Array.isArray(raw)) list = raw;
  } catch (e) {}
  return list;
}
function playerHasAnyCar() {
  return getOwnedCarsList().length > 0;
}
function isParisCarOwned(car) {
  if (!car) return false;
  return getOwnedCarsList().includes(car.name);
}
function buyOrSelectParisCar(idx) {
  const car = FH6_CARS[idx];
  if (!car) return { ok: false, msg: '' };
  const deliverFromStoreIfInside = () => {
    const insideStore = c3.carStorePos && c3.onFoot && Math.hypot(c3.wx - c3.carStorePos.x, c3.wz - c3.carStorePos.z) < 13.5;
    const insideAnyBldg = c3.onFoot && Array.isArray(c3.walkInBuildings) && c3.walkInBuildings.some(b =>
      c3.wx > b.minX - 0.5 && c3.wx < b.maxX + 0.5 && c3.wz > b.minZ - 0.5 && c3.wz < b.maxZ + 0.5
    );
    if (insideStore) {
      c3.px = -22; c3.pz = 109.5; c3.heading = -Math.PI / 2;
      c3.wx = -22; c3.wz = 109.5;
    } else if (insideAnyBldg) {
      c3.px = 0; c3.pz = 104; c3.heading = 0;
      c3.wx = 0; c3.wz = 104;
    }
  };
  if (isParisCarOwned(car)) {
    c3.carIdx = idx;
    rebuildPlayerFH6Car();
    deliverFromStoreIfInside();
    if (c3.playerCar) c3.playerCar.visible = true;
    c3.onFoot = false;
    if (c3.walkerGrp) c3.walkerGrp.visible = false;
    const btnEx = document.getElementById('btnCar3DExit');
    if (btnEx) btnEx.textContent = 'Exit Car (X)';
    if (typeof playSFX === 'function') playSFX('eat');
    return { ok: true, msg: '🚗 Now driving ' + car.name + '!' };
  }
  const price = car.price || 0;
  if (carCoins < price) {
    if (typeof playSFX === 'function') playSFX('gameover');
    return { ok: false, msg: '🔒 Need $' + (price - carCoins) + ' more for ' + car.name + '! Work at Café ($60) or Courier ($85)!' };
  }
  const hadNone = !playerHasAnyCar();
  carCoins -= price;
  try { localStorage.setItem('snakeHubCarCoins_v1', String(carCoins)); } catch (e) {}
  const owned = getOwnedCarsList();
  if (!owned.includes(car.name)) owned.push(car.name);
  try { localStorage.setItem('parisOwnedCars_v2', JSON.stringify(owned)); } catch (e) {}
  c3.carIdx = idx;
  rebuildPlayerFH6Car();
  if (hadNone) {
    c3.px = c3.wx; c3.pz = c3.wz; c3.heading = c3.wyaw || 0;
  }
  deliverFromStoreIfInside();
  if (c3.playerCar) c3.playerCar.visible = true;
  c3.onFoot = false;
  if (c3.walkerGrp) c3.walkerGrp.visible = false;
  const btnEx = document.getElementById('btnCar3DExit');
  if (btnEx) btnEx.textContent = 'Exit Car (X)';
  if (typeof updateMiniGameHUD === 'function') updateMiniGameHUD();
  if (typeof playSFX === 'function') playSFX('powerup');
  if (typeof addFH6Skill === 'function') addFH6Skill('🎉 BOUGHT ' + car.name.toUpperCase() + '!', 150);
  return { ok: true, msg: '🎉 Bought ' + car.name + ' for $' + price + '! Delivered outside on the boulevard!' };
}
const FH6_SKIES = [
  { label: 'Paris Day',     bg: '#60a5fa', fog: '#dbeafe', sunCol: '#fffbeb', hemiTop: '#ffffff', hemiBot: '#94a3b8', sunInt: 1.40, rain: false },
  { label: 'Seine Sunset',  bg: '#1e3a5f', fog: '#fb923c', sunCol: '#fde68a', hemiTop: '#fed7aa', hemiBot: '#334155', sunInt: 1.25, rain: false },
  { label: 'Paris Rain',    bg: '#334155', fog: '#64748b', sunCol: '#cbd5e1', hemiTop: '#94a3b8', hemiBot: '#1e293b', sunInt: 0.85, rain: true },
  { label: 'Paris Night',   bg: '#020617', fog: '#0f172a', sunCol: '#fcd34d', hemiTop: '#1e293b', hemiBot: '#020617', sunInt: 0.62, rain: false }
];

let c3 = {
  inited: false, scene: null, camera: null, renderer: null,
  hemiLight: null, sunLight: null,
  playerCar: null, wheels: [], brakeLightMat: null, steeringWheel: null,
  traffic: [], coins: [], smoke: [], skidMarks: [], colliders: [], trafficLights: [], skyDome: null, blinkerL: null, blinkerR: null, headlightMat: null, headlightBeams: [], blinkSignal: 0, engineOn: true, onFoot: false, walkerGrp: null, walkerParts: null, wx: 0, wy: 0, wz: 110, wvy: 0, wyaw: 0, wWalkPhase: 0, blinkStartHeading: 0, blinkTurned: false, rewindBuf: [], speedTraps: [], rainGroup: null, roadMatRef: null, turnMatRef: null, trapBannerTimer: 0, trapTitle: '', trapSub: '',
  px: 0, pz: 110, heading: 0, kmh: 0, steerAng: 0, driftSlip: 0,
  camX: 0, camY: 3.2, camZ: 118, camYaw: 0, pitchAng: 0,
  rpm: 900, gear: 1, dist: 0, frame: 0,
  carIdx: 0, skyIdx: 0, camMode: 0,
  carHealth: 100, carBroken: false, crashCooldown: 0, crashShake: 0, debris: [],
  mechPos: { x: 22, z: 99 }, mechFixing: 0, mechPadMesh: null, mechNpc: null,
  towState: 'idle', towTimer: 0, towTruck: null, towCarLiftY: 0, towStartPos: null,
  activeJob: null, jobTarget: null, jobBeacon: null, mechPaidForFix: false,
  skillScore: 0, skillMult: 1, skillLabel: '', skillTimer: 0,
  engOsc: null, engGain: null
};

function getMechanicRepairCost() {
  return 0;
}

function updateCarHealthHUD() {
  const bar = document.getElementById('car3DHealthBar');
  const txt = document.getElementById('car3DHealthText');
  const ban = document.getElementById('car3DBrokenBanner');
  const msg = document.getElementById('car3DBrokenMsg');
  const repBtn = document.getElementById('btnCar3DRepair');
  const hp = Math.max(0, Math.min(100, Math.round(c3.carHealth)));
  const cost = getMechanicRepairCost();
  if (bar) {
    bar.style.width = hp + '%';
    bar.className = hp > 60 ? 'h-full bg-emerald-400 transition-all duration-150'
      : (hp > 30 ? 'h-full bg-amber-400 transition-all duration-150' : 'h-full bg-rose-500 transition-all duration-150');
  }
  if (txt) {
    txt.textContent = c3.carBroken ? ('BROKEN ($' + cost + ')') : ('HP ' + hp + '%');
    txt.className = hp > 60 ? 'text-[8px] font-black uppercase tracking-wider text-emerald-300'
      : (hp > 30 ? 'text-[8px] font-black uppercase tracking-wider text-amber-300' : 'text-[8px] font-black uppercase tracking-wider text-rose-400');
  }
  if (repBtn) {
    repBtn.textContent = carCoins >= cost
      ? ('📞 Pay Mechanic ($' + cost + ')')
      : ('🔒 Need $' + cost + ' (You have $' + carCoins + ')');
    repBtn.className = carCoins >= cost
      ? 'px-4 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 active:scale-95 text-slate-950 font-black text-xs uppercase tracking-wider shadow-lg cursor-pointer'
      : 'px-4 py-2 rounded-xl bg-slate-700 text-slate-300 font-black text-xs uppercase tracking-wider shadow-lg cursor-pointer';
  }
  if (msg) {
    msg.innerHTML = carCoins >= cost
      ? ('Your car is broken! Pay the <span class="text-amber-300 font-black">Paris Mechanic ($' + cost + ')</span> to tow &amp; fix it. (Cash: $' + carCoins + ')')
      : ('You need <span class="text-amber-300 font-black">$' + cost + '</span> to pay the Mechanic (you have <span class="text-rose-300 font-black">$' + carCoins + '</span>). Click <span class="text-emerald-300 font-black">💼 Work a Job</span> to earn money on foot!');
  }
  if (ban) ban.classList.toggle('hidden', !c3.carBroken || c3.towState !== 'idle' || c3.mechFixing > 0 || c3.onFoot);
}

function clearTowTruck() {
  if (c3.towTruck && c3.scene) c3.scene.remove(c3.towTruck.grp);
  c3.towTruck = null;
  c3.towState = 'idle';
  c3.towTimer = 0;
  c3.towCarLiftY = 0;
}

function build3DTowTruck() {
  const grp = new THREE.Group();
  const yellowMat = new THREE.MeshStandardMaterial({ color: '#f59e0b', metalness: 0.35, roughness: 0.28 });
  const darkMat = new THREE.MeshStandardMaterial({ color: '#18181b', roughness: 0.72 });
  const steelMat = new THREE.MeshStandardMaterial({ color: '#94a3b8', metalness: 0.8, roughness: 0.25 });
  const glassMat = new THREE.MeshStandardMaterial({ color: '#0f172a', metalness: 0.8, roughness: 0.12, transparent: true, opacity: 0.65 });
  const hlMat = new THREE.MeshBasicMaterial({ color: '#fef9c3' });
  const tailMat = new THREE.MeshBasicMaterial({ color: '#ef4444' });
  const beaconL = new THREE.MeshBasicMaterial({ color: '#f59e0b' });
  const beaconR = new THREE.MeshBasicMaterial({ color: '#78350f' });

  // Heavy Truck Chassis Frame
  const frame = new THREE.Mesh(new THREE.BoxGeometry(2.35, 0.35, 8.2), darkMat);
  frame.position.set(0, 0.56, 0.4); frame.castShadow = true; grp.add(frame);

  // Yellow Tow Truck Cab (front -Z)
  const cab = new THREE.Mesh(new THREE.BoxGeometry(2.36, 1.85, 2.35), yellowMat);
  cab.position.set(0, 1.62, -2.55); cab.castShadow = true; grp.add(cab);
  const nose = new THREE.Mesh(new THREE.BoxGeometry(2.28, 1.05, 0.95), yellowMat);
  nose.position.set(0, 1.22, -4.05); nose.castShadow = true; grp.add(nose);
  const grille = new THREE.Mesh(new THREE.BoxGeometry(1.45, 0.58, 0.08), steelMat);
  grille.position.set(0, 1.18, -4.53); grp.add(grille);
  const ws = new THREE.Mesh(new THREE.BoxGeometry(2.12, 0.78, 0.08), glassMat);
  ws.position.set(0, 1.98, -3.73); grp.add(ws);
  [-0.86, 0.86].forEach(hx => {
    const hl = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.20, 0.08), hlMat);
    hl.position.set(hx, 1.08, -4.54); grp.add(hl);
  });

  // Flashing Amber Rescue Lightbar on Cab Roof!
  const barBase = new THREE.Mesh(new THREE.BoxGeometry(1.42, 0.10, 0.30), darkMat);
  barBase.position.set(0, 2.60, -2.55); grp.add(barBase);
  const bL = new THREE.Mesh(new THREE.BoxGeometry(0.54, 0.18, 0.24), beaconL);
  bL.position.set(-0.36, 2.70, -2.55); grp.add(bL);
  const bR = new THREE.Mesh(new THREE.BoxGeometry(0.54, 0.18, 0.24), beaconR);
  bR.position.set(0.36, 2.70, -2.55); grp.add(bR);

  // Long Steel Flatbed Deck & Rear Loading Ramp (car rides right on top at y ≈ 0.92, z ≈ +1.6!)
  const bed = new THREE.Mesh(new THREE.BoxGeometry(2.58, 0.22, 5.55), steelMat);
  bed.position.set(0, 0.82, 1.65); bed.castShadow = true; bed.receiveShadow = true; grp.add(bed);
  [-1.24, 1.24].forEach(rx => {
    const rail = new THREE.Mesh(new THREE.BoxGeometry(0.10, 0.16, 5.55), yellowMat);
    rail.position.set(rx, 0.98, 1.65); grp.add(rail);
  });
  // Headache Rack / Winch Tower behind cab
  const rack = new THREE.Mesh(new THREE.BoxGeometry(2.38, 1.55, 0.16), darkMat);
  rack.position.set(0, 1.62, -1.18); grp.add(rack);
  // Rear Tailgate Lights
  [-0.95, 0.95].forEach(tx => {
    const tl = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.14, 0.08), tailMat);
    tl.position.set(tx, 0.72, 4.45); grp.add(tl);
  });

  // 6 Rugged Tow Truck Wheels
  const wheels = [];
  [[-1.22, 0.48, -3.15], [1.22, 0.48, -3.15], [-1.22, 0.48, 1.35], [1.22, 0.48, 1.35], [-1.22, 0.48, 2.55], [1.22, 0.48, 2.55]].forEach(([wx, wy, wz]) => {
    const w = new THREE.Mesh(new THREE.CylinderGeometry(0.48, 0.48, 0.36, 18), darkMat);
    w.rotation.z = Math.PI / 2; w.position.set(wx, wy, wz); w.castShadow = true;
    const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 0.38, 12), steelMat);
    hub.rotation.z = Math.PI / 2; hub.position.set(wx, wy, wz);
    grp.add(w, hub);
    wheels.push(w);
  });
  return { grp, beaconL, beaconR, wheels };
}

function repairPlayerCar(silent) {
  clearTowTruck();
  c3.carHealth = 100;
  c3.carBroken = false;
  c3.mechPaidForFix = false;
  c3.crashCooldown = 0;
  c3.crashShake = 0;
  c3.mechFixing = 0;
  if (c3.playerCar) c3.playerCar.scale.set(1, 1, 1);
  updateCarHealthHUD();
  if (!silent && typeof playSFX === 'function') playSFX('eat');
}

function truckHitsSolid(tx, tz, yaw) {
  if (tx < -153 || tx > 177 || tz < -177 || tz > 177) return true;
  const sH = Math.sin(yaw), cH = Math.cos(yaw);
  const hw = 1.30, hl = 4.35;
  const trExtX = Math.abs(cH) * hw + Math.abs(sH) * hl;
  const trExtZ = Math.abs(sH) * hw + Math.abs(cH) * hl;
  for (let ci = 0; ci < c3.colliders.length; ci++) {
    const b = c3.colliders[ci];
    const bx = (b.minX + b.maxX) * 0.5, bz = (b.minZ + b.maxZ) * 0.5;
    const bhw = (b.maxX - b.minX) * 0.5, bhl = (b.maxZ - b.minZ) * 0.5;
    const dx = tx - bx, dz = tz - bz;
    if (Math.abs(dx) >= trExtX + bhw) continue;
    if (Math.abs(dz) >= trExtZ + bhl) continue;
    const projRight = Math.abs(dx * cH - dz * sH);
    const boxProjRight = Math.abs(cH) * bhw + Math.abs(sH) * bhl;
    if (projRight >= hw + boxProjRight) continue;
    const projFwd = Math.abs(-dx * sH - dz * cH);
    const boxProjFwd = Math.abs(sH) * bhw + Math.abs(cH) * bhl;
    if (projFwd >= hl + boxProjFwd) continue;
    return true;
  }
  return false;
}

function buildParisRoadRoute(sx, sz, gx, gz) {
  // Snap start & goal to Paris's real road grid (x or z in {-110, 0, 110}) and route along intersections!
  const axes = [-110, 0, 110];
  const nearestAxis = (v) => axes.reduce((best, a) => Math.abs(v - a) < Math.abs(v - best) ? a : best, 0);
  const nodes = [];
  axes.forEach(x => axes.forEach(z => nodes.push({ x, z })));
  const findNearestNode = (x, z) => {
    let bestI = 0, bestD = 1e9;
    nodes.forEach((n, i) => { const d = Math.hypot(n.x - x, n.z - z); if (d < bestD) { bestD = d; bestI = i; } });
    return bestI;
  };
  // Build entry point on nearest road from start
  const sAxX = nearestAxis(sx), sAxZ = nearestAxis(sz);
  const entry = Math.abs(sx - sAxX) < Math.abs(sz - sAxZ) ? { x: sAxX, z: Math.max(-110, Math.min(110, sz)) } : { x: Math.max(-110, Math.min(110, sx)), z: sAxZ };
  const gAxX = nearestAxis(gx), gAxZ = nearestAxis(gz);
  const exit = Math.abs(gx - gAxX) < Math.abs(gz - gAxZ) ? { x: gAxX, z: Math.max(-110, Math.min(110, gz)) } : { x: Math.max(-110, Math.min(110, gx)), z: gAxZ };
  const startN = findNearestNode(entry.x, entry.z);
  const endN = findNearestNode(exit.x, exit.z);
  // BFS along grid edges (same x or same z)
  const q = [[startN]], vis = new Set([startN]);
  let pathIdx = [startN];
  while (q.length) {
    const p = q.shift();
    const cur = p[p.length - 1];
    if (cur === endN) { pathIdx = p; break; }
    nodes.forEach((n, ni) => {
      if (!vis.has(ni) && ((n.x === nodes[cur].x && Math.abs(n.z - nodes[cur].z) <= 115) || (n.z === nodes[cur].z && Math.abs(n.x - nodes[cur].x) <= 115))) {
        vis.add(ni);
        q.push(p.concat([ni]));
      }
    });
  }
  const wps = [];
  if (Math.hypot(entry.x - sx, entry.z - sz) > 6) wps.push(entry);
  pathIdx.forEach(i => wps.push({ x: nodes[i].x, z: nodes[i].z }));
  if (Math.hypot(exit.x - gx, exit.z - gz) > 6) wps.push(exit);
  wps.push({ x: gx, z: gz });
  return wps;
}

function driveTowTruckSmart(tr, goalX, goalZ, maxSpd) {
  // Advance along road waypoints
  const wps = c3.towWaypoints || [];
  while (wps.length > 1 && Math.hypot(wps[0].x - tr.grp.position.x, wps[0].z - tr.grp.position.z) < 9.5) {
    wps.shift();
  }
  const curTarget = wps.length ? wps[0] : { x: goalX, z: goalZ };
  const curYaw = tr.grp.rotation.y;

  // If mechanic bumped an obstacle, reverse & steer away cleanly!
  if (c3.towReverseTimer > 0) {
    c3.towReverseTimer--;
    const revSpd = 0.20;
    const newYaw = curYaw + (c3.towReverseSteer || 0.045);
    const rx = tr.grp.position.x + Math.sin(newYaw) * revSpd;
    const rz = tr.grp.position.z + Math.cos(newYaw) * revSpd;
    if (!truckHitsSolid(rx, rz, newYaw)) {
      tr.grp.position.x = rx;
      tr.grp.position.z = rz;
      tr.grp.rotation.y = newYaw;
      tr.wheels.forEach(w => { w.rotation.x += revSpd * 1.4; });
    } else {
      c3.towReverseTimer = 0;
    }
    return 'reversing';
  }

  // Compute desired angle toward current waypoint
  const dx = curTarget.x - tr.grp.position.x, dz = curTarget.z - tr.grp.position.z;
  const distWp = Math.hypot(dx, dz) || 1;
  let desiredYaw = Math.atan2(-dx, -dz);

  // 7-angle forward feeler obstacle avoidance so the mechanic knows how to steer around trees, poles & corners!
  const rayBlocked = (ang, dist) => {
    const px = tr.grp.position.x - Math.sin(ang) * dist;
    const pz = tr.grp.position.z - Math.cos(ang) * dist;
    return truckHitsSolid(px, pz, ang);
  };
  if (rayBlocked(desiredYaw, 5.2) || rayBlocked(desiredYaw, 9.0)) {
    const offsets = [-0.35, 0.35, -0.72, 0.72, -1.12, 1.12, -1.5, 1.5];
    for (let oi = 0; oi < offsets.length; oi++) {
      const cand = desiredYaw + offsets[oi];
      if (!rayBlocked(cand, 5.2) && !rayBlocked(cand, 8.8)) {
        desiredYaw = cand;
        break;
      }
    }
  }

  // Smooth realistic steering rotation
  let diff = desiredYaw - curYaw;
  while (diff > Math.PI) diff -= Math.PI * 2;
  while (diff < -Math.PI) diff += Math.PI * 2;
  const turnStep = Math.max(-0.075, Math.min(0.075, diff));
  const nextYaw = curYaw + turnStep;
  const spd = Math.min(maxSpd, Math.max(0.16, distWp * 0.08)) * (Math.abs(diff) > 0.65 ? 0.55 : 1.0);
  const nx = tr.grp.position.x - Math.sin(nextYaw) * spd;
  const nz = tr.grp.position.z - Math.cos(nextYaw) * spd;

  if (!truckHitsSolid(nx, nz, nextYaw)) {
    tr.grp.position.x = nx;
    tr.grp.position.z = nz;
    tr.grp.rotation.y = nextYaw;
    tr.wheels.forEach(w => { w.rotation.x -= spd * 1.4; });
    return 'driving';
  } else {
    // Mechanic crashed into a solid obstacle — NEVER clip inside! Trigger crash sparks & reverse out!
    c3.towCrashTimer = 36;
    c3.towReverseTimer = 28;
    c3.towReverseSteer = (diff >= 0 ? -0.055 : 0.055);
    const hitX = tr.grp.position.x - Math.sin(curYaw) * 4.2;
    const hitZ = tr.grp.position.z - Math.cos(curYaw) * 4.2;
    spawnCrashDebris(hitX, hitZ, 75, '#f59e0b');
    c3.crashShake = 0.45;
    if (typeof playSFX === 'function') playSFX('gameover');
    return 'crashed';
  }
}

function chargeMechanicFee() {
  if (c3.mechPaidForFix) return true;
  const cost = getMechanicRepairCost();
  if (cost <= 0) return true;
  if (carCoins < cost) {
    if (typeof playSFX === 'function') playSFX('gameover');
    openParisJobsModal();
    return false;
  }
  carCoins -= cost;
  try { localStorage.setItem('snakeHubCarCoins_v1', String(carCoins)); } catch (e) {}
  if (typeof updateMiniGameHUD === 'function') updateMiniGameHUD();
  c3.mechPaidForFix = true;
  if (typeof addFH6Skill === 'function') addFH6Skill('PAID MECHANIC -$' + cost, 0);
  return true;
}

const PARIS_JOBS_DEF = {
  cafe:    { title: '🥐 Café Croissant Delivery', pay: 60,  col: '#f59e0b', needsCar: false, hub: { x: -46, z: 88.5, name: 'Paris Café Cashier (Behind Counter!)' } },
  courier: { title: '📦 Express Package Courier', pay: 85,  col: '#38bdf8', needsCar: false, hub: { x: 46,  z: 88.5, name: 'Courier Cashier Desk (Behind Counter!)' } },
  taxi:    { title: '🚖 VIP Paris Chauffeur',     pay: 120, col: '#e879f9', needsCar: true,  hub: { x: 22,  z: -99,  name: 'Grand Paris VIP Hotel' } }
};

const PARIS_JOB_SPOTS = [
  { x: 0,    z: 92,   name: 'South Boulevard Café' },
  { x: -12,  z: 42,   name: 'Champs-Élysées Corner' },
  { x: 12,   z: -36,  name: 'Rue de Rivoli Bakery' },
  { x: 38,   z: -48,  name: 'Louvre Courtyard' },
  { x: -42,  z: 10,   name: 'Place de la Concorde' },
  { x: 46,   z: 10,   name: 'Avenue Foch Plaza' },
  { x: 0,    z: -108, name: 'Eiffel Tower Esplanade' },
  { x: -108, z: 32,   name: 'Seine Riverfront' },
  { x: 108,  z: -24,  name: 'East Paris Boulevard' },
  { x: 14,   z: 108,  name: 'Paris Mechanic Square' }
];

function clearJobBeacon() {
  if (c3.jobBeacon && c3.scene) c3.scene.remove(c3.jobBeacon);
  c3.jobBeacon = null;
  c3.jobTarget = null;
}

function openParisJobsModal() {
  const m = document.getElementById('car3DJobsModal');
  const cashEl = document.getElementById('car3DJobsCash');
  const cost = getMechanicRepairCost();
  if (cashEl) {
    cashEl.textContent = cost > 0
      ? ('Your Cash: $' + carCoins + '  |  Mechanic Needs: $' + cost)
      : ('Your Cash: $' + carCoins);
  }
  if (m) m.classList.remove('hidden');
}

function closeParisJobsModal() {
  const m = document.getElementById('car3DJobsModal');
  if (m) m.classList.add('hidden');
}

function spawnNextJobTarget() {
  clearJobBeacon();
  if (!c3.activeJob || !c3.scene) return;
  const def = PARIS_JOBS_DEF[c3.activeJob];
  const curX = c3.onFoot ? c3.wx : c3.px;
  const curZ = c3.onFoot ? c3.wz : c3.pz;
  let spot;
  if (c3.activeJob === 'taxi' && c3.jobPhase === 'dropoff') {
    // VIP Chauffeur Step 2: drive VIP to a Paris landmark destination!
    let pool = PARIS_JOB_SPOTS.filter(s => Math.hypot(s.x - curX, s.z - curZ) >= 45);
    if (!pool.length) pool = PARIS_JOB_SPOTS;
    spot = pool[Math.floor(Math.random() * pool.length)] || PARIS_JOB_SPOTS[0];
  } else {
    // Go to the EXACT Job Station location shown on the Paris Map!
    spot = def.hub || PARIS_JOB_SPOTS[0];
  }
  c3.jobTarget = spot;

  // Tall glowing 3D Job Beacon Beam + Pulsing Ground Ring!
  const bg = new THREE.Group();
  const beamMat = new THREE.MeshBasicMaterial({ color: def.col, transparent: true, opacity: 0.28, side: THREE.DoubleSide, depthWrite: false });
  const beam = new THREE.Mesh(new THREE.CylinderGeometry(1.4, 1.4, 24, 16, 1, true), beamMat);
  beam.position.y = 12;
  const ring = new THREE.Mesh(new THREE.RingGeometry(1.8, 2.5, 24), new THREE.MeshBasicMaterial({ color: def.col, transparent: true, opacity: 0.78, side: THREE.DoubleSide }));
  ring.rotation.x = -Math.PI / 2; ring.position.y = 0.12;
  const gem = new THREE.Mesh(new THREE.OctahedronGeometry(0.75, 0), new THREE.MeshBasicMaterial({ color: '#fef08a' }));
  gem.position.y = 2.4;
  bg.add(beam, ring, gem);
  bg.position.set(spot.x, 0, spot.z);
  c3.scene.add(bg);
  c3.jobBeacon = bg;

  const jb = document.getElementById('car3DJobBanner');
  const jt = document.getElementById('car3DJobTitle');
  const jp = document.getElementById('car3DJobPay');
  if (jb) jb.classList.remove('hidden');
  if (jt) jt.textContent = def.title;
  if (jp) jp.textContent = 'Reward: +$' + def.pay + '  |  Cash: $' + carCoins;
}

function startParisJob(jobKey) {
  const def = PARIS_JOBS_DEF[jobKey];
  if (!def) return;
  if (def.needsCar && c3.carBroken) {
    // Needs working car — suggest Café or Courier on foot!
    if (typeof playSFX === 'function') playSFX('gameover');
    const cashEl = document.getElementById('car3DJobsCash');
    if (cashEl) cashEl.textContent = 'Car is broken! Pick Café Delivery or Courier to work on foot!';
    return;
  }
  closeParisJobsModal();
  // If car is broken and player is still sitting inside, automatically step out on foot so they can start working immediately!
  if (c3.carBroken && !c3.onFoot) {
    c3.onFoot = true;
    c3.kmh = 0;
    const sinH = Math.sin(c3.heading), cosH = Math.cos(c3.heading);
    c3.wx = c3.px - cosH * 2.35;
    c3.wz = c3.pz + sinH * 2.35;
    c3.wy = 0; c3.wvy = 0; c3.wyaw = c3.heading;
    if (!c3.walkerGrp && typeof build3DCharacterGroup === 'function') {
      const builtAv = build3DCharacterGroup(avatarConfig);
      c3.walkerGrp = builtAv.group;
      c3.walkerParts = builtAv;
      c3.walkerGrp.scale.set(0.68, 0.68, 0.68);
      c3.scene.add(c3.walkerGrp);
    }
    if (c3.walkerGrp) c3.walkerGrp.visible = true;
    updateCarHealthHUD();
  }
  c3.activeJob = jobKey;
  c3.jobPhase = 'pickup';
  c3.jobCooldown = 0;
  spawnNextJobTarget();
  if (typeof playSFX === 'function') playSFX('eat');
}

function quitParisJob() {
  c3.activeJob = null;
  c3.jobWorking = false;
  c3.jobPhase = 'work';
  c3.jobWorkState = null;
  clearJobBeacon();
  const wm = document.getElementById('car3DJobWorkModal');
  if (wm) wm.classList.add('hidden');
  const jb = document.getElementById('car3DJobBanner');
  if (jb) jb.classList.add('hidden');
}

function finishCurrentJobPayout(bonusTip, labelOverride) {
  const def = PARIS_JOBS_DEF[c3.activeJob];
  if (!def) return;
  const totalPay = def.pay + (bonusTip || 0);
  carCoins += totalPay;
  try { localStorage.setItem('snakeHubCarCoins_v1', String(carCoins)); } catch (e) {}
  if (typeof updateMiniGameHUD === 'function') updateMiniGameHUD();
  if (typeof playSFX === 'function') playSFX('eat');
  if (typeof addFH6Skill === 'function') addFH6Skill((labelOverride || 'WORK COMPLETE') + ' +$' + totalPay, totalPay * 2);
  if (typeof onShopCustomerServed === 'function') onShopCustomerServed(c3.activeJob, totalPay);
  c3.jobWorking = false;
  c3.jobWorkState = null;
  c3.jobPhase = 'pickup';
  c3.jobCooldown = 90; // Brief 1.5s pause before next shift at the same station so modal doesn't instantly pop back up!
  const wm = document.getElementById('car3DJobWorkModal');
  if (wm) wm.classList.add('hidden');
  updateCarHealthHUD();
  spawnNextJobTarget();
}

function openJobWorkMinigame() {
  if (c3.jobWorking || !c3.activeJob) return;
  c3.jobWorking = true;
  c3.kmh = 0;
  const wm = document.getElementById('car3DJobWorkModal');
  const titleEl = document.getElementById('car3DWorkTitle');
  const subEl = document.getElementById('car3DWorkSub');
  const bodyEl = document.getElementById('car3DWorkBody');
  const closeBtn = document.getElementById('btnCar3DWorkClose');
  if (!wm || !bodyEl) return;
  if (closeBtn) {
    closeBtn.onclick = () => {
      c3.jobWorking = false;
      c3.jobWorkState = null;
      wm.classList.add('hidden');
      // Nudge beacon slightly so it doesn't instantly reopen on the exact same frame
      if (c3.jobTarget) c3.jobCooldown = 90;
    };
  }
  wm.classList.remove('hidden');

  if (c3.activeJob === 'cafe') {
    // 1) CAFÉ CASHIER & KITCHEN: Serve customer from food you already made on the counter, OR cook any food anytime (and it stays!)
    if (typeof openCafeCounterOrCookModal === 'function') {
      openCafeCounterOrCookModal('cashier');
    }
  } else if (c3.activeJob === 'courier') {
    // 2) EXPRESS COURIER WORK: Timing Barcode Scanner (Hit the Green Zone 3 Times!)
    const buyer = (typeof getFrontShopCustomer === 'function') ? getFrontShopCustomer('courier') : null;
    const buyerName = buyer ? buyer.name : 'Customer';
    let scans = 0;
    let pos = 10, dir = 1;
    if (titleEl) titleEl.textContent = '📦 Serving ' + buyerName + ' — Express Parcel';
    if (subEl) subEl.textContent = buyerName + ' is paying to ship a parcel! Hit GREEN 3 times (+$85)';
    bodyEl.innerHTML = `
      <div class="bg-slate-800/90 rounded-2xl p-4 border border-sky-400/30 flex flex-col gap-3">
        <div class="flex items-center justify-between text-xs font-black">
          <span class="text-sky-300">Packages Scanned</span>
          <span id="courierScanCount" class="text-emerald-400">0 / 3</span>
        </div>
        <div class="relative w-full h-9 rounded-xl bg-slate-950 border border-white/15 overflow-hidden">
          <div class="absolute top-0 bottom-0 left-[36%] w-[28%] bg-emerald-500/35 border-x-2 border-emerald-400"></div>
          <div id="courierLaser" class="absolute top-0 bottom-0 w-2.5 bg-sky-400 shadow-lg rounded-full" style="left:10%"></div>
        </div>
        <div id="courierFeedback" class="text-center text-xs font-bold text-slate-300">Wait for the blue bar to hit green...</div>
        <button id="btnCourierScan" type="button" class="w-full py-3 rounded-2xl bg-sky-500 hover:bg-sky-400 active:scale-95 text-slate-950 font-black text-sm uppercase tracking-wider cursor-pointer shadow-lg">⚡ SCAN &amp; SEAL BOX</button>
      </div>
    `;
    c3.jobWorkState = {
      type: 'courier',
      tick: () => {
        pos += dir * (2.4 + scans * 0.65);
        if (pos >= 94) { pos = 94; dir = -1; }
        if (pos <= 2) { pos = 2; dir = 1; }
        const lz = document.getElementById('courierLaser');
        if (lz) lz.style.left = pos + '%';
      }
    };
    const scanBtn = document.getElementById('btnCourierScan');
    if (scanBtn) {
      scanBtn.onclick = () => {
        const fb = document.getElementById('courierFeedback');
        const cnt = document.getElementById('courierScanCount');
        if (pos >= 34 && pos <= 64) {
          scans++;
          if (typeof playSFX === 'function') playSFX('eat');
          if (cnt) cnt.textContent = scans + ' / 3';
          if (fb) fb.textContent = '✅ Good scan! ' + (3 - scans) + ' left!';
          if (scans >= 3) finishCurrentJobPayout(0, 'PARCEL DELIVERED');
        } else {
          if (typeof playSFX === 'function') playSFX('gameover');
          if (fb) fb.textContent = '❌ Missed! Hit the GREEN zone!';
        }
      };
    }
  } else if (c3.activeJob === 'taxi') {
    // 3) VIP CHAUFFEUR WORK: Step 1 = Load VIP Luggage (3 clicks) -> Step 2 = Drive VIP safely to destination!
    if (c3.jobPhase !== 'dropoff') {
      let bags = 0;
      if (titleEl) titleEl.textContent = '🚖 VIP Pickup — Load Luggage';
      if (subEl) subEl.textContent = 'Load all 3 VIP suitcases into your trunk, then drive them safely!';
      const renderBags = () => {
        bodyEl.innerHTML = `
          <div class="bg-slate-800/90 rounded-2xl p-4 border border-fuchsia-400/30 text-center flex flex-col gap-3">
            <div class="text-3xl">${'🧳'.repeat(bags)}${'⬜'.repeat(3 - bags)}</div>
            <div class="text-xs font-black text-fuchsia-300">Suitcases Loaded: ${bags} / 3</div>
            <button id="btnLoadBag" type="button" class="w-full py-3 rounded-2xl bg-fuchsia-500 hover:bg-fuchsia-400 active:scale-95 text-white font-black text-sm uppercase tracking-wider cursor-pointer shadow-lg">🧳 Load Suitcase (${bags + 1}/3)</button>
          </div>
        `;
        const lb = document.getElementById('btnLoadBag');
        if (lb) {
          lb.onclick = () => {
            bags++;
            if (typeof playSFX === 'function') playSFX('eat');
            if (bags >= 3) {
              c3.jobWorking = false;
              c3.jobPhase = 'dropoff';
              c3.jobStartHealth = c3.carHealth;
              wm.classList.add('hidden');
              if (typeof addFH6Skill === 'function') addFH6Skill('VIP ON BOARD! DRIVE SAFE', 50);
              spawnNextJobTarget();
            } else {
              renderBags();
            }
          };
        }
      };
      renderBags();
    } else {
      // Arrived at VIP destination! Collect fare + Safe Driver Tip!
      const safeBonus = (c3.carHealth >= (c3.jobStartHealth || 100)) ? 30 : 0;
      if (titleEl) titleEl.textContent = '🚖 VIP Arrived at Destination!';
      if (subEl) subEl.textContent = safeBonus > 0 ? 'Zero crashes! You earned a +$30 Safe-Driver Tip!' : 'VIP dropped off — collect your fare!';
      bodyEl.innerHTML = `
        <div class="bg-slate-800/90 rounded-2xl p-4 border border-emerald-400/40 text-center flex flex-col gap-3">
          <div class="text-3xl">🥂💵</div>
          <div class="text-sm font-black text-emerald-300">Base Fare: $120 ${safeBonus > 0 ? '+ $30 Safe Tip!' : ''}</div>
          <button id="btnCollectFare" type="button" class="w-full py-3 rounded-2xl bg-emerald-500 hover:bg-emerald-400 active:scale-95 text-slate-950 font-black text-sm uppercase tracking-wider cursor-pointer shadow-lg">💵 Collect $${120 + safeBonus}</button>
        </div>
      `;
      const cf = document.getElementById('btnCollectFare');
      if (cf) cf.onclick = () => finishCurrentJobPayout(safeBonus, safeBonus > 0 ? 'VIP + SAFE TIP' : 'VIP DROPPED OFF');
    }
  }
}

function towCarToMechanic() {
  if (c3.towState !== 'idle' || !c3.scene) return;
  if (!chargeMechanicFee()) return;
  c3.onFoot = false;
  c3.kmh = 0;
  c3.steerAng = 0;
  c3.driftSlip = 0;
  if (c3.walkerGrp) c3.walkerGrp.visible = false;
  const ban = document.getElementById('car3DBrokenBanner');
  if (ban) ban.classList.add('hidden');
  // Spawn the 3D Mechanic Tow Truck cleanly on the road at the Paris Mechanic driveway (or nearest clear road intersection!)
  const truck = build3DTowTruck();
  const candidates = [
    { x: 22, z: 110 }, { x: 0, z: 110 }, { x: 0, z: 0 },
    { x: 110, z: 0 }, { x: -110, z: 0 }, { x: 0, z: -110 }
  ];
  let spawnPt = candidates[0];
  let bestScore = 1e9;
  candidates.forEach(pt => {
    const d = Math.hypot(pt.x - c3.px, pt.z - c3.pz);
    const sc = Math.abs(d - 42);
    if (d > 16 && sc < bestScore && !truckHitsSolid(pt.x, pt.z, 0)) {
      bestScore = sc;
      spawnPt = pt;
    }
  });
  truck.grp.position.set(spawnPt.x, 0, spawnPt.z);
  const route = buildParisRoadRoute(spawnPt.x, spawnPt.z, c3.px, c3.pz);
  const firstWp = route[0] || { x: c3.px, z: c3.pz };
  truck.grp.rotation.y = Math.atan2(-(firstWp.x - spawnPt.x), -(firstWp.z - spawnPt.z));
  c3.scene.add(truck.grp);
  c3.towTruck = truck;
  c3.towWaypoints = route;
  c3.towReverseTimer = 0;
  c3.towCrashTimer = 0;
  c3.towState = 'approaching';
  c3.towTimer = 0;
  c3.towCarLiftY = 0;
  if (typeof playSFX === 'function') playSFX('eat');
}

function startMechanicFix() {
  if (c3.carHealth >= 100 || c3.mechFixing > 0) return;
  if (!chargeMechanicFee()) return;
  c3.kmh = 0;
  c3.mechFixing = 90; // 1.5s live mechanic repair animation!
  if (typeof playSFX === 'function') playSFX('eat');
}

function handleMechanicKeyOrButton() {
  if (c3.carHealth >= 100 || c3.towState !== 'idle') return;
  const dMech = Math.hypot(c3.px - c3.mechPos.x, c3.pz - c3.mechPos.z);
  if (dMech < 7.5 && !c3.carBroken) {
    startMechanicFix();
  } else {
    towCarToMechanic();
  }
}

function spawnCrashDebris(impactX, impactZ, intensity, bodyCol) {
  if (!c3.scene) return;
  const count = Math.min(22, Math.max(6, Math.round(intensity * 0.16)));
  const sparkMat = new THREE.MeshBasicMaterial({ color: '#fb923c', transparent: true, opacity: 0.95 });
  const shardMat = new THREE.MeshStandardMaterial({ color: bodyCol || '#d4001a', roughness: 0.35, metalness: 0.4, transparent: true, opacity: 1.0 });
  const darkShardMat = new THREE.MeshStandardMaterial({ color: '#18181b', roughness: 0.7, transparent: true, opacity: 1.0 });
  for (let i = 0; i < count; i++) {
    const isSpark = i % 2 === 0;
    const m = new THREE.Mesh(
      isSpark ? new THREE.BoxGeometry(0.10, 0.10, 0.10) : new THREE.BoxGeometry(0.16 + Math.random() * 0.22, 0.06, 0.14 + Math.random() * 0.20),
      isSpark ? sparkMat.clone() : (i % 3 === 0 ? darkShardMat.clone() : shardMat.clone())
    );
    m.position.set(impactX + (Math.random() - 0.5) * 1.4, 0.45 + Math.random() * 0.55, impactZ + (Math.random() - 0.5) * 1.4);
    const ang = Math.random() * Math.PI * 2;
    const spd = 0.08 + Math.random() * Math.min(0.32, intensity * 0.0022);
    c3.scene.add(m);
    c3.debris.push({
      mesh: m,
      vx: Math.cos(ang) * spd,
      vy: 0.10 + Math.random() * 0.18,
      vz: Math.sin(ang) * spd,
      rx: (Math.random() - 0.5) * 0.35,
      rz: (Math.random() - 0.5) * 0.35,
      life: 32 + Math.floor(Math.random() * 22)
    });
  }
}

function applyCarCrash(impactKmh) {
  if (impactKmh < 26 || c3.crashCooldown > 0) return;
  c3.crashCooldown = 28;
  const dmg = Math.min(100, Math.max(8, Math.round((impactKmh - 18) * 0.55)));
  c3.carHealth = Math.max(0, c3.carHealth - dmg);
  c3.crashShake = Math.min(1.0, impactKmh / 140);
  const spec = FH6_CARS[c3.carIdx % FH6_CARS.length];
  const fX = c3.px - Math.sin(c3.heading) * 2.1;
  const fZ = c3.pz - Math.cos(c3.heading) * 2.1;
  spawnCrashDebris(fX, fZ, impactKmh, spec ? spec.col : '#d4001a');
  if (typeof playSFX === 'function') playSFX('gameover');
  if (c3.carHealth <= 0) {
    c3.carBroken = true;
    c3.kmh = 0;
    spawnCrashDebris(c3.px, c3.pz, 180, spec ? spec.col : '#d4001a');
  }
  if (impactKmh > 65) {
    if (typeof c3.driverHealth !== 'number') c3.driverHealth = 100;
    c3.driverHealth = Math.max(10, c3.driverHealth - Math.min(45, Math.round((impactKmh - 55) * 0.35)));
    if (typeof refreshParisPhoneUI === 'function') refreshParisPhoneUI();
  }
  updateCarHealthHUD();
}

function stopCarEngineSound() {
  if (c3.engOsc) { try { c3.engOsc.stop(); } catch (e) {} c3.engOsc = null; }
  if (c3.engGain) { try { c3.engGain.disconnect(); } catch (e) {} c3.engGain = null; }
}

function updateCarEngineSound(rpm, absKmh, active) {
  if (!active || !soundEnabled) {
    if (c3.engGain) { try { c3.engGain.gain.value = 0; } catch (e) {} }
    return;
  }
  const ac = typeof getAudioCtx === 'function' ? getAudioCtx() : null;
  if (!ac) return;
  try {
    if (!c3.engOsc) {
      const osc = ac.createOscillator();
      const filter = ac.createBiquadFilter();
      const gain = ac.createGain();
      osc.type = 'sawtooth';
      filter.type = 'lowpass';
      filter.frequency.value = 340;
      gain.gain.value = 0.03;
      osc.connect(filter); filter.connect(gain); gain.connect(ac.destination);
      osc.start();
      c3.engOsc = osc; c3.engGain = gain;
    }
    const freq = 42 + (rpm / 8000) * 150 + (absKmh * 0.14);
    c3.engOsc.frequency.setTargetAtTime(freq, ac.currentTime, 0.05);
    c3.engGain.gain.setTargetAtTime(absKmh > 2 ? 0.042 : 0.016, ac.currentTime, 0.08);
  } catch (e) {}
}

function playRealCarHorn() {
  if (!soundEnabled || c3.onFoot) return;
  const ac = typeof getAudioCtx === 'function' ? getAudioCtx() : null;
  if (!ac) return;
  try {
    [415, 523].forEach(hz => {
      const o = ac.createOscillator();
      const g = ac.createGain();
      o.type = 'sawtooth';
      o.frequency.value = hz;
      g.gain.setValueAtTime(0.055, ac.currentTime);
      g.gain.exponentialRampToValueAtTime(0.001, ac.currentTime + 0.32);
      o.connect(g); g.connect(ac.destination);
      o.start(); o.stop(ac.currentTime + 0.34);
    });
  } catch (e) {}
}


let _cachedCarPaintTex = null;
let _cachedCarRimTex = null;

function loadNanoTex(uri, repX, repY) {
  const tex = new THREE.TextureLoader().load(uri);
  if (THREE.SRGBColorSpace) tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  if (repX || repY) tex.repeat.set(repX || 1, repY || 1);
  return tex;
}

function makeAsphaltRoadTexture(repeatY) {
  return loadNanoTex(NANO_BANANA_PARIS_ROAD_URI, 1, repeatY || 22);
}


function makeCarBadgeTexture(kind) {
  if (kind === 0) {
    const fc = document.createElement('canvas');
    fc.width = 256; fc.height = 256;
    const fg = fc.getContext('2d');
    const fTex = new THREE.CanvasTexture(fc);
    if (THREE.SRGBColorSpace) fTex.colorSpace = THREE.SRGBColorSpace;
    const img = new Image();
    img.onload = () => {
      fg.clearRect(0, 0, 256, 256);
      fg.drawImage(img, 0, 0, 256, 256);
      const id = fg.getImageData(0, 0, 256, 256);
      const d = id.data;
      const seen = new Uint8Array(256 * 256);
      const stack = [0, 255, 255 * 256, 256 * 256 - 1];
      while (stack.length) {
        const idx = stack.pop();
        if (seen[idx]) continue;
        seen[idx] = 1;
        const p = idx * 4;
        const r = d[p], gr = d[p + 1], b = d[p + 2];
        if (r < 95 && gr < 95 && b < 95) {
          d[p + 3] = 0;
          const x = idx & 255, y = idx >> 8;
          if (x > 0) stack.push(idx - 1);
          if (x < 255) stack.push(idx + 1);
          if (y > 0) stack.push(idx - 256);
          if (y < 255) stack.push(idx + 256);
        }
      }
      fg.putImageData(id, 0, 0);
      fTex.needsUpdate = true;
    };
    img.src = NANO_BANANA_FERRARI_LOGO_URI;
    return fTex;
  }
  const c = document.createElement('canvas');
  c.width = 512; c.height = 512;
  const g = c.getContext('2d');
  g.clearRect(0, 0, 512, 512);

  const drawShieldPath = (pad) => {
    const p = pad || 0;
    g.beginPath();
    g.moveTo(76 + p, 42 + p);
    g.quadraticCurveTo(256, 22 + p, 436 - p, 42 + p);
    g.lineTo(422 - p, 290 - p * 0.5);
    g.quadraticCurveTo(400 - p, 412 - p, 256, 474 - p);
    g.quadraticCurveTo(112 + p, 412 - p, 90 + p, 290 - p * 0.5);
    g.closePath();
  };

  const chromeGrad = g.createLinearGradient(60, 30, 450, 480);
  chromeGrad.addColorStop(0, '#ffffff');
  chromeGrad.addColorStop(0.28, '#94a3b8');
  chromeGrad.addColorStop(0.52, '#f8fafc');
  chromeGrad.addColorStop(0.78, '#475569');
  chromeGrad.addColorStop(1, '#e2e8f0');

  const goldGrad = g.createLinearGradient(60, 30, 450, 480);
  goldGrad.addColorStop(0, '#fef08a');
  goldGrad.addColorStop(0.32, '#ca8a04');
  goldGrad.addColorStop(0.55, '#fde047');
  goldGrad.addColorStop(0.82, '#854d0e');
  goldGrad.addColorStop(1, '#fef9c3');

  const addGlossHighlight = () => {
    g.save();
    g.clip();
    const gloss = g.createLinearGradient(0, 30, 0, 250);
    gloss.addColorStop(0, 'rgba(255,255,255,0.52)');
    gloss.addColorStop(0.5, 'rgba(255,255,255,0.12)');
    gloss.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = gloss;
    g.beginPath();
    g.ellipse(256, 115, 220, 115, -0.08, 0, Math.PI * 2);
    g.fill();
    g.restore();
  };

  if (kind === 0) {
    // Photorealistic 3D Beveled Italian Yellow Racing Shield + Sculpted Prancing Stallion
    drawShieldPath(0); g.fillStyle = chromeGrad; g.fill();
    drawShieldPath(18);
    const yel = g.createRadialGradient(220, 180, 30, 256, 260, 250);
    yel.addColorStop(0, '#fef08a'); yel.addColorStop(0.55, '#facc15'); yel.addColorStop(1, '#ca8a04');
    g.fillStyle = yel; g.fill();
    g.save(); drawShieldPath(20); g.clip();
    g.fillStyle = '#15803d'; g.fillRect(70, 34, 124, 52);
    g.fillStyle = '#ffffff'; g.fillRect(194, 34, 124, 52);
    g.fillStyle = '#dc2626'; g.fillRect(318, 34, 124, 52);
    g.fillStyle = 'rgba(0,0,0,0.28)'; g.fillRect(70, 86, 372, 6);
    // Sculpted Black Prancing Stallion Silhouette
    g.fillStyle = '#0a0f18';
    g.beginPath();
    g.moveTo(222, 132); g.quadraticCurveTo(246, 112, 272, 128); g.lineTo(298, 152);
    g.quadraticCurveTo(276, 162, 268, 178); g.lineTo(318, 198); g.lineTo(354, 174); g.lineTo(366, 190);
    g.lineTo(324, 228); g.lineTo(292, 240); g.lineTo(334, 274); g.lineTo(318, 294);
    g.lineTo(276, 266); g.lineTo(272, 332); g.lineTo(318, 398); g.lineTo(294, 412);
    g.lineTo(254, 356); g.lineTo(224, 418); g.lineTo(200, 408); g.lineTo(224, 336);
    g.lineTo(180, 304); g.quadraticCurveTo(148, 326, 134, 292); g.quadraticCurveTo(164, 286, 178, 260);
    g.lineTo(204, 212); g.lineTo(170, 188); g.lineTo(182, 170); g.lineTo(214, 188);
    g.closePath(); g.fill();
    g.restore();
    drawShieldPath(18); addGlossHighlight();
  } else if (kind === 1) {
    // Iconic 3D Chrome Circular NISSAN Emblem (polished silver ring + horizontal chrome bar + NISSAN lettering!)
    g.strokeStyle = chromeGrad;
    g.lineWidth = 34;
    g.beginPath();
    g.arc(256, 256, 184, 0, Math.PI * 2);
    g.stroke();
    // Subtle dark inner shadow bevel on chrome ring
    g.strokeStyle = 'rgba(15,23,42,0.55)';
    g.lineWidth = 6;
    g.beginPath();
    g.arc(256, 256, 166, 0, Math.PI * 2);
    g.stroke();
    // Horizontal brushed chrome crossbar
    g.fillStyle = chromeGrad;
    g.beginPath();
    g.roundRect(24, 198, 464, 116, 18);
    g.fill();
    g.strokeStyle = '#334155';
    g.lineWidth = 5;
    g.stroke();
    // Crisp dark metallic NISSAN wordmark across center bar
    g.fillStyle = '#0f172a';
    g.font = '900 84px system-ui, sans-serif';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.fillText('NISSAN', 256, 258);
    g.save();
    g.beginPath();
    g.roundRect(24, 198, 464, 116, 18);
    addGlossHighlight();
    g.restore();
  } else if (kind === 2) {
    // Photorealistic 3D Black Enamel & Bright Gold Bull Shield (Lamborghini Huracan)
    drawShieldPath(0); g.fillStyle = '#fde047'; g.fill();
    drawShieldPath(14); g.fillStyle = goldGrad; g.fill();
    drawShieldPath(30);
    const blk = g.createRadialGradient(240, 180, 20, 256, 260, 260);
    blk.addColorStop(0, '#1e293b'); blk.addColorStop(0.6, '#090d16'); blk.addColorStop(1, '#020617');
    g.fillStyle = blk; g.fill();
    g.fillStyle = '#fde047';
    g.font = '900 34px system-ui'; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillText('LAMBORGHINI', 256, 118);
    // Bright Sculpted Golden Charging Bull Silhouette
    g.fillStyle = '#facc15';
    g.beginPath();
    g.moveTo(132, 236); g.quadraticCurveTo(156, 178, 224, 174); g.lineTo(304, 188);
    g.lineTo(356, 152); g.lineTo(372, 164); g.lineTo(342, 204); g.lineTo(384, 226);
    g.lineTo(366, 248); g.lineTo(332, 240); g.lineTo(354, 336); g.lineTo(324, 344);
    g.lineTo(298, 280); g.lineTo(220, 286); g.lineTo(202, 356); g.lineTo(172, 348);
    g.lineTo(180, 274); g.lineTo(140, 326); g.lineTo(118, 310); g.lineTo(152, 256);
    g.closePath(); g.fill();
    drawShieldPath(22); addGlossHighlight();
  } else if (kind === 3) {
    // Photorealistic 3D Heraldic Gold, Crimson & Black German Crest
    drawShieldPath(0); g.fillStyle = goldGrad; g.fill();
    drawShieldPath(18); g.fillStyle = goldGrad; g.fill();
    g.save(); drawShieldPath(22); g.clip();
    g.fillStyle = '#b91c1c'; g.fillRect(80, 120, 176, 145); g.fillRect(256, 265, 176, 145);
    g.fillStyle = '#0f172a'; g.fillRect(256, 120, 176, 145); g.fillRect(80, 265, 176, 145);
    // Gold horizontal heraldic bars
    g.fillStyle = goldGrad;
    g.fillRect(80, 158, 352, 20); g.fillRect(80, 204, 352, 20);
    g.fillRect(80, 304, 352, 20); g.fillRect(80, 350, 352, 20);
    // Central gold inner shield
    g.beginPath(); g.roundRect(194, 198, 124, 134, 16); g.fillStyle = goldGrad; g.fill();
    g.strokeStyle = '#0f172a'; g.lineWidth = 8; g.stroke();
    g.fillStyle = '#0f172a'; g.beginPath(); g.arc(256, 265, 30, 0, Math.PI * 2); g.fill();
    g.restore();
    drawShieldPath(18); addGlossHighlight();
  } else {
    // Photorealistic 3D Brushed Aluminum, Carbon & Red GR Performance Badge
    g.fillStyle = chromeGrad;
    g.beginPath(); g.roundRect(20, 108, 472, 296, 24); g.fill();
    g.fillStyle = '#0f172a';
    g.beginPath(); g.roundRect(38, 126, 224, 260, 16); g.fill();
    const rG = g.createLinearGradient(262, 126, 474, 386);
    rG.addColorStop(0, '#ef4444'); rG.addColorStop(1, '#991b1b');
    g.fillStyle = rG;
    g.beginPath(); g.roundRect(262, 126, 212, 260, 16); g.fill();
    g.fillStyle = '#ffffff';
    g.font = 'italic 900 170px system-ui'; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillText('G', 148, 262);
    g.fillText('R', 366, 262);
    g.save(); g.beginPath(); g.roundRect(38, 126, 436, 260, 16); addGlossHighlight(); g.restore();
  }

  const tex = new THREE.CanvasTexture(c);
  if (THREE.SRGBColorSpace) tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeParisPlateTexture(modelTag) {
  const c = document.createElement('canvas');
  c.width = 256; c.height = 64;
  const g = c.getContext('2d');
  g.fillStyle = '#f8fafc'; g.fillRect(0, 0, 256, 64);
  g.fillStyle = '#1d4ed8'; g.fillRect(0, 0, 34, 64); g.fillRect(222, 0, 34, 64);
  g.fillStyle = '#facc15'; g.fillRect(10, 12, 14, 14);
  g.fillStyle = '#ffffff'; g.font = '900 18px system-ui'; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.fillText('F', 17, 46); g.fillText('75', 239, 34);
  g.fillStyle = '#0f172a'; g.font = '900 26px system-ui';
  g.fillText(modelTag || 'PA-750-RS', 128, 34);
  const tex = new THREE.CanvasTexture(c);
  if (THREE.SRGBColorSpace) tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeSideLiveryTexture(kind) {
  const c = document.createElement('canvas');
  c.width = 256; c.height = 64;
  const g = c.getContext('2d');
  g.clearRect(0, 0, 256, 64);
  const labels = ['488 GTB', 'GT-R R35', 'HURACAN', 'GT3 RS', 'GR SUPRA'];
  const accent = ['#facc15', '#ef4444', '#0f172a', '#dc2626', '#f97316'][kind % 5];
  g.fillStyle = accent;
  g.fillRect(0, 42, 256, 12);
  g.fillRect(0, 16, 256, 4);
  g.fillStyle = '#ffffff';
  g.font = '900 22px system-ui';
  g.textAlign = 'center'; g.textBaseline = 'middle';
  g.fillText(labels[kind % 5], 128, 30);
  const tex = new THREE.CanvasTexture(c);
  if (THREE.SRGBColorSpace) tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function build3DSupercarMesh(bodyCol, stripeCol, isPlayer, modelIdx) {
  const grp = new THREE.Group();
  if (!_cachedCarPaintTex) {
    _cachedCarPaintTex = loadNanoTex(NANO_BANANA_CAR_PAINT_URI, 1, 1);
  }
  if (!_cachedCarRimTex) {
    _cachedCarRimTex = loadNanoTex(NANO_BANANA_CAR_RIM_URI, 1, 1);
  }
  const isF40Rosso = (modelIdx === 13);
  const paint = (typeof THREE.MeshPhysicalMaterial === 'function')
    ? new THREE.MeshPhysicalMaterial({
        color: isF40Rosso ? '#d4001a' : bodyCol,
        metalness: isF40Rosso ? 0.16 : 0.78,
        roughness: isF40Rosso ? 0.11 : 0.14,
        clearcoat: 1.0,
        clearcoatRoughness: isF40Rosso ? 0.03 : 0.05,
        envMapIntensity: isF40Rosso ? 1.9 : 1.45
      })
    : new THREE.MeshStandardMaterial({ color: isF40Rosso ? '#d4001a' : bodyCol, metalness: isF40Rosso ? 0.18 : 0.72, roughness: 0.14 });
  const dark = new THREE.MeshStandardMaterial({ color: '#0b101b', roughness: 0.36, metalness: 0.35 });
  const chrome = new THREE.MeshStandardMaterial({ color: '#f8fafc', metalness: 0.96, roughness: 0.08, envMapIntensity: 1.6 });
  // =========================================================================
  // BESPOKE REAL-WORLD SILHOUETTES: G-WAGON (10), CYBERTRUCK (11), F1 SF-24 (12)
  // =========================================================================
  if (modelIdx === 10 || modelIdx === 11 || modelIdx === 12) {
    const wheels = [];
    const brakeLightMat = new THREE.MeshBasicMaterial({ color: '#dc2626' });
    const blinkerLMat = new THREE.MeshBasicMaterial({ color: '#856404' });
    const blinkerRMat = new THREE.MeshBasicMaterial({ color: '#856404' });
    const headMat = new THREE.MeshBasicMaterial({ color: '#fef9c3' });
    const headlightBeams = [];
    const wsGlass = new THREE.MeshStandardMaterial({ color: '#0f172a', metalness: 0.85, roughness: 0.12, transparent: true, opacity: 0.42 });
    const wheelMat = new THREE.MeshStandardMaterial({ color: '#111827', roughness: 0.88 });
    const rimFaceMat = new THREE.MeshStandardMaterial({ color: '#e2e8f0', map: _cachedCarRimTex, metalness: 0.82, roughness: 0.22 });
    const steeringWheel = new THREE.Group();
    const swRing = new THREE.Mesh(new THREE.TorusGeometry(0.16, 0.025, 8, 20), dark);
    steeringWheel.add(swRing);
    let driverAvatar = null;
    if (isPlayer && typeof build3DCharacterGroup === 'function') {
      const builtAv = build3DCharacterGroup(Object.assign({}, avatarConfig, { hat: 'none' }));
      driverAvatar = builtAv.group;
      driverAvatar.scale.set(0.42, 0.42, 0.42);
    }

    if (modelIdx === 10) {
      // MERCEDES-AMG G 63 (G-WAGON): Tall boxy SUV, round LED headlights, AMG vertical grille, rear spare tire, side exhausts!
      const gMat = new THREE.MeshStandardMaterial({ color: '#111827', metalness: 0.55, roughness: 0.28 });
      const lower = new THREE.Mesh(new THREE.BoxGeometry(2.04, 0.78, 4.55), gMat);
      lower.position.set(0, 0.76, 0); lower.castShadow = true; grp.add(lower);
      const hood = new THREE.Mesh(new THREE.BoxGeometry(1.94, 0.24, 1.48), gMat);
      hood.position.set(0, 1.24, -1.52); hood.castShadow = true; grp.add(hood);
      const cabin = new THREE.Mesh(new THREE.BoxGeometry(1.96, 0.92, 2.98), gMat);
      cabin.position.set(0, 1.56, 0.72); cabin.castShadow = true; grp.add(cabin);
      // Flat windshield & side/rear windows
      const fWin = new THREE.Mesh(new THREE.BoxGeometry(1.82, 0.72, 0.08), wsGlass);
      fWin.position.set(0, 1.58, -0.78); fWin.rotation.x = -0.14; grp.add(fWin);
      [-0.99, 0.99].forEach(sx => {
        const sWin = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.68, 2.55), wsGlass);
        sWin.position.set(sx, 1.58, 0.72); grp.add(sWin);
      });
      // Iconic Panamericana Vertical-Slat AMG Front Grille + Bull Bar
      const grille = new THREE.Mesh(new THREE.BoxGeometry(1.16, 0.44, 0.12), dark);
      grille.position.set(0, 0.92, -2.28); grp.add(grille);
      for (let sl = -5; sl <= 5; sl++) {
        const slat = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.40, 0.15), chrome);
        slat.position.set(sl * 0.10, 0.92, -2.29); grp.add(slat);
      }
      const star = new THREE.Mesh(new THREE.TorusGeometry(0.14, 0.024, 8, 20), chrome);
      star.position.set(0, 0.92, -2.37); grp.add(star);
      // Iconic Round LED Ring Headlights + Hood Turn Signals
      [-0.78, 0.78].forEach(hx => {
        const ring = new THREE.Mesh(new THREE.TorusGeometry(0.16, 0.03, 8, 20), headMat);
        ring.position.set(hx, 0.92, -2.30); grp.add(ring);
        const hl = new THREE.Mesh(new THREE.CircleGeometry(0.13, 16), headMat);
        hl.position.set(hx, 0.92, -2.31); hl.rotation.y = Math.PI; grp.add(hl);
        const topSig = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.09, 0.22), hx < 0 ? blinkerLMat : blinkerRMat);
        topSig.position.set(hx, 1.38, -2.02); grp.add(topSig);
      });
      // Rear-Mounted Full-Size Spare Tire in Stainless Steel Shell!
      const spareRing = new THREE.Mesh(new THREE.CylinderGeometry(0.46, 0.46, 0.30, 24), chrome);
      spareRing.rotation.x = Math.PI / 2; spareRing.position.set(0, 1.08, 2.40); spareRing.castShadow = true; grp.add(spareRing);
      const spareFace = new THREE.Mesh(new THREE.CylinderGeometry(0.40, 0.40, 0.32, 24), gMat);
      spareFace.rotation.x = Math.PI / 2; spareFace.position.set(0, 1.08, 2.41); grp.add(spareFace);
      // Rear horizontal taillights & AMG side-exit exhaust pipes
      [-0.80, 0.80].forEach(tx => {
        const tl = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.12, 0.08), brakeLightMat);
        tl.position.set(tx, 0.72, 2.29); grp.add(tl);
      });
      [-1.06, 1.06].forEach(ex => {
        const pipe = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.22, 10), chrome);
        pipe.rotation.z = Math.PI / 2; pipe.position.set(ex, 0.36, 0.85); grp.add(pipe);
      });
      steeringWheel.position.set(-0.42, 1.24, -0.35); grp.add(steeringWheel);
      if (driverAvatar) { driverAvatar.position.set(-0.42, 0.42, 0.15); grp.add(driverAvatar); }
      [[-1.02, 0.44, -1.48], [1.02, 0.44, -1.48], [-1.02, 0.44, 1.48], [1.02, 0.44, 1.48]].forEach(([wx, wy, wz]) => {
        const wGrp = new THREE.Group();
        const tire = new THREE.Mesh(new THREE.CylinderGeometry(0.44, 0.44, 0.34, 22), wheelMat);
        tire.rotation.z = Math.PI / 2; tire.castShadow = true;
        const rO = new THREE.Mesh(new THREE.CircleGeometry(0.43, 24), rimFaceMat);
        rO.position.x = wx < 0 ? -0.175 : 0.175; rO.rotation.y = wx < 0 ? -Math.PI / 2 : Math.PI / 2;
        wGrp.add(tire, rO); wGrp.position.set(wx, wy, wz); grp.add(wGrp); wheels.push(wGrp);
      });
    } else if (modelIdx === 11) {
      // TESLA CYBERTRUCK: 30X Cold-Rolled Stainless Steel Triangle Monopitch Exoskeleton + Full-Width Front & Rear Light Bars!
      const steelMat = new THREE.MeshStandardMaterial({ color: '#cbd5e1', metalness: 0.86, roughness: 0.22 });
      const cyberShape = new THREE.Shape();
      cyberShape.moveTo(-2.52, 0.44);
      cyberShape.lineTo(-2.44, 1.04); // angular nose
      cyberShape.lineTo(-0.35, 1.88); // iconic triangle roof peak!
      cyberShape.lineTo(2.48, 1.22);  // sloping tonneau rear bed
      cyberShape.lineTo(2.44, 0.44);  // vertical tailgate
      cyberShape.closePath();
      const cyberGeo = new THREE.ExtrudeGeometry(cyberShape, { depth: 2.02, bevelEnabled: false });
      cyberGeo.translate(0, 0, -1.01);
      const cyberBody = new THREE.Mesh(cyberGeo, steelMat);
      cyberBody.rotation.y = -Math.PI / 2;
      cyberBody.castShadow = true; cyberBody.receiveShadow = true;
      grp.add(cyberBody);
      // Dark tinted glass canopy strip on sides & massive angled windshield
      const ws = new THREE.Mesh(new THREE.PlaneGeometry(1.88, 1.65), wsGlass);
      ws.position.set(0, 1.50, -1.35); ws.rotation.x = -1.16; grp.add(ws);
      // Iconic Full-Width Front White LED DRL Blade Light Bar!
      const frontBar = new THREE.Mesh(new THREE.BoxGeometry(2.04, 0.08, 0.08), headMat);
      frontBar.position.set(0, 1.01, -2.47); grp.add(frontBar);
      // Iconic Full-Width Rear Red LED Tailgate Light Bar!
      const rearBar = new THREE.Mesh(new THREE.BoxGeometry(2.04, 0.09, 0.08), brakeLightMat);
      rearBar.position.set(0, 1.18, 2.48); grp.add(rearBar);
      // Angular Black Cybertruck Bumpers & Side Trim
      const fBump = new THREE.Mesh(new THREE.BoxGeometry(2.08, 0.28, 0.22), dark);
      fBump.position.set(0, 0.46, -2.50); grp.add(fBump);
      const rBump = new THREE.Mesh(new THREE.BoxGeometry(2.08, 0.28, 0.22), dark);
      rBump.position.set(0, 0.46, 2.46); grp.add(rBump);
      steeringWheel.position.set(-0.42, 1.16, -0.55); grp.add(steeringWheel);
      if (driverAvatar) { driverAvatar.scale.set(0.40, 0.40, 0.40); driverAvatar.position.set(-0.42, 0.34, -0.05); grp.add(driverAvatar); }
      [[-1.06, 0.45, -1.62], [1.06, 0.45, -1.62], [-1.06, 0.45, 1.58], [1.06, 0.45, 1.58]].forEach(([wx, wy, wz]) => {
        const wGrp = new THREE.Group();
        const tire = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.45, 0.36, 22), wheelMat);
        tire.rotation.z = Math.PI / 2; tire.castShadow = true;
        const aeroCap = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.32, 0.38, 7), dark);
        aeroCap.rotation.z = Math.PI / 2;
        wGrp.add(tire, aeroCap); wGrp.position.set(wx, wy, wz); grp.add(wGrp); wheels.push(wGrp);
      });
    } else if (modelIdx === 12) {
      // FERRARI SF-24 FORMULA 1: Open-Wheel Single-Seater, Wide Front Wing, Sidepods with Yellow & White Stripes, Halo, Airbox & DRS Rear Wing!
      const f1Red = new THREE.MeshStandardMaterial({ color: '#dc2626', metalness: 0.35, roughness: 0.32 });
      const f1Yel = new THREE.MeshStandardMaterial({ color: '#facc15', roughness: 0.3 });
      const f1Wht = new THREE.MeshStandardMaterial({ color: '#f8fafc', roughness: 0.3 });
      // Narrow pointed F1 monocoque nose & chassis
      const nose = new THREE.Mesh(new THREE.BoxGeometry(0.54, 0.34, 3.65), f1Red);
      nose.position.set(0, 0.44, -0.65); nose.castShadow = true; grp.add(nose);
      const noseTip = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.22, 1.15), f1Red);
      noseTip.position.set(0, 0.36, -2.55); noseTip.castShadow = true; grp.add(noseTip);
      // SF-24 Longitudinal Yellow & White Stripes along the nose & sidepods!
      const yStripe = new THREE.Mesh(new THREE.BoxGeometry(0.10, 0.02, 4.1), f1Yel);
      yStripe.position.set(-0.07, 0.62, -0.75); grp.add(yStripe);
      const wStripe = new THREE.Mesh(new THREE.BoxGeometry(0.10, 0.02, 4.1), f1Wht);
      wStripe.position.set(0.07, 0.62, -0.75); grp.add(wStripe);
      // Sculpted F1 Sidepods & Floor
      const floor = new THREE.Mesh(new THREE.BoxGeometry(1.75, 0.06, 3.4), dark);
      floor.position.set(0, 0.16, 0.25); grp.add(floor);
      [-0.64, 0.64].forEach(sx => {
        const pod = new THREE.Mesh(new THREE.BoxGeometry(0.58, 0.44, 2.05), f1Red);
        pod.position.set(sx, 0.44, 0.35); pod.castShadow = true; grp.add(pod);
        const pYel = new THREE.Mesh(new THREE.BoxGeometry(0.60, 0.06, 1.85), f1Yel);
        pYel.position.set(sx, 0.56, 0.35); grp.add(pYel);
      });
      // Overhead Airbox + Shark Fin Engine Cover
      const airbox = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.58, 1.75), f1Red);
      airbox.position.set(0, 0.86, 0.95); airbox.castShadow = true; grp.add(airbox);
      // Cockpit Safety Halo!
      const haloArc = new THREE.Mesh(new THREE.TorusGeometry(0.36, 0.045, 8, 18, Math.PI), dark);
      haloArc.rotation.x = Math.PI / 2; haloArc.position.set(0, 0.86, -0.15); grp.add(haloArc);
      const haloPillar = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.34, 8), dark);
      haloPillar.position.set(0, 0.72, -0.50); haloPillar.rotation.x = 0.35; grp.add(haloPillar);
      // Wide Multi-Element F1 Front Wing + Endplates
      const fWing = new THREE.Mesh(new THREE.BoxGeometry(2.26, 0.07, 0.56), f1Red);
      fWing.position.set(0, 0.22, -2.75); fWing.castShadow = true; grp.add(fWing);
      [-1.13, 1.13].forEach(ex => {
        const fep = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.32, 0.62), f1Red);
        fep.position.set(ex, 0.34, -2.75); grp.add(fep);
      });
      // Tall F1 Rear DRS Wing + Endplates + Rain Light
      const rWing = new THREE.Mesh(new THREE.BoxGeometry(1.52, 0.08, 0.44), dark);
      rWing.position.set(0, 1.18, 2.22); rWing.castShadow = true; grp.add(rWing);
      const rWingTop = new THREE.Mesh(new THREE.BoxGeometry(1.52, 0.06, 0.22), f1Red);
      rWingTop.position.set(0, 1.34, 2.30); grp.add(rWingTop);
      [-0.76, 0.76].forEach(ex => {
        const rep = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.56, 0.56), f1Red);
        rep.position.set(ex, 1.12, 2.22); grp.add(rep);
      });
      const rainLight = new THREE.Mesh(new THREE.BoxGeometry(0.10, 0.22, 0.08), brakeLightMat);
      rainLight.position.set(0, 0.42, 2.35); grp.add(rainLight);
      // Carbon Suspension Arms to Open Wheels
      [-1.78, 1.55].forEach(az => {
        const axle = new THREE.Mesh(new THREE.BoxGeometry(2.1, 0.05, 0.08), dark);
        axle.position.set(0, 0.38, az); grp.add(axle);
      });
      steeringWheel.position.set(0, 0.66, -0.52); grp.add(steeringWheel);
      if (driverAvatar) { driverAvatar.scale.set(0.30, 0.30, 0.30); driverAvatar.position.set(0, 0.04, -0.02); grp.add(driverAvatar); }
      // Exposed Wide F1 Slick Tires with Ferrari Red & Yellow Wheel Covers
      [[-1.08, 0.38, -1.78], [1.08, 0.38, -1.78], [-1.12, 0.41, 1.55], [1.12, 0.41, 1.55]].forEach(([wx, wy, wz], wi) => {
        const wGrp = new THREE.Group();
        const rad = wi >= 2 ? 0.41 : 0.38;
        const wid = wi >= 2 ? 0.46 : 0.38;
        const tire = new THREE.Mesh(new THREE.CylinderGeometry(rad, rad, wid, 22), wheelMat);
        tire.rotation.z = Math.PI / 2; tire.castShadow = true;
        const cover = new THREE.Mesh(new THREE.CircleGeometry(rad * 0.72, 20), f1Red);
        cover.position.x = wx < 0 ? -wid/2 - 0.01 : wid/2 + 0.01;
        cover.rotation.y = wx < 0 ? -Math.PI / 2 : Math.PI / 2;
        const rimRing = new THREE.Mesh(new THREE.TorusGeometry(rad * 0.72, 0.025, 6, 20), f1Yel);
        rimRing.position.x = wx < 0 ? -wid/2 - 0.015 : wid/2 + 0.015;
        rimRing.rotation.y = Math.PI / 2;
        wGrp.add(tire, cover, rimRing); wGrp.position.set(wx, wy, wz); grp.add(wGrp); wheels.push(wGrp);
      });
    }

    return { grp, wheels, brakeLightMat, steeringWheel, blinkerLMat, blinkerRMat, headMat, headlightBeams, exteriorGlass: [], windshieldMat: wsGlass, driverAvatar };
  }

  const glass = (typeof THREE.MeshPhysicalMaterial === 'function')
    ? new THREE.MeshPhysicalMaterial({ color: '#0a1120', metalness: 0.9, roughness: 0.04, clearcoat: 1.0, transparent: true, opacity: 0.84, envMapIntensity: 1.7 })
    : new THREE.MeshStandardMaterial({ color: '#0f172a', metalness: 0.92, roughness: 0.06, transparent: true, opacity: 0.82 });
  const wheelMat = new THREE.MeshStandardMaterial({ color: '#0f131a', roughness: 0.86 });
  const rimMat = new THREE.MeshStandardMaterial({ color: '#e2e8f0', metalness: 0.88, roughness: 0.16 });
  const caliperMat = new THREE.MeshStandardMaterial({ color: '#ef4444', roughness: 0.35 });

  // Soft ambient occlusion contact shadow under chassis
  const aoShadow = new THREE.Mesh(
    new THREE.PlaneGeometry(2.52, 4.85),
    new THREE.MeshBasicMaterial({ color: '#000000', transparent: true, opacity: 0.48, depthWrite: false })
  );
  aoShadow.rotation.x = -Math.PI / 2;
  aoShadow.position.y = 0.032;
  grp.add(aoShadow);

  // Sleek Sculpted Aerodynamic Supercar Chassis (smooth curved bezier profile + rounded bevels, no boxy squares!)
  const bodyShape = new THREE.Shape();
  bodyShape.moveTo(-2.14, 0.24);
  bodyShape.quadraticCurveTo(-2.24, 0.36, -2.14, 0.48);
  bodyShape.bezierCurveTo(-1.86, 0.68, -1.42, 0.76, -1.04, 0.76);
  bodyShape.quadraticCurveTo(-0.84, 0.76, -0.72, 0.74);
  // Hollow recessed cockpit interior floor (no body cutting across the seats!)
  bodyShape.lineTo(-0.62, 0.36);
  bodyShape.lineTo(0.76, 0.36);
  bodyShape.lineTo(0.90, 0.78);
  bodyShape.quadraticCurveTo(1.06, 0.80, 1.24, 0.79);
  bodyShape.bezierCurveTo(1.68, 0.78, 2.02, 0.74, 2.16, 0.64);
  bodyShape.quadraticCurveTo(2.22, 0.48, 2.16, 0.30);
  bodyShape.quadraticCurveTo(2.04, 0.22, 1.88, 0.22);
  bodyShape.lineTo(-1.92, 0.22);
  bodyShape.quadraticCurveTo(-2.06, 0.22, -2.14, 0.24);
  bodyShape.closePath();
  const bodyGeo = new THREE.ExtrudeGeometry(bodyShape, { depth: 1.84, bevelEnabled: true, bevelThickness: 0.14, bevelSize: 0.11, bevelSegments: 8, curveSegments: 16 });
  bodyGeo.translate(0, 0, -0.92);
  const bodyMesh = new THREE.Mesh(bodyGeo, paint);
  bodyMesh.rotation.y = -Math.PI / 2;
  bodyMesh.castShadow = true; bodyMesh.receiveShadow = true;
  grp.add(bodyMesh);

  // Sculpted Curved Front & Rear Fender Wheel-Arch Haunches (smooth real-life supercar curves over all 4 wheels!)
  const archShape = new THREE.Shape();
  archShape.moveTo(-0.58, 0.28);
  archShape.bezierCurveTo(-0.56, 0.78, 0.56, 0.78, 0.58, 0.28);
  archShape.lineTo(0.42, 0.28);
  archShape.bezierCurveTo(0.38, 0.62, -0.38, 0.62, -0.42, 0.28);
  archShape.closePath();
  const archGeo = new THREE.ExtrudeGeometry(archShape, { depth: 0.12, bevelEnabled: true, bevelThickness: 0.05, bevelSize: 0.04, bevelSegments: 6, curveSegments: 16 });
  archGeo.translate(0, 0, -0.06);
  [-1.00, 1.00].forEach(sx => {
    [-1.34, 1.34].forEach(wz => {
      const haunch = new THREE.Mesh(archGeo, paint);
      haunch.rotation.y = -Math.PI / 2;
      haunch.position.set(sx, 0.14, wz);
      haunch.castShadow = true;
      grp.add(haunch);
    });
  });

  // Sculpted Curved Side Doors, Aerodynamic Intakes & Dark Interior Cockpit Floor
  const doorShape = new THREE.Shape();
  doorShape.moveTo(-0.76, 0.34);
  doorShape.quadraticCurveTo(-0.78, 0.74, -0.64, 0.76);
  doorShape.quadraticCurveTo(0.0, 0.80, 0.68, 0.76);
  doorShape.quadraticCurveTo(0.78, 0.72, 0.76, 0.34);
  doorShape.closePath();
  const doorGeo = new THREE.ExtrudeGeometry(doorShape, { depth: 0.10, bevelEnabled: true, bevelThickness: 0.04, bevelSize: 0.035, bevelSegments: 5 });
  doorGeo.translate(0, 0, -0.05);
  [-0.97, 0.97].forEach(sx => {
    const doorPanel = new THREE.Mesh(doorGeo, paint);
    doorPanel.rotation.y = -Math.PI / 2;
    doorPanel.position.set(sx, 0, 0.08);
    doorPanel.castShadow = true;
    grp.add(doorPanel);
    if (modelIdx !== 13 && modelIdx !== 14) {
      const intakeShape = new THREE.Shape();
      intakeShape.moveTo(-0.42, -0.10);
      intakeShape.quadraticCurveTo(0.0, -0.13, 0.42, -0.06);
      intakeShape.quadraticCurveTo(0.45, 0.08, 0.32, 0.12);
      intakeShape.quadraticCurveTo(-0.10, 0.11, -0.42, 0.04);
      intakeShape.closePath();
      const intakeGeo = new THREE.ExtrudeGeometry(intakeShape, { depth: 0.08, bevelEnabled: true, bevelThickness: 0.02, bevelSize: 0.02, bevelSegments: 4 });
      intakeGeo.translate(0, 0, -0.04);
      const intake = new THREE.Mesh(intakeGeo, dark);
      intake.rotation.y = -Math.PI / 2;
      intake.position.set(sx * 1.05, 0.51, 0.50);
      grp.add(intake);
    } else {
      // Exact Ferrari F40 recessed upper & lower side air ducts (flush on door, matching side photo!)
      const upperDuct = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.14, 0.34), dark);
      upperDuct.position.set(sx * 1.04, 0.66, 0.62);
      grp.add(upperDuct);
      const lowerDuct = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.13, 0.44), dark);
      lowerDuct.position.set(sx * 1.04, 0.38, 0.56);
      grp.add(lowerDuct);
    }
  });
  const cockpitFloor = new THREE.Mesh(new THREE.BoxGeometry(1.76, 0.04, 1.44), dark);
  cockpitFloor.position.set(0, 0.42, 0.06);
  grp.add(cockpitFloor);
  const splitter = new THREE.Mesh(new THREE.BoxGeometry(2.10, 0.08, 0.46), dark);
  splitter.position.set(0, 0.22, -2.02); grp.add(splitter);
  const grille = new THREE.Mesh(new THREE.BoxGeometry(1.38, 0.22, 0.08), dark);
  grille.position.set(0, 0.36, -2.17); grp.add(grille);
  const mIdx = (typeof modelIdx === 'number') ? modelIdx : 0;
  if (modelIdx !== 13 && modelIdx !== 14) {
    const diffuser = new THREE.Mesh(new THREE.BoxGeometry(1.92, 0.18, 0.22), dark);
    diffuser.position.set(0, 0.26, 2.14); grp.add(diffuser);
    const exL = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.22, 10), chrome);
    exL.rotation.x = Math.PI / 2; exL.position.set(-0.56, 0.26, 2.22); grp.add(exL);
    const exR = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.22, 10), chrome);
    exR.rotation.x = Math.PI / 2; exR.position.set(0.56, 0.26, 2.22); grp.add(exR);
    const plateTags = ['F-488-GT', 'GT-R35-75', 'LB-610-FR', 'GT3-911-P', 'GR-90-PAR'];
    const plateTex = makeParisPlateTexture(plateTags[mIdx % plateTags.length]);
    const plate = new THREE.Mesh(new THREE.PlaneGeometry(0.62, 0.15), new THREE.MeshBasicMaterial({ map: plateTex }));
    plate.position.set(0, 0.38, 2.275); grp.add(plate);
  }

  // Real-Life Brand Logo Emblems mounted 100% FLUSH on the front bumper & rear trunk (zero floating!)
  const badgeTex = makeCarBadgeTexture(mIdx);
  const badgeMat = new THREE.MeshStandardMaterial({ map: badgeTex, transparent: true, alphaTest: 0.15, metalness: 0.55, roughness: 0.18, envMapIntensity: 1.5 });
  if (modelIdx !== 13 && modelIdx !== 14) {
    const frontGrilleLogo = new THREE.Mesh(new THREE.PlaneGeometry(0.26, 0.26), badgeMat);
    frontGrilleLogo.rotation.y = Math.PI;
    frontGrilleLogo.position.set(0, 0.48, -2.285); grp.add(frontGrilleLogo);
    const rearLogo = new THREE.Mesh(new THREE.PlaneGeometry(0.25, 0.25), badgeMat);
    rearLogo.position.set(0, 0.67, 2.285); grp.add(rearLogo);
  }

  // Side Door Racing Livery Decal flush on both doors (skipped on clean real-life Ferrari F40!)
  if (modelIdx !== 13 && modelIdx !== 14) {
    const sideTex = makeSideLiveryTexture(mIdx);
    const sideMat = new THREE.MeshBasicMaterial({ map: sideTex, transparent: true });
    const sideL = new THREE.Mesh(new THREE.PlaneGeometry(1.75, 0.34), sideMat);
    sideL.position.set(-1.055, 0.46, -0.05); sideL.rotation.y = -Math.PI / 2; grp.add(sideL);
    const sideR = new THREE.Mesh(new THREE.PlaneGeometry(1.75, 0.34), sideMat);
    sideR.position.set(1.055, 0.46, -0.05); sideR.rotation.y = Math.PI / 2; grp.add(sideR);
  }

  // Rear Engine Deck Louvers & Brand-Specific Racing Stripe Details
  if (mIdx === 0) {
    // Ferrari Italian Tricolore Stripe: smoothly CURVED down the sloped hood to the top of the front logo + Roof + Rear Deck!
    const mG = new THREE.MeshBasicMaterial({ color: '#16a34a' });
    const mW = new THREE.MeshBasicMaterial({ color: '#ffffff' });
    const mR = new THREE.MeshBasicMaterial({ color: '#dc2626' });
    // Curved hood ribbon matching exact bodyShape quadratic curve from windshield (-0.80) down to front nose (-2.16)
    const hoodPts = [
      [-0.80, 0.835], [-1.05, 0.832], [-1.32, 0.818], [-1.58, 0.785],
      [-1.82, 0.732], [-2.02, 0.655], [-2.16, 0.565]
    ];
    for (let hi = 0; hi < hoodPts.length - 1; hi++) {
      const [z1, y1] = hoodPts[hi], [z2, y2] = hoodPts[hi + 1];
      const dz = z2 - z1, dy = y2 - y1;
      const segLen = Math.hypot(dz, dy) + 0.025;
      const tiltX = Math.atan2(dy, -dz);
      const mz = (z1 + z2) / 2, my = (y1 + y2) / 2;
      [[-0.10, mG], [0, mW], [0.10, mR]].forEach(([ox, mat]) => {
        const seg = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.014, segLen), mat);
        seg.position.set(ox, my, mz);
        seg.rotation.x = tiltX;
        grp.add(seg);
      });
    }
    // Roof & Rear Deck Italian Tricolore Stripes
    [[0.18, 1.318, 1.32], [1.54, 0.875, 1.04]].forEach(([sz, sy, slen]) => {
      [[-0.10, mG], [0, mW], [0.10, mR]].forEach(([ox, mat]) => {
        const st = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.015, slen), mat);
        st.position.set(ox, sy, sz);
        grp.add(st);
      });
    });
  } else if (mIdx === 1 || mIdx === 2) {
    // Louvered Supercar Rear Engine Slats
    for (let lv = 0; lv < 4; lv++) {
      const slat = new THREE.Mesh(new THREE.BoxGeometry(1.18, 0.03, 0.14), dark);
      slat.position.set(0, 0.79, 1.25 + lv * 0.20);
      grp.add(slat);
    }
  }

  // Exact Ferrari F40 Curved Teardrop Greenhouse (matches real side photo: sleek raked windshield, curved teardrop side windows with flush hollow black gasket, red A/C pillars & flat red roof!)
  const wsGlass = (typeof THREE.MeshPhysicalMaterial === 'function')
    ? new THREE.MeshPhysicalMaterial({ color: '#bae6fd', metalness: 0.15, roughness: 0.04, clearcoat: 1.0, transparent: true, opacity: 0.32, depthWrite: false, side: THREE.DoubleSide, envMapIntensity: 1.5 })
    : new THREE.MeshStandardMaterial({ color: '#bae6fd', metalness: 0.25, roughness: 0.08, transparent: true, opacity: 0.32, depthWrite: false, side: THREE.DoubleSide });
  // Helper for flush tapered front/rear glass (wider at bottom, narrower at roof to match inward side-window tumblehome!)
  const makeTaperedGlass = (botW, topW, h) => {
    const s = new THREE.Shape();
    s.moveTo(-botW / 2, -h / 2);
    s.lineTo(botW / 2, -h / 2);
    s.lineTo(topW / 2, h / 2);
    s.lineTo(-topW / 2, h / 2);
    s.closePath();
    return new THREE.ShapeGeometry(s);
  };
  // 1. Sleek Raked Front Windshield (z = -0.84..-0.22, y = 0.76..1.22, tapers cleanly from 1.72m hood to 1.50m roof!)
  const windshield = new THREE.Mesh(makeTaperedGlass(1.72, 1.50, 0.77), wsGlass);
  windshield.position.set(0, 0.99, -0.53);
  windshield.rotation.x = 0.93;
  grp.add(windshield);
  // 2. Sleek Fastback Rear Engine-Cover Window (z = +0.44..+1.14, y = 1.22..0.78, tapers from 1.50m roof to 1.74m deck!)
  const rearWin = new THREE.Mesh(makeTaperedGlass(1.74, 1.50, 0.83), wsGlass);
  rearWin.position.set(0, 1.00, 0.79);
  rearWin.rotation.x = -1.01;
  grp.add(rearWin);
  // 3 & 4. Exact F40 Curved Teardrop Side Windows + 100% Flush Hollow Black Gasket Ring (ZERO overhanging black loops!)
  const sideWinShape = new THREE.Shape();
  sideWinShape.moveTo(0.76, 0.78);
  sideWinShape.lineTo(0.24, 1.18);
  sideWinShape.bezierCurveTo(-0.08, 1.21, -0.54, 1.08, -0.98, 0.78);
  sideWinShape.lineTo(0.76, 0.78);
  sideWinShape.closePath();
  const sideWinGeo = new THREE.ShapeGeometry(sideWinShape, 32);
  // Outer gasket shape (only 0.022m border around the exact teardrop window, with inner hole = exact window!)
  const gasketOuter = new THREE.Shape();
  gasketOuter.moveTo(0.80, 0.76);
  gasketOuter.lineTo(0.25, 1.205);
  gasketOuter.bezierCurveTo(-0.08, 1.235, -0.56, 1.105, -1.03, 0.76);
  gasketOuter.lineTo(0.80, 0.76);
  gasketOuter.closePath();
  const gasketHole = new THREE.Path();
  gasketHole.moveTo(0.76, 0.78);
  gasketHole.lineTo(0.24, 1.18);
  gasketHole.bezierCurveTo(-0.08, 1.21, -0.54, 1.08, -0.98, 0.78);
  gasketHole.lineTo(0.76, 0.78);
  gasketHole.closePath();
  gasketOuter.holes.push(gasketHole);
  const gasketGeo = new THREE.ExtrudeGeometry(gasketOuter, { depth: 0.02, bevelEnabled: false, curveSegments: 32 });
  gasketGeo.translate(0, 0, -0.01);
  // Red swept fastback C-pillar / roofline sail panel behind the curved window (matching F40 photo!)
  const cPillarShape = new THREE.Shape();
  cPillarShape.moveTo(0.26, 1.21);
  cPillarShape.lineTo(-0.44, 1.21);
  cPillarShape.lineTo(-1.14, 0.76);
  cPillarShape.lineTo(-1.02, 0.76);
  cPillarShape.bezierCurveTo(-0.56, 1.105, -0.08, 1.235, 0.25, 1.205);
  cPillarShape.closePath();
  const cPillarGeo = new THREE.ExtrudeGeometry(cPillarShape, { depth: 0.045, bevelEnabled: false, curveSegments: 24 });
  cPillarGeo.translate(0, 0, -0.022);
  [-1, 1].forEach(side => {
    const winGrp = new THREE.Group();
    winGrp.position.set(side * 0.87, 0.76, 0);
    winGrp.rotation.z = side * 0.22; // sleek supercar inward tumblehome!
    const swMesh = new THREE.Mesh(sideWinGeo, wsGlass);
    swMesh.rotation.y = Math.PI / 2;
    swMesh.position.y = -0.76;
    winGrp.add(swMesh);
    const gasketMesh = new THREE.Mesh(gasketGeo, dark);
    gasketMesh.rotation.y = Math.PI / 2;
    gasketMesh.position.y = -0.76;
    winGrp.add(gasketMesh);
    const sailMesh = new THREE.Mesh(cPillarGeo, paint);
    sailMesh.rotation.y = Math.PI / 2;
    sailMesh.position.y = -0.76;
    winGrp.add(sailMesh);
    // Thin red A-pillar framing the front edge of the side window
    const aPillar = new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.76, 0.05), paint);
    aPillar.position.set(0, 0.23, -0.53);
    aPillar.rotation.x = 0.93;
    winGrp.add(aPillar);
    // Clean thin vertical F40 sliding-window divider bar inside the side glass
    const divBar = new THREE.Mesh(new THREE.BoxGeometry(0.015, 0.36, 0.022), dark);
    divBar.position.set(0, 0.20, 0.22);
    winGrp.add(divBar);
    grp.add(winGrp);
  });
  // Sleek, thin, flat red roof flush between the angled red A-pillars & C-pillars (NO puffy curved dome on top!)
  const roof = new THREE.Mesh(new THREE.BoxGeometry(1.54, 0.035, 0.70), paint);
  roof.position.set(0, 1.215, 0.10); roof.castShadow = true; grp.add(roof);

  // Sleek Teardrop Aerodynamic Side Mirrors (no boxy squares!)
  [-1.04, 1.04].forEach(mx => {
    const mir = new THREE.Mesh(new THREE.SphereGeometry(0.09, 14, 10), paint);
    mir.scale.set(1.35, 0.68, 1.05);
    mir.position.set(mx, 0.82, -0.52); grp.add(mir);
    const stalk = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.024, 0.14, 8), dark);
    stalk.rotation.z = mx < 0 ? -0.85 : 0.85;
    stalk.position.set(mx * 0.92, 0.77, -0.52); grp.add(stalk);
  });

  let steeringWheel = null;
  let driverAvatar = null;
  const headlightBeams = [];
  let brakeLightMat = new THREE.MeshBasicMaterial({ color: '#991b1b' });
  if (isPlayer) {
    if (mIdx !== 0 && mIdx !== 13 && mIdx !== 14) {
      const stripeMat = new THREE.MeshStandardMaterial({ color: stripeCol || '#f8fafc', roughness: 0.25 });
      const hoodPts2 = [[-0.80, 0.835], [-1.05, 0.832], [-1.32, 0.818], [-1.58, 0.785], [-1.82, 0.732], [-2.02, 0.655], [-2.16, 0.565]];
      for (let hi = 0; hi < hoodPts2.length - 1; hi++) {
        const [z1, y1] = hoodPts2[hi], [z2, y2] = hoodPts2[hi + 1];
        const dz = z2 - z1, dy = y2 - y1;
        const stp = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.014, Math.hypot(dz, dy) + 0.025), stripeMat);
        stp.position.set(0, (y1 + y2) / 2, (z1 + z2) / 2);
        stp.rotation.x = Math.atan2(dy, -dz);
        grp.add(stp);
      }
      [[0.18, 1.318, 1.32], [1.54, 0.875, 1.04]].forEach(([sz, sy, slen]) => {
        const stp = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.015, slen), stripeMat);
        stp.position.set(0, sy, sz); grp.add(stp);
      });
    }
    if (mIdx === 0) {
      // Real Ferrari 488 GTB Signature Details: sleek integrated rear blown spoiler, visible Red V8 Engine Bay, Yellow Scuderia Fender Shields, F1 Diffuser Fins & Rain Light!
      const ducktail = new THREE.Mesh(new THREE.BoxGeometry(1.94, 0.08, 0.22), paint);
      ducktail.position.set(0, 0.85, 2.04); ducktail.rotation.x = 0.28; grp.add(ducktail);

      // Visible Red Twin-Turbo V8 Engine under clear rear engine deck glass!
      const engineBay = new THREE.Mesh(new THREE.BoxGeometry(1.18, 0.18, 0.82), dark);
      engineBay.position.set(0, 0.78, 1.48); grp.add(engineBay);
      const v8RedMat = new THREE.MeshStandardMaterial({ color: '#dc2626', metalness: 0.45, roughness: 0.3 });
      [-0.24, 0.24].forEach(vx => {
        const bank = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.12, 0.62), v8RedMat);
        bank.position.set(vx, 0.88, 1.48); bank.rotation.z = vx < 0 ? 0.28 : -0.28; grp.add(bank);
      });
      const intakeMan = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.07, 0.56), chrome);
      intakeMan.position.set(0, 0.90, 1.48); grp.add(intakeMan);
      const engGlass = new THREE.Mesh(new THREE.PlaneGeometry(1.16, 0.78), wsGlass);
      engGlass.rotation.x = -Math.PI / 2 + 0.08;
      engGlass.position.set(0, 0.94, 1.48); grp.add(engGlass);

      // Iconic Yellow Scuderia Ferrari Shields on BOTH Front Fenders!
      [-1.056, 1.056].forEach(fx => {
        const fShield = new THREE.Mesh(new THREE.PlaneGeometry(0.18, 0.20), badgeMat);
        fShield.position.set(fx, 0.58, -1.02);
        fShield.rotation.y = fx < 0 ? -Math.PI / 2 : Math.PI / 2;
        grp.add(fShield);
      });

      // Aggressive 4-Fin F1 Rear Diffuser + Central Red F1 Rain Light!
      [-0.62, -0.24, 0.24, 0.62].forEach(dfx => {
        const fin = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.16, 0.28), dark);
        fin.position.set(dfx, 0.24, 2.22); grp.add(fin);
      });
      const f1Light = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.09, 0.06), new THREE.MeshBasicMaterial({ color: '#ff1e1e' }));
      f1Light.position.set(0, 0.24, 2.28); grp.add(f1Light);

      // Swept-Back Ferrari Fender LED Headlight Blades!
      const drlMat = new THREE.MeshBasicMaterial({ color: '#f8fafc' });
      [-0.74, 0.74].forEach(hx => {
        const blade = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.05, 0.52), drlMat);
        blade.position.set(hx, 0.66, -1.78);
        blade.rotation.x = 0.26;
        blade.rotation.y = hx < 0 ? 0.16 : -0.16;
        grp.add(blade);
      });
    } else if (mIdx === 1) {
      // Real Nissan GT-R R35: Body-Color Rear Wing w/ Endplates, Twin NACA Hood Vents, Quad Titanium Exhausts & Angled DRLs
      const wing = new THREE.Mesh(new THREE.BoxGeometry(2.04, 0.07, 0.34), paint);
      wing.position.set(0, 1.06, 1.96); wing.castShadow = true; grp.add(wing);
      [-0.98, 0.98].forEach(ex => {
        const endp = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.22, 0.38), paint);
        endp.position.set(ex, 1.04, 1.96); grp.add(endp);
      });
      [-0.64, 0.64].forEach(sx => {
        const st = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.26, 0.16), dark);
        st.position.set(sx, 0.92, 1.94); grp.add(st);
      });
      // Twin NACA Hood Vents
      [-0.42, 0.42].forEach(vx => {
        const vent = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.02, 0.36), dark);
        vent.position.set(vx, 0.80, -1.42); vent.rotation.x = -0.14; grp.add(vent);
      });
      // Quad Titanium Exhausts (2 extra outer tips)
      const tiMat = new THREE.MeshStandardMaterial({ color: '#38bdf8', metalness: 0.9, roughness: 0.15 });
      [-0.74, 0.74].forEach(tx => {
        const ex2 = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.065, 0.22, 10), tiMat);
        ex2.rotation.x = Math.PI / 2; ex2.position.set(tx, 0.26, 2.24); grp.add(ex2);
      });
      // Chrome V-Motion Front Grille Surround
      const vBar = new THREE.Mesh(new THREE.BoxGeometry(1.44, 0.04, 0.06), chrome);
      vBar.position.set(0, 0.49, -2.26); grp.add(vBar);
    } else if (mIdx === 2) {
      // Real Lamborghini Huracan EVO: Y-Shaped LED DRLs, Visible Gold/Carbon V10 Engine, High-Mount Dual Center Exhausts & Carbon Side Canards
      const drlMat = new THREE.MeshBasicMaterial({ color: '#ffffff' });
      [-0.72, 0.72].forEach(hx => {
        const yMain = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.045, 0.08), drlMat);
        yMain.position.set(hx, 0.56, -2.27); grp.add(yMain);
        const yFork = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.04, 0.08), drlMat);
        yFork.position.set(hx + (hx < 0 ? 0.12 : -0.12), 0.60, -2.26);
        yFork.rotation.z = hx < 0 ? 0.55 : -0.55; grp.add(yFork);
      });
      // High-Mount Dual Center Exhausts (Huracan EVO trademark!)
      [-0.22, 0.22].forEach(cx => {
        const hex = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.075, 0.20, 8), chrome);
        hex.rotation.x = Math.PI / 2; hex.position.set(cx, 0.48, 2.25); grp.add(hex);
      });
      // Low-Profile Carbon Performante Wing + Aggressive Carbon Side Blades
      const pWing = new THREE.Mesh(new THREE.BoxGeometry(1.96, 0.06, 0.28), dark);
      pWing.position.set(0, 0.99, 1.98); grp.add(pWing);
      [-0.62, 0.62].forEach(sx => {
        const st = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.18, 0.14), dark);
        st.position.set(sx, 0.89, 1.96); grp.add(st);
      });
      [-1.08, 1.08].forEach(cx => {
        const skirt = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.08, 2.2), dark);
        skirt.position.set(cx, 0.22, 0.0); grp.add(skirt);
      });
    } else if (mIdx === 3) {
      // Real Porsche 911 GT3 RS: Iconic Round Halo Headlights, Huge Swan-Neck Motorsport Wing, Front Fender Louvers & Center Exhausts
      const haloMat = new THREE.MeshBasicMaterial({ color: '#f8fafc' });
      [-0.72, 0.72].forEach(hx => {
        const halo = new THREE.Mesh(new THREE.TorusGeometry(0.14, 0.025, 8, 20), haloMat);
        halo.position.set(hx, 0.62, -2.14); halo.rotation.x = -0.35; grp.add(halo);
      });
      // Massive GT3 RS Swan-Neck Rear Wing + Tall Endplates
      const gtWing = new THREE.Mesh(new THREE.BoxGeometry(2.18, 0.08, 0.42), dark);
      gtWing.position.set(0, 1.18, 1.96); gtWing.castShadow = true; grp.add(gtWing);
      [-1.09, 1.09].forEach(ex => {
        const ep = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.32, 0.48), dark);
        ep.position.set(ex, 1.16, 1.96); grp.add(ep);
      });
      [-0.56, 0.56].forEach(sx => {
        const st = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.38, 0.16), dark);
        st.position.set(sx, 0.98, 1.94); grp.add(st);
      });
      // Carbon Front Fender GT3 RS Air Louvers above front wheels
      [-0.86, 0.86].forEach(fx => {
        for (let lv = 0; lv < 3; lv++) {
          const louv = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.025, 0.07), dark);
          louv.position.set(fx, 0.79, -1.48 + lv * 0.12); grp.add(louv);
        }
      });
      // Dual Center Exhausts
      [-0.14, 0.14].forEach(cx => {
        const pex = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.22, 10), chrome);
        pex.rotation.x = Math.PI / 2; pex.position.set(cx, 0.26, 2.24); grp.add(pex);
      });
    } else if (mIdx !== 13 && mIdx !== 14) {
      // Real Toyota GR Supra: Integrated Ducktail Spoiler, Swept LED Headlight Bars, F1 Rear Fog Light & Carbon Side Vents
      const duck = new THREE.Mesh(new THREE.BoxGeometry(1.90, 0.09, 0.24), paint);
      duck.position.set(0, 0.86, 2.04); duck.rotation.x = 0.34; grp.add(duck);
      const f1Fog = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.08, 0.06), new THREE.MeshBasicMaterial({ color: '#ef4444' }));
      f1Fog.position.set(0, 0.24, 2.28); grp.add(f1Fog);
      const drlMat = new THREE.MeshBasicMaterial({ color: '#f8fafc' });
      [-0.72, 0.72].forEach(hx => {
        const bar = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.045, 0.08), drlMat);
        bar.position.set(hx, 0.56, -2.27); bar.rotation.z = hx < 0 ? -0.14 : 0.14; grp.add(bar);
      });
      [-1.06, 1.06].forEach(sx => {
        const acc = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.18, 0.42), new THREE.MeshStandardMaterial({ color: '#f97316', roughness: 0.4 }));
        acc.position.set(sx, 0.36, -0.92); grp.add(acc);
      });
    }
    // Detailed Forza-style Cockpit Interior (positioned cleanly in lower third so the Paris road is 100% clear!)
    if (mIdx !== 13 && mIdx !== 14) {
      const dash = new THREE.Mesh(new THREE.BoxGeometry(1.44, 0.12, 0.42), dark);
      dash.position.set(0, 0.74, -0.58); grp.add(dash);
      const clusterHood = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.10, 0.22), dark);
      clusterHood.position.set(-0.32, 0.82, -0.56); grp.add(clusterHood);
      const clusterScreen = new THREE.Mesh(new THREE.PlaneGeometry(0.40, 0.08), new THREE.MeshBasicMaterial({ color: '#0ea5e9' }));
      clusterScreen.position.set(-0.32, 0.82, -0.448); grp.add(clusterScreen);
      // Racing Bucket Seats (Driver + Passenger) & Center Console with Gear Shifter!
      const seatMat = new THREE.MeshStandardMaterial({ color: '#111827', roughness: 0.72 });
      const seatTrimMat = new THREE.MeshStandardMaterial({ color: '#dc2626', roughness: 0.55 });
      [-0.34, 0.34].forEach(sx => {
        const seatGrp = new THREE.Group();
        const cushion = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.12, 0.48), seatMat);
        cushion.position.set(0, 0.46, 0.14);
        const backrest = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.54, 0.11), seatMat);
        backrest.position.set(0, 0.74, 0.36); backrest.rotation.x = -0.18;
        const headrest = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.17, 0.09), seatMat);
        headrest.position.set(0, 1.06, 0.42);
        const bolL = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.46, 0.14), seatTrimMat);
        bolL.position.set(-0.22, 0.72, 0.31); bolL.rotation.x = -0.18;
        const bolR = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.46, 0.14), seatTrimMat);
        bolR.position.set(0.22, 0.72, 0.31); bolR.rotation.x = -0.18;
        seatGrp.add(cushion, backrest, headrest, bolL, bolR);
        seatGrp.position.x = sx;
        grp.add(seatGrp);
      });
      const consoleBox = new THREE.Mesh(new THREE.BoxGeometry(0.20, 0.22, 0.88), dark);
      consoleBox.position.set(0, 0.56, 0.02); grp.add(consoleBox);
      const shiftStick = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, 0.18, 8), chrome);
      shiftStick.position.set(0, 0.74, -0.18); grp.add(shiftStick);
      const shiftKnob = new THREE.Mesh(new THREE.SphereGeometry(0.038, 10, 10), seatTrimMat);
      shiftKnob.position.set(0, 0.84, -0.18); grp.add(shiftKnob);
    }
    // Compact Top Rear-View Mirror centered under the curved windshield header
    const rvMirror = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.055, 0.035), dark);
    rvMirror.position.set(0, 1.19, -0.26); grp.add(rvMirror);

    // Seated 3D Custom Avatar in the Driver Seat (sized cleanly inside the cabin so head NEVER pokes out of the roof!)
    if (typeof build3DCharacterGroup === 'function') {
      const drv = build3DCharacterGroup(Object.assign({}, avatarConfig, { hat: 'none' }));
      driverAvatar = drv.group;
      driverAvatar.scale.set(0.28, 0.28, 0.28);
      driverAvatar.position.set(-0.34, 0.24, 0.12);
      // Pose arms reaching forward to hold the steering wheel & legs seated
      if (drv.lArm) { drv.lArm.rotation.x = 1.15; drv.lArm.position.z = -0.18; }
      if (drv.rArm) { drv.rArm.rotation.x = 1.15; drv.rArm.position.z = -0.18; }
      if (drv.lLeg) { drv.lLeg.rotation.x = 1.45; drv.lLeg.position.z = -0.22; }
      if (drv.rLeg) { drv.rLeg.rotation.x = 1.45; drv.rLeg.position.z = -0.22; }
      grp.add(driverAvatar);
    }

    steeringWheel = new THREE.Group();
    const swRing = new THREE.Mesh(new THREE.TorusGeometry(0.155, 0.024, 10, 24), dark);
    const swSpokeH = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.032, 0.025), rimMat);
    const swSpokeV = new THREE.Mesh(new THREE.BoxGeometry(0.038, 0.14, 0.025), rimMat); swSpokeV.position.y = -0.07;
    const swHub = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.035, 16), dark); swHub.rotation.x = Math.PI / 2;
    const swLogo = new THREE.Mesh(new THREE.PlaneGeometry(0.075, 0.075), badgeMat); swLogo.position.z = 0.021;
    steeringWheel.add(swRing, swSpokeH, swSpokeV, swHub, swLogo);

    // Driver's Left & Right 3D Hands + Wrists/Sleeves gripping the steering wheel at 9 & 3 o'clock (turn smoothly WITH the wheel!)
    const handSkinCol = (typeof avatarConfig !== 'undefined' && avatarConfig && avatarConfig.skin) ? avatarConfig.skin : '#facc15';
    const handShirtObj = (typeof AVATAR_SHIRTS !== 'undefined' && typeof avatarConfig !== 'undefined' && avatarConfig)
      ? (AVATAR_SHIRTS.find(x => x.id === avatarConfig.shirt) || AVATAR_SHIRTS[0])
      : { col: '#1e293b' };
    const handSkinMat = new THREE.MeshStandardMaterial({ color: handSkinCol, roughness: 0.52 });
    const handSleeveMat = new THREE.MeshStandardMaterial({ color: (handShirtObj && handShirtObj.col) ? handShirtObj.col : '#1e293b', roughness: 0.65 });
    [-1, 1].forEach(side => {
      const hGrp = new THREE.Group();
      // Gripping fist / palm wrapped around the steering wheel rim
      const fist = new THREE.Mesh(new THREE.BoxGeometry(0.058, 0.072, 0.064), handSkinMat);
      fist.position.set(0, 0, 0.008);
      // Thumb resting along the inner edge of the wheel
      const thumb = new THREE.Mesh(new THREE.BoxGeometry(0.036, 0.024, 0.026), handSkinMat);
      thumb.position.set(-side * 0.034, 0.024, 0.024);
      // Wrist & forearm sleeve extending cleanly back toward the driver seat
      const wrist = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.028, 0.11, 10), handSkinMat);
      wrist.rotation.x = Math.PI / 2 - 0.16;
      wrist.rotation.z = side * 0.18;
      wrist.position.set(side * 0.015, -0.018, 0.075);
      const sleeve = new THREE.Mesh(new THREE.CylinderGeometry(0.030, 0.036, 0.18, 10), handSleeveMat);
      sleeve.rotation.x = Math.PI / 2 - 0.18;
      sleeve.rotation.z = side * 0.22;
      sleeve.position.set(side * 0.042, -0.048, 0.195);
      hGrp.add(fist, thumb, wrist, sleeve);
      hGrp.position.set(side * 0.155, -0.005, 0.006);
      steeringWheel.add(hGrp);
    });

    steeringWheel.position.set(-0.32, 0.81, -0.34);
    steeringWheel.rotation.x = -0.18;
    grp.add(steeringWheel);
    brakeLightMat = new THREE.MeshBasicMaterial({ color: '#dc2626' });

    // Front headlight beams (only shine in dark/sunset/rain, off in Paris Day!)
    const beamMat = new THREE.MeshBasicMaterial({ color: '#fef9c3', transparent: true, opacity: 0.14, depthWrite: false, side: THREE.DoubleSide });
    [-0.68, 0.68].forEach(bx => {
      const beam = new THREE.Mesh(new THREE.ConeGeometry(1.8, 14, 12, 1, true), beamMat);
      beam.rotation.x = Math.PI / 2;
      beam.position.set(bx, 0.48, -9.2);
      beam.visible = false;
      grp.add(beam);
      headlightBeams.push(beam);
    });
  }

  const headMat = new THREE.MeshBasicMaterial({ color: '#cbd5e1' });
  if (modelIdx !== 13 && modelIdx !== 14) {
    const hlL = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.13, 0.08), headMat); hlL.position.set(-0.68, 0.52, -2.28); grp.add(hlL);
    const hlR = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.13, 0.08), headMat); hlR.position.set(0.68, 0.52, -2.28); grp.add(hlR);
  }
  const blinkerLMat = new THREE.MeshBasicMaterial({ color: '#856404' });
  const blinkerRMat = new THREE.MeshBasicMaterial({ color: '#856404' });
  if (modelIdx !== 13 && modelIdx !== 14) {
    if (mIdx === 0 || mIdx === 1) {
      [-0.70, -0.42, 0.42, 0.70].forEach(tx => {
        const ring = new THREE.Mesh(new THREE.TorusGeometry(0.10, 0.032, 8, 18), brakeLightMat);
        ring.position.set(tx, 0.58, 2.30);
        grp.add(ring);
      });
    } else {
      const tailBar = new THREE.Mesh(new THREE.BoxGeometry(1.88, 0.11, 0.08), brakeLightMat);
      tailBar.position.set(0, 0.58, 2.29); grp.add(tailBar);
    }
    const bFL = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.15, 0.12), blinkerLMat); bFL.position.set(-0.86, 0.52, -2.30); grp.add(bFL);
    const bRL = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.16, 0.12), blinkerLMat); bRL.position.set(-0.86, 0.58, 2.31); grp.add(bRL);
    const bFR = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.15, 0.12), blinkerRMat); bFR.position.set(0.86, 0.52, -2.30); grp.add(bFR);
    const bRR = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.16, 0.12), blinkerRMat); bRR.position.set(0.86, 0.58, 2.31); grp.add(bRR);
  }

  


  const wheels = [];
  const wPos = [[-1.04, 0.36, -1.36], [1.04, 0.36, -1.36], [-1.04, 0.36, 1.36], [1.04, 0.36, 1.36]];
  const rimFaceMat = new THREE.MeshStandardMaterial({ map: _cachedCarRimTex, metalness: 0.72, roughness: 0.25 });
  wPos.forEach(([wx, wy, wz]) => {
    const wGrp = new THREE.Group();
    const tire = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.36, 0.30, 22), wheelMat);
    tire.rotation.z = Math.PI / 2; tire.castShadow = true;
    const rimOuter = new THREE.Mesh(new THREE.CircleGeometry(0.355, 24), rimFaceMat);
    rimOuter.position.x = wx < 0 ? -0.155 : 0.155;
    rimOuter.rotation.y = wx < 0 ? -Math.PI / 2 : Math.PI / 2;
    const rimInner = new THREE.Mesh(new THREE.CircleGeometry(0.355, 24), rimFaceMat);
    rimInner.position.x = wx < 0 ? 0.155 : -0.155;
    rimInner.rotation.y = wx < 0 ? Math.PI / 2 : -Math.PI / 2;
    wGrp.add(tire, rimOuter, rimInner);
    wGrp.position.set(wx, wy, wz);
    grp.add(wGrp);
    wheels.push(wGrp);
  });
  
  // =========================================================================
  // BESPOKE REAL-WORLD 3D HYPERCAR SIGNATURES (WEB-RESEARCHED EXACT DESIGNS)
  // =========================================================================
  const carbonMat = new THREE.MeshStandardMaterial({ color: '#0f172a', roughness: 0.35, metalness: 0.55 });
  const ledWhiteMat = new THREE.MeshBasicMaterial({ color: '#f8fafc' });
  const ledRedMat = new THREE.MeshBasicMaterial({ color: '#ef4444' });
  const titaniumMat = new THREE.MeshStandardMaterial({ color: '#cbd5e1', metalness: 0.92, roughness: 0.16 });
  const accentStripMat = new THREE.MeshStandardMaterial({ color: stripeCol || '#f97316', roughness: 0.25, metalness: 0.3 });

  if (modelIdx === 5) {
    // KOENIGSEGG JESKO ABSOLUT: Twin F-15 Fighter-Jet Vertical Rear Aero Fins + Tang Orange Pearl Pinstripes!
    [-0.56, 0.56].forEach(fx => {
      const finShape = new THREE.Shape();
      finShape.moveTo(0, 0);
      finShape.lineTo(1.25, 0);
      finShape.lineTo(1.42, 0.54);
      finShape.lineTo(0.85, 0.48);
      finShape.closePath();
      const finGeo = new THREE.ExtrudeGeometry(finShape, { depth: 0.06, bevelEnabled: false });
      const fin = new THREE.Mesh(finGeo, carbonMat);
      fin.rotation.y = Math.PI / 2;
      fin.position.set(fx - 0.03, 0.86, 2.38);
      fin.castShadow = true;
      grp.add(fin);
      // Tang Orange Pearl top edge pinstripe
      const pin = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.04, 0.72), accentStripMat);
      pin.position.set(fx, 1.38, 1.48);
      pin.rotation.x = 0.08;
      grp.add(pin);
    });
    // Tang Orange front splitter & side skirt highlights
    const fSplit = new THREE.Mesh(new THREE.BoxGeometry(2.08, 0.05, 0.18), accentStripMat);
    fSplit.position.set(0, 0.26, -2.42);
    grp.add(fSplit);
  } else if (modelIdx === 6) {
    // LAMBORGHINI REVUELTO: Iconic Y-Shaped LED Headlights & Taillights + High Central Twin Hexagonal Exhausts!
    [-0.78, 0.78].forEach(sx => {
      const dir = sx < 0 ? -1 : 1;
      // Front Y-shaped LED DRLs
      const yStem = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.04, 0.06), ledWhiteMat);
      yStem.position.set(sx, 0.62, -2.35);
      const yUp = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.04, 0.06), ledWhiteMat);
      yUp.position.set(sx + dir * 0.14, 0.69, -2.34); yUp.rotation.z = dir * 0.65;
      const yDn = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.04, 0.06), ledWhiteMat);
      yDn.position.set(sx + dir * 0.14, 0.55, -2.34); yDn.rotation.z = -dir * 0.65;
      grp.add(yStem, yUp, yDn);
      // Rear Y-shaped LED Taillights
      const rStem = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.045, 0.06), ledRedMat);
      rStem.position.set(sx, 0.80, 2.38);
      const rUp = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.045, 0.06), ledRedMat);
      rUp.position.set(sx + dir * 0.14, 0.87, 2.38); rUp.rotation.z = dir * 0.65;
      const rDn = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.045, 0.06), ledRedMat);
      rDn.position.set(sx + dir * 0.14, 0.73, 2.38); rDn.rotation.z = -dir * 0.65;
      grp.add(rStem, rUp, rDn);
    });
    // High-mounted Central Twin Hexagonal Exhausts
    [-0.18, 0.18].forEach(ex => {
      const hex = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.16, 6), titaniumMat);
      hex.rotation.x = Math.PI / 2;
      hex.position.set(ex, 0.82, 2.38);
      grp.add(hex);
    });
  } else if (modelIdx === 7) {
    // 2022 FORD GT: Signature Gaping Flying Buttresses + Dual White Le Mans Stripes + Hollow Round Jet-Burner Taillights!
    [-0.78, 0.78].forEach(bx => {
      const buttress = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.24, 1.55), paint);
      buttress.position.set(bx, 1.06, 1.15);
      buttress.rotation.x = -0.22;
      buttress.castShadow = true;
      grp.add(buttress);
    });
    // Dual White Le Mans Racing Stripes
    [-0.22, 0.22].forEach(sx => {
      const st = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.02, 4.45), accentStripMat);
      st.position.set(sx, 0.90, -0.05);
      grp.add(st);
    });
    // Iconic Hollow Round Jet-Burner Taillights (glowing crimson rings!)
    [-0.72, 0.72].forEach(tx => {
      const ring = new THREE.Mesh(new THREE.TorusGeometry(0.16, 0.035, 10, 22), ledRedMat);
      ring.position.set(tx, 0.78, 2.38);
      grp.add(ring);
    });
    // Center Twin Exhausts
    [-0.16, 0.16].forEach(ex => {
      const pipe = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.085, 0.16, 14), titaniumMat);
      pipe.rotation.x = Math.PI / 2;
      pipe.position.set(ex, 0.56, 2.38);
      grp.add(pipe);
    });
  } else if (modelIdx === 8) {
    // PAGANI HUAYRA R: Iconic Quad Central 2x2 Circular Inconel Exhausts + Gold Track Wing & Pinstripes!
    [[-0.13, 0.76], [0.13, 0.76], [-0.13, 0.56], [0.13, 0.56]].forEach(([ex, ey]) => {
      const pipe = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.075, 0.16, 14), titaniumMat);
      pipe.rotation.x = Math.PI / 2;
      pipe.position.set(ex, ey, 2.39);
      grp.add(pipe);
    });
    // Massive Carbon GT Track Wing with Gold Endplates
    const wingBlade = new THREE.Mesh(new THREE.BoxGeometry(2.12, 0.07, 0.42), carbonMat);
    wingBlade.position.set(0, 1.38, 2.22); wingBlade.castShadow = true; grp.add(wingBlade);
    [-0.55, 0.55].forEach(px => {
      const strut = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.48, 0.24), carbonMat);
      strut.position.set(px, 1.12, 2.18); grp.add(strut);
    });
    [-1.06, 1.06].forEach(epx => {
      const ep = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.34, 0.52), accentStripMat);
      ep.position.set(epx, 1.36, 2.22); grp.add(ep);
    });
  } else if (modelIdx === 9) {
    // MCLAREN P1: Volcano Yellow + Sweeping Boomerang LED Headlights + Active Swan-Neck Wing + Central Trapezoidal Exhaust!
    [-0.78, 0.78].forEach(bx => {
      const dir = bx < 0 ? -1 : 1;
      const boom = new THREE.Mesh(new THREE.TorusGeometry(0.24, 0.03, 8, 16, Math.PI * 0.75), ledWhiteMat);
      boom.position.set(bx, 0.62, -2.35);
      boom.rotation.z = dir < 0 ? 0.35 : Math.PI - 0.35;
      grp.add(boom);
    });
    // Active Swan-Neck Carbon Rear Wing
    const p1Wing = new THREE.Mesh(new THREE.BoxGeometry(1.96, 0.07, 0.38), carbonMat);
    p1Wing.position.set(0, 1.28, 2.24); p1Wing.rotation.x = -0.14; p1Wing.castShadow = true; grp.add(p1Wing);
    [-0.45, 0.45].forEach(px => {
      const neck = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.38, 0.22), carbonMat);
      neck.position.set(px, 1.08, 2.16); grp.add(neck);
    });
    // Central Trapezoidal Exhaust
    const trapEx = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.16, 0.14), titaniumMat);
    trapEx.position.set(0, 0.68, 2.38); grp.add(trapEx);
  } else if (modelIdx === 13 || modelIdx === 14) {
    const isComp = (modelIdx === 14);
    // FERRARI F40 GT ('F40 FNB' — DK Engineering #441 PHOTOREALISTIC LM/GT SPEC!) / F40 COMPETIZIONE
    const f40Red = paint;
    const f40Black = new THREE.MeshStandardMaterial({ color: '#09090b', roughness: 0.80, metalness: 0.18 });
    // Procedural 2x2 Twill Woven Carbon-Fiber Material (with clearcoat sheen!)
    const makeCarbonWeaveMat = () => {
      const c = document.createElement('canvas'); c.width = 64; c.height = 64;
      const g = c.getContext('2d');
      g.fillStyle = '#11141a'; g.fillRect(0, 0, 64, 64);
      for (let y = 0; y < 64; y += 8) {
        for (let x = 0; x < 64; x += 8) {
          const alt = ((x + y) / 8) % 2 === 0;
          g.fillStyle = alt ? '#232833' : '#151922';
          g.fillRect(x, y, 7, 4);
          g.fillStyle = alt ? '#181c26' : '#2a303d';
          g.fillRect(x, y + 4, 7, 4);
        }
      }
      const tex = new THREE.CanvasTexture(c);
      tex.wrapS = tex.wrapT = THREE.RepeatWrapping; tex.repeat.set(6, 6);
      return (typeof THREE.MeshPhysicalMaterial === 'function')
        ? new THREE.MeshPhysicalMaterial({ map: tex, metalness: 0.42, roughness: 0.24, clearcoat: 0.85, clearcoatRoughness: 0.12 })
        : new THREE.MeshStandardMaterial({ map: tex, metalness: 0.45, roughness: 0.28 });
    };
    // Procedural Perforated Black Honeycomb/Mesh Grille Texture (iconic F40 rear & front grille!)
    const makePerfMeshMat = () => {
      const c = document.createElement('canvas'); c.width = 128; c.height = 64;
      const g = c.getContext('2d');
      g.fillStyle = '#050608'; g.fillRect(0, 0, 128, 64);
      g.strokeStyle = '#272b36'; g.lineWidth = 2;
      for (let y = 0; y < 64; y += 8) {
        for (let x = 0; x < 128; x += 8) {
          const ox = (y % 16 === 0) ? 0 : 4;
          g.strokeRect(x + ox + 1, y + 1, 6, 6);
        }
      }
      const tex = new THREE.CanvasTexture(c);
      tex.wrapS = tex.wrapT = THREE.RepeatWrapping; tex.repeat.set(8, 2);
      return new THREE.MeshStandardMaterial({ map: tex, metalness: 0.45, roughness: 0.55 });
    };
    const f40Carbon = makeCarbonWeaveMat();
    const f40MeshMat = makePerfMeshMat();
    const f40Amber = new THREE.MeshBasicMaterial({ color: '#f59e0b' });
    const f40Scud = new THREE.MeshBasicMaterial({ color: '#facc15' });
    const perspexMat = (typeof THREE.MeshPhysicalMaterial === 'function')
      ? new THREE.MeshPhysicalMaterial({ color: '#e2e8f0', metalness: 0.06, roughness: 0.03, clearcoat: 1.0, clearcoatRoughness: 0.02, transparent: true, opacity: 0.26, depthWrite: false, envMapIntensity: 2.0 })
      : new THREE.MeshStandardMaterial({ color: '#e2e8f0', metalness: 0.15, roughness: 0.06, transparent: true, opacity: 0.26, depthWrite: false });
    // Single Motorsport Windshield Wiper parked cleanly at the windshield base!
    const wiperArm = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.016, 0.022), f40Black);
    wiperArm.position.set(-0.16, 0.805, -0.81); wiperArm.rotation.z = 0.06; grp.add(wiperArm);

    // 0) ICONIC PININFARINA BLACK BELTLINE GROOVE wrapping around both flanks (signature F40 detail!)
    [-1.028, 1.028].forEach(sx => {
      const beltF = new THREE.Mesh(new THREE.BoxGeometry(0.018, 0.024, 0.62), f40Black);
      beltF.position.set(sx, 0.49, -1.94); grp.add(beltF);
      const beltM = new THREE.Mesh(new THREE.BoxGeometry(0.018, 0.024, 1.62), f40Black);
      beltM.position.set(sx, 0.51, 0.0); grp.add(beltM);
      const beltR = new THREE.Mesh(new THREE.BoxGeometry(0.018, 0.024, 0.60), f40Black);
      beltR.position.set(sx, 0.49, 1.98); grp.add(beltR);
      // Matte carbon LM lower side skirt + LM sill NACA air duct ahead of rear wheel
      const sideSkirt = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.055, 1.84), f40Carbon);
      sideSkirt.position.set(sx * 0.99, 0.22, 0.02); grp.add(sideSkirt);
      const sillNaca = new THREE.Mesh(new THREE.BoxGeometry(0.035, 0.11, 0.34), f40Black);
      sillNaca.position.set(sx * 1.015, 0.31, 0.72); grp.add(sillNaca);
    });
    // Flush silver racing fuel-filler cap on left rear haunch
    const fuelCap = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.02, 16), titaniumMat);
    fuelCap.rotation.z = Math.PI / 2;
    fuelCap.position.set(-1.025, 0.76, 1.06); grp.add(fuelCap);

    // 1) EXACT DK ENGINEERING F40 GT / LM FRONT CLAMSHELL:
    //    - Fixed recessed twin-round LM projector headlights behind flush sloped clear Perspex covers
    //    - Large twin central LM radiator extraction hood vents + twin flanking hood NACA ducts
    //    - Wide black radiator mouth + slim recessed corner amber/clear fog/turn lamps + carbon LM chin splitter!
    [-0.72, 0.72].forEach(hx => {
      // Recessed dark black LM headlamp bucket set flush into the sloped front fender
      const bucket = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.09, 0.48), f40Black);
      bucket.position.set(hx, 0.645, -1.86); bucket.rotation.x = 0.24; grp.add(bucket);
      // Twin round LM projector lamps inside each housing (wired to headMat for day/night switching!)
      [-0.10, 0.10].forEach(ox => {
        const bezel = new THREE.Mesh(new THREE.CylinderGeometry(0.082, 0.082, 0.03, 18), titaniumMat);
        bezel.rotation.x = Math.PI / 2 + 0.14;
        bezel.position.set(hx + ox, 0.64, -2.01); grp.add(bezel);
        const lamp = new THREE.Mesh(new THREE.CylinderGeometry(0.068, 0.068, 0.035, 18), headMat);
        lamp.rotation.x = Math.PI / 2 + 0.14;
        lamp.position.set(hx + ox, 0.64, -2.025); grp.add(lamp);
      });
      // Flush sloped clear Perspex aerodynamic lens cover + thin black rubber frame
      const lensCover = new THREE.Mesh(new THREE.BoxGeometry(0.44, 0.016, 0.50), perspexMat);
      lensCover.position.set(hx, 0.695, -1.86); lensCover.rotation.x = 0.24; grp.add(lensCover);
      const lensBorder = new THREE.Mesh(new THREE.BoxGeometry(0.455, 0.012, 0.515), f40Black);
      lensBorder.position.set(hx, 0.688, -1.86); lensBorder.rotation.x = 0.24; grp.add(lensBorder);
    });
    // Slim recessed F40 lower bumper corner lamps (amber turn signal + clear driving lamp + black brake duct)
    [-0.80, 0.80].forEach(bx => {
      const pod = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.10, 0.06), f40Black);
      pod.position.set(bx, 0.45, -2.27); grp.add(pod);
      const turnSig = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.072, 0.07), bx < 0 ? blinkerLMat : blinkerRMat);
      turnSig.position.set(bx + (bx < 0 ? -0.08 : 0.08), 0.45, -2.28); grp.add(turnSig);
      const fogLamp = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.072, 0.07), ledWhiteMat);
      fogLamp.position.set(bx + (bx < 0 ? 0.08 : -0.08), 0.45, -2.28); grp.add(fogLamp);
    });
    // Helper: High-Resolution Authentic Ferrari Logos (Rectangular Nose Crest, Scuderia Fender Shields & Chrome Prancing Horse!)
    const drawHorseSilhouette = (ctx, cx, cy, sc, color) => {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.scale(sc, sc);
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.moveTo(-18, 48);
      ctx.quadraticCurveTo(-24, 24, -12, 6);
      ctx.quadraticCurveTo(-28, 12, -38, 22);
      ctx.quadraticCurveTo(-34, 4, -16, -8);
      ctx.quadraticCurveTo(-18, -28, -4, -44);
      ctx.quadraticCurveTo(2, -56, 12, -54);
      ctx.quadraticCurveTo(22, -50, 20, -42);
      ctx.quadraticCurveTo(10, -38, 6, -30);
      ctx.quadraticCurveTo(20, -24, 34, -30);
      ctx.quadraticCurveTo(38, -24, 26, -16);
      ctx.quadraticCurveTo(18, -12, 26, -2);
      ctx.quadraticCurveTo(20, 4, 10, -4);
      ctx.quadraticCurveTo(8, 14, 14, 36);
      ctx.quadraticCurveTo(12, 48, 2, 46);
      ctx.quadraticCurveTo(2, 28, -4, 18);
      ctx.quadraticCurveTo(-10, 34, -10, 48);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    };
    const makeFerrariNoseBadge = () => {
      const c = document.createElement('canvas'); c.width = 256; c.height = 320;
      const g = c.getContext('2d');
      g.fillStyle = '#111827'; g.fillRect(0, 0, 256, 320);
      g.fillStyle = '#facc15'; g.fillRect(10, 10, 236, 300);
      g.fillStyle = '#16a34a'; g.fillRect(10, 10, 236, 16);
      g.fillStyle = '#ffffff'; g.fillRect(10, 26, 236, 14);
      g.fillStyle = '#dc2626'; g.fillRect(10, 40, 236, 16);
      g.fillStyle = '#111827'; g.fillRect(10, 56, 236, 4);
      drawHorseSilhouette(g, 130, 160, 1.55, '#09090b');
      g.fillStyle = '#09090b'; g.font = 'italic 900 44px Georgia, serif';
      g.textAlign = 'center'; g.textBaseline = 'middle';
      g.fillText('Ferrari', 128, 276);
      return new THREE.MeshStandardMaterial({ map: new THREE.CanvasTexture(c), metalness: 0.35, roughness: 0.20 });
    };
    const makeScuderiaShieldMat = () => {
      const c = document.createElement('canvas'); c.width = 256; c.height = 320;
      const g = c.getContext('2d');
      g.clearRect(0, 0, 256, 320);
      g.beginPath();
      g.moveTo(22, 14); g.lineTo(234, 14);
      g.quadraticCurveTo(232, 195, 128, 306);
      g.quadraticCurveTo(24, 195, 22, 14);
      g.closePath();
      g.save(); g.clip();
      g.fillStyle = '#facc15'; g.fillRect(0, 0, 256, 320);
      g.fillStyle = '#16a34a'; g.fillRect(0, 14, 256, 16);
      g.fillStyle = '#ffffff'; g.fillRect(0, 30, 256, 14);
      g.fillStyle = '#dc2626'; g.fillRect(0, 44, 256, 16);
      drawHorseSilhouette(g, 130, 166, 1.45, '#09090b');
      g.fillStyle = '#09090b'; g.font = '900 38px Georgia, serif';
      g.textAlign = 'center'; g.fillText('S', 74, 236); g.fillText('F', 184, 236);
      g.restore();
      g.strokeStyle = '#111827'; g.lineWidth = 10; g.stroke();
      return new THREE.MeshStandardMaterial({ map: new THREE.CanvasTexture(c), transparent: true, alphaTest: 0.2, metalness: 0.35, roughness: 0.20, side: THREE.DoubleSide });
    };
    const makeChromeHorseMat = () => {
      const c = document.createElement('canvas'); c.width = 256; c.height = 256;
      const g = c.getContext('2d');
      g.clearRect(0, 0, 256, 256);
      drawHorseSilhouette(g, 128, 128, 2.0, '#f1f5f9');
      return new THREE.MeshStandardMaterial({ map: new THREE.CanvasTexture(c), transparent: true, alphaTest: 0.2, metalness: 0.94, roughness: 0.12, side: THREE.DoubleSide });
    };
    const ferrariNoseMat = makeFerrariNoseBadge();
    const scuderiaShieldMat = makeScuderiaShieldMat();
    const chromeHorseMat = makeChromeHorseMat();

    // Wide perforated black front radiator intake mouth + Chrome Prancing Horse + Red Racing Tow Hook!
    const frontMouth = new THREE.Mesh(new THREE.BoxGeometry(1.18, 0.18, 0.06), f40MeshMat);
    frontMouth.position.set(0, 0.37, -2.265); grp.add(frontMouth);
    const cavallino = new THREE.Mesh(new THREE.PlaneGeometry(0.15, 0.15), chromeHorseMat);
    cavallino.rotation.y = Math.PI;
    cavallino.position.set(0, 0.37, -2.302); grp.add(cavallino);
    const towHook = new THREE.Mesh(new THREE.TorusGeometry(0.036, 0.01, 8, 16), new THREE.MeshStandardMaterial({ color: '#ef4444', metalness: 0.65, roughness: 0.25 }));
    towHook.rotation.x = Math.PI / 2;
    towHook.position.set(0.38, 0.33, -2.31); grp.add(towHook);

    // Large Twin Central LM Hood Radiator Extraction Ducts with carbon shroud, metallic radiator core & angled louvers!
    [-0.24, 0.24].forEach(vx => {
      const radWell = new THREE.Mesh(new THREE.BoxGeometry(0.40, 0.032, 0.54), f40Black);
      radWell.position.set(vx, 0.722, -1.60); radWell.rotation.x = 0.17; grp.add(radWell);
      const radCore = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.012, 0.46), titaniumMat);
      radCore.position.set(vx, 0.715, -1.60); radCore.rotation.x = 0.17; grp.add(radCore);
      for (let lv = 0; lv < 5; lv++) {
        const vane = new THREE.Mesh(new THREE.BoxGeometry(0.37, 0.016, 0.042), f40Carbon);
        vane.position.set(vx, 0.75 - lv * 0.018, -1.42 - lv * 0.095);
        vane.rotation.x = 0.34; grp.add(vane);
      }
    });
    // Twin Symmetrical Hood NACA Ducts + Authentic Rectangular Yellow Ferrari Nose Crest + Quick-Release Hood Pins
    [-0.44, 0.44].forEach(nx => {
      const naca = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.022, 0.26), f40Black);
      naca.position.set(nx, 0.785, -1.16); naca.rotation.x = 0.10; grp.add(naca);
    });
    const crest = new THREE.Mesh(new THREE.PlaneGeometry(0.11, 0.14), ferrariNoseMat);
    crest.rotation.x = -Math.PI / 2 + 0.24;
    crest.position.set(0, 0.655, -2.14); grp.add(crest);
    [-0.64, 0.64].forEach(px => {
      const pin = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.015, 10), titaniumMat);
      pin.position.set(px, 0.77, -1.18); grp.add(pin);
    });

    // Curved Matte-Black Carbon LM Front Chin Splitter + Curved Corner Endplates
    const splitShape = new THREE.Shape();
    splitShape.moveTo(-1.05, 0.16);
    splitShape.quadraticCurveTo(-1.03, -0.15, -0.78, -0.20);
    splitShape.quadraticCurveTo(0.0, -0.26, 0.78, -0.20);
    splitShape.quadraticCurveTo(1.03, -0.15, 1.05, 0.16);
    splitShape.closePath();
    const splitGeo = new THREE.ExtrudeGeometry(splitShape, { depth: 0.036, bevelEnabled: true, bevelThickness: 0.014, bevelSize: 0.014, bevelSegments: 4, curveSegments: 14 });
    const fSplit = new THREE.Mesh(splitGeo, f40Carbon);
    fSplit.rotation.x = Math.PI / 2;
    fSplit.position.set(0, 0.23, -2.31); grp.add(fSplit);
    const epShape = new THREE.Shape();
    epShape.moveTo(-0.14, -0.12);
    epShape.quadraticCurveTo(0.14, -0.12, 0.16, 0.04);
    epShape.quadraticCurveTo(0.08, 0.14, -0.12, 0.12);
    epShape.closePath();
    const epGeo = new THREE.ExtrudeGeometry(epShape, { depth: 0.028, bevelEnabled: true, bevelThickness: 0.01, bevelSize: 0.01, bevelSegments: 4 });
    epGeo.translate(0, 0, -0.014);
    [-1.05, 1.05].forEach(ex => {
      const ep = new THREE.Mesh(epGeo, f40Carbon);
      ep.rotation.y = -Math.PI / 2;
      ep.position.set(ex, 0.32, -2.31); ep.rotation.z = ex < 0 ? 0.12 : -0.12; grp.add(ep);
    });

    // 2) EXACT REAL-LIFE FERRARI F40 GT SCULPTED REAR TAIL + CARBON LM VENTURI DIFFUSER + TRIPLE EXHAUSTS!
    const tailShape = new THREE.Shape();
    tailShape.moveTo(-0.24, -0.20);
    tailShape.lineTo(0.24, -0.20);
    tailShape.quadraticCurveTo(0.29, -0.18, 0.29, -0.12);
    tailShape.lineTo(0.29, 0.16);
    tailShape.quadraticCurveTo(0.27, 0.22, 0.20, 0.22);
    tailShape.lineTo(-0.24, 0.22);
    tailShape.closePath();
    const tailGeo = new THREE.ExtrudeGeometry(tailShape, { depth: 1.92, bevelEnabled: true, bevelThickness: 0.06, bevelSize: 0.05, bevelSegments: 6 });
    tailGeo.translate(0, 0, -0.96);
    const f40TailUpper = new THREE.Mesh(tailGeo, f40Red);
    f40TailUpper.rotation.y = -Math.PI / 2;
    f40TailUpper.position.set(0, 0.65, 1.99); f40TailUpper.castShadow = true; f40TailUpper.receiveShadow = true; grp.add(f40TailUpper);
    // Horizontal black Pininfarina bumper crease line directly below upper rear fascia
    const f40BumperSeam = new THREE.Mesh(new THREE.BoxGeometry(2.04, 0.024, 0.032), f40Black);
    f40BumperSeam.position.set(0, 0.43, 2.302); grp.add(f40BumperSeam);
    // Left & Right lower corner valance aprons + Matte-Carbon LM Venturi Rear Diffuser!
    const apronShape = new THREE.Shape();
    apronShape.moveTo(-0.24, -0.07);
    apronShape.quadraticCurveTo(0.16, -0.09, 0.24, -0.03);
    apronShape.quadraticCurveTo(0.26, 0.05, 0.22, 0.09);
    apronShape.lineTo(-0.24, 0.09);
    apronShape.closePath();
    const apronGeo = new THREE.ExtrudeGeometry(apronShape, { depth: 0.44, bevelEnabled: true, bevelThickness: 0.04, bevelSize: 0.035, bevelSegments: 5 });
    apronGeo.translate(0, 0, -0.22);
    [-0.78, 0.78].forEach(bx => {
      const cornerApron = new THREE.Mesh(apronGeo, f40Red);
      cornerApron.rotation.y = -Math.PI / 2;
      cornerApron.position.set(bx, 0.32, 2.02); cornerApron.castShadow = true; grp.add(cornerApron);
    });
    // LM Carbon Lower Rear Valance + 4 Deep Vertical Venturi Diffuser Strakes flanking the exhaust tunnel!
    const centerTray = new THREE.Mesh(new THREE.BoxGeometry(1.16, 0.18, 0.44), f40Carbon);
    centerTray.position.set(0, 0.32, 2.02); grp.add(centerTray);
    [-0.50, -0.28, 0.28, 0.50].forEach(fx => {
      const strake = new THREE.Mesh(new THREE.BoxGeometry(0.036, 0.18, 0.34), f40Carbon);
      strake.position.set(fx, 0.31, 2.18); grp.add(strake);
    });

    // 3) PHOTOREALISTIC F40 GT / LM REAR WING: Integrated Red Swept Side Uprights (with embossed 'F40' script!) + True Curved Airfoil Carbon LM Wing Blade & Gurney Flap!
    const upShape = new THREE.Shape();
    upShape.moveTo(1.62, 0.84);
    upShape.lineTo(2.26, 0.84);
    upShape.quadraticCurveTo(2.31, 1.12, 2.26, 1.38);
    upShape.quadraticCurveTo(2.10, 1.42, 1.92, 1.39);
    upShape.quadraticCurveTo(1.76, 1.12, 1.62, 0.84);
    upShape.closePath();
    const upGeo = new THREE.ExtrudeGeometry(upShape, { depth: 0.072, bevelEnabled: true, bevelThickness: 0.025, bevelSize: 0.02, bevelSegments: 5, curveSegments: 12 });
    upGeo.translate(0, 0, -0.036);
    const f40SideScriptC = document.createElement('canvas'); f40SideScriptC.width = 128; f40SideScriptC.height = 64;
    const f40SideG = f40SideScriptC.getContext('2d');
    f40SideG.clearRect(0, 0, 128, 64);
    f40SideG.fillStyle = 'rgba(255,255,255,0.22)'; f40SideG.font = 'italic 900 42px system-ui, sans-serif';
    f40SideG.textAlign = 'center'; f40SideG.textBaseline = 'middle'; f40SideG.fillText('F40', 64, 34);
    const f40SideScriptMat = new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(f40SideScriptC), transparent: true });
    [-0.98, 0.98].forEach(wx => {
      const up = new THREE.Mesh(upGeo, f40Red);
      up.rotation.y = -Math.PI / 2;
      up.position.x = wx;
      up.castShadow = true; grp.add(up);
      const f40Stamp = new THREE.Mesh(new THREE.PlaneGeometry(0.24, 0.12), f40SideScriptMat);
      f40Stamp.rotation.y = wx < 0 ? -Math.PI / 2 : Math.PI / 2;
      f40Stamp.position.set(wx + (wx < 0 ? -0.062 : 0.062), 1.12, 2.08); grp.add(f40Stamp);
      // Machined alloy LM adjustable wing-angle side mounting bracket inside each upright
      const bracket = new THREE.Mesh(new THREE.BoxGeometry(0.025, 0.13, 0.28), titaniumMat);
      bracket.position.set(wx * 0.94, 1.35, 2.08); grp.add(bracket);
    });
    // Real Curved Airfoil Cross-Section Carbon LM Wing Blade + Trailing Gurney Flap!
    const airfoilShape = new THREE.Shape();
    airfoilShape.moveTo(-0.20, 0.0);
    airfoilShape.quadraticCurveTo(-0.04, 0.048, 0.20, 0.022);
    airfoilShape.lineTo(0.20, -0.008);
    airfoilShape.quadraticCurveTo(0.0, 0.004, -0.20, -0.018);
    airfoilShape.closePath();
    const airfoilGeo = new THREE.ExtrudeGeometry(airfoilShape, { depth: 1.94, bevelEnabled: true, bevelThickness: 0.008, bevelSize: 0.008, bevelSegments: 3, curveSegments: 14 });
    airfoilGeo.translate(0, 0, -0.97);
    const topWing = new THREE.Mesh(airfoilGeo, f40Carbon);
    topWing.rotation.y = -Math.PI / 2;
    topWing.position.set(0, 1.375, 2.09); topWing.castShadow = true; grp.add(topWing);
    const gurney = new THREE.Mesh(new THREE.BoxGeometry(1.94, 0.044, 0.022), f40Carbon);
    gurney.position.set(0, 1.405, 2.285); grp.add(gurney);

    // 4) Full-Width Perforated Black Rear Mesh Grille + 4 Photorealistic Round Ferrari Taillights + Yellow 'F40 FNB' Plate!
    const rearMesh = new THREE.Mesh(new THREE.BoxGeometry(1.94, 0.28, 0.03), f40MeshMat);
    rearMesh.position.set(0, 0.69, 2.305); grp.add(rearMesh);
    [[-0.78, blinkerLMat], [-0.54, brakeLightMat], [0.54, brakeLightMat], [0.78, blinkerRMat]].forEach(([tx, tMat]) => {
      const tlRing = new THREE.Mesh(new THREE.CylinderGeometry(0.114, 0.114, 0.025, 24), f40Black);
      tlRing.rotation.x = Math.PI / 2; tlRing.position.set(tx, 0.69, 2.318); grp.add(tlRing);
      const tl = new THREE.Mesh(new THREE.CylinderGeometry(0.098, 0.098, 0.035, 24), tMat);
      tl.rotation.x = Math.PI / 2; tl.position.set(tx, 0.69, 2.326); grp.add(tl);
      const tlDome = new THREE.Mesh(new THREE.SphereGeometry(0.095, 16, 12, 0, Math.PI * 2, 0, Math.PI * 0.42), perspexMat);
      tlDome.rotation.x = Math.PI / 2; tlDome.position.set(tx, 0.69, 2.332); grp.add(tlDome);
    });
    const lpC = document.createElement('canvas');
    lpC.width = 256; lpC.height = 64;
    const lpg = lpC.getContext('2d');
    lpg.fillStyle = isComp ? '#f8fafc' : '#facc15'; lpg.fillRect(0, 0, 256, 64);
    lpg.strokeStyle = '#111827'; lpg.lineWidth = 6; lpg.strokeRect(3, 3, 250, 58);
    lpg.fillStyle = '#111827'; lpg.font = '900 40px system-ui, sans-serif'; lpg.textAlign = 'center'; lpg.textBaseline = 'middle';
    lpg.fillText(isComp ? 'F40 COMP' : 'F40 FNB', 128, 35);
    const lpMesh = new THREE.Mesh(new THREE.PlaneGeometry(0.64, 0.16), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(lpC) }));
    lpMesh.position.set(0, 0.69, 2.332); grp.add(lpMesh);
    // Authentic Chrome Prancing Horse (Cavallino Rampante) centered above the license plate on the rear mesh grille!
    const rearHorse = new THREE.Mesh(new THREE.PlaneGeometry(0.13, 0.13), chromeHorseMat);
    rearHorse.position.set(0, 0.805, 2.332); grp.add(rearHorse);

    // 5) Iconic F40 Triple Central Round Exhaust Pipes tucked cleanly inside the recessed center tunnel!
    const exBox = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.13, 0.12), f40Black);
    exBox.position.set(0, 0.33, 2.22); grp.add(exBox);
    [-0.125, 0, 0.125].forEach(ex => {
      const pipe = new THREE.Mesh(new THREE.CylinderGeometry(0.044, 0.044, 0.15, 16), titaniumMat);
      pipe.rotation.x = Math.PI / 2; pipe.position.set(ex, 0.33, 2.27); grp.add(pipe);
      const bore = new THREE.Mesh(new THREE.CylinderGeometry(0.033, 0.033, 0.02, 12), f40Black);
      bore.rotation.x = Math.PI / 2; bore.position.set(ex, 0.33, 2.342); grp.add(bore);
    });

    // 6) PHOTOREALISTIC FULL-LENGTH SLOPED LEXAN REAR ENGINE COVER WINDOW + FLYING BUTTRESSES + CABIN BULKHEAD + ULTRA-DETAILED TWIN-TURBO V8!
    const cabinBulkhead = new THREE.Mesh(new THREE.PlaneGeometry(1.46, 0.44), wsGlass);
    cabinBulkhead.position.set(0, 0.99, 0.44); grp.add(cabinBulkhead);
    const bulkheadFrame = new THREE.Mesh(new THREE.BoxGeometry(1.50, 0.03, 0.03), f40Black);
    bulkheadFrame.position.set(0, 1.205, 0.44); grp.add(bulkheadFrame);

    // Sculpted Red F40 Rear Flying Buttresses framing both sides of the sloped Lexan engine window!
    const buttressShape = new THREE.Shape();
    buttressShape.moveTo(0.44, 0.78);
    buttressShape.lineTo(1.96, 0.78);
    buttressShape.lineTo(1.96, 0.88);
    buttressShape.lineTo(0.44, 1.22);
    buttressShape.closePath();
    const buttressGeo = new THREE.ExtrudeGeometry(buttressShape, { depth: 0.16, bevelEnabled: true, bevelThickness: 0.025, bevelSize: 0.02, bevelSegments: 4 });
    buttressGeo.translate(0, 0, -0.08);
    [-0.80, 0.80].forEach(bx => {
      const bMesh = new THREE.Mesh(buttressGeo, f40Red);
      bMesh.rotation.y = -Math.PI / 2;
      bMesh.position.x = bx;
      bMesh.castShadow = true; grp.add(bMesh);
    });

    // Full-length clear/tinted Lexan engine cover panel flush between the red flying buttresses
    const lexanSlope = Math.atan2(1.215 - 0.87, 1.95 - 0.45);
    const lexanLen = Math.hypot(1.50, 0.345);
    const lexanMat = (typeof THREE.MeshPhysicalMaterial === 'function')
      ? new THREE.MeshPhysicalMaterial({ color: '#cbd5e1', metalness: 0.10, roughness: 0.04, clearcoat: 1.0, clearcoatRoughness: 0.03, transparent: true, opacity: 0.32, depthWrite: false, side: THREE.DoubleSide })
      : new THREE.MeshStandardMaterial({ color: '#cbd5e1', metalness: 0.2, roughness: 0.06, transparent: true, opacity: 0.32, depthWrite: false, side: THREE.DoubleSide });
    const lexanHatch = new THREE.Mesh(new THREE.PlaneGeometry(1.42, lexanLen), lexanMat);
    lexanHatch.rotation.x = -Math.PI / 2 + lexanSlope;
    lexanHatch.position.set(0, 1.045, 1.20);
    grp.add(lexanHatch);
    [-0.71, 0.71].forEach(rx => {
      const rail = new THREE.Mesh(new THREE.BoxGeometry(0.032, 0.018, lexanLen), f40Black);
      rail.rotation.x = lexanSlope;
      rail.position.set(rx, 1.046, 1.20); grp.add(rail);
    });

    // Ultra-Detailed 2.9L Twin-Turbo V8 Engine Bay underneath the Lexan window!
    // Crinkle-Red 'FERRARI' Intake Plenums + Finned Behr Intercoolers + Turbo Snails + Charge Pipes + Carbon Airbox + Strut Brace
    const engBayFloor = new THREE.Mesh(new THREE.BoxGeometry(1.38, 0.06, 1.38), f40Black);
    engBayFloor.position.set(0, 0.78, 1.22); grp.add(engBayFloor);
    const vcC = document.createElement('canvas'); vcC.width = 256; vcC.height = 64;
    const vcG = vcC.getContext('2d');
    vcG.fillStyle = '#b91c1c'; vcG.fillRect(0, 0, 256, 64);
    vcG.fillStyle = '#e2e8f0';
    for (let r = 6; r < 60; r += 10) vcG.fillRect(0, r, 256, 2);
    vcG.fillStyle = '#b91c1c'; vcG.fillRect(48, 12, 160, 40);
    vcG.fillStyle = '#f8fafc'; vcG.font = 'italic 900 30px Georgia, serif'; vcG.textAlign = 'center'; vcG.textBaseline = 'middle';
    vcG.fillText('FERRARI', 128, 33);
    const v8ValveMat = new THREE.MeshStandardMaterial({ map: new THREE.CanvasTexture(vcC), metalness: 0.35, roughness: 0.45 });
    const pipeBlueMat = new THREE.MeshStandardMaterial({ color: '#1d4ed8', roughness: 0.38, metalness: 0.2 });
    [-0.22, 0.22].forEach(vx => {
      const bank = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.12, 0.86), v8ValveMat);
      bank.position.set(vx, 0.86, 1.24); grp.add(bank);
      const ic = new THREE.Mesh(new THREE.BoxGeometry(0.17, 0.085, 0.62), titaniumMat);
      ic.position.set(vx * 2.15, 0.84, 1.28); grp.add(ic);
      const chargePipe = new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.026, 0.36, 10), pipeBlueMat);
      chargePipe.rotation.z = Math.PI / 2; chargePipe.position.set(vx * 1.5, 0.90, 1.06); grp.add(chargePipe);
      const turbo = new THREE.Mesh(new THREE.TorusGeometry(0.055, 0.024, 8, 14), titaniumMat);
      turbo.position.set(vx * 1.75, 0.85, 1.56); grp.add(turbo);
    });
    const airbox = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.095, 0.44), f40Carbon);
    airbox.position.set(0, 0.91, 0.90); grp.add(airbox);
    const strutBrace = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, 1.32, 10), titaniumMat);
    strutBrace.rotation.z = Math.PI / 2; strutBrace.position.set(0, 0.94, 1.42); grp.add(strutBrace);

    // 11 Iconic Horizontal F40 Lexan Louver Cooling Slots sitting 100% FLUSH on the exact sloped rear window + Twin Buttress NACA Vents!
    for (let lv = 0; lv < 11; lv++) {
      const t = 0.09 + (lv / 10) * 0.80;
      const lz = 0.45 + t * 1.50;
      const ly = 1.215 - t * 0.345 + 0.008;
      const lw = 0.92 - t * 0.16;
      const slat = new THREE.Mesh(new THREE.BoxGeometry(lw, 0.013, 0.036), f40Black);
      slat.rotation.x = lexanSlope;
      slat.position.set(0, ly, lz); grp.add(slat);
      const ridge = new THREE.Mesh(new THREE.BoxGeometry(lw + 0.04, 0.008, 0.024), perspexMat);
      ridge.rotation.x = lexanSlope;
      ridge.position.set(0, ly + 0.006, lz - 0.022); grp.add(ridge);
    }
    [-0.80, 0.80].forEach(bx => {
      const deckNaca = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.016, 0.24), f40Black);
      deckNaca.rotation.x = lexanSlope; deckNaca.position.set(bx, 1.045, 1.24); grp.add(deckNaca);
    });

    // 7) PHOTOREALISTIC 3-PIECE BOLTED 5-SPOKE STAR SPEEDLINE/OZ RACING WHEELS (12 Chrome Split-Rim Bolts + Tapered Star Spokes + Red Center-Lock + Cross-Drilled Rotor & 6-Piston Red Brembo Caliper!)
    if (Array.isArray(wheels)) {
      const starRimMat = isComp
        ? new THREE.MeshStandardMaterial({ color: '#18181b', metalness: 0.65, roughness: 0.32 })
        : new THREE.MeshStandardMaterial({ color: '#e2e8f0', metalness: 0.90, roughness: 0.15 });
      const lipMat = new THREE.MeshStandardMaterial({ color: '#f8fafc', metalness: 0.96, roughness: 0.08 });
      const rotorMat = new THREE.MeshStandardMaterial({ color: '#94a3b8', metalness: 0.86, roughness: 0.28 });
      const lockNutMat = new THREE.MeshStandardMaterial({ color: '#dc2626', metalness: 0.78, roughness: 0.22 });
      const bremboMat = new THREE.MeshStandardMaterial({ color: '#ef4444', metalness: 0.42, roughness: 0.26 });
      wheels.forEach((w, wi) => {
        while (w.children.length > 1) w.remove(w.children[w.children.length - 1]);
        const sideSign = (wi % 2 === 0) ? -1 : 1;
        const outX = sideSign * 0.152;
        const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.245, 0.245, 0.27, 24), f40Black);
        barrel.rotation.z = Math.PI / 2; w.add(barrel);
        const outerLip = new THREE.Mesh(new THREE.TorusGeometry(0.245, 0.025, 12, 28), lipMat);
        outerLip.rotation.y = Math.PI / 2; outerLip.position.x = outX; w.add(outerLip);
        for (let b = 0; b < 12; b++) {
          const ba = (b / 12) * Math.PI * 2;
          const bolt = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.014, 6), lipMat);
          bolt.rotation.z = Math.PI / 2;
          bolt.position.set(sideSign * 0.146, Math.cos(ba) * 0.225, Math.sin(ba) * 0.225);
          w.add(bolt);
        }
        const rotor = new THREE.Mesh(new THREE.CylinderGeometry(0.185, 0.185, 0.03, 24), rotorMat);
        rotor.rotation.z = Math.PI / 2; rotor.position.x = sideSign * 0.068; w.add(rotor);
        const caliper = new THREE.Mesh(new THREE.BoxGeometry(0.058, 0.14, 0.082), bremboMat);
        caliper.position.set(sideSign * 0.086, 0.04, 0.12); w.add(caliper);
        for (let s = 0; s < 5; s++) {
          const ang = (s / 5) * Math.PI * 2;
          const spoke = new THREE.Mesh(new THREE.BoxGeometry(0.028, 0.215, 0.050), starRimMat);
          spoke.position.set(sideSign * 0.132, Math.cos(ang) * 0.115, Math.sin(ang) * 0.115);
          spoke.rotation.x = ang;
          w.add(spoke);
        }
        const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.072, 0.072, 0.036, 18), starRimMat);
        hub.rotation.z = Math.PI / 2; hub.position.x = sideSign * 0.138; w.add(hub);
        const nut = new THREE.Mesh(new THREE.CylinderGeometry(0.038, 0.038, 0.048, 6), lockNutMat);
        nut.rotation.z = Math.PI / 2; nut.position.x = sideSign * 0.152; w.add(nut);
      });
    }

    // Authentic Scuderia Ferrari Fender Shields (with Cavallino + Tricolore + S F!) + 4 Vertical Rear-Quarter Cooling Gills
    [-1.045, 1.045].forEach(sx => {
      const shield = new THREE.Mesh(new THREE.PlaneGeometry(0.14, 0.175), scuderiaShieldMat);
      shield.rotation.y = sx < 0 ? -Math.PI / 2 : Math.PI / 2;
      shield.position.set(sx, 0.75, -0.88); grp.add(shield);
      for (let v = 0; v < 4; v++) {
        const gill = new THREE.Mesh(new THREE.BoxGeometry(0.025, 0.22, 0.04), f40Black);
        gill.position.set(sx, 0.62, 1.82 + v * 0.10); grp.add(gill);
      }
    });

    // 8) FERRARI F40 GT COCKPIT INTERIOR (Grey-Felt Dash + DK Engineering Digital Race Dash + Iconic F40 Red Bucket Seats!)
    const feltGrey = new THREE.MeshStandardMaterial({ color: '#1f232b', roughness: 0.78, metalness: 0.05 });
    const seatScarlet = new THREE.MeshStandardMaterial({ color: '#b91c1c', roughness: 0.74, metalness: 0.05 });
    const gaugeRed = new THREE.MeshBasicMaterial({ color: '#dc2626' });
    const kevlarMat = new THREE.MeshStandardMaterial({ color: '#18181b', roughness: 0.42, metalness: 0.35 });

    // Curved Grey-Felt Dashboard + Carbon Digital Race Dash Binnacle
    const dashShape = new THREE.Shape();
    dashShape.moveTo(-0.20, -0.10);
    dashShape.lineTo(0.18, -0.10);
    dashShape.quadraticCurveTo(0.22, 0.06, 0.12, 0.11);
    dashShape.quadraticCurveTo(-0.08, 0.13, -0.20, 0.06);
    dashShape.closePath();
    const dashGeo = new THREE.ExtrudeGeometry(dashShape, { depth: 1.38, bevelEnabled: true, bevelThickness: 0.03, bevelSize: 0.025, bevelSegments: 5 });
    dashGeo.translate(0, 0, -0.69);
    const f40Dash = new THREE.Mesh(dashGeo, feltGrey);
    f40Dash.rotation.y = -Math.PI / 2;
    f40Dash.position.set(0, 0.82, -0.56); grp.add(f40Dash);
    const binnShape = new THREE.Shape();
    binnShape.moveTo(-0.22, 0);
    binnShape.quadraticCurveTo(0, 0.11, 0.22, 0);
    binnShape.lineTo(0.18, -0.01);
    binnShape.quadraticCurveTo(0, 0.075, -0.18, -0.01);
    binnShape.closePath();
    const binnacleGeo = new THREE.ExtrudeGeometry(binnShape, { depth: 0.14, bevelEnabled: true, bevelThickness: 0.015, bevelSize: 0.015, bevelSegments: 4 });
    binnacleGeo.translate(0, 0, -0.07);
    const f40Binnacle = new THREE.Mesh(binnacleGeo, f40Carbon);
    f40Binnacle.position.set(-0.34, 0.92, -0.51); grp.add(f40Binnacle);

    // DK Engineering F40 GT Digital Race Dash Display (LCD telemetry + LED shift-light bar!) + 3 Center Dash Dials
    const digC = document.createElement('canvas');
    digC.width = 256; digC.height = 96;
    const digG = digC.getContext('2d');
    digG.fillStyle = '#090d16'; digG.fillRect(0, 0, 256, 96);
    // LED RPM shift-light bar across top
    ['#22c55e','#22c55e','#22c55e','#eab308','#eab308','#ef4444','#ef4444'].forEach((c, i) => {
      digG.fillStyle = c; digG.fillRect(20 + i * 32, 8, 22, 10);
    });
    digG.fillStyle = '#38bdf8'; digG.font = 'bold 28px monospace'; digG.fillText('F40 GT', 16, 56);
    digG.fillStyle = '#facc15'; digG.font = 'bold 24px monospace'; digG.fillText('1.1 BAR', 138, 56);
    digG.fillStyle = '#94a3b8'; digG.font = 'bold 16px monospace'; digG.fillText('OIL 92C  WATER 88C', 22, 84);
    const digDash = new THREE.Mesh(new THREE.PlaneGeometry(0.32, 0.105), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(digC) }));
    digDash.position.set(-0.34, 0.92, -0.435); grp.add(digDash);
    [0.02, 0.13, 0.24].forEach(gx => {
      const smDial = new THREE.Mesh(new THREE.CircleGeometry(0.036, 14), gaugeRed);
      smDial.position.set(gx, 0.84, -0.345); grp.add(smDial);
    });

    // Authentic Yellow Ferrari Horn Crest right in the center of the 3-spoke MOMO Steering Wheel!
    if (steeringWheel) {
      const hornBtn = new THREE.Mesh(new THREE.CircleGeometry(0.044, 18), ferrariNoseMat);
      hornBtn.position.set(0, 0, 0.028);
      steeringWheel.add(hornBtn);
    }

    // Narrow Grey Felt Center Tunnel + Iconic Slotted Chrome Open-Gate 5-Speed Manual Shifter Plate!
    const f40Tunnel = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.18, 1.15), feltGrey);
    f40Tunnel.position.set(0, 0.56, 0.02); grp.add(f40Tunnel);
    const gateC = document.createElement('canvas'); gateC.width = 128; gateC.height = 160;
    const gG = gateC.getContext('2d');
    gG.fillStyle = '#cbd5e1'; gG.fillRect(0, 0, 128, 160);
    gG.fillStyle = '#09090b';
    [24, 60, 96].forEach(gx => gG.fillRect(gx, 16, 10, 128));
    gG.fillRect(24, 74, 82, 12);
    const gateMat = new THREE.MeshStandardMaterial({ map: new THREE.CanvasTexture(gateC), metalness: 0.9, roughness: 0.18 });
    const gatePlate = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.015, 0.15), gateMat);
    gatePlate.position.set(0, 0.66, -0.14); grp.add(gatePlate);
    const f40ShifterPivot = new THREE.Group();
    f40ShifterPivot.position.set(0, 0.66, -0.14);
    const shiftStalk = new THREE.Mesh(new THREE.CylinderGeometry(0.011, 0.011, 0.22, 8), titaniumMat);
    shiftStalk.position.set(0, 0.11, 0); f40ShifterPivot.add(shiftStalk);
    const shiftKnob = new THREE.Mesh(new THREE.SphereGeometry(0.036, 12, 12), f40Black);
    shiftKnob.position.set(0, 0.22, 0); f40ShifterPivot.add(shiftKnob);
    grp.add(f40ShifterPivot);
    if (typeof c3 !== 'undefined') c3.f40Shifter = f40ShifterPivot;
    // Black Handbrake Lever behind shifter
    const hbLever = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.026, 0.22, 8), f40Black);
    hbLever.rotation.x = -0.55; hbLever.position.set(0, 0.70, 0.16); grp.add(hbLever);

    // Iconic F40 Red Alcantara/Nomex Racing Bucket Seats (Driver + Passenger) with Carbon-Kevlar Outer Shells!
    const seatShape = new THREE.Shape();
    seatShape.moveTo(-0.22, 0.0);
    seatShape.quadraticCurveTo(0.0, -0.02, 0.22, 0.0);
    seatShape.quadraticCurveTo(0.24, 0.06, 0.16, 0.09);
    seatShape.lineTo(0.08, 0.09);
    seatShape.quadraticCurveTo(0.18, 0.34, 0.22, 0.56);
    seatShape.quadraticCurveTo(0.16, 0.62, 0.10, 0.54);
    seatShape.quadraticCurveTo(0.04, 0.28, -0.02, 0.10);
    seatShape.quadraticCurveTo(-0.14, 0.10, -0.22, 0.06);
    seatShape.closePath();
    const seatGeo = new THREE.ExtrudeGeometry(seatShape, { depth: 0.36, bevelEnabled: true, bevelThickness: 0.04, bevelSize: 0.03, bevelSegments: 5, curveSegments: 12 });
    seatGeo.translate(0, 0, -0.18);
    [-0.36, 0.36].forEach(sx => {
      const seat = new THREE.Mesh(seatGeo, seatScarlet);
      seat.rotation.y = -Math.PI / 2;
      seat.position.set(sx, 0.50, 0.12); grp.add(seat);
      const shell = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.48, 0.04), kevlarMat);
      shell.position.set(sx, 0.80, 0.35); shell.rotation.x = -0.20; grp.add(shell);
      // 4-Point Sabelt Black Racing Harness Shoulder Straps on both Red F40 Bucket Seats!
      [-0.08, 0.08].forEach(hx => {
        const strap = new THREE.Mesh(new THREE.BoxGeometry(0.042, 0.42, 0.016), f40Black);
        strap.position.set(sx + hx, 0.78, 0.25); strap.rotation.x = -0.22; grp.add(strap);
      });
    });

    // 3 Drilled Silver Aluminum Racing Pedals in the Driver Footwell!
    [-0.48, -0.36, -0.24].forEach(px => {
      const pedal = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.11, 0.02), titaniumMat);
      pedal.position.set(px, 0.56, -0.58); pedal.rotation.x = 0.28; grp.add(pedal);
    });
  }

  return { grp, wheels, brakeLightMat, steeringWheel, blinkerLMat, blinkerRMat, headMat, headlightBeams, exteriorGlass: [], windshieldMat: wsGlass, driverAvatar };
}

function rebuildPlayerFH6Car() {
  if (!c3.scene) return;
  if (c3.playerCar) c3.scene.remove(c3.playerCar);
  const spec = FH6_CARS[c3.carIdx % FH6_CARS.length];
  const built = build3DSupercarMesh(spec.col, spec.stripe, true, (typeof spec.style === 'number') ? spec.style : (c3.carIdx % 5));
  c3.playerCar = built.grp;
  c3.wheels = built.wheels;
  c3.brakeLightMat = built.brakeLightMat;
  c3.steeringWheel = built.steeringWheel;
  c3.blinkerL = built.blinkerLMat;
  c3.blinkerR = built.blinkerRMat;
  c3.headlightMat = built.headMat;
  c3.headlightBeams = built.headlightBeams || [];
  c3.exteriorGlass = built.exteriorGlass || [];
  c3.windshieldMat = built.windshieldMat || null;
  c3.driverAvatar = built.driverAvatar || null;
  if (typeof updateHeadlightsForSky === 'function') updateHeadlightsForSky();
  c3.playerCar.position.set(c3.px, 0, c3.pz);
  c3.playerCar.rotation.y = c3.heading;
  c3.scene.add(c3.playerCar);
  if (typeof repairPlayerCar === 'function') repairPlayerCar(true);

  // Upgrade all supercars/hypercars (style < 10) with the REAL photorealistic high-poly 3D GLB supercar model!
  if (typeof spec.style === 'number' && spec.style < 10 && THREE.GLTFLoader && THREE.DRACOLoader) {
    const expectedIdx = c3.carIdx;
    const applyRealGLB = (baseGltf) => {
      if (!c3.scene || c3.carIdx !== expectedIdx) return;
      try {
        const clone = baseGltf.scene.clone(true);
        const bodyPaint = new THREE.MeshPhysicalMaterial({
          color: new THREE.Color(spec.col),
          metalness: 0.78,
          roughness: 0.14,
          clearcoat: 1.0,
          clearcoatRoughness: 0.05
        });
        const detailMat = new THREE.MeshStandardMaterial({ color: spec.style === 13 ? '#e2e8f0' : (spec.stripe || '#111827'), metalness: 0.88, roughness: 0.20 });
        const glassMat = new THREE.MeshPhysicalMaterial({ color: '#0f172a', metalness: 0.2, roughness: 0.05, transmission: 0.75, transparent: true, opacity: 0.65 });
        const glbWheels = [];
        clone.traverse((child) => {
          if (!child.isMesh) return;
          child.castShadow = true;
          child.receiveShadow = true;
          const nm = (child.name || '').toLowerCase();
          const mName = (child.material && child.material.name ? child.material.name : '').toLowerCase();
          if (nm.includes('body') || mName.includes('body') || mName.includes('paint')) {
            child.material = bodyPaint;
          } else if (mName.includes('glass') || nm.includes('glass') || nm.includes('windshield')) {
            child.material = glassMat;
          } else if (mName.includes('rim') || mName.includes('trim')) {
            child.material = detailMat;
          }
        });
        ['wheel_fl', 'wheel_fr', 'wheel_rl', 'wheel_rr'].forEach(wn => {
          const wObj = clone.getObjectByName(wn);
          if (wObj) glbWheels.push(wObj);
        });
        // Real ferrari.glb faces -Z natively and is ~4.5m long — exact 1:1 scale for our Paris roads!
        clone.scale.set(1.06, 1.06, 1.06);
        clone.position.set(0, 0, 0);

        const wrap = new THREE.Group();
        wrap.add(clone);
        // Attach bespoke hypercar aero wings/fins onto the real high-poly GLB chassis!
        const cCarb = new THREE.MeshStandardMaterial({ color: '#0f172a', roughness: 0.3, metalness: 0.6 });
        const cAcc = new THREE.MeshStandardMaterial({ color: spec.stripe || '#f97316', roughness: 0.25, metalness: 0.35 });
        if (spec.style === 5) {
          // Jesko Absolut Twin Vertical Fighter-Jet Rear Fins
          [-0.52, 0.52].forEach(fx => {
            const fin = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.42, 1.15), cCarb);
            fin.position.set(fx, 1.02, 1.72); fin.rotation.x = 0.14; fin.castShadow = true; wrap.add(fin);
            const pin = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.04, 1.15), cAcc);
            pin.position.set(fx, 1.24, 1.72); pin.rotation.x = 0.14; wrap.add(pin);
          });
        } else if (spec.style === 13) {
          // FERRARI F40 (EXACT MATCH TO USER'S FRONT & REAR 'F40 FNB' PHOTOS!)
          const f40RedM = new THREE.MeshPhysicalMaterial({ color: '#d90429', metalness: 0.24, roughness: 0.14, clearcoat: 1.0, clearcoatRoughness: 0.05 });
          const f40BlackM = new THREE.MeshStandardMaterial({ color: '#09090b', roughness: 0.85 });
          const f40TailRed = new THREE.MeshBasicMaterial({ color: '#dc2626' });
          const f40TailAmber = new THREE.MeshBasicMaterial({ color: '#f59e0b' });
          const f40Chrome = new THREE.MeshStandardMaterial({ color: '#e2e8f0', metalness: 0.92, roughness: 0.15 });

          // 1) RECOVERED: Tall ALL-RED Integrated Boxy F40 Rear Wing (up on the back!)
          [-0.95, 0.95].forEach(wx => {
            const up = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.62, 0.62), f40RedM);
            up.position.set(wx, 1.14, 1.98); up.castShadow = true; wrap.add(up);
          });
          const redBlade = new THREE.Mesh(new THREE.BoxGeometry(2.02, 0.08, 0.44), f40RedM);
          redBlade.position.set(0, 1.43, 2.06); redBlade.castShadow = true; wrap.add(redBlade);

          // 2) Slotted Black Louvered Rear Engine Window Slats!
          for (let sl = 0; sl < 6; sl++) {
            const louver = new THREE.Mesh(new THREE.BoxGeometry(1.16, 0.03, 0.08), f40BlackM);
            louver.position.set(0, 1.16 - sl * 0.045, 0.72 + sl * 0.18);
            wrap.add(louver);
          }
          // 3) Black Rear Mesh Grille + 4 Round F40 Lights + Yellow 'F40 FNB' Plate cleanly in front of red bumper (zero red covering!)
          const rearMesh = new THREE.Mesh(new THREE.BoxGeometry(1.90, 0.34, 0.08), f40BlackM);
          rearMesh.position.set(0, 0.72, 2.41); wrap.add(rearMesh);
          [[-0.76, f40TailAmber], [-0.52, f40TailRed], [0.52, f40TailRed], [0.76, f40TailAmber]].forEach(([tx, tMat]) => {
            const tl = new THREE.Mesh(new THREE.CylinderGeometry(0.105, 0.105, 0.05, 18), tMat);
            tl.rotation.x = Math.PI / 2;
            tl.position.set(tx, 0.72, 2.45); wrap.add(tl);
          });
          const lpCanvas = document.createElement('canvas');
          lpCanvas.width = 256; lpCanvas.height = 64;
          const lpg = lpCanvas.getContext('2d');
          lpg.fillStyle = '#facc15'; lpg.fillRect(0, 0, 256, 64);
          lpg.strokeStyle = '#111827'; lpg.lineWidth = 6; lpg.strokeRect(3, 3, 250, 58);
          lpg.fillStyle = '#111827'; lpg.font = '900 40px system-ui, sans-serif'; lpg.textAlign = 'center'; lpg.textBaseline = 'middle';
          lpg.fillText('F40 FNB', 128, 35);
          const lpTex = new THREE.CanvasTexture(lpCanvas);
          const lpMesh = new THREE.Mesh(new THREE.PlaneGeometry(0.64, 0.17), new THREE.MeshBasicMaterial({ map: lpTex }));
          lpMesh.position.set(0, 0.72, 2.47); wrap.add(lpMesh);
          [-1.02, 1.02].forEach(sx => {
            for (let v = 0; v < 4; v++) {
              const slot = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.24, 0.05), f40BlackM);
              slot.position.set(sx, 0.64, 1.82 + v * 0.11); wrap.add(slot);
            }
          });
          [-0.14, 0, 0.14].forEach(ex => {
            const pipe = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.16, 12), f40Chrome);
            pipe.rotation.x = Math.PI / 2; pipe.position.set(ex, 0.34, 2.42); wrap.add(pipe);
          });

          // 5) Wide matte-black carbon LM front splitter + corner endplates + center hood NACA duct
          const fSplit = new THREE.Mesh(new THREE.BoxGeometry(2.14, 0.05, 0.52), cCarb);
          fSplit.position.set(0, 0.16, -2.18); fSplit.castShadow = true; wrap.add(fSplit);
          [-1.06, 1.06].forEach(ex => {
            const ep = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.30, 0.40), cCarb);
            ep.position.set(ex, 0.29, -2.16); ep.rotation.z = ex < 0 ? 0.14 : -0.14; wrap.add(ep);
          });
          const naca = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.03, 0.24), f40BlackM);
          naca.position.set(0, 0.72, -1.72); naca.rotation.x = 0.22; wrap.add(naca);
        } else if (spec.style === 8 || spec.style === 9 || spec.style === 3) {
          // GT Track / Active Swan-Neck Rear Wing
          const wb = new THREE.Mesh(new THREE.BoxGeometry(2.05, 0.06, 0.38), cCarb);
          wb.position.set(0, 1.18, 2.08); wb.castShadow = true; wrap.add(wb);
          [-0.48, 0.48].forEach(px => {
            const st = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.32, 0.20), cCarb);
            st.position.set(px, 1.02, 2.02); wrap.add(st);
          });
          [-1.03, 1.03].forEach(ex => {
            const ep = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.28, 0.46), cAcc);
            ep.position.set(ex, 1.16, 2.08); wrap.add(ep);
          });
        }

        if (c3.playerCar) c3.scene.remove(c3.playerCar);
        c3.playerCar = wrap;
        if (glbWheels.length === 4) c3.wheels = glbWheels;
        c3.playerCar.position.set(c3.px, 0, c3.pz);
        c3.playerCar.rotation.y = c3.heading;
        c3.scene.add(c3.playerCar);
      } catch (e) {}
    };

    if (window._cachedFerrariGLB) {
      applyRealGLB(window._cachedFerrariGLB);
    } else if (!window._loadingFerrariGLB) {
      window._loadingFerrariGLB = true;
      const draco = new THREE.DRACOLoader();
      draco.setDecoderPath('https://cdn.jsdelivr.net/npm/three@0.160.0/examples/jsm/libs/draco/gltf/');
      const loader = new THREE.GLTFLoader();
      loader.setDRACOLoader(draco);
      loader.load('https://cdn.jsdelivr.net/gh/mrdoob/three.js@r160/examples/models/gltf/ferrari.glb', (gltf) => {
        window._cachedFerrariGLB = gltf;
        window._loadingFerrariGLB = false;
        applyRealGLB(gltf);
      }, undefined, () => { window._loadingFerrariGLB = false; });
    }
  }
  const btnModel = document.getElementById('btnCar3DModel');
  if (btnModel) btnModel.textContent = `Car: ${spec.name}`;
}

function updateHeadlightsForSky() {
  const sIdx = c3.skyIdx % FH6_SKIES.length;
  const isDark = sIdx === 3; // Only shine in Paris Night (dark)!
  if (c3.headlightMat) c3.headlightMat.color.set(isDark ? '#fef9c3' : '#cbd5e1');
  if (Array.isArray(c3.headlightBeams)) {
    c3.headlightBeams.forEach(b => { b.visible = isDark; });
  }
}

function applyFH6SkyTheme() {
  if (!c3.scene) return;
  const sk = FH6_SKIES[c3.skyIdx % FH6_SKIES.length];
  c3.scene.background = new THREE.Color(sk.bg);
  c3.scene.fog = new THREE.Fog(sk.fog, 110, 340);
  if (c3.skyDome) {
    const sc = document.createElement('canvas');
    sc.width = 64; sc.height = 256;
    const sg = sc.getContext('2d');
    const grad = sg.createLinearGradient(0, 0, 0, 256);
    const sIdx = c3.skyIdx % FH6_SKIES.length;
    if (sIdx === 0) {
      grad.addColorStop(0, '#1d4ed8'); grad.addColorStop(0.45, '#60a5fa'); grad.addColorStop(0.55, '#e0f2fe'); grad.addColorStop(1, '#cbd5e1');
    } else if (sIdx === 1) {
      grad.addColorStop(0, '#1e1b4b'); grad.addColorStop(0.38, '#c2410c'); grad.addColorStop(0.54, '#fdba74'); grad.addColorStop(1, '#334155');
    } else if (sIdx === 2) {
      grad.addColorStop(0, '#1e293b'); grad.addColorStop(0.45, '#475569'); grad.addColorStop(0.58, '#64748b'); grad.addColorStop(1, '#334155');
    } else {
      grad.addColorStop(0, '#020617'); grad.addColorStop(0.48, '#0f172a'); grad.addColorStop(0.58, '#1e293b'); grad.addColorStop(1, '#020617');
    }
    sg.fillStyle = grad;
    sg.fillRect(0, 0, 64, 256);
    if (sIdx === 3) {
      sg.fillStyle = '#ffffff';
      for (let st = 0; st < 40; st++) sg.fillRect((st * 19) % 64, (st * 13) % 110, 1.5, 1.5);
    }
    if (c3.rainGroup) c3.rainGroup.visible = !!sk.rain;
    if (c3.roadMatRef) { c3.roadMatRef.roughness = sk.rain ? 0.28 : 0.82; c3.roadMatRef.metalness = sk.rain ? 0.25 : 0.0; }
    if (c3.turnMatRef) { c3.turnMatRef.roughness = sk.rain ? 0.28 : 0.82; c3.turnMatRef.metalness = sk.rain ? 0.25 : 0.0; }
    updateHeadlightsForSky();
    const skyTex = new THREE.CanvasTexture(sc);
    c3.skyDome.material.map = skyTex;
    c3.skyDome.material.needsUpdate = true;
    if (c3.renderer && typeof THREE.PMREMGenerator === 'function') {
      try {
        if (!c3._pmrem) c3._pmrem = new THREE.PMREMGenerator(c3.renderer);
        skyTex.mapping = THREE.EquirectangularReflectionMapping;
        c3.scene.environment = c3._pmrem.fromEquirectangular(skyTex).texture;
      } catch (e) {}
    }
  }
  if (c3.hemiLight) {
    c3.hemiLight.color.set(sk.hemiTop);
    c3.hemiLight.groundColor.set(sk.hemiBot);
  }
  if (c3.sunLight) {
    c3.sunLight.color.set(sk.sunCol);
    c3.sunLight.intensity = sk.sunInt;
  }
  const btnSky = document.getElementById('btnCar3DSky');
  if (btnSky) btnSky.textContent = sk.label;
}

function resetReal3DCar() {
  const hasCar = playerHasAnyCar();
  c3.onFoot = !hasCar;
  c3.px = 0; c3.pz = 110; c3.heading = 0; c3.kmh = 0; c3.steerAng = 0; c3.driftSlip = 0; c3.camX = 0; c3.camY = 3.05; c3.camZ = 117.2; c3.pitchAng = 0;
  c3.wx = 0; c3.wz = 104; c3.wy = 0; c3.wvy = 0; c3.wyaw = 0;
  c3.rpm = 900; c3.gear = 1; c3.dist = 0; c3.skillScore = 0; c3.skillMult = 1; c3.skillTimer = 0;
  if (c3.playerCar) c3.playerCar.visible = hasCar;
  if (c3.walkerGrp) c3.walkerGrp.visible = !hasCar;
}

function initReal3DCar() {
  if (c3.inited || typeof THREE === 'undefined' || !car3DContainer) return;
  c3.inited = true;
  c3.wCamYaw = 0; c3.wCamPitch = 0.38; c3.wCamPid = null; c3.wDragging = false; c3.wLastX = 0; c3.wLastY = 0;
  const carContEl = document.getElementById('car3DContainer');
  if (carContEl) {
    carContEl.addEventListener('pointerdown', (e) => {
      if (!c3.onFoot || c3.wCamPid !== null) return;
      c3.wCamPid = e.pointerId; c3.wDragging = true; c3.wLastX = e.clientX; c3.wLastY = e.clientY;
    });
    window.addEventListener('pointermove', (e) => {
      if (!c3.onFoot || !c3.wDragging || e.pointerId !== c3.wCamPid) return;
      const dx = e.clientX - c3.wLastX, dy = e.clientY - c3.wLastY;
      c3.wLastX = e.clientX; c3.wLastY = e.clientY;
      c3.wCamYaw -= dx * 0.007;
      c3.wCamPitch = Math.max(0.12, Math.min(1.1, (c3.wCamPitch || 0.38) + dy * 0.005));
    });
    const stopCarWalkCam = (e) => { if (e.pointerId === c3.wCamPid) { c3.wDragging = false; c3.wCamPid = null; } };
    window.addEventListener('pointerup', stopCarWalkCam);
    window.addEventListener('pointercancel', stopCarWalkCam);
  }

  c3.scene = new THREE.Scene();
  c3.camera = new THREE.PerspectiveCamera(64, 16 / 9, 0.1, 460);
  c3.renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance', preserveDrawingBuffer: true });
  c3.renderer.shadowMap.enabled = true;
  c3.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  if (THREE.ACESFilmicToneMapping !== undefined) {
    c3.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    c3.renderer.toneMappingExposure = 1.12;
  }
  c3.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  car3DContainer.innerHTML = '';
  car3DContainer.appendChild(c3.renderer.domElement);
  c3.renderer.domElement.style.width = '100%';
  c3.renderer.domElement.style.height = '100%';
  c3.renderer.domElement.style.display = 'block';

  c3.hemiLight = new THREE.HemisphereLight('#ffffff', '#94a3b8', 0.95);
  c3.scene.add(c3.hemiLight);
  c3.sunLight = new THREE.DirectionalLight('#fffbeb', 1.45);
  c3.sunLight.position.set(45, 75, -50);
  c3.sunLight.castShadow = true;
  c3.sunLight.shadow.mapSize.width = 2048;
  c3.sunLight.shadow.mapSize.height = 2048;
  c3.sunLight.shadow.camera.near = 10;
  c3.sunLight.shadow.camera.far = 220;
  c3.sunLight.shadow.camera.left = -65;
  c3.sunLight.shadow.camera.right = 65;
  c3.sunLight.shadow.camera.top = 65;
  c3.sunLight.shadow.camera.bottom = -65;
  c3.sunLight.shadow.bias = -0.0005;
  c3.scene.add(c3.sunLight);
  c3.scene.add(c3.sunLight.target);

  // Realistic Gradient Atmospheric Sky Dome
  c3.skyDome = new THREE.Mesh(
    new THREE.SphereGeometry(380, 24, 16),
    new THREE.MeshBasicMaterial({ side: THREE.BackSide, fog: false })
  );
  c3.scene.add(c3.skyDome);

  // Glowing Sun Disc & Soft Paris Sky Clouds
  const sunDisc = new THREE.Mesh(
    new THREE.SphereGeometry(14, 16, 16),
    new THREE.MeshBasicMaterial({ color: '#fef08a' })
  );
  sunDisc.position.set(120, 145, -240);
  c3.scene.add(sunDisc);
  const cloudMat = new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0.72 });
  for (let cl = 0; cl < 14; cl++) {
    const cg = new THREE.Group();
    const cw = 18 + (cl % 4) * 8;
    const p1 = new THREE.Mesh(new THREE.SphereGeometry(cw * 0.45, 10, 8), cloudMat);
    const p2 = new THREE.Mesh(new THREE.SphereGeometry(cw * 0.34, 10, 8), cloudMat); p2.position.set(cw * 0.4, -1.2, 2);
    const p3 = new THREE.Mesh(new THREE.SphereGeometry(cw * 0.36, 10, 8), cloudMat); p3.position.set(-cw * 0.38, -1.0, -2);
    cg.add(p1, p2, p3);
    cg.scale.set(1.4, 0.38, 1.0);
    cg.position.set(-220 + (cl * 47) % 440, 78 + (cl % 3) * 14, -220 + (cl * 83) % 440);
    c3.scene.add(cg);
  }

  const plazaTex = loadNanoTex(NANO_BANANA_PARIS_PLAZA_URI, 48, 48);
  const ground = new THREE.Mesh(
    new THREE.PlaneGeometry(600, 600),
    new THREE.MeshStandardMaterial({ map: plazaTex, bumpMap: plazaTex, bumpScale: 0.06, roughness: 0.86 })
  );
  ground.rotation.x = -Math.PI / 2; ground.position.y = -0.06; ground.receiveShadow = true;
  c3.scene.add(ground);
  c3.groundMesh = ground;

  const maxAniso = c3.renderer.capabilities.getMaxAnisotropy ? Math.min(8, c3.renderer.capabilities.getMaxAnisotropy()) : 4;
  const roadTex = makeAsphaltRoadTexture(22);
  roadTex.anisotropy = maxAniso;
  const roadMat = new THREE.MeshStandardMaterial({ map: roadTex, bumpMap: roadTex, bumpScale: 0.09, roughness: 0.78 });
  const turnTex = makeAsphaltRoadTexture(1);
  turnTex.anisotropy = maxAniso;
  const turnRoadMat = new THREE.MeshStandardMaterial({ map: turnTex, bumpMap: turnTex, bumpScale: 0.09, roughness: 0.78 });
  c3.roadMatRef = roadMat;
  c3.turnMatRef = turnRoadMat;
  const shoulderMat = new THREE.MeshStandardMaterial({ color: '#374151', roughness: 0.94 });
  const railMetalMat = new THREE.MeshStandardMaterial({ color: '#cbd5e1', metalness: 0.65, roughness: 0.32 });
  const railPostMat = new THREE.MeshStandardMaterial({ color: '#64748b', metalness: 0.5, roughness: 0.5 });

  // Real-life yellow & black chevron curve warning sign texture
  const chevCanvas = document.createElement('canvas');
  chevCanvas.width = 128; chevCanvas.height = 128;
  const cg = chevCanvas.getContext('2d');
  cg.fillStyle = '#facc15';
  cg.fillRect(0, 0, 128, 128);
  cg.fillStyle = '#0f172a';
  cg.beginPath();
  cg.moveTo(28, 16); cg.lineTo(66, 16); cg.lineTo(106, 64); cg.lineTo(66, 112); cg.lineTo(28, 112); cg.lineTo(68, 64);
  cg.closePath();
  cg.fill();
  cg.strokeStyle = '#0f172a';
  cg.lineWidth = 6;
  cg.strokeRect(4, 4, 120, 120);
  const chevronMat = new THREE.MeshStandardMaterial({ map: new THREE.CanvasTexture(chevCanvas), roughness: 0.4 });

  const addRoadStrip = (x, z, w, len, rotY, yPos) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, len), roadMat);
    m.rotation.x = -Math.PI / 2;
    m.rotation.z = rotY || 0;
    m.position.set(x, yPos || 0.01, z);
    m.receiveShadow = true;
    c3.scene.add(m);
  };

  // Real-life 90° curved highway turn: exact same textured asphalt, dashed yellow center line, white edge lines, gravel shoulder, steel guardrail, and chevron signs
  const addCurvedTurn = (cx, cz, startAngle) => {
    const innerR = 17, outerR = 31, segs = 36, vRepeats = 5;
    const pos = [], norm = [], uv = [], idx = [];
    for (let i = 0; i <= segs; i++) {
      const t = i / segs;
      const a = startAngle + t * (Math.PI / 2);
      const ca = Math.cos(a), sa = Math.sin(a);
      pos.push(cx + innerR * ca, 0.014, cz - innerR * sa);
      norm.push(0, 1, 0);
      uv.push(0, t * vRepeats);
      pos.push(cx + outerR * ca, 0.014, cz - outerR * sa);
      norm.push(0, 1, 0);
      uv.push(1, t * vRepeats);
      if (i < segs) {
        const b = i * 2;
        idx.push(b, b + 1, b + 3, b, b + 3, b + 2);
      }
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    geo.setAttribute('normal', new THREE.Float32BufferAttribute(norm, 3));
    geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
    geo.setIndex(idx);
    const turnMesh = new THREE.Mesh(geo, turnRoadMat);
    turnMesh.receiveShadow = true;
    c3.scene.add(turnMesh);

    // Subtle outer & inner gravel road shoulders blending into grass
    const outShoulder = new THREE.Mesh(new THREE.RingGeometry(outerR, outerR + 1.5, 32, 1, startAngle, Math.PI / 2), shoulderMat);
    outShoulder.rotation.x = -Math.PI / 2; outShoulder.position.set(cx, 0.005, cz); outShoulder.receiveShadow = true; c3.scene.add(outShoulder);
    const inShoulder = new THREE.Mesh(new THREE.RingGeometry(innerR - 1.2, innerR, 32, 1, startAngle, Math.PI / 2), shoulderMat);
    inShoulder.rotation.x = -Math.PI / 2; inShoulder.position.set(cx, 0.005, cz); inShoulder.receiveShadow = true; c3.scene.add(inShoulder);

    // Real-life steel highway guardrail along the outer bend
    const railR = outerR + 1.25;
    const railSegs = 12;
    for (let i = 0; i < railSegs; i++) {
      const a1 = startAngle + (i / railSegs) * (Math.PI / 2);
      const a2 = startAngle + ((i + 1) / railSegs) * (Math.PI / 2);
      const x1 = cx + railR * Math.cos(a1), z1 = cz - railR * Math.sin(a1);
      const x2 = cx + railR * Math.cos(a2), z2 = cz - railR * Math.sin(a2);
      const dx = x2 - x1, dz = z2 - z1;
      const segLen = Math.hypot(dx, dz) + 0.08;
      const beam = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.34, segLen), railMetalMat);
      beam.position.set((x1 + x2) / 2, 0.72, (z1 + z2) / 2);
      beam.rotation.y = Math.atan2(dx, dz);
      beam.castShadow = true;
      c3.scene.add(beam);

      const post = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.9, 0.14), railPostMat);
      post.position.set(x1, 0.45, z1);
      c3.scene.add(post);
    }

    // Yellow & black chevron curve warning signs spaced along the outside of the turn
    const signR = outerR + 2.35;
    for (let s = 1; s <= 4; s++) {
      const a = startAngle + (s / 5) * (Math.PI / 2);
      const sx = cx + signR * Math.cos(a), sz = cz - signR * Math.sin(a);
      const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 2.2, 6), railPostMat);
      pole.position.set(sx, 1.1, sz);
      c3.scene.add(pole);
      const board = new THREE.Mesh(new THREE.BoxGeometry(1.15, 1.15, 0.08), chevronMat);
      board.position.set(sx, 2.05, sz);
      board.lookAt(cx + (innerR + 7) * Math.cos(a - 0.18), 2.05, cz - (innerR + 7) * Math.sin(a - 0.18));
      c3.scene.add(board);
    }
  };

  // Outer Forza Circuit Straights (connect seamlessly into the 4 curved corners at radius 24!)
  addRoadStrip(-110, 0, 14, 172, 0, 0.01);
  addRoadStrip(110, 0, 14, 172, 0, 0.01);
  addRoadStrip(0, -110, 14, 172, Math.PI / 2, 0.01);
  addRoadStrip(0, 110, 14, 172, Math.PI / 2, 0.01);

  // 4 Smooth Sweeping 90° Curved Turns!
  addCurvedTurn(86, 86, -Math.PI / 2);     // South-East turn
  addCurvedTurn(86, -86, 0);               // North-East turn
  addCurvedTurn(-86, -86, Math.PI / 2);    // North-West turn
  addCurvedTurn(-86, 86, Math.PI);         // South-West turn

  // Central Cross Avenues meeting the outer circuit flush (no circles, no squares!)
  addRoadStrip(0, 0, 14, 206, 0, 0.012);
  addRoadStrip(0, 0, 14, 206, Math.PI / 2, 0.014);

  // Tuileries-style manicured green Paris park lawns inside the 4 grand city blocks
  const grassTex = loadNanoTex(NANO_BANANA_PARIS_GRASS_URI, 10, 10);
  const lawnMat = new THREE.MeshStandardMaterial({ map: grassTex, bumpMap: grassTex, bumpScale: 0.05, roughness: 0.92 });
  [[-55, -55], [55, -55], [-55, 55], [55, 55]].forEach(([lx, lz]) => {
    const lawn = new THREE.Mesh(new THREE.PlaneGeometry(76, 76), lawnMat);
    lawn.rotation.x = -Math.PI / 2;
    lawn.position.set(lx, -0.02, lz);
    lawn.receiveShadow = true;
    c3.scene.add(lawn);
  });

  // Iconic Eiffel Tower towering in the North of Paris!
  const eiffelGrp = new THREE.Group();
  const eiffelIron = new THREE.MeshStandardMaterial({ color: '#6b5744', metalness: 0.55, roughness: 0.45 });
  const eiffelGlow = new THREE.MeshBasicMaterial({ color: '#fde68a' });
  [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([sx, sz]) => {
    const leg = new THREE.Mesh(new THREE.BoxGeometry(5.5, 36, 5.5), eiffelIron);
    leg.position.set(sx * 11, 16, sz * 11);
    leg.rotation.z = sx * 0.24;
    leg.rotation.x = -sz * 0.24;
    eiffelGrp.add(leg);
  });
  const deck1 = new THREE.Mesh(new THREE.BoxGeometry(24, 3.2, 24), eiffelIron); deck1.position.y = 32;
  const midShaft = new THREE.Mesh(new THREE.CylinderGeometry(5.5, 10.5, 34, 4), eiffelIron); midShaft.position.y = 49; midShaft.rotation.y = Math.PI / 4;
  const deck2 = new THREE.Mesh(new THREE.BoxGeometry(14, 2.6, 14), eiffelIron); deck2.position.y = 66;
  const topSpire = new THREE.Mesh(new THREE.CylinderGeometry(1.1, 5.0, 56, 4), eiffelIron); topSpire.position.y = 95; topSpire.rotation.y = Math.PI / 4;
  const deck3 = new THREE.Mesh(new THREE.BoxGeometry(5.4, 2.2, 5.4), eiffelIron); deck3.position.y = 122;
  const antenna = new THREE.Mesh(new THREE.CylinderGeometry(0.25, 0.55, 14, 6), eiffelIron); antenna.position.y = 130;
  const beacon = new THREE.Mesh(new THREE.SphereGeometry(1.6, 10, 10), eiffelGlow); beacon.position.y = 137;
  eiffelGrp.add(deck1, midShaft, deck2, topSpire, deck3, antenna, beacon);
  eiffelGrp.position.set(0, 0, -155);
  c3.scene.add(eiffelGrp);
  c3.eiffelGroup = eiffelGrp;
  // Solid colliders for all 4 Eiffel Tower iron legs (center arch stays drivable!)
  [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([sx, sz]) => {
    const lx = sx * 14.5, lz = -155 + sz * 14.5;
    c3.colliders.push({ minX: lx - 3.2, maxX: lx + 3.2, minZ: lz - 3.2, maxZ: lz + 3.2 });
  });

  // The Louvre Glass Pyramid in the North-East Paris Courtyard!
  const louvrePyr = new THREE.Mesh(
    new THREE.ConeGeometry(16, 11.5, 4),
    new THREE.MeshStandardMaterial({ color: '#93c5fd', metalness: 0.82, roughness: 0.12, transparent: true, opacity: 0.78 })
  );
  louvrePyr.position.set(55, 5.75, -55);
  louvrePyr.rotation.y = Math.PI / 4;
  c3.scene.add(louvrePyr);
  c3.louvrePyr = louvrePyr;
  const louvreBase = new THREE.Mesh(
    new THREE.BoxGeometry(26, 0.5, 26),
    new THREE.MeshStandardMaterial({ color: '#38bdf8', roughness: 0.15, metalness: 0.6 })
  );
  louvreBase.position.set(55, 0.25, -55);
  c3.scene.add(louvreBase);
  c3.louvreBase = louvreBase;
  c3.colliders.push({ minX: 55 - 13.0, maxX: 55 + 13.0, minZ: -55 - 13.0, maxZ: -55 + 13.0 });

  // River Seine flowing along the West side of Paris with stone embankment!
  const seineWater = new THREE.Mesh(
    new THREE.PlaneGeometry(36, 460),
    new THREE.MeshStandardMaterial({ color: '#1d4ed8', roughness: 0.22, metalness: 0.5 })
  );
  seineWater.rotation.x = -Math.PI / 2;
  seineWater.position.set(-178, -0.01, 0);
  c3.scene.add(seineWater);
  const seineWall = new THREE.Mesh(
    new THREE.BoxGeometry(2.2, 1.4, 460),
    new THREE.MeshStandardMaterial({ color: '#d6c7ad', roughness: 0.8 })
  );
  seineWall.position.set(-159, 0.7, 0);
  c3.scene.add(seineWall);
  c3.colliders.push({ minX: -161.0, maxX: -157.8, minZ: -230, maxZ: 230 });

  // French Tricolore Flags & Blue-and-White Paris Street Signs!
  const addFrenchFlag = (fx, fz) => {
    const fg = new THREE.Group();
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.1, 8.5, 6), new THREE.MeshStandardMaterial({ color: '#e2e8f0', metalness: 0.7 }));
    pole.position.y = 4.25;
    const fBlue = new THREE.Mesh(new THREE.BoxGeometry(0.9, 1.6, 0.06), new THREE.MeshBasicMaterial({ color: '#1d4ed8' })); fBlue.position.set(0.5, 7.6, 0);
    const fWhite = new THREE.Mesh(new THREE.BoxGeometry(0.9, 1.6, 0.06), new THREE.MeshBasicMaterial({ color: '#ffffff' })); fWhite.position.set(1.4, 7.6, 0);
    const fRed = new THREE.Mesh(new THREE.BoxGeometry(0.9, 1.6, 0.06), new THREE.MeshBasicMaterial({ color: '#dc2626' })); fRed.position.set(2.3, 7.6, 0);
    fg.add(pole, fBlue, fWhite, fRed);
    fg.position.set(fx, 0, fz);
    c3.scene.add(fg);
    c3.colliders.push({ minX: fx - 0.22, maxX: fx + 0.22, minZ: fz - 0.22, maxZ: fz + 0.22 });
  };
  addFrenchFlag(-12.5, 56); addFrenchFlag(12.5, 56);
  addFrenchFlag(-12.5, -56); addFrenchFlag(12.5, -56);

  const addParisStreetSign = (sx, sz, label, rotY) => {
    const sc = document.createElement('canvas');
    sc.width = 256; sc.height = 96;
    const sg = sc.getContext('2d');
    sg.fillStyle = '#1e3a8a';
    sg.fillRect(0, 0, 256, 96);
    sg.strokeStyle = '#ffffff';
    sg.lineWidth = 6;
    sg.strokeRect(6, 6, 244, 84);
    sg.fillStyle = '#ffffff';
    sg.font = '900 22px system-ui, sans-serif';
    sg.textAlign = 'center';
    sg.textBaseline = 'middle';
    sg.fillText(label, 128, 48);
    const sgGrp = new THREE.Group();
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 3.6, 6), new THREE.MeshStandardMaterial({ color: '#1e293b' }));
    pole.position.y = 1.8;
    const plate = new THREE.Mesh(new THREE.BoxGeometry(3.4, 1.25, 0.1), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(sc) }));
    plate.position.y = 3.4;
    sgGrp.add(pole, plate);
    sgGrp.position.set(sx, 0, sz);
    sgGrp.rotation.y = rotY || 0;
    c3.scene.add(sgGrp);
    c3.colliders.push({ minX: sx - 0.22, maxX: sx + 0.22, minZ: sz - 0.22, maxZ: sz + 0.22 });
  };
  addParisStreetSign(9.5, 11.5, 'CHAMPS-ELYSEES', 0);
  addParisStreetSign(-9.5, -11.5, 'RUE DE RIVOLI', Math.PI);
  addParisStreetSign(11.5, -9.5, 'AVENUE FOCH', Math.PI / 2);
  addParisStreetSign(-11.5, 9.5, 'PLACE CONCORDE', -Math.PI / 2);

  // Grand Limestone Arc de Triomphe Arches you can drive right under!
  const arcStoneTex = loadNanoTex(NANO_BANANA_PARIS_PLAZA_URI, 3, 3);
  const stoneMat = new THREE.MeshStandardMaterial({ map: arcStoneTex, bumpMap: arcStoneTex, bumpScale: 0.07, color: '#f5efe0', roughness: 0.72 });
  const stoneTrimMat = new THREE.MeshStandardMaterial({ color: '#d4c5a9', roughness: 0.68 });
  const addArcDeTriomphe = (x, z, rotY) => {
    const ag = new THREE.Group();
    const pL = new THREE.Mesh(new THREE.BoxGeometry(4.2, 11.5, 5.2), stoneMat); pL.position.set(-9.6, 5.75, 0);
    const pR = new THREE.Mesh(new THREE.BoxGeometry(4.2, 11.5, 5.2), stoneMat); pR.position.set(9.6, 5.75, 0);
    const attic = new THREE.Mesh(new THREE.BoxGeometry(24.2, 5.2, 5.6), stoneMat); attic.position.set(0, 13.8, 0);
    const cornice = new THREE.Mesh(new THREE.BoxGeometry(25.2, 1.1, 6.2), stoneTrimMat); cornice.position.set(0, 16.6, 0);
    const frieze = new THREE.Mesh(new THREE.BoxGeometry(24.6, 0.9, 5.8), stoneTrimMat); frieze.position.set(0, 11.4, 0);
    ag.add(pL, pR, attic, cornice, frieze);
    ag.position.set(x, 0, z);
    ag.rotation.y = rotY || 0;
    c3.scene.add(ag);
    // Solid stone pillar colliders (center arch tunnel stays 100% open to drive through!)
    const isRot90 = Math.abs(Math.sin(rotY || 0)) > 0.5;
    [-9.6, 9.6].forEach(off => {
      const px = isRot90 ? x : x + off;
      const pz = isRot90 ? z - off : z;
      const hx = isRot90 ? 2.6 : 2.1;
      const hz = isRot90 ? 2.1 : 2.6;
      c3.colliders.push({ minX: px - hx, maxX: px + hx, minZ: pz - hz, maxZ: pz + hz });
    });
  };
  addArcDeTriomphe(0, 56, 0); addArcDeTriomphe(0, -56, 0); addArcDeTriomphe(56, 0, Math.PI / 2); addArcDeTriomphe(-56, 0, Math.PI / 2);

  // Classic Paris Haussmann Limestone Buildings powered by Nano Banana photorealistic facade texture!
  const haussTex = loadNanoTex(NANO_BANANA_PARIS_HAUSSMANN_URI, 1, 1);
  haussTex.anisotropy = maxAniso;
  const haussMat = new THREE.MeshStandardMaterial({ map: haussTex, bumpMap: haussTex, bumpScale: 0.08, roughness: 0.74 });
  const mansardMat = new THREE.MeshStandardMaterial({ color: '#334155', roughness: 0.55, metalness: 0.25 });
  const awningCols = ['#b91c1c', '#166534', '#1e3a8a', '#991b1b'];

  const bldgSpots = [
    [-30, -34], [-30, -68], [-68, -34], [-68, -68],
    [30, -34], [30, -68], [68, -34], [68, -68],
    [-30, 34], [-30, 68], [-68, 34], [-68, 68],
    [30, 34], [30, 68], [68, 34], [68, 68],
    [-136, -65], [-136, -22], [-136, 22], [-136, 65],
    [136, -65], [136, -22], [136, 22], [136, 65],
    [-65, -136], [-22, -136], [22, -136], [65, -136],
    [-65, 136], [-22, 136], [22, 136], [65, 136]
  ];
  bldgSpots.forEach(([bx, bz], i) => {
    const bh = 16 + (i % 3) * 3;
    const bw = 18 + (i % 2) * 4;
    const bd = 16 + (i % 2) * 3;
    const bGrp = new THREE.Group();
    const body = new THREE.Mesh(new THREE.BoxGeometry(bw, bh, bd), haussMat);
    body.position.y = bh / 2;
    body.castShadow = true;
    bGrp.add(body);
    // Parisian zinc mansard roof
    const roof = new THREE.Mesh(new THREE.CylinderGeometry(bw * 0.56, bw * 0.72, 3.6, 4), mansardMat);
    roof.position.y = bh + 1.8;
    roof.rotation.y = Math.PI / 4;
    roof.scale.set(1, 1, bd / bw);
    bGrp.add(roof);
    // Parisian cafe awning
    const awn = new THREE.Mesh(new THREE.BoxGeometry(bw + 0.8, 0.45, bd + 0.8), new THREE.MeshStandardMaterial({ color: awningCols[i % awningCols.length], roughness: 0.7 }));
    awn.position.y = 3.4;
    bGrp.add(awn);
    bGrp.position.set(bx, 0, bz);
    c3.scene.add(bGrp);
    c3.colliders.push({ minX: bx - bw / 2, maxX: bx + bw / 2, minZ: bz - bd / 2, maxZ: bz + bd / 2 });
  });

  // White Pedestrian Crosswalks (Passage Pieton) + Working 3D Paris Traffic Lights at Central Intersection!
  const cwMat = new THREE.MeshBasicMaterial({ color: '#f8fafc', transparent: true, opacity: 0.85 });
  for (let st = -5; st <= 5; st += 2) {
    const zN = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 3.2), cwMat); zN.rotation.x = -Math.PI / 2; zN.position.set(st, 0.022, -9.2); c3.scene.add(zN);
    const zS = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 3.2), cwMat); zS.rotation.x = -Math.PI / 2; zS.position.set(st, 0.022, 9.2); c3.scene.add(zS);
    const zE = new THREE.Mesh(new THREE.PlaneGeometry(3.2, 0.9), cwMat); zE.rotation.x = -Math.PI / 2; zE.position.set(9.2, 0.022, st); c3.scene.add(zE);
    const zW = new THREE.Mesh(new THREE.PlaneGeometry(3.2, 0.9), cwMat); zW.rotation.x = -Math.PI / 2; zW.position.set(-9.2, 0.022, st); c3.scene.add(zW);
  }
  const tlPostMat = new THREE.MeshStandardMaterial({ color: '#1e293b', metalness: 0.6, roughness: 0.4 });
  [[8.6, 8.6, 0], [-8.6, -8.6, Math.PI], [8.6, -8.6, Math.PI / 2], [-8.6, 8.6, -Math.PI / 2]].forEach(([tx, tz, rot], idx) => {
    const tg = new THREE.Group();
    const post = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.14, 4.8, 8), tlPostMat); post.position.y = 2.4;
    const box = new THREE.Mesh(new THREE.BoxGeometry(0.45, 1.35, 0.35), tlPostMat); box.position.y = 4.4;
    const redM = new THREE.MeshBasicMaterial({ color: '#450a0a' });
    const ambM = new THREE.MeshBasicMaterial({ color: '#451a03' });
    const grnM = new THREE.MeshBasicMaterial({ color: '#052e16' });
    const lR = new THREE.Mesh(new THREE.SphereGeometry(0.13, 8, 8), redM); lR.position.set(0, 4.78, 0.18);
    const lA = new THREE.Mesh(new THREE.SphereGeometry(0.13, 8, 8), ambM); lA.position.set(0, 4.40, 0.18);
    const lG = new THREE.Mesh(new THREE.SphereGeometry(0.13, 8, 8), grnM); lG.position.set(0, 4.02, 0.18);
    tg.add(post, box, lR, lA, lG);
    tg.position.set(tx, 0, tz);
    tg.rotation.y = rot;
    c3.scene.add(tg);
    c3.trafficLights.push({ redM, ambM, grnM, nsAxis: idx < 2 });
    c3.colliders.push({ minX: tx - 0.25, maxX: tx + 0.25, minZ: tz - 0.25, maxZ: tz + 0.25 });
  });

  // Champs-Elysees Green Boulevard Plane Trees & Classic Parisian Streetlamps!
  const trunkMat = new THREE.MeshStandardMaterial({ color: '#5c4033' });
  const parisLeafMat = new THREE.MeshStandardMaterial({ color: '#2e6f40', roughness: 0.78 });
  const lampIronMat = new THREE.MeshStandardMaterial({ color: '#1e293b', metalness: 0.6, roughness: 0.4 });
  const lampGlobeMat = new THREE.MeshBasicMaterial({ color: '#fef08a' });
  const addParisTree = (tx, tz) => {
    const t = new THREE.Group();
    const tr = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.34, 3.8, 8), trunkMat); tr.position.y = 1.9;
    const crown = new THREE.Mesh(new THREE.SphereGeometry(2.2, 10, 8), parisLeafMat); crown.position.y = 4.9;
    t.add(tr, crown);
    t.position.set(tx, 0, tz);
    c3.scene.add(t);
    c3.colliders.push({ minX: tx - 0.42, maxX: tx + 0.42, minZ: tz - 0.42, maxZ: tz + 0.42 });
  };
  const addParisLamp = (lx, lz) => {
    const l = new THREE.Group();
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.16, 5.2, 8), lampIronMat); pole.position.y = 2.6;
    const globe = new THREE.Mesh(new THREE.SphereGeometry(0.38, 8, 8), lampGlobeMat); globe.position.y = 5.45;
    l.add(pole, globe);
    l.position.set(lx, 0, lz);
    c3.scene.add(l);
    c3.colliders.push({ minX: lx - 0.24, maxX: lx + 0.24, minZ: lz - 0.24, maxZ: lz + 0.24 });
  };
  for (let d = -92; d <= 92; d += 18) {
    if (Math.abs(d) > 13) {
      if (Math.abs(d) % 36 === 0) {
        addParisLamp(-9.2, d); addParisLamp(9.2, d);
        addParisLamp(d, -9.2); addParisLamp(d, 9.2);
      } else {
        addParisTree(-10.8, d); addParisTree(10.8, d);
        addParisTree(d, -10.8); addParisTree(d, 10.8);
      }
    }
  }

  // Other cars / AI players disabled for now (solo free-roam)

  // Forza Horizon 6 Speed Trap Camera Gates on Champs-Elysees & Rue de Rivoli!
  const trapPillarMat = new THREE.MeshStandardMaterial({ color: '#f8fafc', roughness: 0.35, metalness: 0.4 });
  const trapAccentMat = new THREE.MeshBasicMaterial({ color: '#ec4899' });
  const addSpeedTrap = (x, z, rotY, name) => {
    const tg = new THREE.Group();
    const pL = new THREE.Mesh(new THREE.BoxGeometry(0.45, 5.2, 0.45), trapPillarMat); pL.position.set(-7.5, 2.6, 0);
    const pR = new THREE.Mesh(new THREE.BoxGeometry(0.45, 5.2, 0.45), trapPillarMat); pR.position.set(7.5, 2.6, 0);
    const bar = new THREE.Mesh(new THREE.BoxGeometry(15.6, 0.55, 0.45), trapPillarMat); bar.position.set(0, 5.1, 0);
    const glow = new THREE.Mesh(new THREE.BoxGeometry(15.2, 0.16, 0.5), trapAccentMat); glow.position.set(0, 4.78, 0);
    tg.add(pL, pR, bar, glow);
    tg.position.set(x, 0, z);
    tg.rotation.y = rotY;
    c3.scene.add(tg);
    c3.speedTraps.push({ x, z, name, cooldown: 0, best: 0 });
    const isRot90 = Math.abs(Math.sin(rotY || 0)) > 0.5;
    [-7.5, 7.5].forEach(off => {
      const px = isRot90 ? x : x + off;
      const pz = isRot90 ? z - off : z;
      c3.colliders.push({ minX: px - 0.32, maxX: px + 0.32, minZ: pz - 0.32, maxZ: pz + 0.32 });
    });
  };
  addSpeedTrap(0, -28, 0, 'CHAMPS-ELYSEES SPEED TRAP');
  addSpeedTrap(-28, 0, Math.PI / 2, 'RUE DE RIVOLI SPEED TRAP');

  // 3D PARIS AUTO MECHANIC GARAGE (Drive-in Repair Bay right off the South-East avenue at x=22, z=94!)
  const mechGrp = new THREE.Group();
  const mechWallMat = new THREE.MeshStandardMaterial({ color: '#f1f5f9', roughness: 0.72 });
  const mechRoofMat = new THREE.MeshStandardMaterial({ color: '#1e293b', roughness: 0.55, metalness: 0.35 });
  const mechRedMat = new THREE.MeshStandardMaterial({ color: '#dc2626', roughness: 0.45 });
  const mechFloorMat = new THREE.MeshStandardMaterial({ color: '#334155', roughness: 0.85 });
  // Concrete apron & garage bay floor
  const mechApron = new THREE.Mesh(new THREE.BoxGeometry(11.5, 0.08, 12.5), mechFloorMat);
  mechApron.position.set(0, 0.04, 2.2); mechGrp.add(mechApron);
  // Back wall, Left wall, Right wall, Roof (front +Z is wide open so you can drive straight in!)
  const mBack = new THREE.Mesh(new THREE.BoxGeometry(10.6, 5.2, 0.6), mechWallMat); mBack.position.set(0, 2.6, -4.2); mBack.castShadow = true; mechGrp.add(mBack);
  const mLeft = new THREE.Mesh(new THREE.BoxGeometry(0.6, 5.2, 8.6), mechWallMat); mLeft.position.set(-5.0, 2.6, -0.2); mLeft.castShadow = true; mechGrp.add(mLeft);
  const mRight = new THREE.Mesh(new THREE.BoxGeometry(0.6, 5.2, 8.6), mechWallMat); mRight.position.set(5.0, 2.6, -0.2); mRight.castShadow = true; mechGrp.add(mRight);
  const mRoof = new THREE.Mesh(new THREE.BoxGeometry(11.4, 0.6, 9.4), mechRoofMat); mRoof.position.set(0, 5.3, -0.2); mRoof.castShadow = true; mechGrp.add(mRoof);
  // Red mechanic racing stripe fascia & glowing 'PARIS MECHANIC' neon sign
  const mStripe = new THREE.Mesh(new THREE.BoxGeometry(11.5, 0.5, 0.3), mechRedMat); mStripe.position.set(0, 4.95, 4.45); mechGrp.add(mStripe);
  const msC = document.createElement('canvas'); msC.width = 512; msC.height = 128;
  const msG = msC.getContext('2d');
  msG.fillStyle = '#0f172a'; msG.fillRect(0, 0, 512, 128);
  msG.strokeStyle = '#10b981'; msG.lineWidth = 8; msG.strokeRect(6, 6, 500, 116);
  msG.fillStyle = '#34d399'; msG.font = '900 44px system-ui, sans-serif'; msG.textAlign = 'center'; msG.textBaseline = 'middle';
  msG.fillText('PARIS MECHANIC', 256, 52);
  msG.fillStyle = '#facc15'; msG.font = '800 22px system-ui, sans-serif';
  msG.fillText('DRIVE IN TO FIX CAR', 256, 98);
  const mSign = new THREE.Mesh(new THREE.BoxGeometry(8.6, 2.0, 0.25), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(msC) }));
  mSign.position.set(0, 6.6, 4.35); mechGrp.add(mSign);
  // Inside Garage Props: 2-Post Hydraulic Lift Pillars, Red Rolling Tool Chest & Spare Tire Stack!
  const liftMat = new THREE.MeshStandardMaterial({ color: '#0284c7', metalness: 0.6, roughness: 0.3 });
  [-3.2, 3.2].forEach(lx => {
    const post = new THREE.Mesh(new THREE.BoxGeometry(0.35, 3.8, 0.35), liftMat);
    post.position.set(lx, 1.9, -1.2); mechGrp.add(post);
  });
  const toolChest = new THREE.Mesh(new THREE.BoxGeometry(1.4, 1.25, 0.7), mechRedMat);
  toolChest.position.set(-3.4, 0.65, -3.3); mechGrp.add(toolChest);
  const tirePropMat = new THREE.MeshStandardMaterial({ color: '#111827', roughness: 0.88 });
  for (let ti = 0; ti < 3; ti++) {
    const st = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, 0.28, 16), tirePropMat);
    st.position.set(3.5, 0.18 + ti * 0.29, -3.2); mechGrp.add(st);
  }
  // 3D Mechanic NPC in blue overalls & cap standing beside the bay!
  const mNpc = new THREE.Group();
  const overallMat = new THREE.MeshStandardMaterial({ color: '#1d4ed8', roughness: 0.7 });
  const skinMatM = new THREE.MeshStandardMaterial({ color: '#fcd34d', roughness: 0.55 });
  const npcLegs = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.85, 0.34), overallMat); npcLegs.position.y = 0.425;
  const npcTorso = new THREE.Mesh(new THREE.BoxGeometry(0.64, 0.78, 0.38), overallMat); npcTorso.position.y = 1.22;
  const npcHead = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.46, 0.46), skinMatM); npcHead.position.y = 1.86;
  const npcCap = new THREE.Mesh(new THREE.BoxGeometry(0.50, 0.16, 0.58), mechRedMat); npcCap.position.set(0, 2.12, 0.06);
  const npcArm = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.64, 0.22), overallMat); npcArm.position.set(0.44, 1.48, 0.1); npcArm.rotation.z = -0.65;
  mNpc.add(npcLegs, npcTorso, npcHead, npcCap, npcArm);
  mNpc.position.set(-3.4, 0.08, 3.6);
  mechGrp.add(mNpc);
  c3.mechNpc = mNpc;
  // Glowing Green Drive-In Repair Pad right in front of the bay!
  const padMat = new THREE.MeshBasicMaterial({ color: '#10b981', transparent: true, opacity: 0.42, side: THREE.DoubleSide });
  const mechPad = new THREE.Mesh(new THREE.RingGeometry(2.4, 3.2, 28), padMat);
  mechPad.rotation.x = -Math.PI / 2;
  mechPad.position.set(0, 0.11, 5.0);
  mechGrp.add(mechPad);
  c3.mechPadMesh = mechPad;
  mechGrp.position.set(22, 0, 94);
  c3.scene.add(mechGrp);
  // Solid colliders for the garage back & side walls (front bay stays open to drive in!)
  c3.colliders.push({ minX: 22 - 5.3, maxX: 22 + 5.3, minZ: 94 - 4.5, maxZ: 94 - 3.8 });
  c3.colliders.push({ minX: 22 - 5.3, maxX: 22 - 4.7, minZ: 94 - 4.5, maxZ: 94 + 4.1 });
  c3.colliders.push({ minX: 22 + 4.7, maxX: 22 + 5.3, minZ: 94 - 4.5, maxZ: 94 + 4.1 });

  // 3D PARIS APPLE / iPHONE STORE (Across the avenue from the Mechanic at x=-22, z=94!)
  const storeGrp = new THREE.Group();
  const sWhiteMat = new THREE.MeshStandardMaterial({ color: '#f8fafc', roughness: 0.25, metalness: 0.12 });
  const sDarkMat = new THREE.MeshStandardMaterial({ color: '#0f172a', roughness: 0.4, metalness: 0.5 });
  const sGlassMat = new THREE.MeshPhysicalMaterial({ color: '#bae6fd', roughness: 0.06, metalness: 0.1, transparent: true, opacity: 0.34, clearcoat: 1.0 });
  const sBody = new THREE.Mesh(new THREE.BoxGeometry(10.2, 5.2, 7.6), sWhiteMat);
  sBody.position.set(0, 2.6, -0.6); sBody.castShadow = true; storeGrp.add(sBody);
  const sGlass = new THREE.Mesh(new THREE.BoxGeometry(8.6, 3.8, 0.22), sGlassMat);
  sGlass.position.set(0, 2.1, 3.25); storeGrp.add(sGlass);
  const sTrim = new THREE.Mesh(new THREE.BoxGeometry(10.8, 0.45, 8.2), sDarkMat);
  sTrim.position.set(0, 5.3, -0.6); storeGrp.add(sTrim);
  // Glowing 'iPHONE 16 PRO & SIM STORE' Sign with iconic Apple Triple-Lens Camera graphics on BOTH sides!
  const isC = document.createElement('canvas'); isC.width = 512; isC.height = 128;
  const isG = isC.getContext('2d');
  isG.fillStyle = '#090d16'; isG.fillRect(0, 0, 512, 128);
  isG.strokeStyle = '#38bdf8'; isG.lineWidth = 8; isG.strokeRect(6, 6, 500, 116);
  // Draw iconic Apple 3-lens triangular camera bump on left & right of signboard!
  [22, 422].forEach(bx => {
    isG.fillStyle = '#334155'; isG.strokeStyle = '#cbd5e1'; isG.lineWidth = 3;
    isG.fillRect(bx, 28, 68, 72); isG.strokeRect(bx, 28, 68, 72);
    [[bx + 20, 48], [bx + 20, 80], [bx + 48, 64]].forEach(([lx, ly]) => {
      isG.beginPath(); isG.arc(lx, ly, 12, 0, Math.PI * 2); isG.fillStyle = '#020617'; isG.fill();
      isG.lineWidth = 3; isG.strokeStyle = '#e2e8f0'; isG.stroke();
      isG.beginPath(); isG.arc(lx - 2, ly - 2, 4, 0, Math.PI * 2); isG.fillStyle = '#38bdf8'; isG.fill();
    });
    isG.beginPath(); isG.arc(bx + 48, 40, 4.5, 0, Math.PI * 2); isG.fillStyle = '#fef08a'; isG.fill();
  });
  isG.fillStyle = '#f8fafc'; isG.font = '900 36px system-ui, sans-serif'; isG.textAlign = 'center'; isG.textBaseline = 'middle';
  isG.fillText('iPHONE & SIM STORE', 256, 50);
  isG.fillStyle = '#38bdf8'; isG.font = '800 20px system-ui, sans-serif';
  isG.fillText('iPHONE 16 PRO • ALL SIMS FREE', 256, 94);
  const sSign = new THREE.Mesh(new THREE.BoxGeometry(8.8, 2.1, 0.25), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(isC) }));
  sSign.position.set(0, 6.55, 3.35); storeGrp.add(sSign);

  // 3 Giant 3D iPhone 16 Pro Back-Camera Display Stands facing the street in front of the Store!
  const addStoreBackCameraPhone = (px, bodyHex) => {
    const ph = new THREE.Group();
    const pBody = new THREE.Mesh(new THREE.BoxGeometry(1.35, 2.55, 0.16), new THREE.MeshStandardMaterial({ color: bodyHex, metalness: 0.6, roughness: 0.28 }));
    pBody.position.y = 1.65; ph.add(pBody);
    const ped = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.35, 0.6), sDarkMat);
    ped.position.y = 0.18; ph.add(ped);
    // Frosted Square Camera Bump facing +Z (straight toward the street!)
    const bump = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.68, 0.06), new THREE.MeshStandardMaterial({ color: '#475569', metalness: 0.65, roughness: 0.25 }));
    bump.position.set(-0.24, 2.45, 0.10); ph.add(bump);
    const rMat = new THREE.MeshStandardMaterial({ color: '#e2e8f0', metalness: 0.92, roughness: 0.12 });
    const lMat = new THREE.MeshStandardMaterial({ color: '#020617', metalness: 0.95, roughness: 0.05 });
    const gMat = new THREE.MeshBasicMaterial({ color: '#38bdf8' });
    [[-0.38, 2.61], [-0.38, 2.29], [-0.08, 2.45]].forEach(([lx, ly]) => {
      const r = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.13, 0.06, 16), rMat);
      r.rotation.x = Math.PI / 2; r.position.set(lx, ly, 0.14); ph.add(r);
      const l = new THREE.Mesh(new THREE.CylinderGeometry(0.095, 0.095, 0.065, 16), lMat);
      l.rotation.x = Math.PI / 2; l.position.set(lx, ly, 0.145); ph.add(l);
      const gl = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, 0.07, 10), gMat);
      gl.rotation.x = Math.PI / 2; gl.position.set(lx - 0.02, ly + 0.02, 0.15); ph.add(gl);
    });
    const fl = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.05, 12), new THREE.MeshBasicMaterial({ color: '#fef08a' }));
    fl.rotation.x = Math.PI / 2; fl.position.set(-0.08, 2.66, 0.14); ph.add(fl);
    const ld = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.05, 12), lMat);
    ld.rotation.x = Math.PI / 2; ld.position.set(-0.08, 2.24, 0.14); ph.add(ld);
    ph.position.set(px, 0, 3.55);
    storeGrp.add(ph);
  };
  addStoreBackCameraPhone(-3.4, '#64748b'); // Natural Titanium
  addStoreBackCameraPhone(0,    '#d4a373'); // Desert Titanium
  addStoreBackCameraPhone(3.4,  '#1e293b'); // Black Titanium
  // Giant Spinning 3D Display iPhone on Roof Pedestal!
  const dispPhone = new THREE.Group();
  const dpFrame = new THREE.Mesh(new THREE.BoxGeometry(1.15, 2.25, 0.16), sDarkMat);
  const dpScreen = new THREE.Mesh(new THREE.PlaneGeometry(1.02, 2.08), new THREE.MeshBasicMaterial({ color: '#38bdf8' }));
  dpScreen.position.z = 0.085;
  const dpIsland = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.09, 0.02), new THREE.MeshBasicMaterial({ color: '#020617' }));
  dpIsland.position.set(0, 0.86, 0.092);
  // Iconic Apple iPhone 16 Pro Back Triple-Lens Triangular Camera Plateau on the 3D Display iPhone!
  const camBump = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.56, 0.05), new THREE.MeshStandardMaterial({ color: '#334155', metalness: 0.55, roughness: 0.3 }));
  camBump.position.set(0.22, 0.72, -0.095);
  const ringMat = new THREE.MeshStandardMaterial({ color: '#cbd5e1', metalness: 0.9, roughness: 0.15 });
  const lensMat = new THREE.MeshStandardMaterial({ color: '#020617', metalness: 0.95, roughness: 0.08 });
  [[0.34, 0.86], [0.34, 0.58], [0.09, 0.72]].forEach(([lx, ly]) => {
    const ring = new THREE.Mesh(new THREE.CylinderGeometry(0.105, 0.105, 0.05, 16), ringMat);
    ring.rotation.x = Math.PI / 2; ring.position.set(lx, ly, -0.125); dispPhone.add(ring);
    const gls = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.075, 0.055, 16), lensMat);
    gls.rotation.x = Math.PI / 2; gls.position.set(lx, ly, -0.13); dispPhone.add(gls);
  });
  const flashDot = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.04, 12), new THREE.MeshBasicMaterial({ color: '#fef9c3' }));
  flashDot.rotation.x = Math.PI / 2; flashDot.position.set(0.09, 0.90, -0.12);
  const lidarDot = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.04, 12), lensMat);
  lidarDot.rotation.x = Math.PI / 2; lidarDot.position.set(0.09, 0.54, -0.12);
  dispPhone.add(dpFrame, dpScreen, dpIsland, camBump, flashDot, lidarDot);
  dispPhone.position.set(0, 3.0, 4.15);
  storeGrp.add(dispPhone);
  c3.iphoneStoreDisplay = dispPhone;
  // Glowing Sky-Blue Buy Pad right in front of the iPhone Store (x=-22, z=99)
  const ipPad = new THREE.Mesh(
    new THREE.RingGeometry(2.2, 2.9, 28),
    new THREE.MeshBasicMaterial({ color: '#38bdf8', transparent: true, opacity: 0.55, side: THREE.DoubleSide })
  );
  ipPad.rotation.x = -Math.PI / 2;
  ipPad.position.set(0, 0.11, 5.0);
  storeGrp.add(ipPad);
  c3.iphoneStorePad = ipPad;
  storeGrp.position.set(-22, 0, 94);
  c3.scene.add(storeGrp);
  c3.iphoneStorePos = { x: -22, z: 99 };
  c3.colliders.push({ minX: -22 - 5.2, maxX: -22 + 5.2, minZ: 94 - 4.5, maxZ: 94 + 3.4 });

  // =========================================================================
  // 3D PARIS JOB BUILDINGS: 🥐 PARIS CAFÉ, 📦 COURIER DEPOT & 🚖 VIP HOTEL!
  // =========================================================================
  const makeBuildingSign = (title, sub, borderCol, titleCol) => {
    const c = document.createElement('canvas'); c.width = 512; c.height = 128;
    const g = c.getContext('2d');
    g.fillStyle = '#090d16'; g.fillRect(0, 0, 512, 128);
    g.strokeStyle = borderCol; g.lineWidth = 8; g.strokeRect(6, 6, 500, 116);
    g.fillStyle = titleCol; g.font = '900 40px system-ui, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillText(title, 256, 48);
    g.fillStyle = '#f8fafc'; g.font = '800 22px system-ui, sans-serif';
    g.fillText(sub, 256, 96);
    return new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(c) });
  };

  // Helper to build a BIG Spacious Walk-In 3D Job Building (15m wide x 11.6m deep x 6.2m tall) with Swinging Front Door!
  c3.jobDoors = [];
  c3.walkInBuildings = [];
  const addWalkInBuildingShell = (grp, wx, wz, wallMat, roofMat, doorColor, floorColor, doorLabel) => {
    const flr = new THREE.Mesh(new THREE.BoxGeometry(15.0, 0.12, 11.6), new THREE.MeshStandardMaterial({ color: floorColor, roughness: 0.85 }));
    flr.position.set(0, 0.06, 0); grp.add(flr);
    // Bright dual interior lights so the entire spacious room is crystal clear!
    const inLight1 = new THREE.PointLight('#fffbeb', 2.0, 22);
    inLight1.position.set(-3.2, 5.0, 0); grp.add(inLight1);
    const inLight2 = new THREE.PointLight('#fffbeb', 2.0, 22);
    inLight2.position.set(3.2, 5.0, 0); grp.add(inLight2);
    // Back, Left, Right walls & High Ceiling/Roof (15m x 11.6m!)
    const wBack = new THREE.Mesh(new THREE.BoxGeometry(15.0, 6.2, 0.45), wallMat); wBack.position.set(0, 3.1, -5.6); wBack.castShadow = true; grp.add(wBack);
    const wLeft = new THREE.Mesh(new THREE.BoxGeometry(0.45, 6.2, 11.6), wallMat); wLeft.position.set(-7.3, 3.1, 0); wLeft.castShadow = true; grp.add(wLeft);
    const wRight = new THREE.Mesh(new THREE.BoxGeometry(0.45, 6.2, 11.6), wallMat); wRight.position.set(7.3, 3.1, 0); wRight.castShadow = true; grp.add(wRight);
    const roof = new THREE.Mesh(new THREE.BoxGeometry(15.6, 0.55, 12.2), roofMat); roof.position.set(0, 6.35, 0); grp.add(roof);
    // Front wall split around a wide 2.8m doorway (-1.4..+1.4) + high header above door!
    const fLeft = new THREE.Mesh(new THREE.BoxGeometry(6.1, 6.2, 0.45), wallMat); fLeft.position.set(-4.45, 3.1, 5.6); fLeft.castShadow = true; grp.add(fLeft);
    const fRight = new THREE.Mesh(new THREE.BoxGeometry(6.1, 6.2, 0.45), wallMat); fRight.position.set(4.45, 3.1, 5.6); fRight.castShadow = true; grp.add(fRight);
    const fTop = new THREE.Mesh(new THREE.BoxGeometry(3.0, 2.9, 0.45), wallMat); fTop.position.set(0, 4.75, 5.6); grp.add(fTop);
    // Swinging 3D Hinged Front Door (pivots cleanly from left jamb at x=-1.35, z=5.6!)
    const doorPivot = new THREE.Group();
    doorPivot.position.set(-1.35, 0, 5.6);
    const doorFrame = new THREE.Mesh(new THREE.BoxGeometry(2.66, 3.25, 0.14), new THREE.MeshStandardMaterial({ color: doorColor, roughness: 0.45, metalness: 0.25 }));
    doorFrame.position.set(1.33, 1.65, 0); doorFrame.castShadow = true; doorPivot.add(doorFrame);
    const doorGlass = new THREE.Mesh(new THREE.BoxGeometry(1.85, 1.65, 0.17), sGlassMat);
    doorGlass.position.set(1.33, 2.1, 0); doorPivot.add(doorGlass);
    const handle = new THREE.Mesh(new THREE.BoxGeometry(0.10, 0.42, 0.28), new THREE.MeshStandardMaterial({ color: '#facc15', metalness: 0.85, roughness: 0.2 }));
    handle.position.set(2.38, 1.45, 0); doorPivot.add(handle);
    grp.add(doorPivot);

    // Solid perimeter wall colliders (leaving the doorway open ONLY when door is opened!)
    c3.colliders.push({ minX: wx - 7.6, maxX: wx + 7.6, minZ: wz - 5.9, maxZ: wz - 5.3 }); // back
    c3.colliders.push({ minX: wx - 7.6, maxX: wx - 7.0, minZ: wz - 5.9, maxZ: wz + 5.9 }); // left
    c3.colliders.push({ minX: wx + 7.0, maxX: wx + 7.6, minZ: wz - 5.9, maxZ: wz + 5.9 }); // right
    c3.colliders.push({ minX: wx - 7.6, maxX: wx - 1.4, minZ: wz + 5.3, maxZ: wz + 5.9 }); // front-left
    c3.colliders.push({ minX: wx + 1.4, maxX: wx + 7.6, minZ: wz + 5.3, maxZ: wz + 5.9 }); // front-right
    const doorCol = { minX: wx - 1.45, maxX: wx + 1.45, minZ: wz + 5.3, maxZ: wz + 5.9, isDoor: true, isOpen: false };
    c3.colliders.push(doorCol);
    c3.jobDoors.push({ label: doorLabel, x: wx, z: wz + 5.6, pivot: doorPivot, collider: doorCol, isOpen: false, angle: 0 });
    const bRec = { minX: wx - 7.4, maxX: wx + 7.4, minZ: wz - 5.6, maxZ: wz + 5.6, hideList: [] };
    c3.walkInBuildings.push(bRec);
    return bRec;
  };

  // Helper: 3D Cash Register + Glowing Screen + Cashier Floor Mat placed on & behind the counter!
  const addCashierStation = (grp, wx, wz, accentHex) => {
    // Solid counter collider (walk around the left or right side to step behind the cashier counter!)
    c3.colliders.push({ minX: wx - 4.8, maxX: wx + 4.8, minZ: wz - 2.15, maxZ: wz - 1.05 });
    // 3D Cash Register on top of the counter at local (0, 1.05, -1.6)
    const regBase = new THREE.Mesh(new THREE.BoxGeometry(0.82, 0.24, 0.56), new THREE.MeshStandardMaterial({ color: '#18181b', metalness: 0.6, roughness: 0.35 }));
    regBase.position.set(0, 1.18, -1.6); grp.add(regBase);
    const regDrawer = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.08, 0.04), new THREE.MeshStandardMaterial({ color: '#64748b', metalness: 0.8 }));
    regDrawer.position.set(0, 1.15, -1.89); grp.add(regDrawer);
    const regStand = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.32, 0.14), new THREE.MeshStandardMaterial({ color: '#27272a', metalness: 0.7 }));
    regStand.position.set(0, 1.42, -1.55); grp.add(regStand);
    const regScreen = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.40, 0.06), new THREE.MeshBasicMaterial({ color: accentHex }));
    regScreen.position.set(0, 1.62, -1.58); regScreen.rotation.x = -0.35; grp.add(regScreen);
    // Cashier Area Floor Mat + Glowing Work Pad BEHIND the counter at local (0, 0.16, -3.5)!
    const matFlr = new THREE.Mesh(new THREE.BoxGeometry(8.8, 0.03, 2.7), new THREE.MeshStandardMaterial({ color: '#1e293b', roughness: 0.9 }));
    matFlr.position.set(0, 0.135, -3.5); grp.add(matFlr);
    const workPad = new THREE.Mesh(new THREE.RingGeometry(1.15, 1.65, 24), new THREE.MeshBasicMaterial({ color: accentHex, transparent: true, opacity: 0.88, side: THREE.DoubleSide }));
    workPad.rotation.x = -Math.PI / 2; workPad.position.set(0, 0.165, -3.5); grp.add(workPad);
    // Hanging 'CASHIER' Sign right above the counter!
    const cashSign = new THREE.Mesh(new THREE.BoxGeometry(3.4, 0.82, 0.14), makeBuildingSign('CASHIER', 'STAND BEHIND COUNTER', accentHex, '#fef08a'));
    cashSign.position.set(0, 4.35, -1.6); grp.add(cashSign);
  };

  // 1) 🥐 BIG WALK-IN PARIS CAFÉ BAKERY at (-46, 92) — Walk behind the Cashier Counter to serve buyers!
  const cafeGrp = new THREE.Group();
  const cafeWallMat = new THREE.MeshStandardMaterial({ color: '#fef3c7', roughness: 0.72 });
  const cafeRoofMat = new THREE.MeshStandardMaterial({ color: '#78350f', roughness: 0.65 });
  addWalkInBuildingShell(cafeGrp, -46, 92, cafeWallMat, cafeRoofMat, '#78350f', '#fde68a', 'Paris Café Door');
  for (let ai = -6; ai <= 6; ai++) {
    const aw = new THREE.Mesh(
      new THREE.BoxGeometry(1.12, 0.22, 1.8),
      new THREE.MeshStandardMaterial({ color: ai % 2 === 0 ? '#dc2626' : '#f8fafc', roughness: 0.6 })
    );
    aw.position.set(ai * 1.12, 3.8, 6.5); aw.rotation.x = 0.25; cafeGrp.add(aw);
  }
  // Café Interior: Cashier Counter with walk-in gaps on both sides, Cash Register, Espresso Machine & Bistro Tables!
  const counterWood = new THREE.MeshStandardMaterial({ color: '#92400e', roughness: 0.65 });
  const cafeCounter = new THREE.Mesh(new THREE.BoxGeometry(9.6, 1.05, 1.1), counterWood);
  cafeCounter.position.set(0, 0.55, -1.6); cafeGrp.add(cafeCounter);
  const espresso = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.75, 0.65), new THREE.MeshStandardMaterial({ color: '#cbd5e1', metalness: 0.85, roughness: 0.2 }));
  espresso.position.set(-2.9, 1.42, -1.6); cafeGrp.add(espresso);
  const tray = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.14, 0.75), new THREE.MeshStandardMaterial({ color: '#f59e0b', roughness: 0.4 }));
  tray.position.set(2.4, 1.15, -1.6); cafeGrp.add(tray);
  // 3D Glowing Paris Bakery Oven against the back kitchen wall behind the cashier!
  const ovenBody = new THREE.Mesh(new THREE.BoxGeometry(2.8, 2.2, 1.1), new THREE.MeshStandardMaterial({ color: '#334155', metalness: 0.55, roughness: 0.35 }));
  ovenBody.position.set(-3.2, 1.12, -4.85); cafeGrp.add(ovenBody);
  const ovenGlow = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.95, 0.08), new THREE.MeshBasicMaterial({ color: '#fb923c' }));
  ovenGlow.position.set(-3.2, 1.35, -4.28); cafeGrp.add(ovenGlow);
  addCashierStation(cafeGrp, -46, 92, '#f59e0b');
  [-4.6, 4.6].forEach(tx => {
    const tbl = new THREE.Mesh(new THREE.CylinderGeometry(0.85, 0.85, 0.10, 16), counterWood);
    tbl.position.set(tx, 0.88, 2.2); cafeGrp.add(tbl);
    const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.10, 0.14, 0.88, 10), new THREE.MeshStandardMaterial({ color: '#18181b' }));
    leg.position.set(tx, 0.44, 2.2); cafeGrp.add(leg);
  });
  const cafeSign = new THREE.Mesh(new THREE.BoxGeometry(9.6, 2.0, 0.25), makeBuildingSign('PARIS CAFÉ BAKERY', 'WORK AT CASHIER (+$60)', '#f59e0b', '#fbbf24'));
  cafeSign.position.set(0, 7.6, 5.9); cafeGrp.add(cafeSign);
  // 3D Live Food Display Group sitting right on top of the Café counter (every food you cook stays here!)
  c3.cafeFoodDisplayGroup = new THREE.Group();
  c3.cafeFoodDisplayGroup.position.set(0, 1.12, -1.6);
  cafeGrp.add(c3.cafeFoodDisplayGroup);
  cafeGrp.position.set(-46, 0, 92);
  c3.scene.add(cafeGrp);
  if (typeof initCafeFoodStock === 'function') initCafeFoodStock();

  // 2) 📦 BIG WALK-IN EXPRESS COURIER DEPOT at (46, 92) — Walk behind the Cashier Desk to scan & serve buyers!
  const courGrp = new THREE.Group();
  const courWallMat = new THREE.MeshStandardMaterial({ color: '#1e293b', roughness: 0.62, metalness: 0.25 });
  const courAccentMat = new THREE.MeshStandardMaterial({ color: '#0284c7', roughness: 0.45 });
  const boxCardMat = new THREE.MeshStandardMaterial({ color: '#d97706', roughness: 0.85 });
  addWalkInBuildingShell(courGrp, 46, 92, courWallMat, courAccentMat, '#0369a1', '#334155', 'Courier Depot Door');
  const sortDesk = new THREE.Mesh(new THREE.BoxGeometry(9.6, 1.05, 1.1), new THREE.MeshStandardMaterial({ color: '#475569', roughness: 0.55 }));
  sortDesk.position.set(0, 0.55, -1.6); courGrp.add(sortDesk);
  addCashierStation(courGrp, 46, 92, '#38bdf8');
  [[-5.8, 0.48, -4.6], [-5.8, 1.38, -4.6], [5.8, 0.48, -4.6], [5.8, 1.38, -4.6], [-5.4, 0.48, 2.4], [5.4, 0.48, 2.4]].forEach(([bx, by, bz]) => {
    const parcel = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.95, 0.95), boxCardMat);
    parcel.position.set(bx, by, bz); parcel.castShadow = true; courGrp.add(parcel);
  });
  const courSign = new THREE.Mesh(new THREE.BoxGeometry(9.6, 2.0, 0.25), makeBuildingSign('EXPRESS COURIER', 'WORK AT CASHIER (+$85)', '#38bdf8', '#7dd3fc'));
  courSign.position.set(0, 7.6, 5.9); courGrp.add(courSign);
  courGrp.position.set(46, 0, 92);
  c3.scene.add(courGrp);
  if (typeof initParisShopCustomers === 'function') { try { initParisShopCustomers(); } catch (e) { console.error(e); } }

  // Helper: 3D Marked Parking Lot with white stall lines & blue 'P PARKING' sign right next to each Job Building!
  const addJobParkingLot = (px, pz, facingNorth) => {
    const pg = new THREE.Group();
    const aspMat = new THREE.MeshStandardMaterial({ color: '#1e293b', roughness: 0.9 });
    const lineMat = new THREE.MeshBasicMaterial({ color: '#f8fafc' });
    const pad = new THREE.Mesh(new THREE.BoxGeometry(7.2, 0.06, 6.2), aspMat);
    pad.position.y = 0.03; pg.add(pad);
    // 2 Car Parking Stalls (3 white divider lines + back stop curb)
    [-3.2, 0, 3.2].forEach(lx => {
      const ln = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.02, 5.4), lineMat);
      ln.position.set(lx, 0.07, 0); pg.add(ln);
    });
    const backLn = new THREE.Mesh(new THREE.BoxGeometry(6.6, 0.02, 0.16), lineMat);
    backLn.position.set(0, 0.07, facingNorth ? 2.7 : -2.7); pg.add(backLn);
    // Blue 'P PARKING' Sign Post at the back corner
    const pPole = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 3.2, 8), new THREE.MeshStandardMaterial({ color: '#94a3b8', metalness: 0.7 }));
    pPole.position.set(-3.3, 1.6, facingNorth ? 2.8 : -2.8); pg.add(pPole);
    const pC = document.createElement('canvas'); pC.width = 128; pC.height = 128;
    const pG = pC.getContext('2d');
    pG.fillStyle = '#1d4ed8'; pG.fillRect(0, 0, 128, 128);
    pG.strokeStyle = '#fff'; pG.lineWidth = 8; pG.strokeRect(6, 6, 116, 116);
    pG.fillStyle = '#fff'; pG.font = '900 72px system-ui, sans-serif'; pG.textAlign = 'center'; pG.textBaseline = 'middle';
    pG.fillText('P', 64, 68);
    const pBoard = new THREE.Mesh(new THREE.BoxGeometry(1.1, 1.1, 0.08), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(pC) }));
    pBoard.position.set(-3.3, 3.1, facingNorth ? 2.8 : -2.8); pg.add(pBoard);
    pg.position.set(px, 0, pz);
    c3.scene.add(pg);
  };
  // Add 3D Parking Lots right beside the bigger Paris Café, Express Courier & VIP Hotel!
  addJobParkingLot(-57.6, 95.0, false);
  addJobParkingLot(57.6, 95.0, false);
  addJobParkingLot(32.0, -96.2, true);
  if (typeof build3DInternationalAirport === 'function') { try { build3DInternationalAirport(); } catch (e) { console.error(e); } }

  // Protective Sidewalk Bollards in front of Café & Courier doors (blocks cars, lets you walk right in on foot!)
  const bollardMat = new THREE.MeshStandardMaterial({ color: '#94a3b8', metalness: 0.75, roughness: 0.25 });
  const bollardTopMat = new THREE.MeshBasicMaterial({ color: '#facc15' });
  [[-46, 100.8], [46, 100.8]].forEach(([bx, bz]) => {
    [-3.4, -1.7, 1.7, 3.4].forEach(ox => {
      const b = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.16, 0.95, 10), bollardMat);
      b.position.set(bx + ox, 0.48, bz); b.castShadow = true; c3.scene.add(b);
      const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.145, 0.145, 0.12, 10), bollardTopMat);
      cap.position.set(bx + ox, 0.88, bz); c3.scene.add(cap);
    });
    // Solid car-only curb barrier along the bollard line so cars can't drive onto the job porch (wide enough to walk through!)
    c3.colliders.push({ minX: bx - 4.0, maxX: bx + 4.0, minZ: bz - 0.22, maxZ: bz + 0.22, carOnly: true });
  });

  // 3) 🚖 GRAND PARIS VIP HOTEL at (22, -94) facing North (-Z) toward the Eiffel Tower avenue, VIP pad at (22, -99)
  const vipGrp = new THREE.Group();
  const vipMarbleMat = new THREE.MeshStandardMaterial({ color: '#1e1b4b', roughness: 0.35, metalness: 0.35 });
  const vipGoldMat = new THREE.MeshStandardMaterial({ color: '#eab308', roughness: 0.25, metalness: 0.78 });
  const vipCarpetMat = new THREE.MeshStandardMaterial({ color: '#be123c', roughness: 0.8 });
  const vipBody = new THREE.Mesh(new THREE.BoxGeometry(11.0, 6.4, 7.6), vipMarbleMat);
  vipBody.position.set(0, 3.2, 0.6); vipBody.castShadow = true; vipGrp.add(vipBody);
  // Gold hotel columns + luxury red carpet entrance
  [-4.2, -2.0, 2.0, 4.2].forEach(cx => {
    const col = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.32, 5.6, 12), vipGoldMat);
    col.position.set(cx, 2.8, -3.5); vipGrp.add(col);
  });
  const vipCanopy = new THREE.Mesh(new THREE.BoxGeometry(9.6, 0.4, 2.2), vipGoldMat);
  vipCanopy.position.set(0, 5.7, -3.6); vipGrp.add(vipCanopy);
  const redCarpet = new THREE.Mesh(new THREE.BoxGeometry(2.8, 0.05, 3.8), vipCarpetMat);
  redCarpet.position.set(0, 0.04, -4.6); vipGrp.add(redCarpet);
  const vipSign = new THREE.Mesh(new THREE.BoxGeometry(9.0, 1.9, 0.25), makeBuildingSign('GRAND VIP HOTEL', 'JOB: VIP CHAUFFEUR (+$120)', '#e879f9', '#f0abfc'));
  vipSign.position.set(0, 7.4, -3.3); vipSign.rotation.y = Math.PI; vipGrp.add(vipSign);
  const vipPad = new THREE.Mesh(new THREE.RingGeometry(2.1, 2.8, 24), new THREE.MeshBasicMaterial({ color: '#e879f9', transparent: true, opacity: 0.55, side: THREE.DoubleSide }));
  vipPad.rotation.x = -Math.PI / 2; vipPad.position.set(0, 0.11, -5.0); vipGrp.add(vipPad);
  vipGrp.position.set(22, 0, -94);
  c3.scene.add(vipGrp);
  c3.colliders.push({ minX: 22 - 5.6, maxX: 22 + 5.6, minZ: -94 - 3.4, maxZ: -94 + 4.5 });

  // =========================================================================
  // 🚗 3D WALK-IN PARIS CAR STORE (LUXURY DEALERSHIP SHOWROOM at x=-22, z=119!)
  // Right across South Boulevard from the iPhone Store & spawn point!
  // =========================================================================
  const csX = -22, csZ = 119;
  const carStoreGrp = new THREE.Group();
  const csWallMat = new THREE.MeshStandardMaterial({ color: '#1e293b', roughness: 0.35, metalness: 0.35 });
  const csRoofMat = new THREE.MeshStandardMaterial({ color: '#0f172a', roughness: 0.4, metalness: 0.5 });
  const csAccentMat = new THREE.MeshStandardMaterial({ color: '#ef4444', roughness: 0.3, metalness: 0.4 });
  const csGoldMat = new THREE.MeshStandardMaterial({ color: '#facc15', roughness: 0.25, metalness: 0.78 });
  // Polished Showroom Floor
  const csFlr = new THREE.Mesh(new THREE.BoxGeometry(15.0, 0.12, 11.6), new THREE.MeshStandardMaterial({ color: '#e2e8f0', roughness: 0.22, metalness: 0.18 }));
  csFlr.position.set(0, 0.06, 0); carStoreGrp.add(csFlr);
  // Bright Showroom Spotlights
  const csLight1 = new THREE.PointLight('#ffffff', 2.4, 24); csLight1.position.set(-4.0, 5.2, 0); carStoreGrp.add(csLight1);
  const csLight2 = new THREE.PointLight('#fef3c7', 2.4, 24); csLight2.position.set(4.0, 5.2, 0); carStoreGrp.add(csLight2);
  // Back (+Z), Left (-X), Right (+X) walls & Roof with red dealership trim
  const csBack = new THREE.Mesh(new THREE.BoxGeometry(15.0, 6.2, 0.45), csWallMat); csBack.position.set(0, 3.1, 5.6); csBack.castShadow = true; carStoreGrp.add(csBack);
  const csLeft = new THREE.Mesh(new THREE.BoxGeometry(0.45, 6.2, 11.6), csWallMat); csLeft.position.set(-7.3, 3.1, 0); csLeft.castShadow = true; carStoreGrp.add(csLeft);
  const csRight = new THREE.Mesh(new THREE.BoxGeometry(0.45, 6.2, 11.6), csWallMat); csRight.position.set(7.3, 3.1, 0); csRight.castShadow = true; carStoreGrp.add(csRight);
  const csRoof = new THREE.Mesh(new THREE.BoxGeometry(15.6, 0.55, 12.2), csRoofMat); csRoof.position.set(0, 6.35, 0); carStoreGrp.add(csRoof);
  const csTrim = new THREE.Mesh(new THREE.BoxGeometry(15.8, 0.35, 12.4), csAccentMat); csTrim.position.set(0, 6.1, 0); carStoreGrp.add(csTrim);
  // Panoramic Glass Front Wall facing NORTH (-Z, directly toward South Boulevard!) with wide 3.0m Doorway (-1.5..+1.5)
  const csGlassL = new THREE.Mesh(new THREE.BoxGeometry(5.8, 4.4, 0.22), sGlassMat); csGlassL.position.set(-4.4, 2.3, -5.6); carStoreGrp.add(csGlassL);
  const csGlassR = new THREE.Mesh(new THREE.BoxGeometry(5.8, 4.4, 0.22), sGlassMat); csGlassR.position.set(4.4, 2.3, -5.6); carStoreGrp.add(csGlassR);
  const csFrontTop = new THREE.Mesh(new THREE.BoxGeometry(15.0, 1.7, 0.45), csWallMat); csFrontTop.position.set(0, 5.35, -5.6); carStoreGrp.add(csFrontTop);
  const csPillarL = new THREE.Mesh(new THREE.BoxGeometry(0.45, 4.6, 0.45), csWallMat); csPillarL.position.set(-1.55, 2.3, -5.6); carStoreGrp.add(csPillarL);
  const csPillarR = new THREE.Mesh(new THREE.BoxGeometry(0.45, 4.6, 0.45), csWallMat); csPillarR.position.set(1.55, 2.3, -5.6); carStoreGrp.add(csPillarR);
  // Swinging Hinged Glass Entrance Door facing North (z = -5.6)
  const csDoorPivot = new THREE.Group();
  csDoorPivot.position.set(-1.4, 0, -5.6);
  const csDoorFrame = new THREE.Mesh(new THREE.BoxGeometry(2.8, 3.4, 0.14), new THREE.MeshStandardMaterial({ color: '#dc2626', roughness: 0.35, metalness: 0.4 }));
  csDoorFrame.position.set(1.4, 1.7, 0); csDoorPivot.add(csDoorFrame);
  const csDoorGlass = new THREE.Mesh(new THREE.BoxGeometry(2.2, 2.4, 0.18), sGlassMat);
  csDoorGlass.position.set(1.4, 1.9, 0); csDoorPivot.add(csDoorGlass);
  const csHandle = new THREE.Mesh(new THREE.BoxGeometry(0.10, 0.55, 0.26), csGoldMat);
  csHandle.position.set(2.5, 1.5, 0); csDoorPivot.add(csHandle);
  carStoreGrp.add(csDoorPivot);
  // Glowing Rooftop Signboard facing North toward the Boulevard!
  const csSign = new THREE.Mesh(new THREE.BoxGeometry(11.2, 2.2, 0.28), makeBuildingSign('PARIS CAR STORE', 'BUY SUPER & SPORTS CARS!', '#ef4444', '#facc15'));
  csSign.position.set(0, 7.6, -5.5); csSign.rotation.y = Math.PI; carStoreGrp.add(csSign);
  // 2 Illuminated Circular Showroom Turntables with REAL 3D Spinning Supercars inside!
  c3.carStoreDisplays = [];
  [
    { x: -4.2, z: -0.6, col: '#ef4444', stripe: '#ffffff', style: 1 },
    { x:  4.2, z: -0.6, col: '#f59e0b', stripe: '#0f172a', style: 4 }
  ].forEach(dc => {
    const plat = new THREE.Mesh(new THREE.CylinderGeometry(2.35, 2.55, 0.24, 28), new THREE.MeshStandardMaterial({ color: '#0f172a', roughness: 0.3, metalness: 0.6 }));
    plat.position.set(dc.x, 0.18, dc.z); carStoreGrp.add(plat);
    const ring = new THREE.Mesh(new THREE.RingGeometry(2.35, 2.6, 28), new THREE.MeshBasicMaterial({ color: '#facc15', side: THREE.DoubleSide }));
    ring.rotation.x = -Math.PI / 2; ring.position.set(dc.x, 0.31, dc.z); carStoreGrp.add(ring);
    if (typeof build3DSupercarMesh === 'function') {
      const builtDisp = build3DSupercarMesh(dc.col, dc.stripe, false, dc.style);
      builtDisp.grp.scale.set(0.76, 0.76, 0.76);
      builtDisp.grp.position.set(dc.x, 0.30, dc.z);
      carStoreGrp.add(builtDisp.grp);
      c3.carStoreDisplays.push(builtDisp.grp);
    }
  });
  // Dealership Sales Counter & 3D Car Salesperson at the back of the showroom (local z = +3.6)
  const csDesk = new THREE.Mesh(new THREE.BoxGeometry(4.8, 1.08, 1.1), new THREE.MeshStandardMaterial({ color: '#0f172a', roughness: 0.35, metalness: 0.45 }));
  csDesk.position.set(0, 0.56, 3.6); carStoreGrp.add(csDesk);
  const csDeskTop = new THREE.Mesh(new THREE.BoxGeometry(5.0, 0.1, 1.25), csAccentMat);
  csDeskTop.position.set(0, 1.12, 3.6); carStoreGrp.add(csDeskTop);
  const csWallSign = new THREE.Mesh(new THREE.BoxGeometry(6.4, 1.35, 0.16), makeBuildingSign('CAR DEALERSHIP', 'STEP ON PAD TO BUY CARS', '#facc15', '#ffffff'));
  csWallSign.position.set(0, 4.0, 5.25); csWallSign.rotation.y = Math.PI; carStoreGrp.add(csWallSign);
  // 3D Car Salesperson NPC behind the desk
  const csNpc = new THREE.Group();
  const csSuit = new THREE.MeshStandardMaterial({ color: '#1e3a8a', roughness: 0.6 });
  const csSkin = new THREE.MeshStandardMaterial({ color: '#f1c27d', roughness: 0.7 });
  const csTorso = new THREE.Mesh(new THREE.BoxGeometry(0.54, 0.74, 0.30), csSuit); csTorso.position.y = 1.15; csNpc.add(csTorso);
  const csHead = new THREE.Mesh(new THREE.SphereGeometry(0.21, 14, 14), csSkin); csHead.position.y = 1.72; csNpc.add(csHead);
  const csTie = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.36, 0.04), csAccentMat); csTie.position.set(0, 1.18, -0.17); csNpc.add(csTie);
  csNpc.position.set(0, 0.1, 4.55); carStoreGrp.add(csNpc);
  // Glowing Gold Showroom Buy Pad (inside in front of desk) & Entrance Pad (outside front door)
  const csPad = new THREE.Mesh(new THREE.RingGeometry(1.3, 1.9, 28), new THREE.MeshBasicMaterial({ color: '#facc15', transparent: true, opacity: 0.75, side: THREE.DoubleSide }));
  csPad.rotation.x = -Math.PI / 2; csPad.position.set(0, 0.15, 1.6); carStoreGrp.add(csPad);
  c3.carStorePad = csPad;
  const csOutPad = new THREE.Mesh(new THREE.RingGeometry(1.8, 2.4, 28), new THREE.MeshBasicMaterial({ color: '#ef4444', transparent: true, opacity: 0.55, side: THREE.DoubleSide }));
  csOutPad.rotation.x = -Math.PI / 2; csOutPad.position.set(0, 0.11, -7.4); carStoreGrp.add(csOutPad);
  carStoreGrp.position.set(csX, 0, csZ);
  c3.scene.add(carStoreGrp);
  c3.carStorePos = { x: csX, z: csZ };
  c3.carStoreEntrancePos = { x: csX, z: csZ - 7.4 };
  // Solid Perimeter Colliders + Swinging Door Collider + Walk-In Camera Bounds
  c3.colliders.push({ minX: csX - 7.6, maxX: csX + 7.6, minZ: csZ + 5.3, maxZ: csZ + 5.9 }); // back (+Z)
  c3.colliders.push({ minX: csX - 7.6, maxX: csX - 7.0, minZ: csZ - 5.9, maxZ: csZ + 5.9 }); // left
  c3.colliders.push({ minX: csX + 7.0, maxX: csX + 7.6, minZ: csZ - 5.9, maxZ: csZ + 5.9 }); // right
  c3.colliders.push({ minX: csX - 7.6, maxX: csX - 1.5, minZ: csZ - 5.9, maxZ: csZ - 5.3 }); // front-left
  c3.colliders.push({ minX: csX + 1.5, maxX: csX + 7.6, minZ: csZ - 5.9, maxZ: csZ - 5.3 }); // front-right
  c3.colliders.push({ minX: csX - 2.6, maxX: csX + 2.6, minZ: csZ + 3.0, maxZ: csZ + 4.3 }); // sales counter
  const csDoorCol = { minX: csX - 1.5, maxX: csX + 1.5, minZ: csZ - 5.9, maxZ: csZ - 5.3, isDoor: true, isOpen: false };
  c3.colliders.push(csDoorCol);
  c3.jobDoors.push({ label: 'Paris Car Store Door', x: csX, z: csZ - 5.6, pivot: csDoorPivot, collider: csDoorCol, isOpen: false, angle: 0 });
  c3.walkInBuildings.push({ minX: csX - 7.4, maxX: csX + 7.4, minZ: csZ - 5.6, maxZ: csZ + 5.6, hideList: [] });

  // Dynamic 3D Paris Rain Particle System (active in Paris Rain weather)
  c3.rainGroup = new THREE.Group();
  const rainMat = new THREE.MeshBasicMaterial({ color: '#cbd5e1', transparent: true, opacity: 0.42 });
  const rainGeo = new THREE.BoxGeometry(0.03, 1.15, 0.03);
  for (let r = 0; r < 110; r++) {
    const drop = new THREE.Mesh(rainGeo, rainMat);
    drop.position.set((Math.random() - 0.5) * 44, Math.random() * 18, (Math.random() - 0.5) * 44);
    c3.rainGroup.add(drop);
  }
  c3.rainGroup.visible = false;
  c3.scene.add(c3.rainGroup);

  applyFH6SkyTheme();
  if (!isParisCarOwned(FH6_CARS[c3.carIdx % FH6_CARS.length])) {
    const ownedIdx = FH6_CARS.findIndex(c => isParisCarOwned(c));
    c3.carIdx = ownedIdx >= 0 ? ownedIdx : 0;
  }
  rebuildPlayerFH6Car();

  const btnModel = document.getElementById('btnCar3DModel');
  const btnSky = document.getElementById('btnCar3DSky');
  const btnCam = document.getElementById('btnCar3DCam');
  if (btnModel) btnModel.addEventListener('click', () => {
    for (let step = 1; step <= FH6_CARS.length; step++) {
      const cand = (c3.carIdx + step) % FH6_CARS.length;
      if (isParisCarOwned(FH6_CARS[cand])) { c3.carIdx = cand; break; }
    }
    rebuildPlayerFH6Car(); renderCarLobbyUI(); if (typeof playSFX === 'function') playSFX('eat');
  });
  const btnGarage = document.getElementById('btnCar3DGarage');
  if (btnGarage) btnGarage.addEventListener('click', () => openCarLobby());
  const btnLobbyDrive = document.getElementById('btnCarLobbyDrive');
  if (btnLobbyDrive) btnLobbyDrive.addEventListener('click', () => closeCarLobby());
  if (btnSky) btnSky.addEventListener('click', () => { c3.skyIdx = (c3.skyIdx + 1) % FH6_SKIES.length; applyFH6SkyTheme(); if (typeof playSFX === 'function') playSFX('eat'); });
  const cycleCam = () => {
    c3.camMode = (c3.camMode + 1) % 3;
    if (btnCam) btnCam.textContent = c3.camMode === 0 ? 'Cam: Chase' : c3.camMode === 1 ? 'Cam: Hood' : 'Cam: Cockpit';
  };
  if (btnCam) btnCam.addEventListener('click', cycleCam);
  const doForzaRewind = () => {
    if (!c3.rewindBuf.length) return;
    const snap = c3.rewindBuf[0];
    c3.px = snap.px; c3.pz = snap.pz; c3.heading = snap.heading;
    c3.kmh = snap.kmh * 0.65; c3.steerAng = 0; c3.driftSlip = 0;
    c3.rewindBuf.length = 0;
    c3.trapTitle = 'FORZA REWIND';
    c3.trapSub = 'BACK IN TIME';
    c3.trapBannerTimer = 75;
    if (typeof playSFX === 'function') playSFX('powerup');
  };
  const btnRewind = document.getElementById('btnCar3DRewind');
  if (btnRewind) btnRewind.addEventListener('click', (e) => { if (e.isTrusted) doForzaRewind(); });
  const btnHorn = document.getElementById('btnCar3DHorn');
  if (btnHorn) btnHorn.addEventListener('click', (e) => { if (e.isTrusted) playRealCarHorn(); });
  const bindHoldTouch = (id, keyName) => {
    const el = document.getElementById(id);
    if (!el) return;
    const on = (e) => { if (e && e.preventDefault) e.preventDefault(); miniKeys[keyName] = true; };
    const off = () => { miniKeys[keyName] = false; };
    el.addEventListener('pointerdown', on);
    el.addEventListener('pointerup', off);
    el.addEventListener('pointercancel', off);
    el.addEventListener('pointerleave', off);
  };
  bindHoldTouch('btnCarTouchLeft', 'left');
  bindHoldTouch('btnCarTouchRight', 'right');
  bindHoldTouch('btnCarTouchGas', 'up');
  bindHoldTouch('btnCarTouchBrake', 'down');
  const updateShifterPose = (gVal) => {
    if (!c3.f40Shifter) return;
    // Authentic Ferrari F40 dog-leg 5-speed + Reverse H-gate positions!
    const poses = { '-1': [-0.18, -0.18], '1': [-0.18, 0.18], '2': [0, -0.18], '3': [0, 0.18], '4': [0.18, -0.18], '5': [0.18, 0.18] };
    const p = poses[String(gVal)] || [0, 0];
    c3.f40Shifter.rotation.z = -p[0];
    c3.f40Shifter.rotation.x = p[1];
  };
  const shiftGear = (delta) => {
    const now = performance.now();
    if (now - (c3._lastGearShift || 0) < 180) return; // Prevent double-shifting (+2/-2) from duplicate gamepad events!
    c3._lastGearShift = now;
    const curSpec = FH6_CARS[c3.carIdx % FH6_CARS.length] || {};
    const maxG = curSpec.gears || 6;
    let nextG = c3.gear + delta;
    if (nextG === 0) nextG = delta > 0 ? 1 : -1;
    nextG = Math.max(-1, Math.min(maxG, nextG));
    if (nextG !== c3.gear) {
      c3.gear = nextG;
      const grEl = document.getElementById('car3DGearVal');
      if (grEl) grEl.textContent = c3.gear === -1 ? 'R' : String(c3.gear);
      updateShifterPose(c3.gear);
      if (typeof playSFX === 'function') playSFX('eat');
    }
  };
  const bGD = document.getElementById('btnCarGearDown');
  const bGU = document.getElementById('btnCarGearUp');
  const bRep = document.getElementById('btnCar3DRepair');
  const bMechFix = document.getElementById('btnCar3DMechFix');
  const bJobs = document.getElementById('btnCar3DJobs');
  const bBrokenJob = document.getElementById('btnCar3DBrokenJob');
  const bJobsClose = document.getElementById('btnCar3DJobsClose');
  const bQuitJob = document.getElementById('btnCar3DQuitJob');
  if (bGD) bGD.addEventListener('click', (e) => { if (e.isTrusted) shiftGear(-1); });
  if (bGU) bGU.addEventListener('click', (e) => { if (e.isTrusted) shiftGear(1); });
  if (bRep) bRep.addEventListener('click', (e) => { if (e.isTrusted) towCarToMechanic(); });
  if (bMechFix) bMechFix.addEventListener('click', (e) => { if (e.isTrusted) startMechanicFix(); });
  if (bJobs) bJobs.addEventListener('click', (e) => { if (e.isTrusted) openParisJobsModal(); });
  if (bBrokenJob) bBrokenJob.addEventListener('click', (e) => { if (e.isTrusted) openParisJobsModal(); });
  if (bJobsClose) bJobsClose.addEventListener('click', (e) => { if (e.isTrusted) closeParisJobsModal(); });
  if (bQuitJob) bQuitJob.addEventListener('click', (e) => { if (e.isTrusted) quitParisJob(); });
  document.querySelectorAll('[data-paris-job]').forEach(btn => {
    btn.addEventListener('click', (e) => { if (e.isTrusted) startParisJob(btn.getAttribute('data-paris-job')); });
  });
  // Expose direct action hooks for our custom PS5 controller remapper (so we never rely on synthetic clicks or KeyboardEvents!)
  c3._actions = {
    camera: () => cycleCam(),
    gearUp: () => shiftGear(1),
    gearDown: () => shiftGear(-1),
    exitCar: () => toggleExitEnterCar(),
    rewind: () => doForzaRewind()
  };
  document.addEventListener('keydown', (e) => {
    if (!e.isTrusted) return; // Ignore old hardcoded synthetic gamepad key events (e.g. R1/L1 shifting gears)!
    if (!isReal3DCarActive()) return;
    if (typeof c3RebindingKey !== 'undefined' && c3RebindingKey) return;
    const k = (typeof c3Controls !== 'undefined') ? c3Controls : {};
    if (e.code === k.camera) cycleCam();
    else if (e.code === k.horn) playRealCarHorn();
    else if (e.code === k.rewind) doForzaRewind();
    else if (e.code === k.mechanic) handleMechanicKeyOrButton();
    else if (e.code === k.jobs) openParisJobsModal();
    else if (e.code === k.gearDown) shiftGear(-1);
    else if (e.code === k.gearUp) shiftGear(1);
    else if (e.code === k.blinkLeft) { c3.blinkSignal = c3.blinkSignal === -1 ? 0 : -1; c3.blinkStartHeading = c3.heading; c3.blinkTurned = false; if (typeof playSFX === 'function') playSFX('eat'); }
    else if (e.code === k.blinkRight) { c3.blinkSignal = c3.blinkSignal === 1 ? 0 : 1; c3.blinkStartHeading = c3.heading; c3.blinkTurned = false; if (typeof playSFX === 'function') playSFX('eat'); }
    else if (e.code === k.exitCar) toggleExitEnterCar();
  });
  const toggleExitEnterCar = () => {
    const btnEx = document.getElementById('btnCar3DExit');
    if (!c3.onFoot) {
      // Step out of the driver door onto the Paris street!
      c3.onFoot = true;
      c3.kmh = 0;
      const sinH = Math.sin(c3.heading), cosH = Math.cos(c3.heading);
      c3.wx = c3.px - cosH * 2.25;
      c3.wz = c3.pz + sinH * 2.25;
      c3.wy = 0; c3.wvy = 0;
      c3.wyaw = c3.heading;
      if (!c3.walkerGrp && typeof build3DCharacterGroup === 'function') {
        const builtAv = build3DCharacterGroup(avatarConfig);
        c3.walkerGrp = builtAv.group;
        c3.walkerParts = builtAv;
        c3.walkerGrp.scale.set(0.68, 0.68, 0.68);
        c3.scene.add(c3.walkerGrp);
      }
      if (c3.walkerGrp) {
        c3.walkerGrp.visible = true;
        c3.walkerGrp.position.set(c3.wx, c3.wy, c3.wz);
        c3.walkerGrp.rotation.y = c3.wyaw;
      }
      if (btnEx) btnEx.textContent = 'Enter Car (X)';
      const bH = document.getElementById('btnCar3DHorn'); if (bH) bH.classList.add('hidden');
      if (typeof playSFX === 'function') playSFX('eat');
    } else {
      // If you don't own ANY car yet, open the Garage so you can buy your first car!
      if (!playerHasAnyCar()) {
        if (typeof addFH6Skill === 'function') addFH6Skill('🚗 NO CAR YET! WORK A JOB & BUY ONE IN GARAGE!', 0);
        openCarLobby();
        return;
      }
      // Check if your car is actually in this country (or rented here)!
      if (typeof isCarAvailableInCurrentCountry === 'function' && !isCarAvailableInCurrentCountry()) {
        const parkedDef = (typeof getSimCountryDef === 'function') ? getSimCountryDef(carParkedCountry) : { flag: '🇫🇷', name: 'France' };
        if (typeof addFH6Skill === 'function') addFH6Skill('🚶 YOUR CAR IS IN ' + parkedDef.flag + ' ' + parkedDef.name.toUpperCase() + ' — WALK FREE OR TAP RENT CAR!', 0);
        return;
      }
      // Hop back into the driver seat!
      c3.onFoot = false;
      if (c3.walkerGrp) c3.walkerGrp.visible = false;
      if (btnEx) btnEx.textContent = 'Exit Car (X)';
      const bH = document.getElementById('btnCar3DHorn'); if (bH) bH.classList.remove('hidden');
      if (typeof playSFX === 'function') playSFX('powerup');
    }
  };
  const btnEx = document.getElementById('btnCar3DExit');
  if (btnEx) btnEx.addEventListener('click', (e) => { if (e.isTrusted) toggleExitEnterCar(); });
}

function renderCarLobbyUI(noticeMsg) {
  const grid = document.getElementById('carLobbyGrid');
  const wBar = document.getElementById('carLobbyWeatherBar');
  const selName = document.getElementById('carLobbySelectedName');
  const selStats = document.getElementById('carLobbySelectedStats');
  const curSpec = FH6_CARS[c3.carIdx % FH6_CARS.length];
  if (selName) selName.textContent = curSpec.name + '   •   💵 Cash: $' + carCoins;
  if (selStats) {
    selStats.textContent = noticeMsg
      ? noticeMsg
      : `Top Speed: ${curSpec.maxKmh} KM/H • Accel: ${Math.round(curSpec.accel * 50)} • Earn money at Jobs to buy more cars!`;
  }

  if (wBar) {
    wBar.innerHTML = '';
    FH6_SKIES.forEach((sk, idx) => {
      const wb = document.createElement('button');
      wb.type = 'button';
      wb.className = (c3.skyIdx % FH6_SKIES.length === idx)
        ? 'px-2.5 py-1 rounded-lg bg-amber-400 text-slate-950 text-[10px] font-black cursor-pointer'
        : 'px-2.5 py-1 rounded-lg bg-white/10 hover:bg-white/20 text-white text-[10px] font-bold cursor-pointer';
      wb.textContent = sk.label;
      wb.addEventListener('click', () => {
        c3.skyIdx = idx;
        applyFH6SkyTheme();
        renderCarLobbyUI();
      });
      wBar.appendChild(wb);
    });
  }

  if (grid) {
    grid.innerHTML = '';
    // Sort display so FREE/OWNED cars appear first, then cheapest-to-most-expensive!
    const orderIdx = FH6_CARS.map((_, i) => i).sort((a, b) => (FH6_CARS[a].price || 0) - (FH6_CARS[b].price || 0));
    orderIdx.forEach((idx) => {
      const car = FH6_CARS[idx];
      const active = (c3.carIdx % FH6_CARS.length) === idx;
      const owned = isParisCarOwned(car);
      const canBuy = !owned && carCoins >= (car.price || 0);
      const card = document.createElement('button');
      card.type = 'button';
      card.className = active
        ? 'p-3 rounded-2xl bg-emerald-500/20 border-2 border-emerald-400 text-left flex flex-col gap-1.5 cursor-pointer shadow-lg transition-all'
        : (owned
          ? 'p-3 rounded-2xl bg-white/10 hover:bg-white/15 border border-white/20 text-left flex flex-col gap-1.5 cursor-pointer transition-all'
          : (canBuy
            ? 'p-3 rounded-2xl bg-amber-500/15 hover:bg-amber-500/25 border-2 border-amber-400 text-left flex flex-col gap-1.5 cursor-pointer transition-all'
            : 'p-3 rounded-2xl bg-slate-900/70 hover:bg-slate-800/80 border border-white/10 opacity-80 text-left flex flex-col gap-1.5 cursor-pointer transition-all'));
      const top = document.createElement('div');
      top.className = 'flex items-center justify-between gap-2';
      const sw = document.createElement('span');
      sw.className = 'w-5 h-5 rounded-full border border-white/50 shrink-0';
      sw.style.backgroundColor = car.col;
      const spd = document.createElement('span');
      spd.className = 'text-[10px] font-black text-amber-300';
      spd.textContent = `${car.maxKmh} KM/H`;
      top.appendChild(sw); top.appendChild(spd);
      const nm = document.createElement('div');
      nm.className = 'text-xs font-black text-white truncate';
      nm.textContent = car.name;
      const barBg = document.createElement('div');
      barBg.className = 'w-full h-1.5 rounded-full bg-white/15 overflow-hidden';
      const barFill = document.createElement('div');
      barFill.className = 'h-full bg-gradient-to-r from-emerald-400 to-amber-400';
      barFill.style.width = `${Math.min(100, Math.round((car.maxKmh / 420) * 100))}%`;
      barBg.appendChild(barFill);
      const priceTag = document.createElement('div');
      priceTag.className = active
        ? 'text-[10px] font-black text-emerald-300 uppercase'
        : (owned
          ? 'text-[10px] font-black text-sky-300 uppercase'
          : (canBuy
            ? 'text-[10px] font-black text-amber-300 uppercase'
            : 'text-[10px] font-black text-rose-300 uppercase'));
      priceTag.textContent = active
        ? '✅ Driving'
        : (owned
          ? '✅ Owned'
          : (canBuy ? ('💵 Buy — $' + car.price) : ('🔒 $' + car.price)));
      card.appendChild(top); card.appendChild(nm); card.appendChild(barBg); card.appendChild(priceTag);
      card.addEventListener('click', () => {
        const res = buyOrSelectParisCar(idx);
        renderCarLobbyUI(res.msg);
      });
      grid.appendChild(card);
    });
  }
}

function openCarLobby() {
  const el = document.getElementById('carLobbyOverlay');
  if (!el) return;
  c3.kmh = 0;
  renderCarLobbyUI();
  el.classList.remove('hidden');
}

function closeCarLobby() {
  const el = document.getElementById('carLobbyOverlay');
  if (el) el.classList.add('hidden');
  if (typeof playSFX === 'function') playSFX('powerup');
}

function addFH6Skill() {
  c3.skillTimer = 0;
}

function drawFH6Minimap() {
  const mm = document.getElementById('car3DMinimap');
  if (!mm || mm.classList.contains('hidden')) return;
  const mctx = mm.getContext('2d');
  if (!mctx) return;
  const w = mm.width, h = mm.height, cx = w / 2, cy = h / 2, sc = 0.22;
  mctx.clearRect(0, 0, w, h);
  mctx.fillStyle = 'rgba(15, 23, 42, 0.85)';
  mctx.fillRect(0, 0, w, h);
  mctx.strokeStyle = '#64748b';
  mctx.lineWidth = 4;
  mctx.beginPath(); mctx.roundRect(cx - 110 * sc, cy - 110 * sc, 220 * sc, 220 * sc, 24 * sc); mctx.stroke();
  mctx.beginPath();
  mctx.moveTo(cx, cy - 110 * sc); mctx.lineTo(cx, cy + 110 * sc);
  mctx.moveTo(cx - 110 * sc, cy); mctx.lineTo(cx + 110 * sc, cy);
  mctx.stroke();
  mctx.fillStyle = '#facc15';
  c3.traffic.forEach(t => {
    mctx.beginPath(); mctx.arc(cx + t.mesh.position.x * sc, cy + t.mesh.position.z * sc, 2.2, 0, Math.PI * 2); mctx.fill();
  });
  // Paris Mechanic Garage (green square), iPhone Store (cyan square) & Active Job Beacon (gold dot) on minimap!
  mctx.fillStyle = '#10b981';
  mctx.fillRect(cx + c3.mechPos.x * sc - 3.5, cy + c3.mechPos.z * sc - 3.5, 7, 7);
  if (c3.iphoneStorePos) {
    mctx.fillStyle = '#38bdf8';
    mctx.fillRect(cx + c3.iphoneStorePos.x * sc - 3.5, cy + c3.iphoneStorePos.z * sc - 3.5, 7, 7);
  }
  if (c3.carStorePos) {
    mctx.fillStyle = '#ef4444';
    mctx.fillRect(cx + c3.carStorePos.x * sc - 4, cy + c3.carStorePos.z * sc - 4, 8, 8);
  }
  if (c3.jobTarget) {
    mctx.fillStyle = '#fbbf24';
    mctx.beginPath(); mctx.arc(cx + c3.jobTarget.x * sc, cy + c3.jobTarget.z * sc, 4.2, 0, Math.PI * 2); mctx.fill();
  }
  const px = cx + (c3.onFoot ? c3.wx : c3.px) * sc, py = cy + (c3.onFoot ? c3.wz : c3.pz) * sc;
  mctx.save();
  mctx.translate(px, py);
  mctx.rotate(-c3.heading);
  mctx.fillStyle = '#ef4444';
  mctx.beginPath(); mctx.moveTo(0, -6); mctx.lineTo(-4, 4); mctx.lineTo(4, 4); mctx.closePath(); mctx.fill();
  mctx.restore();
}

function stepAndRenderReal3DCar() {
  if (!c3.inited || !c3.renderer || !c3.scene || !c3.camera) return;
  const rect = car3DContainer.getBoundingClientRect();
  const gameNowVisible = rect.width > 10 && rect.height > 10;
  if (gameNowVisible && !c3._gameWasVisible && !c3.flightActive && !c3.inPlaneCabin) {
    const hasCar = playerHasAnyCar();
    if (!hasCar) {
      // Start ON FOOT with NO CAR — walk to Café ($60) or Courier ($85) and buy your first car in Garage!
      c3.onFoot = true;
      c3.kmh = 0;
      c3.wx = 0; c3.wz = 104; c3.wy = 0; c3.wyaw = 0;
      if (c3.playerCar) c3.playerCar.visible = false;
      if (!c3.walkerGrp && typeof build3DCharacterGroup === 'function') {
        const builtAv = build3DCharacterGroup(avatarConfig);
        c3.walkerGrp = builtAv.group;
        c3.walkerParts = builtAv;
        c3.walkerGrp.scale.set(0.68, 0.68, 0.68);
        c3.scene.add(c3.walkerGrp);
      }
      if (c3.walkerGrp) { c3.walkerGrp.visible = true; c3.walkerGrp.position.set(c3.wx, 0, c3.wz); }
      const btnExIn = document.getElementById('btnCar3DExit');
      if (btnExIn) btnExIn.textContent = '🚗 Buy Car (Garage)';
      if (typeof addFH6Skill === 'function') addFH6Skill('🚶 NO CAR YET! WORK AT CAFÉ & BUY A CAR IN GARAGE!', 0);
    } else {
      c3.onFoot = false;
      c3.kmh = 0;
      if (c3.walkerGrp) c3.walkerGrp.visible = false;
      if (c3.playerCar) c3.playerCar.visible = true;
      const btnExIn = document.getElementById('btnCar3DExit');
      if (btnExIn) btnExIn.textContent = 'Exit Car (X)';
      const hornIn = document.getElementById('btnCar3DHorn'); if (hornIn) hornIn.classList.remove('hidden');
    }
  }
  c3._gameWasVisible = gameNowVisible;
  if (rect.width > 10 && rect.height > 10) {
    const w = Math.round(rect.width), h = Math.round(rect.height);
    if (c3.renderer.domElement.width !== w || c3.renderer.domElement.height !== h) {
      c3.renderer.setSize(w, h, false);
      c3.camera.aspect = w / h;
      c3.camera.updateProjectionMatrix();
    }
  }

  c3.frame++;
  if (typeof pollParisPS5Controller === 'function') { try { pollParisPS5Controller(); } catch (e) {} }
  if (typeof stepParisMapAndWaypoint === 'function') { try { stepParisMapAndWaypoint(); } catch (e) {} }
  if (c3.flightActive || c3.inPlaneCabin) {
    if (c3.renderer && c3.scene && c3.camera) c3.renderer.render(c3.scene, c3.camera);
    return;
  }
  if (c3.iphoneStoreDisplay) c3.iphoneStoreDisplay.rotation.y += 0.03;
  if (c3.iphoneStorePad) c3.iphoneStorePad.material.opacity = 0.32 + Math.sin(c3.frame * 0.08) * 0.18;
  if (Array.isArray(c3.carStoreDisplays)) {
    c3.carStoreDisplays.forEach((d, idx) => { d.rotation.y += (idx % 2 === 0 ? 0.012 : -0.012); });
  }
  if (c3.carStorePad) c3.carStorePad.material.opacity = 0.45 + Math.sin(c3.frame * 0.09) * 0.25;
  if (c3.frame % 6 === 0 && c3.carStorePos) {
    let csBtn = document.getElementById('btnParisCarStorePrompt');
    if (!csBtn) {
      const host = document.getElementById('car3DHudOverlay') || document.body;
      csBtn = document.createElement('button');
      csBtn.id = 'btnParisCarStorePrompt';
      csBtn.type = 'button';
      csBtn.style.cssText = 'display:none;pointer-events:auto;position:absolute;bottom:146px;left:50%;transform:translateX(-50%);z-index:47;background:linear-gradient(135deg,#ef4444,#f59e0b);color:#fff;border:2px solid #fef08a;border-radius:16px;padding:11px 22px;font-weight:900;font-size:13px;cursor:pointer;box-shadow:0 12px 30px rgba(0,0,0,0.65);text-shadow:0 1px 2px rgba(0,0,0,0.4);';
      host.appendChild(csBtn);
    }
    const cx = c3.onFoot ? c3.wx : c3.px, cz = c3.onFoot ? c3.wz : c3.pz;
    const dCsIn = Math.hypot(cx - c3.carStorePos.x, cz - c3.carStorePos.z);
    const dCsOut = c3.carStoreEntrancePos ? Math.hypot(cx - c3.carStoreEntrancePos.x, cz - c3.carStoreEntrancePos.z) : 999;
    if (dCsIn < 9.5 || dCsOut < 5.5) {
      csBtn.style.display = 'block';
      csBtn.textContent = '🚗 Welcome to Paris Car Store! Click to Buy Cars (Cash: $' + carCoins + ')';
      csBtn.onclick = () => openCarStoreModal();
    } else {
      csBtn.style.display = 'none';
    }
  }
  if (c3.frame % 6 === 0 && c3.iphoneStorePos) {
    const ipPrompt = document.getElementById('btnParisIphoneStorePrompt');
    if (ipPrompt) {
      const cx = c3.onFoot ? c3.wx : c3.px, cz = c3.onFoot ? c3.wz : c3.pz;
      const dIp = Math.hypot(cx - c3.iphoneStorePos.x, cz - c3.iphoneStorePos.z);
      if (!parisHasIphone && dIp < 9.5) {
        ipPrompt.style.display = 'block';
        ipPrompt.textContent = carCoins >= IPHONE_PRICE
          ? ('📱 At iPhone Store! Click to Buy iPhone 16 Pro ($' + IPHONE_PRICE + ')')
          : ('🔒 iPhone 16 Pro Costs $' + IPHONE_PRICE + ' (You have $' + carCoins + ' — Work a Job!)');
        ipPrompt.onclick = () => buyParisIphone();
      } else if (parisHasIphone && dIp < 11.5) {
        const curC = getSimCountryDef(currentCountry);
        ipPrompt.style.display = 'block';
        ipPrompt.textContent = '🏪 At ' + curC.flag + ' ' + curC.name + ' SIM Store! Click to Buy SIM Cards';
        ipPrompt.onclick = () => openSimStoreModal();
      } else {
        ipPrompt.style.display = 'none';
      }
    }
  }
  const spec = FH6_CARS[c3.carIdx % FH6_CARS.length];

  // Active Paris Job Beacon Animation & Completion (works BOTH on foot and by car!)
  // Active Paris Job Beacon Animation & Interactive Work Trigger (works BOTH on foot and by car!)
  if (c3.jobCooldown > 0) c3.jobCooldown--;
  if (c3.jobWorking && c3.jobWorkState && typeof c3.jobWorkState.tick === 'function') {
    c3.jobWorkState.tick();
  }
  // Direct Walk-In Job Trigger: even if you didn't click 'Jobs' first, walking onto the glowing pad inside Café or Courier lets you work right away!
  if (c3.onFoot && !c3.jobWorking) {
    const walkInPads = [
      { key: 'cafe',    x: PARIS_JOBS_DEF.cafe.hub.x,    z: PARIS_JOBS_DEF.cafe.hub.z,    btnText: '🥐 Start Baking & Packing Orders (+$60)' },
      { key: 'courier', x: PARIS_JOBS_DEF.courier.hub.x, z: PARIS_JOBS_DEF.courier.hub.z, btnText: '📦 Start Scanning & Shipping Parcels (+$85)' }
    ];
    let nearPad = null;
    walkInPads.forEach(p => {
      if (Math.hypot(c3.wx - p.x, c3.wz - p.z) < 3.6) nearPad = p;
    });
    let workBtn = document.getElementById('btnParisWalkInWork');
    if (!workBtn) {
      const host = document.getElementById('car3DHudOverlay') || document.body;
      workBtn = document.createElement('button');
      workBtn.id = 'btnParisWalkInWork';
      workBtn.type = 'button';
      workBtn.style.cssText = 'display:none;pointer-events:auto;position:absolute;bottom:192px;left:50%;transform:translateX(-50%);z-index:46;background:linear-gradient(135deg,#10b981,#059669);color:#052e16;border:2px solid #a7f3d0;border-radius:16px;padding:11px 22px;font-weight:900;font-size:13px;cursor:pointer;box-shadow:0 12px 30px rgba(0,0,0,0.65);';
      host.appendChild(workBtn);
    }
    if (nearPad) {
      const waitingBuyer = (typeof getFrontShopCustomer === 'function') ? getFrontShopCustomer(nearPad.key) : null;
      workBtn.style.display = 'block';
      workBtn.textContent = waitingBuyer
        ? ((nearPad.key === 'cafe' ? '🥐 Serve ' : '📦 Serve ') + waitingBuyer.name + ' (' + (nearPad.key === 'cafe' ? '+$60' : '+$85') + ')')
        : nearPad.btnText;
      workBtn.onclick = () => {
        c3.activeJob = nearPad.key;
        c3.jobPhase = 'pickup';
        c3.jobCooldown = 0;
        openJobWorkMinigame();
      };
      if (Math.hypot(c3.wx - nearPad.x, c3.wz - nearPad.z) < 2.2 && !(c3.jobCooldown > 0)) {
        c3.activeJob = nearPad.key;
        c3.jobPhase = 'pickup';
        openJobWorkMinigame();
      }
    } else {
      workBtn.style.display = 'none';
    }
    // Always show '👨‍🍳 Make Food' button & Counter Stock pill whenever you are inside the Paris Café Bakery!
    const inCafeRoom = (c3.wx > -53.4 && c3.wx < -38.6 && c3.wz > 86.2 && c3.wz < 97.6);
    let cookBtn = document.getElementById('btnParisCafeCook');
    if (!cookBtn) {
      const host = document.getElementById('car3DHudOverlay') || document.body;
      cookBtn = document.createElement('button');
      cookBtn.id = 'btnParisCafeCook';
      cookBtn.type = 'button';
      cookBtn.style.cssText = 'display:none;pointer-events:auto;position:absolute;bottom:244px;left:50%;transform:translateX(-50%);z-index:46;background:linear-gradient(135deg,#f59e0b,#ea580c);color:#fff;border:2px solid #fef08a;border-radius:16px;padding:10px 20px;font-weight:900;font-size:13px;cursor:pointer;box-shadow:0 12px 30px rgba(0,0,0,0.65);';
      host.appendChild(cookBtn);
    }
    if (inCafeRoom) {
      const st = c3.cafeStock || { croissant: 0, espresso: 0, baguette: 0, macaron: 0 };
      cookBtn.style.display = 'block';
      cookBtn.textContent = '👨‍🍳 Make Food Anytime  (Counter: 🥐' + st.croissant + ' ☕' + st.espresso + ' 🥖' + st.baguette + ' 🧁' + st.macaron + ')';
      cookBtn.onclick = () => {
        if (typeof openCafeCounterOrCookModal === 'function') openCafeCounterOrCookModal('cook');
      };
    } else {
      cookBtn.style.display = 'none';
    }
  } else {
    const wb = document.getElementById('btnParisWalkInWork');
    if (wb) wb.style.display = 'none';
    const cb = document.getElementById('btnParisCafeCook');
    if (cb) cb.style.display = 'none';
  }

  if (c3.activeJob && c3.jobTarget && c3.jobBeacon) {
    const def = PARIS_JOBS_DEF[c3.activeJob];
    c3.jobBeacon.children[2].rotation.y += 0.06;
    c3.jobBeacon.children[2].position.y = 2.4 + Math.sin(c3.frame * 0.08) * 0.35;
    const curX = c3.onFoot ? c3.wx : c3.px;
    const curZ = c3.onFoot ? c3.wz : c3.pz;
    const dJob = Math.hypot(curX - c3.jobTarget.x, curZ - c3.jobTarget.z);
    const jsEl = document.getElementById('car3DJobSub');
    const jpEl = document.getElementById('car3DJobPay');
    const stepHint = c3.activeJob === 'taxi'
      ? (c3.jobPhase === 'dropoff' ? 'Drop off VIP at ' : 'Pick up VIP at ')
      : 'Work at ';
    if (jsEl) jsEl.textContent = stepHint + c3.jobTarget.name + ' — ' + Math.round(dJob) + 'm away';
    if (jpEl) {
      const cost = getMechanicRepairCost();
      jpEl.textContent = cost > 0
        ? ('Pay: +$' + def.pay + '  |  Cash: $' + carCoins + ' / $' + cost + (carCoins >= cost ? ' ✅ Ready to pay Mechanic!' : ''))
        : ('Pay: +$' + def.pay + '  |  Cash: $' + carCoins);
    }
    const needsOnFootWork = (c3.activeJob === 'cafe' || c3.activeJob === 'courier');
    if (dJob < 2.6 && !c3.jobWorking && !(c3.jobCooldown > 0)) {
      if (needsOnFootWork && !c3.onFoot) {
        if (jsEl) jsEl.textContent = '🅿️ Park, exit car (' + formatKeyCode(c3Controls.exitCar) + '), open door (O) & walk inside!';
      } else {
        openJobWorkMinigame();
      }
    } else if (needsOnFootWork && !c3.onFoot && dJob < 14) {
      if (jsEl) jsEl.textContent = '🅿️ Park in the Parking Lot, exit (' + formatKeyCode(c3Controls.exitCar) + '), open door (O) & go inside!';
    }
  }

  // ON-FOOT PARIS FREE-WALK MODE (step out of the car & explore Paris with your 3D custom avatar!)
  if (c3.onFoot) {
    updateCarEngineSound(900, 0, false);
    if (Array.isArray(c3.exteriorGlass)) c3.exteriorGlass.forEach(m => { m.visible = true; });
    if (c3.windshieldMat) c3.windshieldMat.opacity = 0.34;
    if (c3.driverAvatar) c3.driverAvatar.visible = false;
    // Only show touch thumbstick & jump circle on touchscreens (keep PC screen 100% clean!)
    const isTouchDev = (navigator.maxTouchPoints > 0) || (window.matchMedia && window.matchMedia('(pointer: coarse)').matches);
    const tcEl = document.getElementById('hubTouchControls');
    const joyEl = document.getElementById('robloxJoystickBase');
    const arrEl = document.getElementById('hub2DArrowsGroup');
    const jmpEl = document.getElementById('btnHubJump');
    if (tcEl) tcEl.classList.remove('hidden');
    if (joyEl) joyEl.classList.remove('hidden');
    if (arrEl) arrEl.classList.add('hidden');
    if (jmpEl) jmpEl.classList.remove('hidden');

    // Exact Mega Obby 3D camera-relative 360 movement (Keyboard WASD/Arrows + PS5 Stick + Touch — all work together!)
    const kbUp = !!(c3HeldKeys['ArrowUp'] || c3HeldKeys['KeyW'] || isCustomKeyHeld('gas') || miniKeys.up);
    const kbDn = !!(c3HeldKeys['ArrowDown'] || c3HeldKeys['KeyS'] || isCustomKeyHeld('brake') || miniKeys.down);
    const kbL  = !!(c3HeldKeys['ArrowLeft'] || c3HeldKeys['KeyA'] || isCustomKeyHeld('left') || miniKeys.left);
    const kbR  = !!(c3HeldKeys['ArrowRight'] || c3HeldKeys['KeyD'] || isCustomKeyHeld('right') || miniKeys.right);
    const ps5WalkX = (typeof c3PS5Live !== 'undefined' && Math.abs(c3PS5Live.steer) > 0.05) ? c3PS5Live.steer : 0;
    const ps5WalkY = (typeof c3PS5Live !== 'undefined' && Math.abs(c3PS5Live.stickY || 0) > 0.05) ? c3PS5Live.stickY : 0;
    const useTouchJoy = !(typeof c3PS5Live !== 'undefined' && c3PS5Live.connected);
    let fwd = (kbUp ? 1 : 0) - (kbDn ? 1 : 0) - ps5WalkY - (useTouchJoy ? (miniKeys.joyY || 0) : 0);
    let strafe = (kbR ? 1 : 0) - (kbL ? 1 : 0) + ps5WalkX + (useTouchJoy ? (miniKeys.joyX || 0) : 0);
    const walkSpd = 0.21;
    const pwx = c3.wx, pwz = c3.wz;
    const isWalking = Math.hypot(fwd, strafe) > 0.05;
    if (isWalking) {
      const len = Math.hypot(fwd, strafe);
      if (len > 1) { fwd /= len; strafe /= len; }
      const sinC = Math.sin(c3.wCamYaw || 0);
      const cosC = Math.cos(c3.wCamYaw || 0);
      const vx = (-sinC * fwd + cosC * strafe) * walkSpd;
      const vz = (-cosC * fwd - sinC * strafe) * walkSpd;
      c3.wx += vx;
      c3.wz += vz;
      c3.wyaw = Math.atan2(-vx, -vz);
      c3.wWalkPhase += 0.24;
    }
    c3.wx = Math.max(-155, Math.min(180, c3.wx));
    c3.wz = Math.max(-180, Math.min(180, c3.wz));
    for (let ci = 0; ci < c3.colliders.length; ci++) {
      const b = c3.colliders[ci];
      if (b.carOnly) continue; // Walkable sidewalk bollards — you can walk through on foot, cars are blocked!
      if (b.isDoor && b.isOpen) continue; // Open door — walk right inside the job building!
      if (c3.wx > b.minX - 0.45 && c3.wx < b.maxX + 0.45 && c3.wz > b.minZ - 0.45 && c3.wz < b.maxZ + 0.45) {
        c3.wx = pwx; c3.wz = pwz; break;
      }
    }
    // Solid rotated collision box around the parked supercar (only when car is visible in this country!)
    // If avatar ever ends up inside the car body, automatically push them cleanly outside the nearest door!
    const carIsHere = !!(c3.playerCar && c3.playerCar.visible);
    const cSin = Math.sin(c3.heading), cCos = Math.cos(c3.heading);
    const relX = c3.wx - c3.px, relZ = c3.wz - c3.pz;
    const locX = relX * cCos - relZ * cSin;
    const locZ = relX * cSin + relZ * cCos;
    const insideCarFootprint = carIsHere && Math.abs(locX) < 1.48 && Math.abs(locZ) < 2.68;
    if (insideCarFootprint && c3.wy < 1.15) {
      const pRelX = pwx - c3.px, pRelZ = pwz - c3.pz;
      const pLocX = pRelX * cCos - pRelZ * cSin;
      const pLocZ = pRelX * cSin + pRelZ * cCos;
      const wasAlreadyInside = Math.abs(pLocX) < 1.48 && Math.abs(pLocZ) < 2.68;
      if (wasAlreadyInside) {
        // Push smoothly out to the nearest side of the car so you can NEVER be stuck inside!
        const pushSide = locX >= 0 ? 1.85 : -1.85;
        c3.wx = c3.px + pushSide * cCos + locZ * cSin;
        c3.wz = c3.pz - pushSide * cSin + locZ * cCos;
      } else {
        c3.wx = pwx;
        c3.wz = pwz;
      }
    }
    const groundY = (insideCarFootprint && c3.wy >= 1.15) ? 1.28 : 0;
    const onG = c3.wy <= groundY + 0.02;
    if (onG) c3.wJumpsLeft = 2;
    if (miniKeys.jump && !c3.wJumpHeld && (onG || (c3.wJumpsLeft || 0) > 0)) {
      const isDbl = !onG;
      c3.wvy = isDbl ? 0.26 : 0.30;
      c3.wJumpsLeft = isDbl ? 0 : 1;
    }
    c3.wJumpHeld = !!miniKeys.jump;
    c3.wvy -= 0.016;
    c3.wy += c3.wvy;
    if (c3.wy < groundY) { c3.wy = groundY; c3.wvy = 0; }

    if (c3.walkerGrp) {
      c3.walkerGrp.visible = true;
      c3.walkerGrp.position.set(c3.wx, c3.wy, c3.wz);
      c3.walkerGrp.rotation.y = c3.wyaw;
      const sw = (isWalking && onG) ? Math.sin(c3.wWalkPhase) * 0.65 : 0;
      if (c3.walkerParts) {
        if (c3.walkerParts.lLeg) c3.walkerParts.lLeg.rotation.x = sw;
        if (c3.walkerParts.rLeg) c3.walkerParts.rLeg.rotation.x = -sw;
        if (c3.walkerParts.lArm) c3.walkerParts.lArm.rotation.x = -sw * 0.8;
        const holdingPhone = (typeof isUsingParisPhone === 'function') && isUsingParisPhone();
        if (c3.walkerParts.rArm) {
          if (!c3.walkerParts._heldPhone && typeof buildHeld3DIphoneMesh === 'function') {
            const hp = buildHeld3DIphoneMesh();
            hp.position.set(0.0, -0.82, -0.14);
            hp.rotation.set(-1.05, 0, 0);
            hp.visible = false;
            c3.walkerParts.rArm.add(hp);
            c3.walkerParts._heldPhone = hp;
          }
          if (c3.walkerParts._heldPhone) c3.walkerParts._heldPhone.visible = holdingPhone;
          if (holdingPhone) {
            const targetX = c3.iphoneCameraOpen ? 1.56 : 1.32;
            c3.walkerParts.rArm.rotation.x += (targetX - c3.walkerParts.rArm.rotation.x) * 0.25;
            c3.walkerParts.rArm.rotation.z += (0.24 - (c3.walkerParts.rArm.rotation.z || 0)) * 0.25;
          } else {
            c3.walkerParts.rArm.rotation.x = sw * 0.8;
            c3.walkerParts.rArm.rotation.z = 0;
          }
        }
      }
    }
    if (c3.sunLight) {
      c3.sunLight.position.set(c3.wx + 38, 65, c3.wz - 42);
      c3.sunLight.target.position.set(c3.wx, 0, c3.wz);
      c3.sunLight.target.updateMatrixWorld();
    }
    // Keep ALL 4 walls & roof 100% visible when indoors — clamp camera smoothly INSIDE the room behind your avatar!
    let activeRoom = null;
    if (Array.isArray(c3.walkInBuildings)) {
      c3.walkInBuildings.forEach(b => {
        b.hideList.forEach(m => { m.visible = true; }); // Always keep all walls, roof, awning & sign visible!
        if (c3.wx > b.minX && c3.wx < b.maxX && c3.wz > b.minZ && c3.wz < b.maxZ) activeRoom = b;
      });
    }
    const wDist = activeRoom ? 4.0 : 7.4;
    const wPitch = activeRoom ? 0.28 : (c3.wCamPitch || 0.38);
    const wHoriz = Math.cos(wPitch) * wDist;
    let desX = c3.wx + Math.sin(c3.wCamYaw || 0) * wHoriz;
    let desZ = c3.wz + Math.cos(c3.wCamYaw || 0) * wHoriz;
    let desY = c3.wy + (activeRoom ? 1.65 : 1.6) + Math.sin(wPitch) * wDist;
    if (activeRoom) {
      // Keep camera safely inside all 4 walls and below the 6.2m ceiling!
      desX = Math.max(activeRoom.minX + 0.8, Math.min(activeRoom.maxX - 0.8, desX));
      desZ = Math.max(activeRoom.minZ + 0.8, Math.min(activeRoom.maxZ - 0.6, desZ));
      desY = Math.min(5.5, desY);
    }
    c3.camX = desX; c3.camY = desY; c3.camZ = desZ;
    if (!c3.flightActive && !c3.inPlaneCabin) {
      c3.camera.position.set(c3.camX, c3.camY, c3.camZ);
      c3.camera.lookAt(c3.wx, c3.wy + 1.35, c3.wz);
    }
    if (c3.frame % 3 === 0) {
      const spEl = document.getElementById('car3DSpeedVal');
      if (spEl) spEl.textContent = isWalking ? '8' : '0';
      drawFH6Minimap();
    }
    c3.renderer.render(c3.scene, c3.camera);
    return;
  }
  const tcDrv = document.getElementById('hubTouchControls');
  const joyDrv = document.getElementById('robloxJoystickBase');
  const arrDrv = document.getElementById('hub2DArrowsGroup');
  const jmpDrv = document.getElementById('btnHubJump');
  if (tcDrv) tcDrv.classList.remove('hidden');
  if (joyDrv) joyDrv.classList.remove('hidden');
  if (arrDrv) arrDrv.classList.add('hidden');
  if (jmpDrv) jmpDrv.classList.remove('hidden');
  if (c3.crashCooldown > 0) c3.crashCooldown--;
  if (c3.crashShake > 0) c3.crashShake = Math.max(0, c3.crashShake - 0.06);
  // Live Mechanic Repair Animation & Distance Waypoint HUD!
  const mechHudEl = document.getElementById('car3DMechHud');
  const mechDistEl = document.getElementById('car3DMechDist');
  const mechFixBtn = document.getElementById('btnCar3DMechFix');
  if (c3.mechPadMesh) c3.mechPadMesh.material.opacity = 0.28 + Math.sin(c3.frame * 0.08) * 0.16;
  if (c3.mechNpc) c3.mechNpc.rotation.y = Math.sin(c3.frame * 0.05) * 0.35;
  const distToMech = Math.hypot(c3.px - c3.mechPos.x, c3.pz - c3.mechPos.z);
  // 4-Phase Animated 3D Mechanic Tow Truck Rescue Sequence (Approaching -> Loading -> Carrying to Mechanic -> Unloading & Fixing!)
  if (c3.towState !== 'idle' && c3.towTruck) {
    c3.kmh = 0;
    const tr = c3.towTruck;
    const flashOn = (Math.floor(c3.frame / 10) % 2) === 0;
    tr.beaconL.color.set(flashOn ? '#fbbf24' : '#78350f');
    tr.beaconR.color.set(flashOn ? '#78350f' : '#fbbf24');
    if (mechHudEl) mechHudEl.classList.remove('hidden');
    if (mechFixBtn) mechFixBtn.classList.add('hidden');

    if (c3.towCrashTimer > 0) c3.towCrashTimer--;
    if (c3.towState === 'approaching') {
      const dCar = Math.hypot(c3.px - tr.grp.position.x, c3.pz - tr.grp.position.z);
      if (mechDistEl) mechDistEl.textContent = c3.towCrashTimer > 0
        ? '💥 Mechanic bumped an obstacle! Reversing...'
        : ('🚛 Mechanic Tow Truck driving to you... (' + Math.round(dCar) + 'm)');
      if (dCar > 6.2) {
        driveTowTruckSmart(tr, c3.px, c3.pz, 0.44);
      } else {
        // Arrived safely beside the crashed car — winch it smoothly onto the flatbed!
        c3.towState = 'loading';
        c3.towTimer = 65;
      }
    } else if (c3.towState === 'loading') {
      if (mechDistEl) mechDistEl.textContent = '⛓️ Winching your car onto the tow truck...';
      c3.towTimer--;
      const p = 1 - (c3.towTimer / 65);
      c3.towCarLiftY = p * 0.94;
      const bedX = tr.grp.position.x + Math.sin(tr.grp.rotation.y) * 1.65;
      const bedZ = tr.grp.position.z + Math.cos(tr.grp.rotation.y) * 1.65;
      c3.px += (bedX - c3.px) * 0.16;
      c3.pz += (bedZ - c3.pz) * 0.16;
      c3.heading += (tr.grp.rotation.y - c3.heading) * 0.15;
      if (c3.towTimer <= 0) {
        c3.towCarLiftY = 0.94;
        c3.towWaypoints = buildParisRoadRoute(tr.grp.position.x, tr.grp.position.z, 22, 110);
        c3.towWaypoints.push({ x: c3.mechPos.x, z: c3.mechPos.z });
        c3.towReverseTimer = 0;
        c3.towState = 'carrying';
      }
    } else if (c3.towState === 'carrying') {
      const dMech = Math.hypot(c3.mechPos.x - tr.grp.position.x, c3.mechPos.z - tr.grp.position.z);
      if (mechDistEl) mechDistEl.textContent = c3.towCrashTimer > 0
        ? '💥 Mechanic bumped an obstacle! Reversing...'
        : ('🚛 Carrying your car on Paris roads to Mechanic... (' + Math.round(dMech) + 'm)');
      if (dMech > 4.2) {
        driveTowTruckSmart(tr, c3.mechPos.x, c3.mechPos.z, 0.46);
        // Keep the crashed car riding securely on top of the flatbed!
        const yaw = tr.grp.rotation.y;
        c3.heading = yaw;
        c3.px = tr.grp.position.x + Math.sin(yaw) * 1.65;
        c3.pz = tr.grp.position.z + Math.cos(yaw) * 1.65;
        c3.towCarLiftY = 0.94;
      } else {
        c3.px = c3.mechPos.x;
        c3.pz = c3.mechPos.z;
        c3.heading = 0;
        c3.towState = 'unloading';
        c3.towTimer = 50;
      }
    } else if (c3.towState === 'unloading') {
      if (mechDistEl) mechDistEl.textContent = '🔧 Unloading at Paris Mechanic Bay...';
      c3.towTimer--;
      const p = Math.max(0, c3.towTimer / 50);
      c3.towCarLiftY = p * 0.94;
      if (c3.towTimer <= 0) {
        clearTowTruck();
        startMechanicFix();
      }
    }
  } else if (c3.mechFixing > 0) {
    c3.mechFixing--;
    c3.kmh = 0;
    c3.carHealth = Math.min(100, c3.carHealth + 1.25);
    if (c3.frame % 5 === 0) {
      const sp = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.12, 0.12), new THREE.MeshBasicMaterial({ color: '#34d399', transparent: true, opacity: 0.95 }));
      sp.position.set(c3.px + (Math.random() - 0.5) * 2.0, 0.6 + Math.random() * 0.8, c3.pz + (Math.random() - 0.5) * 3.0);
      c3.scene.add(sp);
      c3.smoke.push({ mesh: sp, life: 18, vy: 0.06 });
    }
    if (mechHudEl) mechHudEl.classList.remove('hidden');
    if (mechDistEl) mechDistEl.textContent = '🔧 Mechanic fixing car... ' + Math.round(c3.carHealth) + '%';
    if (mechFixBtn) mechFixBtn.classList.add('hidden');
    updateCarHealthHUD();
    if (c3.mechFixing <= 0) {
      repairPlayerCar();
      if (typeof addFH6Skill === 'function') addFH6Skill('CAR FIXED!', 100);
    }
  } else if (c3.carHealth < 100) {
    const repCost = getMechanicRepairCost();
    if (mechHudEl) mechHudEl.classList.remove('hidden');
    if (distToMech < 7.5 && !c3.carBroken) {
      if (mechDistEl) mechDistEl.textContent = '🔧 AT PARIS MECHANIC BAY! (Repair: $' + repCost + ')';
      if (mechFixBtn) {
        mechFixBtn.textContent = carCoins >= repCost
          ? ('🔧 Pay & Fix Car ($' + repCost + ')')
          : ('🔒 Need $' + repCost + ' — Work a Job (J)');
        mechFixBtn.classList.remove('hidden');
      }
    } else if (c3.carBroken) {
      if (mechDistEl) mechDistEl.textContent = carCoins >= repCost
        ? ('📞 Car Broken! Press B to Pay Mechanic ($' + repCost + ')')
        : ('💼 Need $' + repCost + ' for Mechanic (Have $' + carCoins + ') — Work a Job (J)!');
      if (mechFixBtn) mechFixBtn.classList.add('hidden');
    } else {
      if (mechDistEl) mechDistEl.textContent = '🔧 Paris Mechanic: ' + Math.round(distToMech) + 'm (Fix: $' + repCost + ')';
      if (mechFixBtn) mechFixBtn.classList.add('hidden');
    }
  } else {
    if (mechHudEl) mechHudEl.classList.add('hidden');
  }
  const ps5 = (typeof c3PS5Live !== 'undefined') ? c3PS5Live : { gas: 0, brake: 0, steer: 0, handbrake: false };
  // Strict 1-to-1 inputs: ONLY read our exact custom keyboard keys (plus Arrow keys if unbound) and our PS5 bindings!
  // Never read miniKeys.up/down/left/right/jump here so old gamepad handlers can NEVER trigger a 2nd action on any button!
  const arrowFree = (code) => !Object.values(c3Controls).includes(code);
  const kbGas = !!(isCustomKeyHeld('gas') || (arrowFree('ArrowUp') && c3HeldKeys['ArrowUp']));
  const kbBrake = !!(isCustomKeyHeld('brake') || (arrowFree('ArrowDown') && c3HeldKeys['ArrowDown']));
  const kbLeft = !!(isCustomKeyHeld('left') || (arrowFree('ArrowLeft') && c3HeldKeys['ArrowLeft']));
  const kbRight = !!(isCustomKeyHeld('right') || (arrowFree('ArrowRight') && c3HeldKeys['ArrowRight']));
  const kbHandbrake = !!isCustomKeyHeld('handbrake');
  const useTouchJoy = !ps5.connected;
  const rawGasInput = (kbGas || ps5.gas > 0.15 || (useTouchJoy && miniKeys.joyY < -0.22));
  if (rawGasInput && c3.engineOn === false && !c3.carBroken && !(c3._engHintCD > 0)) {
    c3._engHintCD = 100;
    if (typeof addFH6Skill === 'function') addFH6Skill('🔑 ENGINE OFF — PRESS ' + formatKeyCode(c3Controls.engine || 'KeyI') + ' TO START', 0);
  }
  if (c3._engHintCD > 0) c3._engHintCD--;
  const gas = (c3.engineOn !== false && !c3.carBroken && c3.mechFixing <= 0 && c3.towState === 'idle' && !c3.jobWorking) && rawGasInput;
  const brake = (c3.towState === 'idle') && (kbBrake || ps5.brake > 0.15 || (useTouchJoy && miniKeys.joyY > 0.22));
  const handbrake = kbHandbrake || ps5.handbrake;
  const keySteer = (kbLeft ? 1 : 0) - (kbRight ? 1 : 0);
  const rawSteerInput = keySteer !== 0 ? keySteer : (Math.abs(ps5.steer) > 0.05 ? -ps5.steer : (useTouchJoy ? -(miniKeys.joyX || 0) : 0));
  const steerInput = (c3.engineOn === false) ? 0 : rawSteerInput;

  const maxGears = spec.gears || 6;
  if (c3.gear > maxGears) {
    c3.gear = maxGears;
    const grEl = document.getElementById('car3DGearVal');
    if (grEl) grEl.textContent = String(c3.gear);
  }
  const gearTops = maxGears === 5
    ? [82, 138, 198, 262, spec.maxKmh]
    : [55, 105, 155, 210, 265, spec.maxKmh];
  if (gas) {
    if (c3.gear === -1) {
      c3.kmh = Math.max(-65, c3.kmh - 1.4);
    } else if (c3.gear >= 1) {
      const dmgSpeedMult = c3.carBroken ? 0.14 : (c3.carHealth < 40 ? 0.65 : (c3.carHealth < 70 ? 0.85 : 1.0));
      const gCap = Math.max(c3.carBroken ? 32 : 0, gearTops[Math.min(gearTops.length - 1, c3.gear - 1)] * dmgSpeedMult);
      const finalCap = c3.carBroken ? 32 : gCap;
      if (c3.kmh < finalCap) {
        const acc = (c3.carBroken ? 0.28 : Math.max(0.45, spec.accel - (c3.kmh / (spec.maxKmh + 40))));
        c3.kmh = Math.min(finalCap, c3.kmh + acc);
      } else {
        c3.kmh *= 0.992;
      }
    } else {
      c3.kmh *= 0.992;
    }
  } else if (brake) {
    // Brake ONLY — smoothly slows to a complete stop at 0 km/h (never reverses; use Reverse gear R + Gas to reverse!)
    if (c3.kmh > 0) c3.kmh = Math.max(0, c3.kmh - 3.2);
    else if (c3.kmh < 0) c3.kmh = Math.min(0, c3.kmh + 3.2);
  } else {
    // Smooth natural coasting & engine braking when off the gas
    c3.kmh *= 0.985;
    if (c3.kmh > 0) c3.kmh = Math.max(0, c3.kmh - 0.25);
    else if (c3.kmh < 0) c3.kmh = Math.min(0, c3.kmh + 0.25);
    if (Math.abs(c3.kmh) < 0.4) c3.kmh = 0;
  }
  if (handbrake) {
    if (c3.kmh > 0) c3.kmh = Math.max(0, c3.kmh - 4.5);
    else if (c3.kmh < 0) c3.kmh = Math.min(0, c3.kmh + 4.5);
  }

  const absKmh = Math.abs(c3.kmh);
  const dirSign = c3.kmh >= 0 ? 1 : -1;
  // Real-life speed-sensitive grip steering (zero sideways drift!)
  const lowRamp = Math.min(1, absKmh / 24);
  const highDamp = Math.max(0.42, 1 - (absKmh / 420));
  const turnRate = (c3.engineOn === false || absKmh < 1.5) ? 0 : (0.044 * lowRamp * highDamp);
  if (c3.engineOn !== false) {
    c3.steerAng += (steerInput - c3.steerAng) * (absKmh > 120 ? 0.16 : 0.22);
  }
  const prevHeading = c3.heading;
  c3.heading += c3.steerAng * turnRate * dirSign;
  if (absKmh > 40 && Math.abs(c3.steerAng) > 0.15) {
    c3.kmh *= (1 - Math.abs(c3.steerAng) * 0.0028);
  }

  const isDrifting = false;
  c3.driftSlip = 0;

  const worldStep = (c3.kmh / 3.6) * (1 / 60) * 0.36;
  const prevX = c3.px, prevZ = c3.pz;
  const targetX = Math.max(-154, Math.min(180, prevX - Math.sin(c3.heading) * worldStep));
  const targetZ = Math.max(-180, Math.min(180, prevZ - Math.cos(c3.heading) * worldStep));
  // 100% Exact 2D OBB-vs-AABB Separating Axis Theorem (SAT) collision test!
  // Zero gaps — even thin trees, streetlamps, signs & building corners can NEVER enter the car!
  const carHitsSolid = (cx, cz, hdg) => {
    const sH = Math.sin(hdg), cH = Math.cos(hdg);
    const hw = 1.12, hl = 2.36; // full supercar half-width & half-length with bumper clearance
    // World-space AABB extent of the rotated car (for X & Z axes)
    const carExtX = Math.abs(cH) * hw + Math.abs(sH) * hl;
    const carExtZ = Math.abs(sH) * hw + Math.abs(cH) * hl;
    // Car local axes: right = (cH, -sH), forward = (-sH, -cH)
    for (let ci = 0; ci < c3.colliders.length; ci++) {
      const b = c3.colliders[ci];
      const bx = (b.minX + b.maxX) * 0.5, bz = (b.minZ + b.maxZ) * 0.5;
      const bhw = (b.maxX - b.minX) * 0.5, bhl = (b.maxZ - b.minZ) * 0.5;
      const dx = cx - bx, dz = cz - bz;
      // Axis 1 & 2: World X and World Z
      if (Math.abs(dx) >= carExtX + bhw) continue;
      if (Math.abs(dz) >= carExtZ + bhl) continue;
      // Axis 3: Car Right Axis (cH, -sH)
      const projRight = Math.abs(dx * cH - dz * sH);
      const boxProjRight = Math.abs(cH) * bhw + Math.abs(sH) * bhl;
      if (projRight >= hw + boxProjRight) continue;
      // Axis 4: Car Forward Axis (-sH, -cH)
      const projFwd = Math.abs(-dx * sH - dz * cH);
      const boxProjFwd = Math.abs(sH) * bhw + Math.abs(cH) * bhl;
      if (projFwd >= hl + boxProjFwd) continue;
      return true;
    }
    return false;
  };
  const impactSpeed = Math.abs(c3.kmh);
  const testYaw = c3.heading + c3.driftSlip;
  if (c3.towState !== 'idle') {
    // Tow truck is carrying the car — skip normal car-wall collision
  } else {
    // Sub-stepped swept movement (max 0.22m per sub-step) so high speed NEVER tunnels through thin poles or walls!
    const totalMove = Math.hypot(targetX - prevX, targetZ - prevZ);
    const steps = Math.max(1, Math.ceil(totalMove / 0.22));
    const stepDX = (targetX - prevX) / steps;
    const stepDZ = (targetZ - prevZ) / steps;
    let curX = prevX, curZ = prevZ;
    let crashedHeadOn = false;
    let scrapedWall = false;
    for (let st = 0; st < steps; st++) {
      const nx = curX + stepDX, nz = curZ + stepDZ;
      if (!carHitsSolid(nx, nz, testYaw)) {
        curX = nx; curZ = nz;
      } else if (!carHitsSolid(nx, curZ, testYaw)) {
        curX = nx; scrapedWall = true;
      } else if (!carHitsSolid(curX, nz, testYaw)) {
        curZ = nz; scrapedWall = true;
      } else {
        crashedHeadOn = true;
        break;
      }
    }
    // Also prevent rotating the car's corners into a wall while stopped/turning against it
    if (carHitsSolid(curX, curZ, testYaw)) {
      c3.heading = prevHeading;
      c3.driftSlip = 0;
    }
    c3.px = curX;
    c3.pz = curZ;
    if (crashedHeadOn) {
      applyCarCrash(impactSpeed);
      c3.kmh = c3.carBroken ? 0 : c3.kmh * -0.15;
    } else if (scrapedWall) {
      if (impactSpeed > 40) applyCarCrash(impactSpeed * 0.55);
      c3.kmh *= 0.80;
    }
  }
  // Real-life Paris traffic light cycle (Green -> Amber -> Red)
  if (c3.trafficLights.length && c3.frame % 15 === 0) {
    const phase = Math.floor(c3.frame / 180) % 4;
    c3.trafficLights.forEach(tl => {
      const isGreen = tl.nsAxis ? phase === 0 : phase === 2;
      const isAmber = tl.nsAxis ? phase === 1 : phase === 3;
      tl.grnM.color.set(isGreen ? '#22c55e' : '#052e16');
      tl.ambM.color.set(isAmber ? '#f59e0b' : '#451a03');
      tl.redM.color.set(!isGreen && !isAmber ? '#ef4444' : '#450a0a');
    });
  }
  // Manual turn signal blinkers: F = Right, G = Left (auto-cancels after turning, like a real car!)
  if (c3.blinkSignal !== 0) {
    const turnedDelta = Math.abs(c3.heading - c3.blinkStartHeading);
    if (turnedDelta >= 1.42) c3.blinkTurned = true;
    if ((c3.blinkTurned && Math.abs(c3.steerAng) < 0.12) || turnedDelta >= 1.62) {
      c3.blinkSignal = 0;
      c3.blinkTurned = false;
    }
  }
  const blinkOn = (Math.floor(c3.frame / 16) % 2) === 0;
  const leftActive = c3.blinkSignal === -1 && blinkOn;
  const rightActive = c3.blinkSignal === 1 && blinkOn;
  if (c3.blinkerL) c3.blinkerL.color.set(leftActive ? '#facc15' : '#856404');
  if (c3.blinkerR) c3.blinkerR.color.set(rightActive ? '#facc15' : '#856404');
  const blHud = document.getElementById('car3DBlinkLeftHud');
  const brHud = document.getElementById('car3DBlinkRightHud');
  if (blHud) blHud.className = leftActive ? 'text-[10px] font-black text-emerald-400' : 'text-[10px] font-black text-slate-600';
  if (brHud) brHud.className = rightActive ? 'text-[10px] font-black text-emerald-400' : 'text-[10px] font-black text-slate-600';

  c3.dist += Math.abs(worldStep);
  carGame.dist = c3.dist;
  if (Math.floor(c3.dist) > carBestDist) carBestDist = Math.floor(c3.dist);

  if (isDrifting && c3.frame % 10 === 0) addFH6Skill('PARIS DRIFT', 120);
  else if (c3.kmh > 220 && c3.frame % 25 === 0) addFH6Skill('HIGH SPEED', 150);
  if (c3.skillTimer > 0) {
    c3.skillTimer--;
    if (c3.skillTimer === 0) { c3.skillScore = 0; c3.skillMult = 1; }
  }

  if (c3.gear === -1) {
    c3.rpm = Math.round(1400 + (absKmh / 65) * 5200);
  } else if (c3.gear === 0) {
    const targetNeutralRpm = gas ? 6800 : 900;
    c3.rpm = Math.round(c3.rpm + (targetNeutralRpm - c3.rpm) * 0.14);
  } else {
    const gIdx = Math.max(0, Math.min(5, c3.gear - 1));
    const gCap = gearTops[gIdx];
    const gMin = gIdx === 0 ? 0 : gearTops[gIdx - 1] * 0.62;
    const prog = Math.max(0, Math.min(1.08, (Math.max(0, c3.kmh) - gMin) / Math.max(20, gCap - gMin)));
    c3.rpm = Math.round(1600 + prog * 6400);
  }
  if (c3.engineOn === false) {
    c3.rpm = Math.max(0, Math.round(c3.rpm * 0.85));
    updateCarEngineSound(0, 0, false);
  } else {
    updateCarEngineSound(c3.rpm, absKmh, isReal3DCarActive());
  }
  if (c3.headlightMat) {
    c3.headlightMat.color.set(c3.engineOn === false ? '#334155' : '#fef9c3');
  }
  if (Array.isArray(c3.headlightBeams)) {
    const sk = FH6_SKIES[c3.skyIdx % FH6_SKIES.length];
    const isDarkSky = (c3.skyIdx % FH6_SKIES.length) >= 2 || (sk && sk.rain);
    c3.headlightBeams.forEach(b => { b.visible = (c3.engineOn !== false) && isDarkSky; });
  }

  const targetPitch = (gas && c3.kmh > 5 && c3.kmh < spec.maxKmh - 10) ? 0.022 : ((brake && c3.kmh > 8) ? -0.032 : 0);
  c3.pitchAng += (targetPitch - c3.pitchAng) * 0.14;
  const cobbleBounce = absKmh > 10 ? Math.sin(c3.frame * 0.9) * Math.min(0.016, absKmh / 9000) : 0;
  if (c3.playerCar) {
    const dmgFrac = (100 - c3.carHealth) / 100;
    const shakeX = c3.crashShake > 0 ? (Math.random() - 0.5) * c3.crashShake * 0.25 : 0;
    const shakeZ = c3.crashShake > 0 ? (Math.random() - 0.5) * c3.crashShake * 0.25 : 0;
    c3.playerCar.position.set(c3.px + shakeX, cobbleBounce - dmgFrac * 0.05 + (c3.towCarLiftY || 0), c3.pz + shakeZ);
    c3.playerCar.rotation.y = c3.heading + c3.driftSlip;
    c3.playerCar.rotation.x = c3.pitchAng - (c3.carBroken ? 0.045 : dmgFrac * 0.02);
    c3.playerCar.rotation.z = -c3.steerAng * Math.min(0.075, absKmh / 1450) + (c3.carBroken ? 0.085 : dmgFrac * 0.035);
    c3.playerCar.scale.set(1 + dmgFrac * 0.04, 1 - dmgFrac * 0.03, 1 - dmgFrac * 0.08);
  }
  if (c3.sunLight) {
    c3.sunLight.position.set(c3.px + 38, 65, c3.pz - 42);
    c3.sunLight.target.position.set(c3.px, 0, c3.pz);
    c3.sunLight.target.updateMatrixWorld();
  }
  // Persistent tire skid marks on hard braking or drifting
  if ((isDrifting || (brake && c3.kmh > 65)) && c3.frame % 2 === 0) {
    const sH = Math.sin(c3.heading + c3.driftSlip), cH = Math.cos(c3.heading + c3.driftSlip);
    [-0.86, 0.86].forEach(sideOff => {
      const sk = new THREE.Mesh(
        new THREE.PlaneGeometry(0.26, 0.95),
        new THREE.MeshBasicMaterial({ color: '#090d16', transparent: true, opacity: 0.45, depthWrite: false })
      );
      sk.rotation.x = -Math.PI / 2;
      sk.rotation.z = c3.heading + c3.driftSlip;
      sk.position.set(c3.px + sH * 1.35 + cH * sideOff, 0.026, c3.pz + cH * 1.35 - sH * sideOff);
      c3.scene.add(sk);
      c3.skidMarks.push(sk);
      if (c3.skidMarks.length > 140) {
        const oldSk = c3.skidMarks.shift();
        c3.scene.remove(oldSk);
      }
    });
  }
  if (c3.brakeLightMat) c3.brakeLightMat.color.set((brake && c3.kmh > 0) || handbrake ? '#ff2a2a' : '#991b1b');
  if (c3.engineOn !== false) {
    if (c3.steeringWheel) c3.steeringWheel.rotation.z = c3.steerAng * 1.05;
    if (c3.playerCar && typeof isUsingParisPhone === 'function') {
      const drvPhoneOn = !c3.onFoot && isUsingParisPhone();
      if (drvPhoneOn && !c3.playerCar._driverHeldPhone && typeof buildHeld3DIphoneMesh === 'function') {
        const dp = buildHeld3DIphoneMesh();
        dp.scale.set(0.55, 0.55, 0.55);
        dp.position.set(-0.15, 0.90, -0.34);
        dp.rotation.set(-0.22, -0.18, 0);
        c3.playerCar.add(dp);
        c3.playerCar._driverHeldPhone = dp;
      }
      if (c3.playerCar._driverHeldPhone) c3.playerCar._driverHeldPhone.visible = drvPhoneOn;
    }
    c3.wheels.forEach((w, idx) => {
      w.rotation.order = 'YXZ';
      w.rotation.x -= worldStep * 1.4;
      if (idx < 2) w.rotation.y = c3.steerAng * 0.42;
    });
  } else {
    // Engine OFF: steering wheel & front wheels are locked; wheels only roll if still coasting!
    c3.wheels.forEach((w) => {
      if (Math.abs(worldStep) > 0.0005) w.rotation.x -= worldStep * 1.4;
    });
  }

  if (isDrifting && c3.frame % 3 === 0) {
    const sm = new THREE.Mesh(new THREE.SphereGeometry(0.45, 6, 6), new THREE.MeshBasicMaterial({ color: '#e2e8f0', transparent: true, opacity: 0.55 }));
    sm.position.set(c3.px + Math.sin(c3.heading) * 1.8, 0.35, c3.pz + Math.cos(c3.heading) * 1.8);
    c3.scene.add(sm);
    c3.smoke.push({ mesh: sm, life: 22, vy: 0.02 });
  }
  // Damaged / Broken Car Engine Smoke & Fire Embers rising from the hood/engine!
  if ((c3.carBroken || c3.carHealth < 70) && c3.frame % (c3.carBroken ? 4 : 8) === 0) {
    const isFire = c3.carBroken && (c3.frame % 8 === 0);
    const smCol = isFire ? '#f97316' : (c3.carHealth < 40 ? '#18181b' : '#94a3b8');
    const sm = new THREE.Mesh(
      new THREE.SphereGeometry(isFire ? 0.24 : 0.34, 6, 6),
      new THREE.MeshBasicMaterial({ color: smCol, transparent: true, opacity: isFire ? 0.85 : 0.62 })
    );
    const hoodX = c3.px - Math.sin(c3.heading) * 1.4 + (Math.random() - 0.5) * 0.5;
    const hoodZ = c3.pz - Math.cos(c3.heading) * 1.4 + (Math.random() - 0.5) * 0.5;
    sm.position.set(hoodX, 0.85, hoodZ);
    c3.scene.add(sm);
    c3.smoke.push({ mesh: sm, life: isFire ? 16 : 30, vy: isFire ? 0.06 : 0.045 });
  }
  for (let i = c3.smoke.length - 1; i >= 0; i--) {
    const sObj = c3.smoke[i];
    sObj.life--;
    if (sObj.vy) sObj.mesh.position.y += sObj.vy;
    sObj.mesh.scale.multiplyScalar(1.06);
    sObj.mesh.material.opacity *= 0.91;
    if (sObj.life <= 0) { c3.scene.remove(sObj.mesh); c3.smoke.splice(i, 1); }
  }
  // Flying Crash Debris & Sparks physics
  for (let i = c3.debris.length - 1; i >= 0; i--) {
    const d = c3.debris[i];
    d.life--;
    d.mesh.position.x += d.vx;
    d.mesh.position.y += d.vy;
    d.mesh.position.z += d.vz;
    d.vy -= 0.014;
    if (d.mesh.position.y < 0.06) { d.mesh.position.y = 0.06; d.vy *= -0.35; d.vx *= 0.72; d.vz *= 0.72; }
    d.mesh.rotation.x += d.rx;
    d.mesh.rotation.z += d.rz;
    if (d.life < 12) d.mesh.material.opacity *= 0.84;
    if (d.life <= 0) { c3.scene.remove(d.mesh); c3.debris.splice(i, 1); }
  }

  c3.traffic.forEach(t => {
    t.angle = (t.angle + t.speed) % (Math.PI * 2);
    const side = Math.floor((t.angle / (Math.PI * 2)) * 4);
    const frac = ((t.angle / (Math.PI * 2)) * 4) - side;
    const R = 110;
    let tx = 0, tz = 0, tyaw = 0;
    if (side === 0) { tx = -R + frac * 2 * R; tz = -R; tyaw = -Math.PI / 2; }
    else if (side === 1) { tx = R; tz = -R + frac * 2 * R; tyaw = Math.PI; }
    else if (side === 2) { tx = R - frac * 2 * R; tz = R; tyaw = Math.PI / 2; }
    else { tx = -R; tz = R - frac * 2 * R; tyaw = 0; }
    t.mesh.position.set(tx, 0, tz);
    t.mesh.rotation.y = tyaw;
    const dCar = Math.hypot(c3.px - tx, c3.pz - tz);
    if (dCar < 3.6 && c3.towState === 'idle') {
      // Solid push-out so player car can NEVER drive inside traffic cars!
      const nx = dCar > 0.01 ? (c3.px - tx) / dCar : 1;
      const nz = dCar > 0.01 ? (c3.pz - tz) / dCar : 0;
      c3.px = tx + nx * 3.65;
      c3.pz = tz + nz * 3.65;
      applyCarCrash(Math.max(35, Math.abs(c3.kmh)));
      c3.kmh = c3.carBroken ? 0 : c3.kmh * -0.25;
    } else if (dCar < 6.0 && absKmh > 120 && c3.frame % 20 === 0) {
      addFH6Skill('NEAR MISS', 250);
    }
  });

  c3.coins.forEach(co => {
    if (co.respawn > 0) { co.respawn--; if (co.respawn === 0) co.mesh.visible = true; return; }
    co.mesh.rotation.y += 0.06;
    if (Math.hypot(c3.px - co.x, c3.pz - co.z) < 2.6) {
      co.mesh.visible = false;
      co.respawn = 360;
      carCoins += 15;
      addFH6Skill('COIN PICKUP', 100);
      if (typeof playSFX === 'function') playSFX('eat');
      updateMiniGameHUD();
    }
  });

  const targetFov = 60;
  c3.camera.fov += (targetFov - c3.camera.fov) * 0.1;
  c3.camera.updateProjectionMatrix();
  const carYaw = c3.heading + c3.driftSlip;
  const sinH = Math.sin(carYaw), cosH = Math.cos(carYaw);
  if (Array.isArray(c3.exteriorGlass)) {
    c3.exteriorGlass.forEach(m => { m.visible = (c3.camMode !== 2); });
  }
  if (c3.windshieldMat) {
    c3.windshieldMat.opacity = (c3.camMode === 2) ? 0.16 : 0.34;
  }
  if (c3.driverAvatar) {
    c3.driverAvatar.visible = (!c3.onFoot && c3.camMode !== 2);
  }
  if (!c3.flightActive && !c3.inPlaneCabin) {
  if (c3.camMode === 1) {
    // Cam: Hood — low aerodynamic hood view over the front emblem & racing stripe
    c3.camera.position.set(c3.px - sinH * 0.65, 1.24 + cobbleBounce, c3.pz - cosH * 0.65);
    c3.camera.lookAt(c3.px - sinH * 32, 0.96, c3.pz - cosH * 32);
  } else if (c3.camMode === 2) {
    // Cam: Cockpit — clear Forza driver-eye view above the steering wheel, looking right through the windshield onto the Paris road!
    const seatLocalX = -0.32, seatLocalZ = 0.14;
    const wx = c3.px + seatLocalX * cosH + seatLocalZ * sinH;
    const wz = c3.pz - seatLocalX * sinH + seatLocalZ * cosH;
    const lookYaw = carYaw + c3.steerAng * 0.14;
    c3.camera.position.set(wx, 1.14 + cobbleBounce, wz);
    c3.camera.lookAt(wx - Math.sin(lookYaw) * 32, 1.06, wz - Math.cos(lookYaw) * 32);
  } else {
    // Fixed-distance rigid chase camera: car stays at the EXACT same distance whether fast or slow!
    const camDist = 7.0;
    const desiredX = c3.px + sinH * camDist;
    const desiredY = 3.0;
    const desiredZ = c3.pz + cosH * camDist;
    c3.camX = desiredX;
    c3.camY = desiredY;
    c3.camZ = desiredZ;
    c3.camera.position.set(c3.camX, c3.camY, c3.camZ);
    c3.camera.lookAt(c3.px - sinH * 12, 1.12, c3.pz - cosH * 12);
  }
  }

  // Record Forza Rewind ring buffer every 4 frames (~4 seconds of history)
  if (c3.frame % 4 === 0) {
    c3.rewindBuf.push({ px: c3.px, pz: c3.pz, heading: c3.heading, kmh: c3.kmh });
    if (c3.rewindBuf.length > 55) c3.rewindBuf.shift();
  }
  // Animate 3D Paris Rain streaks around the player car
  if (c3.rainGroup && c3.rainGroup.visible) {
    c3.rainGroup.position.set(c3.px, 0, c3.pz);
    c3.rainGroup.children.forEach(drop => {
      drop.position.y -= 0.72;
      if (drop.position.y < 0) drop.position.y = 18;
    });
  }
  // Check Forza Horizon Speed Trap Camera Gates
  c3.speedTraps.forEach(tr => {
    if (tr.cooldown > 0) { tr.cooldown--; return; }
    if (Math.hypot(c3.px - tr.x, c3.pz - tr.z) < 6.8 && absKmh > 40) {
      tr.cooldown = 180;
      const spd = Math.round(absKmh);
      if (spd > tr.best) tr.best = spd;
      const stars = spd >= 240 ? '3 STARS' : spd >= 170 ? '2 STARS' : '1 STAR';
      c3.trapTitle = tr.name;
      c3.trapSub = `${spd} KM/H • ${stars}`;
      c3.trapBannerTimer = 140;
      carCoins += spd >= 240 ? 100 : 40;
      if (typeof playSFX === 'function') playSFX('powerup');
      updateMiniGameHUD();
    }
  });
  if (c3.trapBannerTimer > 0) c3.trapBannerTimer--;

  if (c3.frame % 3 === 0) {
    if (typeof stepDoctorAmbulance === 'function') stepDoctorAmbulance();
    const spEl = document.getElementById('car3DSpeedVal');
    const grEl = document.getElementById('car3DGearVal');
    const tachEl = document.getElementById('car3DTachArc');
    const absEl = document.getElementById('car3DAbsBadge');
    const tcrEl = document.getElementById('car3DTcrBadge');
    const skBan = document.getElementById('car3DSkillBanner');
    const skLbl = document.getElementById('car3DSkillLabel');
    const skPts = document.getElementById('car3DSkillPoints');
    if (spEl) spEl.textContent = String(Math.round(absKmh));
    if (grEl) grEl.textContent = c3.gear === -1 ? 'R' : String(c3.gear || 1);
    if (tachEl) {
      const pct = Math.max(0.08, Math.min(1, c3.rpm / 8200));
      tachEl.setAttribute('stroke-dasharray', `${Math.round(pct * 235)} 315`);
      tachEl.setAttribute('stroke', pct > 0.86 ? '#ef4444' : pct > 0.68 ? '#f59e0b' : '#f8fafc');
    }
    if (absEl) absEl.className = (brake && c3.kmh > 15) ? 'text-[8px] font-black px-1 rounded bg-amber-400 text-slate-950' : 'text-[8px] font-black px-1 rounded bg-white/10 text-slate-500';
    if (tcrEl) tcrEl.className = isDrifting ? 'text-[8px] font-black px-1 rounded bg-orange-500 text-white' : 'text-[8px] font-black px-1 rounded bg-white/10 text-slate-500';
    if (skBan) {
      if (c3.trapBannerTimer > 0) {
        skBan.classList.remove('hidden');
        if (skLbl) skLbl.textContent = c3.trapTitle;
        if (skPts) skPts.textContent = c3.trapSub;
      } else {
        skBan.classList.add('hidden');
      }
    }
    drawFH6Minimap();
    if (c3.frame % 12 === 0) updateMiniGameHUD();
  }

  c3.renderer.render(c3.scene, c3.camera);
}

// ============================================================================
// 📱 PARIS IN-GAME SMARTPHONE (CALL DOCTOR AMBULANCE, MECHANIC TOW TRUCK & JOBS!)
// 100% Pure JavaScript — press P or click 📱 Phone!
// ============================================================================
c3.driverHealth = 100;
c3.docState = 'idle'; // 'idle' | 'approaching' | 'healing' | 'leaving'
c3.docAmbulance = null;
c3.docWaypoints = [];
c3.docTimer = 0;
c3.phoneOpen = false;
const IPHONE_PRICE = 0;
const SIM_CARD_PRICE = 0;
const FLIGHT_TICKET_PRICE = 0;
const SIM_COUNTRIES = [
  { code: 'FR', flightNo: 'AF 101', flag: '🇫🇷', name: 'France',       city: 'Paris',       label: '🇫🇷 France (+33 6)',           carrier: 'PARIS 5G',    skyBg: '#60a5fa', fogCol: '#dbeafe', sunCol: '#fffbeb', gen: () => { const p = () => String(Math.floor(10 + Math.random()*89)); return '+33 6 ' + p() + ' ' + p() + ' ' + p() + ' ' + p(); } },
  { code: 'SA', flightNo: 'SV 402', flag: '🇸🇦', name: 'Saudi Arabia', city: 'Riyadh',      label: '🇸🇦 Saudi Arabia (+966 / 05)', carrier: 'STC 5G',      skyBg: '#f59e0b', fogCol: '#fde68a', sunCol: '#fef3c7', gen: () => { const d = (n) => Array.from({length: n}, () => Math.floor(Math.random()*10)).join(''); const mid = '5' + Math.floor(Math.random()*10); const p1 = d(3), p2 = d(4); return '+966 ' + mid + ' ' + p1 + ' ' + p2 + ' (0' + mid + p1 + p2 + ')'; } },
  { code: 'AE', flightNo: 'EK 204', flag: '🇦🇪', name: 'UAE',          city: 'Dubai',       label: '🇦🇪 UAE (+971 / 05)',          carrier: 'ETISALAT 5G', skyBg: '#38bdf8', fogCol: '#fef08a', sunCol: '#fffbeb', gen: () => { const d = (n) => Array.from({length: n}, () => Math.floor(Math.random()*10)).join(''); const mid = '5' + Math.floor(Math.random()*10); return '+971 ' + mid + ' ' + d(3) + ' ' + d(4); } },
  { code: 'KW', flightNo: 'KU 118', flag: '🇰🇼', name: 'Kuwait',       city: 'Kuwait City', label: '🇰🇼 Kuwait (+965)',            carrier: 'ZAIN 5G',     skyBg: '#fbbf24', fogCol: '#fed7aa', sunCol: '#fffbeb', gen: () => { const d = (n) => Array.from({length: n}, () => Math.floor(Math.random()*10)).join(''); return '+965 5' + d(3) + ' ' + d(4); } },
  { code: 'QA', flightNo: 'QR 309', flag: '🇶🇦', name: 'Qatar',        city: 'Doha',        label: '🇶🇦 Qatar (+974)',             carrier: 'OOREDOO 5G',  skyBg: '#fb923c', fogCol: '#fde68a', sunCol: '#fef3c7', gen: () => { const d = (n) => Array.from({length: n}, () => Math.floor(Math.random()*10)).join(''); return '+974 5' + d(3) + ' ' + d(4); } },
  { code: 'EG', flightNo: 'MS 776', flag: '🇪🇬', name: 'Egypt',        city: 'Cairo',       label: '🇪🇬 Egypt (+20 / 010)',        carrier: 'EGYPT 5G',    skyBg: '#f97316', fogCol: '#fed7aa', sunCol: '#fef9c3', gen: () => { const d = (n) => Array.from({length: n}, () => Math.floor(Math.random()*10)).join(''); return '+20 10 ' + d(4) + ' ' + d(4); } },
  { code: 'US', flightNo: 'AA 512', flag: '🇺🇸', name: 'USA',          city: 'New York',    label: '🇺🇸 USA (+1)',                 carrier: 'USA 5G',      skyBg: '#3b82f6', fogCol: '#bfdbfe', sunCol: '#ffffff', gen: () => { const d = (n) => Array.from({length: n}, () => Math.floor(Math.random()*10)).join(''); return '+1 (' + (200 + Math.floor(Math.random()*799)) + ') ' + d(3) + '-' + d(4); } },
  { code: 'GB', flightNo: 'BA 808', flag: '🇬🇧', name: 'UK',           city: 'London',      label: '🇬🇧 UK (+44 7)',               carrier: 'UK 5G',       skyBg: '#64748b', fogCol: '#cbd5e1', sunCol: '#f1f5f9', gen: () => { const d = (n) => Array.from({length: n}, () => Math.floor(Math.random()*10)).join(''); return '+44 7' + d(3) + ' ' + d(6); } },
  { code: 'AU', flightNo: 'QF 108', flag: '🇦🇺', name: 'Australia',    city: 'Sydney',      label: '🇦🇺 Australia (+61 / 04)',     carrier: 'TELSTRA 5G',  skyBg: '#0ea5e9', fogCol: '#bae6fd', sunCol: '#fffbeb', gen: () => { const d = (n) => Array.from({length: n}, () => Math.floor(Math.random()*10)).join(''); return '+61 4' + d(2) + ' ' + d(3) + ' ' + d(3) + ' (04' + d(8) + ')'; } }
];
let currentCountry = localStorage.getItem('parisCurrentCountry_v1') || 'FR';
let carParkedCountry = currentCountry;
let parisHasIphone = true;
let parisOwnedSims = {};
try {
  const rawSims = JSON.parse(localStorage.getItem('parisOwnedSims_v1') || '{}');
  if (rawSims && typeof rawSims === 'object') parisOwnedSims = rawSims;
} catch (e) {}
// Migrate any legacy single SIM into parisOwnedSims cleanly
if (localStorage.getItem('parisHasSim_v1') === '1' && Object.keys(parisOwnedSims).length === 0) {
  const legC = localStorage.getItem('parisSimCountry_v1') || 'FR';
  const legN = localStorage.getItem('parisSimNumber_v1') || '';
  if (legN) parisOwnedSims[legC] = legN;
}
let parisActiveSimCountry = localStorage.getItem('parisActiveSimCountry_v1') || Object.keys(parisOwnedSims)[0] || '';

const COUNTRY_CARRIERS = {
  SA: [
    { id: 'SA_STC',     name: 'stc 5G',               color: '#7c3aed', price: 50, hint: '050 / 055', gen: () => { const d = (n) => Array.from({length:n},()=>Math.floor(Math.random()*10)).join(''); const p = Math.random()<0.5?'50':'55'; const a=d(3), b=d(4); return '+966 ' + p + ' ' + a + ' ' + b + ' (0' + p + a + b + ')'; } },
    { id: 'SA_ZAIN',    name: 'Zain 5G',              color: '#10b981', price: 45, hint: '058 / 059', gen: () => { const d = (n) => Array.from({length:n},()=>Math.floor(Math.random()*10)).join(''); const p = Math.random()<0.5?'58':'59'; const a=d(3), b=d(4); return '+966 ' + p + ' ' + a + ' ' + b + ' (0' + p + a + b + ')'; } },
    { id: 'SA_MOBILY',  name: 'Mobily 5G',            color: '#0284c7', price: 45, hint: '054 / 056', gen: () => { const d = (n) => Array.from({length:n},()=>Math.floor(Math.random()*10)).join(''); const p = Math.random()<0.5?'54':'56'; const a=d(3), b=d(4); return '+966 ' + p + ' ' + a + ' ' + b + ' (0' + p + a + b + ')'; } },
    { id: 'SA_JAWWY',   name: 'Jawwy 5G',             color: '#ec4899', price: 40, hint: '055',       gen: () => { const d = (n) => Array.from({length:n},()=>Math.floor(Math.random()*10)).join(''); const a=d(3), b=d(4); return '+966 55 ' + a + ' ' + b + ' (055' + a + b + ')'; } },
    { id: 'SA_YAQOOT',  name: 'Yaqoot 5G',            color: '#059669', price: 40, hint: '059',       gen: () => { const d = (n) => Array.from({length:n},()=>Math.floor(Math.random()*10)).join(''); const a=d(3), b=d(4); return '+966 59 ' + a + ' ' + b + ' (059' + a + b + ')'; } },
    { id: 'SA_SALAM',   name: 'Salam Mobile 5G',      color: '#f97316', price: 40, hint: '051',       gen: () => { const d = (n) => Array.from({length:n},()=>Math.floor(Math.random()*10)).join(''); const a=d(3), b=d(4); return '+966 51 ' + a + ' ' + b + ' (051' + a + b + ')'; } },
    { id: 'SA_VIRGIN',  name: 'Virgin Mobile KSA',    color: '#dc2626', price: 35, hint: '057',       gen: () => { const d = (n) => Array.from({length:n},()=>Math.floor(Math.random()*10)).join(''); const a=d(3), b=d(4); return '+966 57 ' + a + ' ' + b + ' (057' + a + b + ')'; } },
    { id: 'SA_LEBARA',  name: 'Lebara KSA',           color: '#06b6d4', price: 35, hint: '057',       gen: () => { const d = (n) => Array.from({length:n},()=>Math.floor(Math.random()*10)).join(''); const a=d(3), b=d(4); return '+966 57 ' + a + ' ' + b + ' (057' + a + b + ')'; } },
    { id: 'SA_REDBULL', name: 'Red Bull Mobile KSA',  color: '#1e3a8a', price: 40, hint: '057',       gen: () => { const d = (n) => Array.from({length:n},()=>Math.floor(Math.random()*10)).join(''); const a=d(3), b=d(4); return '+966 57 ' + a + ' ' + b + ' (057' + a + b + ')'; } }
  ],
  FR: [
    { id: 'FR_ORANGE',   name: 'Orange 5G',           color: '#f97316', price: 50, hint: '+33 6', gen: () => { const p = () => String(Math.floor(10+Math.random()*89)); return '+33 6 ' + p() + ' ' + p() + ' ' + p() + ' ' + p(); } },
    { id: 'FR_SFR',      name: 'SFR 5G',              color: '#dc2626', price: 45, hint: '+33 6', gen: () => { const p = () => String(Math.floor(10+Math.random()*89)); return '+33 6 ' + p() + ' ' + p() + ' ' + p() + ' ' + p(); } },
    { id: 'FR_BOUYGUES', name: 'Bouygues Telecom 5G', color: '#0284c7', price: 45, hint: '+33 6', gen: () => { const p = () => String(Math.floor(10+Math.random()*89)); return '+33 6 ' + p() + ' ' + p() + ' ' + p() + ' ' + p(); } },
    { id: 'FR_FREE',     name: 'Free Mobile 5G',      color: '#e11d48', price: 40, hint: '+33 7', gen: () => { const p = () => String(Math.floor(10+Math.random()*89)); return '+33 7 ' + p() + ' ' + p() + ' ' + p() + ' ' + p(); } },
    { id: 'FR_LYCA',     name: 'Lyca Mobile FR',      color: '#06b6d4', price: 35, hint: '+33 7', gen: () => { const p = () => String(Math.floor(10+Math.random()*89)); return '+33 7 ' + p() + ' ' + p() + ' ' + p() + ' ' + p(); } }
  ],
  AE: [
    { id: 'AE_ETIS',   name: 'e& Etisalat 5G',        color: '#16a34a', price: 50, hint: '050', gen: () => { const d = (n) => Array.from({length:n},()=>Math.floor(Math.random()*10)).join(''); return '+971 50 ' + d(3) + ' ' + d(4); } },
    { id: 'AE_DU',     name: 'du 5G',                 color: '#0284c7', price: 45, hint: '055', gen: () => { const d = (n) => Array.from({length:n},()=>Math.floor(Math.random()*10)).join(''); return '+971 55 ' + d(3) + ' ' + d(4); } },
    { id: 'AE_VIRGIN', name: 'Virgin Mobile UAE',     color: '#dc2626', price: 45, hint: '058', gen: () => { const d = (n) => Array.from({length:n},()=>Math.floor(Math.random()*10)).join(''); return '+971 58 ' + d(3) + ' ' + d(4); } },
    { id: 'AE_SWYP',   name: 'Swyp 5G',               color: '#7c3aed', price: 40, hint: '056', gen: () => { const d = (n) => Array.from({length:n},()=>Math.floor(Math.random()*10)).join(''); return '+971 56 ' + d(3) + ' ' + d(4); } }
  ],
  KW: [
    { id: 'KW_ZAIN',   name: 'Zain KW 5G',            color: '#10b981', price: 50, hint: '+965 9', gen: () => { const d = (n) => Array.from({length:n},()=>Math.floor(Math.random()*10)).join(''); return '+965 9' + d(3) + ' ' + d(4); } },
    { id: 'KW_STC',    name: 'stc KW 5G',             color: '#7c3aed', price: 45, hint: '+965 5', gen: () => { const d = (n) => Array.from({length:n},()=>Math.floor(Math.random()*10)).join(''); return '+965 5' + d(3) + ' ' + d(4); } },
    { id: 'KW_OOR',    name: 'Ooredoo KW 5G',         color: '#dc2626', price: 45, hint: '+965 6', gen: () => { const d = (n) => Array.from({length:n},()=>Math.floor(Math.random()*10)).join(''); return '+965 6' + d(3) + ' ' + d(4); } },
    { id: 'KW_VIRGIN', name: 'Virgin Mobile KW',      color: '#e11d48', price: 40, hint: '+965 4', gen: () => { const d = (n) => Array.from({length:n},()=>Math.floor(Math.random()*10)).join(''); return '+965 4' + d(3) + ' ' + d(4); } }
  ],
  QA: [
    { id: 'QA_OOR',    name: 'Ooredoo QA 5G',         color: '#dc2626', price: 50, hint: '+974 5', gen: () => { const d = (n) => Array.from({length:n},()=>Math.floor(Math.random()*10)).join(''); return '+974 5' + d(3) + ' ' + d(4); } },
    { id: 'QA_VODA',   name: 'Vodafone QA 5G',        color: '#b91c1c', price: 45, hint: '+974 7', gen: () => { const d = (n) => Array.from({length:n},()=>Math.floor(Math.random()*10)).join(''); return '+974 7' + d(3) + ' ' + d(4); } },
    { id: 'QA_VIRGIN', name: 'Virgin Mobile QA',      color: '#7c3aed', price: 40, hint: '+974 3', gen: () => { const d = (n) => Array.from({length:n},()=>Math.floor(Math.random()*10)).join(''); return '+974 3' + d(3) + ' ' + d(4); } }
  ],
  EG: [
    { id: 'EG_VODA',   name: 'Vodafone EG 5G',        color: '#dc2626', price: 45, hint: '010', gen: () => { const d = (n) => Array.from({length:n},()=>Math.floor(Math.random()*10)).join(''); return '+20 10 ' + d(4) + ' ' + d(4); } },
    { id: 'EG_ETIS',   name: 'e& Etisalat Misr',      color: '#16a34a', price: 45, hint: '011', gen: () => { const d = (n) => Array.from({length:n},()=>Math.floor(Math.random()*10)).join(''); return '+20 11 ' + d(4) + ' ' + d(4); } },
    { id: 'EG_ORANGE', name: 'Orange EG 5G',          color: '#f97316', price: 45, hint: '012', gen: () => { const d = (n) => Array.from({length:n},()=>Math.floor(Math.random()*10)).join(''); return '+20 12 ' + d(4) + ' ' + d(4); } },
    { id: 'EG_WE',     name: 'WE 5G',                 color: '#7c3aed', price: 40, hint: '015', gen: () => { const d = (n) => Array.from({length:n},()=>Math.floor(Math.random()*10)).join(''); return '+20 15 ' + d(4) + ' ' + d(4); } }
  ],
  US: [
    { id: 'US_ATT',    name: 'AT&T 5G',               color: '#0284c7', price: 50, hint: '+1', gen: () => { const d = (n) => Array.from({length:n},()=>Math.floor(Math.random()*10)).join(''); return '+1 (' + (200+Math.floor(Math.random()*799)) + ') ' + d(3) + '-' + d(4); } },
    { id: 'US_TMOB',   name: 'T-Mobile 5G',           color: '#db2777', price: 45, hint: '+1', gen: () => { const d = (n) => Array.from({length:n},()=>Math.floor(Math.random()*10)).join(''); return '+1 (' + (200+Math.floor(Math.random()*799)) + ') ' + d(3) + '-' + d(4); } },
    { id: 'US_VERZ',   name: 'Verizon 5G',            color: '#dc2626', price: 50, hint: '+1', gen: () => { const d = (n) => Array.from({length:n},()=>Math.floor(Math.random()*10)).join(''); return '+1 (' + (200+Math.floor(Math.random()*799)) + ') ' + d(3) + '-' + d(4); } },
    { id: 'US_MINT',   name: 'Mint Mobile 5G',        color: '#10b981', price: 35, hint: '+1', gen: () => { const d = (n) => Array.from({length:n},()=>Math.floor(Math.random()*10)).join(''); return '+1 (' + (200+Math.floor(Math.random()*799)) + ') ' + d(3) + '-' + d(4); } },
    { id: 'US_GFI',    name: 'Google Fi 5G',          color: '#2563eb', price: 45, hint: '+1', gen: () => { const d = (n) => Array.from({length:n},()=>Math.floor(Math.random()*10)).join(''); return '+1 (' + (200+Math.floor(Math.random()*799)) + ') ' + d(3) + '-' + d(4); } },
    { id: 'US_BOOST',  name: 'Boost Mobile 5G',       color: '#f97316', price: 35, hint: '+1', gen: () => { const d = (n) => Array.from({length:n},()=>Math.floor(Math.random()*10)).join(''); return '+1 (' + (200+Math.floor(Math.random()*799)) + ') ' + d(3) + '-' + d(4); } }
  ],
  GB: [
    { id: 'GB_EE',     name: 'EE 5G',                 color: '#0d9488', price: 50, hint: '+44 7', gen: () => { const d = (n) => Array.from({length:n},()=>Math.floor(Math.random()*10)).join(''); return '+44 7' + d(3) + ' ' + d(6); } },
    { id: 'GB_VODA',   name: 'Vodafone UK 5G',        color: '#dc2626', price: 45, hint: '+44 7', gen: () => { const d = (n) => Array.from({length:n},()=>Math.floor(Math.random()*10)).join(''); return '+44 7' + d(3) + ' ' + d(6); } },
    { id: 'GB_O2',     name: 'O2 5G',                 color: '#1d4ed8', price: 45, hint: '+44 7', gen: () => { const d = (n) => Array.from({length:n},()=>Math.floor(Math.random()*10)).join(''); return '+44 7' + d(3) + ' ' + d(6); } },
    { id: 'GB_THREE',  name: 'Three UK 5G',           color: '#7c3aed', price: 40, hint: '+44 7', gen: () => { const d = (n) => Array.from({length:n},()=>Math.floor(Math.random()*10)).join(''); return '+44 7' + d(3) + ' ' + d(6); } },
    { id: 'GB_GIFF',   name: 'giffgaff 5G',           color: '#eab308', price: 35, hint: '+44 7', gen: () => { const d = (n) => Array.from({length:n},()=>Math.floor(Math.random()*10)).join(''); return '+44 7' + d(3) + ' ' + d(6); } },
    { id: 'GB_SKY',    name: 'Sky Mobile 5G',         color: '#0284c7', price: 40, hint: '+44 7', gen: () => { const d = (n) => Array.from({length:n},()=>Math.floor(Math.random()*10)).join(''); return '+44 7' + d(3) + ' ' + d(6); } }
  ],
  AU: [
    { id: 'AU_TELSTRA', name: 'Telstra 5G',           color: '#0284c7', price: 50, hint: '04 / +61 4', gen: () => { const d = (n) => Array.from({length:n},()=>Math.floor(Math.random()*10)).join(''); const n8 = d(8); return '04' + n8 + ' (+61 4' + n8 + ')'; } },
    { id: 'AU_OPTUS',   name: 'Optus 5G',             color: '#eab308', price: 45, hint: '04 / +61 4', gen: () => { const d = (n) => Array.from({length:n},()=>Math.floor(Math.random()*10)).join(''); const n8 = d(8); return '04' + n8 + ' (+61 4' + n8 + ')'; } },
    { id: 'AU_VODA',    name: 'Vodafone AU 5G',       color: '#dc2626', price: 45, hint: '04 / +61 4', gen: () => { const d = (n) => Array.from({length:n},()=>Math.floor(Math.random()*10)).join(''); const n8 = d(8); return '04' + n8 + ' (+61 4' + n8 + ')'; } },
    { id: 'AU_BOOST',   name: 'Boost AU 5G',          color: '#f97316', price: 35, hint: '04 / +61 4', gen: () => { const d = (n) => Array.from({length:n},()=>Math.floor(Math.random()*10)).join(''); const n8 = d(8); return '04' + n8 + ' (+61 4' + n8 + ')'; } }
  ]
};

// Number-prefix rules: a SIM is unlocked in the Store ONLY when your entered number matches its country's prefix!
const COUNTRY_NUMBER_RULES = {
  AU: { label: '04 or +61',  match: (s) => s.startsWith('04') || s.startsWith('+614') || s.startsWith('614') },
  SA: { label: '05 or +966', match: (s) => s.startsWith('05') || s.startsWith('+9665') || s.startsWith('9665') },
  AE: { label: '05 or +971', match: (s) => s.startsWith('05') || s.startsWith('+9715') || s.startsWith('9715') },
  FR: { label: '06 / 07 or +33', match: (s) => s.startsWith('06') || s.startsWith('07') || s.startsWith('+33') || s.startsWith('33') },
  GB: { label: '07 or +44',  match: (s) => s.startsWith('07') || s.startsWith('+447') || s.startsWith('447') },
  US: { label: '+1',         match: (s) => s.startsWith('+1') || (s.startsWith('1') && s.length >= 2) },
  EG: { label: '010/011/012/015 or +20', match: (s) => s.startsWith('010') || s.startsWith('011') || s.startsWith('012') || s.startsWith('015') || s.startsWith('+20') || s.startsWith('201') },
  KW: { label: '+965',       match: (s) => s.startsWith('+965') || s.startsWith('965') },
  QA: { label: '+974',       match: (s) => s.startsWith('+974') || s.startsWith('974') }
};

// Helper lookup moved below REAL_WORLDWIDE_SIMS (single clean definition)

let parisOwnedCarrierSims = [];
try {
  const rawCS = JSON.parse(localStorage.getItem('parisOwnedCarrierSims_v1') || '[]');
  if (Array.isArray(rawCS)) parisOwnedCarrierSims = rawCS;
} catch (e) {}
// Migrate any earlier country-keyed SIMs cleanly into parisOwnedCarrierSims
Object.keys(parisOwnedSims).forEach(code => {
  if (!parisOwnedCarrierSims.some(s => s.country === code)) {
    const firstCar = (COUNTRY_CARRIERS[code] && COUNTRY_CARRIERS[code][0]) || { id: code + '_SIM', name: getSimCountryDef(code).carrier, color: '#38bdf8' };
    parisOwnedCarrierSims.push({ id: firstCar.id, country: code, carrier: firstCar.name, color: firstCar.color, number: parisOwnedSims[code] });
  }
});
let parisActiveSimId = localStorage.getItem('parisActiveSimId_v1') || (parisOwnedCarrierSims.find(s => s.country === parisActiveSimCountry) || parisOwnedCarrierSims[0] || {}).id || '';

function saveOwnedSimsState() {
  try {
    localStorage.setItem('parisOwnedSims_v1', JSON.stringify(parisOwnedSims));
    localStorage.setItem('parisOwnedCarrierSims_v1', JSON.stringify(parisOwnedCarrierSims));
    localStorage.setItem('parisActiveSimId_v1', parisActiveSimId);
    localStorage.setItem('parisActiveSimCountry_v1', parisActiveSimCountry);
    localStorage.setItem('parisCurrentCountry_v1', currentCountry);
  } catch (e) {}
}

function getActiveSimObj() {
  return parisOwnedCarrierSims.find(s => s.id === parisActiveSimId) || null;
}

function getSimCountryDef(code) {
  return SIM_COUNTRIES.find(c => c.code === code) || SIM_COUNTRIES[0];
}

function hasWorkingSimInCurrentCountry() {
  const act = getActiveSimObj();
  return !!(act && act.country === currentCountry);
}

function insertOwnedSim(simIdOrCountry) {
  const found = parisOwnedCarrierSims.find(s => s.id === simIdOrCountry || s.country === simIdOrCountry);
  if (!found) return;
  parisActiveSimId = found.id;
  parisActiveSimCountry = found.country;
  saveOwnedSimsState();
  const def = getSimCountryDef(found.country);
  if (typeof playSFX === 'function') playSFX('eat');
  if (found.country === currentCountry) {
    if (typeof addFH6Skill === 'function') addFH6Skill('📶 ' + def.flag + ' ' + found.carrier + ' CONNECTED!', 0);
  } else {
    const curDef = getSimCountryDef(currentCountry);
    if (typeof addFH6Skill === 'function') addFH6Skill('📵 ' + found.carrier + ' (' + def.flag + ') DOES NOT WORK IN ' + curDef.flag + ' ' + curDef.name.toUpperCase() + '!', 0);
  }
  refreshParisPhoneUI();
}

const SIMS_FREE_FOR_NOW = true;
const REAL_WORLDWIDE_SIMS = [
  { id: 'SIM_STC',       name: 'stc',              tag: '5G', color: '#4f008c', price: 50 },
  { id: 'SIM_ZAIN',      name: 'Zain',             tag: '5G', color: '#10b981', price: 45 },
  { id: 'SIM_MOBILY',    name: 'Mobily',           tag: '5G', color: '#0284c7', price: 45 },
  { id: 'SIM_JAWWY',     name: 'Jawwy',            tag: '5G', color: '#ec4899', price: 40 },
  { id: 'SIM_YAQOOT',    name: 'Yaqoot',           tag: '5G', color: '#059669', price: 40 },
  { id: 'SIM_SALAM',     name: 'Salam Mobile',     tag: '5G', color: '#f97316', price: 40 },
  { id: 'SIM_ETISALAT',  name: 'e& (Etisalat)',    tag: '5G', color: '#16a34a', price: 50 },
  { id: 'SIM_DU',        name: 'du',               tag: '5G', color: '#00a9ce', price: 45 },
  { id: 'SIM_OOREDOO',   name: 'Ooredoo',          tag: '5G', color: '#dc2626', price: 50 },
  { id: 'SIM_VODAFONE',  name: 'Vodafone',         tag: '5G', color: '#e60000', price: 45 },
  { id: 'SIM_ORANGE',    name: 'Orange',           tag: '5G', color: '#ff7900', price: 50 },
  { id: 'SIM_SFR',       name: 'SFR',              tag: '5G', color: '#e2001a', price: 45 },
  { id: 'SIM_BOUYGUES',  name: 'Bouygues Telecom', tag: '5G', color: '#009dcc', price: 45 },
  { id: 'SIM_FREE',      name: 'Free Mobile',      tag: '5G', color: '#cd1e25', price: 40 },
  { id: 'SIM_TELSTRA',   name: 'Telstra',          tag: '5G', color: '#0064d2', price: 50 },
  { id: 'SIM_OPTUS',     name: 'Optus',            tag: '5G', color: '#eab308', price: 45 },
  { id: 'SIM_ATT',       name: 'AT&T',             tag: '5G', color: '#00a8e0', price: 50 },
  { id: 'SIM_TMOBILE',   name: 'T-Mobile',         tag: '5G', color: '#e20074', price: 45 },
  { id: 'SIM_VERIZON',   name: 'Verizon',          tag: '5G', color: '#cd040b', price: 50 },
  { id: 'SIM_MINT',      name: 'Mint Mobile',      tag: '5G', color: '#22c55e', price: 35 },
  { id: 'SIM_GOOGLEFI',  name: 'Google Fi',        tag: '5G', color: '#2563eb', price: 45 },
  { id: 'SIM_EE',        name: 'EE',               tag: '5G', color: '#007b85', price: 50 },
  { id: 'SIM_O2',        name: 'O2',               tag: '5G', color: '#0019a5', price: 45 },
  { id: 'SIM_THREE',     name: 'Three',            tag: '5G', color: '#7c3aed', price: 40 },
  { id: 'SIM_GIFFGAFF',  name: 'giffgaff',         tag: '5G', color: '#facc15', price: 35 },
  { id: 'SIM_VIRGIN',    name: 'Virgin Mobile',    tag: '5G', color: '#e11d48', price: 40 },
  { id: 'SIM_LEBARA',    name: 'Lebara',           tag: '5G', color: '#00a1df', price: 35 },
  { id: 'SIM_LYCA',      name: 'Lyca Mobile',      tag: '5G', color: '#06b6d4', price: 35 },
  { id: 'SIM_REDBULL',   name: 'Red Bull Mobile',  tag: '5G', color: '#1e3a8a', price: 40 },
  { id: 'SIM_TELEKOM',   name: 'Deutsche Telekom', tag: '5G', color: '#e20074', price: 50 },
  { id: 'SIM_MOVISTAR',  name: 'Movistar',         tag: '5G', color: '#019df4', price: 45 },
  { id: 'SIM_TURKCELL',  name: 'Turkcell',         tag: '5G', color: '#facc15', price: 45 },
  { id: 'SIM_DOCOMO',    name: 'NTT Docomo',       tag: '5G', color: '#cc0033', price: 50 },
  { id: 'SIM_SOFTBANK',  name: 'SoftBank',         tag: '5G', color: '#64748b', price: 45 },
  { id: 'SIM_JIO',       name: 'Jio',              tag: '5G', color: '#0f3cc9', price: 35 },
  { id: 'SIM_AIRTEL',    name: 'Airtel',           tag: '5G', color: '#e40000', price: 35 }
];

function getAllWorldwideCarriers() {
  return REAL_WORLDWIDE_SIMS;
}

function findCarrierByIdGlobal(carrierId) {
  const real = REAL_WORLDWIDE_SIMS.find(c => c.id === carrierId);
  if (real) return { country: currentCountry, carrier: real };
  const codes = Object.keys(COUNTRY_CARRIERS);
  for (let i = 0; i < codes.length; i++) {
    const code = codes[i];
    const hit = (COUNTRY_CARRIERS[code] || []).find(c => c.id === carrierId);
    if (hit) return { country: code, carrier: hit };
  }
  return null;
}

function generateNumberForCountry(countryCode) {
  const d = (n) => Array.from({ length: n }, () => Math.floor(Math.random() * 10)).join('');
  if (countryCode === 'SA') { const p = '5' + Math.floor(Math.random() * 10); const a = d(3), b = d(4); return '0' + p + ' ' + a + ' ' + b + ' (+966)'; }
  if (countryCode === 'AU') { return '04' + d(2) + ' ' + d(3) + ' ' + d(3) + ' (+61)'; }
  if (countryCode === 'FR') { return '06 ' + d(2) + ' ' + d(2) + ' ' + d(2) + ' ' + d(2) + ' (+33)'; }
  if (countryCode === 'AE') { return '05' + d(1) + ' ' + d(3) + ' ' + d(4) + ' (+971)'; }
  if (countryCode === 'GB') { return '07' + d(3) + ' ' + d(6) + ' (+44)'; }
  if (countryCode === 'EG') { return '010 ' + d(4) + ' ' + d(4) + ' (+20)'; }
  if (countryCode === 'US') { return '+1 (' + (200 + Math.floor(Math.random() * 799)) + ') ' + d(3) + '-' + d(4); }
  if (countryCode === 'KW') { return '+965 5' + d(3) + ' ' + d(4); }
  if (countryCode === 'QA') { return '+974 5' + d(3) + ' ' + d(4); }
  return getSimCountryDef(countryCode).gen();
}

function buyCarrierSimCard(carrierId, chosenCountryCode) {
  const found = findCarrierByIdGlobal(carrierId);
  if (!found) return;
  const simCountry = chosenCountryCode || currentCountry;
  const carDef = found.carrier;
  const uniqueSimId = carDef.id + '__' + simCountry;
  const existing = parisOwnedCarrierSims.find(s => s.id === uniqueSimId);
  if (existing) {
    insertOwnedSim(existing.id);
    openSimStoreModal('✅ Inserted ' + existing.carrier + ' (' + existing.number + ')!', simCountry);
    return;
  }
  const actualPrice = SIMS_FREE_FOR_NOW ? 0 : carDef.price;
  if (carCoins < actualPrice) {
    if (typeof playSFX === 'function') playSFX('gameover');
    if (typeof addFH6Skill === 'function') addFH6Skill('NEED $' + actualPrice + ' FOR ' + carDef.name + '!', 0);
    openSimStoreModal('🔒 Need $' + (actualPrice - carCoins) + ' more for ' + carDef.name + '!', simCountry);
    return;
  }
  carCoins -= actualPrice;
  const finalNum = generateNumberForCountry(simCountry);
  const simObj = { id: uniqueSimId, country: simCountry, carrier: carDef.name, color: carDef.color, number: finalNum };
  parisOwnedCarrierSims.push(simObj);
  parisOwnedSims[simCountry] = finalNum;
  parisActiveSimId = simObj.id;
  parisActiveSimCountry = simCountry;
  try { localStorage.setItem('snakeHubCarCoins_v1', String(carCoins)); } catch (e) {}
  saveOwnedSimsState();
  if (typeof updateMiniGameHUD === 'function') updateMiniGameHUD();
  if (typeof playSFX === 'function') playSFX('powerup');
  const cDef = getSimCountryDef(simCountry);
  if (typeof addFH6Skill === 'function') addFH6Skill('📶 ' + carDef.name + ' (' + cDef.flag + '): ' + finalNum, 100);
  c3._justBoughtSim = simObj.id;
  refreshParisPhoneUI();
  openSimStoreModal('✅ Got ' + carDef.name + ' (' + cDef.flag + ' ' + cDef.name + ')! Your number: ' + finalNum, simCountry);
}

function openSimStoreModal(noticeText, selectedCountry) {
  const host = document.body;
  let modal = document.getElementById('parisSimStoreModal');
  if (!modal) {
    modal = document.createElement('div');
    modal.id = 'parisSimStoreModal';
    modal.style.cssText = 'display:none;pointer-events:auto;position:fixed;inset:0;z-index:99997;background:rgba(2,6,23,0.86);backdrop-filter:blur(8px);align-items:center;justify-content:center;padding:16px;font-family:system-ui,sans-serif;';
    host.appendChild(modal);
  }
  let chosenCode = selectedCountry || currentCountry;
  const allCarriers = getAllWorldwideCarriers();
  modal.style.display = 'flex';
  modal.innerHTML = `
    <div style="width:100%;max-width:520px;background:#0f172a;border:2px solid #38bdf8;border-radius:24px;box-shadow:0 24px 60px rgba(0,0,0,0.85);overflow:hidden;color:#fff;display:flex;flex-direction:column;">
      <div style="background:linear-gradient(135deg,#0284c7,#4f46e5);padding:14px 18px;display:flex;align-items:center;justify-content:space-between;">
        <div>
          <div style="font-size:16px;font-weight:900;">🏪 Worldwide SIM Store (All ${allCarriers.length} SIMs!)</div>
          <div style="font-size:11px;font-weight:700;opacity:0.92;">Pick ANY SIM in any country • Your number only calls inside its own country!</div>
        </div>
        <button id="btnSimStoreClose" type="button" style="background:rgba(255,255,255,0.2);color:#fff;border:none;border-radius:999px;width:30px;height:30px;font-weight:900;cursor:pointer;">✕</button>
      </div>
      <div style="padding:12px 14px;background:#0b1220;border-bottom:1px solid rgba(255,255,255,0.12);display:flex;flex-direction:column;gap:8px;">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
          <span style="font-size:11px;font-weight:900;color:#7dd3fc;">📞 Number Country:</span>
          <select id="simStoreCountrySel" style="flex:1;padding:8px 10px;border-radius:10px;border:1.5px solid #38bdf8;background:#020617;color:#fff;font-size:12px;font-weight:900;cursor:pointer;">
            ${SIM_COUNTRIES.map(c => `<option value="${c.code}" ${c.code === chosenCode ? 'selected' : ''}>${c.label}${c.code === currentCountry ? ' — 📍 You are here!' : ''}</option>`).join('')}
          </select>
        </div>
        <div id="simStoreNotice" style="display:${noticeText ? 'block' : 'none'};background:#064e3b;border:1.5px solid #34d399;border-radius:12px;padding:8px;font-size:11px;font-weight:900;color:#a7f3d0;text-align:center;">${noticeText || ''}</div>
      </div>
      <div id="simStoreCarrierList" style="padding:12px 14px;display:flex;flex-direction:column;gap:8px;max-height:58vh;overflow-y:auto;"></div>
    </div>
  `;
  document.getElementById('btnSimStoreClose').onclick = () => { modal.style.display = 'none'; };
  const cSel = document.getElementById('simStoreCountrySel');
  const listEl = document.getElementById('simStoreCarrierList');

  const renderRows = () => {
    chosenCode = cSel ? cSel.value : currentCountry;
    const cDef = getSimCountryDef(chosenCode);
    const rule = COUNTRY_NUMBER_RULES[chosenCode];
    listEl.innerHTML = allCarriers.map(car => {
      const uid = car.id + '__' + chosenCode;
      const owned = parisOwnedCarrierSims.find(s => s.id === uid);
      const isIn = parisActiveSimId === uid;
      return `
        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;background:#1e293b;border:2px solid ${isIn ? '#34d399' : car.color};border-radius:14px;padding:10px 12px;">
          <div style="display:flex;align-items:center;gap:10px;">
            <div style="width:36px;height:44px;border-radius:6px;border-top-right-radius:14px;background:${car.color};display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;flex-shrink:0;box-shadow:0 4px 10px rgba(0,0,0,0.4);">
              <span style="width:18px;height:14px;border-radius:3px;background:linear-gradient(135deg,#fde047,#ca8a04);border:1px solid rgba(0,0,0,0.35);display:block;"></span>
              <span style="font-size:8px;font-weight:900;color:#fff;letter-spacing:0.03em;">5G</span>
            </div>
            <div>
              <div style="font-size:13px;font-weight:900;color:#fff;">${car.name} <span style="font-size:11px;color:#94a3b8;">(${cDef.flag} ${rule ? rule.label : ''})</span></div>
              <div style="font-size:10px;font-weight:800;color:${owned ? '#fde047' : '#94a3b8'};margin-top:2px;">
                ${owned ? ('📞 ' + owned.number) : ('Works for calls in ' + cDef.flag + ' ' + cDef.name + ' only')}
              </div>
            </div>
          </div>
          ${isIn
            ? '<span style="padding:6px 10px;border-radius:10px;background:#065f46;color:#a7f3d0;font-size:10px;font-weight:900;">✅ Active</span>'
            : (owned
              ? `<button data-buy-car="${car.id}" type="button" style="padding:7px 12px;border-radius:10px;border:none;background:#38bdf8;color:#090d16;font-size:11px;font-weight:900;cursor:pointer;">💳 Insert</button>`
              : `<button data-buy-car="${car.id}" type="button" style="padding:7px 14px;border-radius:10px;border:none;background:${car.color};color:#fff;font-size:11px;font-weight:900;cursor:pointer;white-space:nowrap;">${SIMS_FREE_FOR_NOW ? '🎁 Get FREE' : ('🛒 Buy $' + car.price)}</button>`)
          }
        </div>
      `;
    }).join('');
    listEl.querySelectorAll('[data-buy-car]').forEach(btn => {
      btn.onclick = () => buyCarrierSimCard(btn.getAttribute('data-buy-car'), chosenCode);
    });
  };

  if (cSel) cSel.onchange = () => renderRows();
  renderRows();
}

function buyParisSimCard() {
  toggleParisPhone(false);
  openSimStoreModal('');
}

function openMySimsModal() {
  const host = document.body;
  let modal = document.getElementById('parisMySimsModal');
  if (!modal) {
    modal = document.createElement('div');
    modal.id = 'parisMySimsModal';
    modal.style.cssText = 'display:none;pointer-events:auto;position:fixed;inset:0;z-index:99997;background:rgba(2,6,23,0.86);backdrop-filter:blur(8px);align-items:center;justify-content:center;padding:16px;font-family:system-ui,sans-serif;';
    host.appendChild(modal);
  }
  const curDef = getSimCountryDef(currentCountry);
  modal.style.display = 'flex';
  modal.innerHTML = `
    <div style="width:100%;max-width:460px;background:#0f172a;border:2px solid #38bdf8;border-radius:24px;box-shadow:0 24px 60px rgba(0,0,0,0.85);overflow:hidden;color:#fff;display:flex;flex-direction:column;">
      <div style="background:linear-gradient(135deg,#0284c7,#1d4ed8);padding:14px 18px;display:flex;align-items:center;justify-content:space-between;">
        <div>
          <div style="font-size:16px;font-weight:900;">💳 My SIM Cards (${parisOwnedCarrierSims.length})</div>
          <div style="font-size:11px;font-weight:700;opacity:0.9;">Currently in: ${curDef.flag} ${curDef.name} (${curDef.city})</div>
        </div>
        <button id="btnMySimsClose" type="button" style="background:rgba(255,255,255,0.2);color:#fff;border:none;border-radius:999px;width:30px;height:30px;font-weight:900;cursor:pointer;">✕</button>
      </div>
      <div style="padding:12px 14px;border-bottom:1px solid rgba(255,255,255,0.12);">
        <button id="btnMySimsOpenStore" type="button" style="width:100%;padding:10px;border-radius:12px;border:none;background:linear-gradient(135deg,#10b981,#059669);color:#052e16;font-weight:900;font-size:12px;cursor:pointer;">🏪 Open Worldwide SIM Store (Get More SIMs)</button>
      </div>
      <div style="padding:12px 14px;display:flex;flex-direction:column;gap:8px;max-height:56vh;overflow-y:auto;">
        ${parisOwnedCarrierSims.length === 0
          ? '<div style="text-align:center;color:#94a3b8;padding:24px;font-size:12px;font-weight:800;">No SIM cards yet! Tap the green button above to get your first SIM!</div>'
          : parisOwnedCarrierSims.map(s => {
              const d = getSimCountryDef(s.country);
              const isIn = parisActiveSimId === s.id;
              const okHere = s.country === currentCountry;
              return `
                <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;background:#1e293b;border:2px solid ${isIn ? (okHere ? '#34d399' : '#fb7185') : s.color};border-radius:14px;padding:10px 12px;">
                  <div>
                    <div style="font-size:13px;font-weight:900;color:#fff;">${d.flag} ${s.carrier}</div>
                    <div style="font-size:11px;font-weight:800;color:#fde047;">📞 ${s.number}</div>
                    <div style="font-size:10px;font-weight:800;color:${okHere ? '#4ade80' : '#fb7185'};">${okHere ? ('✅ Works in ' + curDef.name) : ('📵 Only works in ' + d.flag + ' ' + d.name)}</div>
                  </div>
                  ${isIn
                    ? `<span style="padding:6px 10px;border-radius:10px;background:${okHere ? '#065f46' : '#7f1d1d'};color:#fff;font-size:10px;font-weight:900;">${okHere ? '✅ Active' : '❌ No Service'}</span>`
                    : `<button data-my-sim="${s.id}" type="button" style="padding:7px 12px;border-radius:10px;border:none;background:#38bdf8;color:#090d16;font-size:11px;font-weight:900;cursor:pointer;">💳 Insert</button>`
                  }
                </div>
              `;
            }).join('')
        }
      </div>
    </div>
  `;
  document.getElementById('btnMySimsClose').onclick = () => { modal.style.display = 'none'; toggleParisPhone(true); };
  document.getElementById('btnMySimsOpenStore').onclick = () => { modal.style.display = 'none'; openSimStoreModal(''); };
  modal.querySelectorAll('[data-my-sim]').forEach(btn => {
    btn.onclick = () => {
      insertOwnedSim(btn.getAttribute('data-my-sim'));
      openMySimsModal();
    };
  });
}

function buyParisIphone() {
  if (parisHasIphone) return;
  if (carCoins < IPHONE_PRICE) {
    if (typeof playSFX === 'function') playSFX('gameover');
    if (typeof addFH6Skill === 'function') addFH6Skill('NEED $' + IPHONE_PRICE + ' FOR iPHONE!', 0);
    refreshParisPhoneUI();
    return;
  }
  carCoins -= IPHONE_PRICE;
  parisHasIphone = true;
  try {
    localStorage.setItem('snakeHubCarCoins_v1', String(carCoins));
    localStorage.setItem('parisHasIphone_v1', '1');
  } catch (e) {}
  if (typeof updateMiniGameHUD === 'function') updateMiniGameHUD();
  if (typeof playSFX === 'function') playSFX('eat');
  if (typeof addFH6Skill === 'function') addFH6Skill('📱 BOUGHT iPHONE 16 PRO!', 200);
  refreshParisPhoneUI();
}

function build3DAmbulance() {
  const grp = new THREE.Group();
  const whiteMat = new THREE.MeshStandardMaterial({ color: '#f8fafc', metalness: 0.2, roughness: 0.22 });
  const redMat = new THREE.MeshStandardMaterial({ color: '#dc2626', roughness: 0.35 });
  const darkMat = new THREE.MeshStandardMaterial({ color: '#18181b', roughness: 0.78 });
  const glassMat = new THREE.MeshStandardMaterial({ color: '#0f172a', metalness: 0.8, roughness: 0.12, transparent: true, opacity: 0.65 });
  const sirenB = new THREE.MeshBasicMaterial({ color: '#3b82f6' });
  const sirenR = new THREE.MeshBasicMaterial({ color: '#ef4444' });

  // Ambulance Van Body & Cab
  const box = new THREE.Mesh(new THREE.BoxGeometry(2.26, 2.05, 4.4), whiteMat);
  box.position.set(0, 1.55, 0.85); box.castShadow = true; grp.add(box);
  const cab = new THREE.Mesh(new THREE.BoxGeometry(2.16, 1.55, 1.85), whiteMat);
  cab.position.set(0, 1.32, -2.25); cab.castShadow = true; grp.add(cab);
  const ws = new THREE.Mesh(new THREE.BoxGeometry(1.98, 0.72, 0.08), glassMat);
  ws.position.set(0, 1.65, -3.18); grp.add(ws);
  // Red Stripe + Medical Cross on both sides
  [-1.14, 1.14].forEach(sx => {
    const stripe = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.24, 4.3), redMat);
    stripe.position.set(sx, 1.05, 0.85); grp.add(stripe);
    const crossH = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.22, 0.72), redMat);
    crossH.position.set(sx, 1.78, 0.85); grp.add(crossH);
    const crossV = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.72, 0.22), redMat);
    crossV.position.set(sx, 1.78, 0.85); grp.add(crossV);
  });
  // Flashing Blue & Red Roof Siren Bar
  const sL = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.18, 0.28), sirenB);
  sL.position.set(-0.38, 2.66, -1.65); grp.add(sL);
  const sR = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.18, 0.28), sirenR);
  sR.position.set(0.38, 2.66, -1.65); grp.add(sR);
  // 4 Wheels
  const wheels = [];
  [[-1.14, 0.44, -2.2], [1.14, 0.44, -2.2], [-1.14, 0.44, 1.85], [1.14, 0.44, 1.85]].forEach(([wx, wy, wz]) => {
    const w = new THREE.Mesh(new THREE.CylinderGeometry(0.44, 0.44, 0.34, 16), darkMat);
    w.rotation.z = Math.PI / 2; w.position.set(wx, wy, wz); w.castShadow = true;
    grp.add(w); wheels.push(w);
  });
  return { grp, sirenB, sirenR, wheels };
}

function callParisDoctor() {
  if (!hasWorkingSimInCurrentCountry()) {
    const curDef = getSimCountryDef(currentCountry);
    if (typeof playSFX === 'function') playSFX('gameover');
    if (typeof addFH6Skill === 'function') addFH6Skill('📵 NEED ' + curDef.flag + ' ' + curDef.name.toUpperCase() + ' SIM TO CALL!', 0);
    const msgEl = document.getElementById('phoneSimMsg');
    if (msgEl) { msgEl.style.display = 'block'; msgEl.style.color = '#fb7185'; msgEl.textContent = '📵 Your SIM does not work in ' + curDef.flag + ' ' + curDef.name + '! Buy or insert a ' + curDef.name + ' SIM!'; }
    return;
  }
  if (c3.docState !== 'idle' || !c3.scene) return;
  const docFee = 0;
  if (docFee > 0) {
    carCoins -= docFee;
    try { localStorage.setItem('snakeHubCarCoins_v1', String(carCoins)); } catch (e) {}
    if (typeof updateMiniGameHUD === 'function') updateMiniGameHUD();
  }
  toggleParisPhone(false);
  const px = c3.onFoot ? c3.wx : c3.px;
  const pz = c3.onFoot ? c3.wz : c3.pz;
  const amb = build3DAmbulance();
  const pts = [{ x: 0, z: 0 }, { x: 0, z: 110 }, { x: 110, z: 0 }, { x: -110, z: 0 }, { x: 0, z: -110 }];
  let spawnPt = pts[0], bestScore = 1e9;
  pts.forEach(pt => {
    const d = Math.hypot(pt.x - px, pt.z - pz);
    const sc = Math.abs(d - 38);
    if (d > 16 && sc < bestScore && !truckHitsSolid(pt.x, pt.z, 0)) { bestScore = sc; spawnPt = pt; }
  });
  amb.grp.position.set(spawnPt.x, 0, spawnPt.z);
  const route = buildParisRoadRoute(spawnPt.x, spawnPt.z, px, pz);
  const fwp = route[0] || { x: px, z: pz };
  amb.grp.rotation.y = Math.atan2(-(fwp.x - spawnPt.x), -(fwp.z - spawnPt.z));
  c3.scene.add(amb.grp);
  c3.docAmbulance = amb;
  c3.docWaypoints = route;
  c3.docState = 'approaching';
  c3.docTimer = 0;
  if (typeof playSFX === 'function') playSFX('eat');
  if (typeof addFH6Skill === 'function') addFH6Skill('🚑 AMBULANCE ON THE WAY!', 0);
}

function stepDoctorAmbulance() {
  if (c3.docState === 'idle' || !c3.docAmbulance) return;
  const amb = c3.docAmbulance;
  const flash = (Math.floor(c3.frame / 8) % 2) === 0;
  amb.sirenB.color.set(flash ? '#3b82f6' : '#1e3a8a');
  amb.sirenR.color.set(flash ? '#7f1d1d' : '#ef4444');
  const px = c3.onFoot ? c3.wx : c3.px;
  const pz = c3.onFoot ? c3.wz : c3.pz;

  if (c3.docState === 'approaching') {
    const d = Math.hypot(px - amb.grp.position.x, pz - amb.grp.position.z);
    if (d > 7.0) {
      const wps = c3.docWaypoints;
      while (wps.length > 1 && Math.hypot(wps[0].x - amb.grp.position.x, wps[0].z - amb.grp.position.z) < 9.5) wps.shift();
      const tgt = wps.length ? wps[0] : { x: px, z: pz };
      const dx = tgt.x - amb.grp.position.x, dz = tgt.z - amb.grp.position.z;
      const dist = Math.hypot(dx, dz) || 1;
      const desiredYaw = Math.atan2(-dx, -dz);
      let diff = desiredYaw - amb.grp.rotation.y;
      while (diff > Math.PI) diff -= Math.PI * 2;
      while (diff < -Math.PI) diff += Math.PI * 2;
      const ny = amb.grp.rotation.y + Math.max(-0.18, Math.min(0.18, diff));
      const spd = 1.15;
      const nx = amb.grp.position.x - Math.sin(ny) * spd;
      const nz = amb.grp.position.z - Math.cos(ny) * spd;
      if (!truckHitsSolid(nx, nz, ny)) {
        amb.grp.position.x = nx; amb.grp.position.z = nz; amb.grp.rotation.y = ny;
        amb.wheels.forEach(w => { w.rotation.x -= spd * 1.3; });
      } else {
        amb.grp.rotation.y += 0.25;
      }
    } else {
      c3.docState = 'healing';
      c3.docTimer = 28;
      if (typeof playSFX === 'function') playSFX('eat');
    }
  } else if (c3.docState === 'healing') {
    c3.docTimer--;
    c3.driverHealth = Math.min(100, (c3.driverHealth || 100) + 4);
    const sp = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.16, 0.16), new THREE.MeshBasicMaterial({ color: '#34d399', transparent: true, opacity: 0.9 }));
    sp.position.set(px + (Math.random() - 0.5) * 2.0, 0.8 + Math.random() * 0.9, pz + (Math.random() - 0.5) * 2.0);
    c3.scene.add(sp);
    c3.smoke.push({ mesh: sp, life: 16, vy: 0.07 });
    if (c3.docTimer <= 0) {
      c3.driverHealth = 100;
      if (typeof addFH6Skill === 'function') addFH6Skill('🩺 DOCTOR HEALED YOU 100%!', 100);
      if (typeof playSFX === 'function') playSFX('eat');
      if (c3.scene) c3.scene.remove(amb.grp);
      c3.docAmbulance = null;
      c3.docState = 'idle';
      refreshParisPhoneUI();
    }
  }
}

function getParisTopRightBar() {
  let bar = document.getElementById('parisTopRightBar');
  if (bar) return bar;
  const host = document.getElementById('car3DHudOverlay') || document.body;
  bar = document.createElement('div');
  bar.id = 'parisTopRightBar';
  bar.style.cssText = 'pointer-events:none;position:absolute;top:72px;right:16px;z-index:60;display:flex;flex-wrap:wrap;align-items:center;justify-content:flex-end;gap:8px;max-width:92vw;';
  host.appendChild(bar);
  return bar;
}

function initParisPhoneUI() {
  if (document.getElementById('parisPhoneBtn')) return;
  const host = document.getElementById('car3DHudOverlay') || document.body;
  const topBar = getParisTopRightBar();

  // Floating 📱 Phone Button inside clean flex bar (never overlaps!)
  const pBtn = document.createElement('button');
  pBtn.id = 'parisPhoneBtn';
  pBtn.type = 'button';
  pBtn.textContent = '📱 Phone (P)';
  pBtn.style.cssText = 'pointer-events:auto;background:linear-gradient(135deg,#0f172a,#1e293b);color:#f8fafc;border:2px solid #38bdf8;border-radius:14px;padding:7px 12px;font-weight:900;font-size:12px;cursor:pointer;box-shadow:0 8px 24px rgba(0,0,0,0.55);white-space:nowrap;';
  pBtn.onclick = () => toggleParisPhone();
  topBar.appendChild(pBtn);

  // Direct 📸 Camera Shortcut Button right in the Top-Right Bar (accessible from anywhere!)
  if (!document.getElementById('parisQuickCamBtn')) {
    const qCam = document.createElement('button');
    qCam.id = 'parisQuickCamBtn';
    qCam.type = 'button';
    qCam.textContent = '📸 Camera';
    qCam.style.cssText = 'pointer-events:auto;background:linear-gradient(135deg,#2563eb,#7c3aed);color:#f8fafc;border:2px solid #c4b5fd;border-radius:14px;padding:7px 12px;font-weight:900;font-size:12px;cursor:pointer;box-shadow:0 8px 24px rgba(0,0,0,0.55);white-space:nowrap;';
    qCam.onclick = () => { if (typeof openParisIphoneCamera === 'function') openParisIphoneCamera(); };
    topBar.appendChild(qCam);
  }

  // Smartphone Screen Overlay (Locked until you buy an iPhone at the 3D Paris iPhone Store!)
  const phone = document.createElement('div');
  phone.id = 'parisPhoneModal';
  phone.style.cssText = 'display:none;pointer-events:auto;position:absolute;bottom:20px;right:20px;z-index:45;width:284px;background:#090d16;color:#f8fafc;border:4px solid #334155;border-radius:34px;box-shadow:0 24px 60px rgba(0,0,0,0.8);overflow:hidden;font-family:system-ui,sans-serif;';
  phone.innerHTML = `
    <div style="background:#0f172a;padding:10px 14px;display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid rgba(255,255,255,0.1);">
      <span id="phoneSignalStatus" style="font-size:11px;font-weight:900;color:#fb7185;">📵 NO SIM</span>
      <span style="width:46px;height:14px;background:#020617;border-radius:999px;display:inline-block;"></span>
      <div style="display:flex;align-items:center;gap:5px;">
        <button id="btnPhoneFlipBack" type="button" title="Flip iPhone to see Back Camera" style="background:rgba(56,189,248,0.2);color:#7dd3fc;border:1px solid rgba(56,189,248,0.45);border-radius:999px;padding:2px 7px;font-size:10px;font-weight:900;cursor:pointer;">🔄 Back</button>
        <button id="btnPhoneClose" type="button" style="background:rgba(255,255,255,0.12);color:#fff;border:none;border-radius:999px;width:22px;height:22px;font-weight:900;cursor:pointer;">✕</button>
      </div>
    </div>
    <!-- Iconic Apple iPhone 16 Pro Back View (Triple-Lens Triangular Camera Bump + Flash + LiDAR!) -->
    <div id="phoneBackBox" style="display:none;padding:18px 18px 20px 18px;min-height:365px;background:linear-gradient(145deg,#475569,#334155 48%,#1e293b);flex-direction:column;justify-content:space-between;position:relative;">
      <div style="display:flex;align-items:flex-start;justify-content:space-between;">
        <!-- Rounded-Square Frosted Titanium Camera Plateau -->
        <button id="btnPhoneBackCamLens" type="button" title="Tap Triple Camera to open Camera!" style="width:124px;height:124px;border-radius:30px;background:linear-gradient(145deg,rgba(255,255,255,0.16),rgba(15,23,42,0.55));border:2px solid rgba(226,232,240,0.45);box-shadow:0 10px 24px rgba(0,0,0,0.55),inset 0 1px 2px rgba(255,255,255,0.3);position:relative;cursor:pointer;padding:0;">
          <!-- Top-Left Pro Lens -->
          <span style="position:absolute;top:11px;left:11px;width:44px;height:44px;border-radius:999px;background:radial-gradient(circle at 35% 35%,#1e3a8a 0%,#020617 55%,#0f172a 100%);border:4px solid #cbd5e1;box-shadow:0 4px 10px rgba(0,0,0,0.7),inset 0 0 8px rgba(56,189,248,0.45);display:block;"><span style="position:absolute;top:11px;left:11px;width:12px;height:12px;border-radius:999px;background:radial-gradient(circle,#38bdf8,#020617);opacity:0.85;"></span></span>
          <!-- Bottom-Left Pro Lens -->
          <span style="position:absolute;bottom:11px;left:11px;width:44px;height:44px;border-radius:999px;background:radial-gradient(circle at 35% 35%,#312e81 0%,#020617 55%,#0f172a 100%);border:4px solid #cbd5e1;box-shadow:0 4px 10px rgba(0,0,0,0.7),inset 0 0 8px rgba(129,140,248,0.45);display:block;"><span style="position:absolute;top:11px;left:11px;width:12px;height:12px;border-radius:999px;background:radial-gradient(circle,#818cf8,#020617);opacity:0.85;"></span></span>
          <!-- Center-Right Pro Lens (Signature Apple Triangle!) -->
          <span style="position:absolute;top:50%;right:11px;transform:translateY(-50%);width:44px;height:44px;border-radius:999px;background:radial-gradient(circle at 35% 35%,#0f766e 0%,#020617 55%,#0f172a 100%);border:4px solid #cbd5e1;box-shadow:0 4px 10px rgba(0,0,0,0.7),inset 0 0 8px rgba(45,212,191,0.45);display:block;"><span style="position:absolute;top:11px;left:11px;width:12px;height:12px;border-radius:999px;background:radial-gradient(circle,#2dd4bf,#020617);opacity:0.85;"></span></span>
          <!-- True Tone LED Flash (Top-Right) -->
          <span style="position:absolute;top:13px;right:24px;width:17px;height:17px;border-radius:999px;background:radial-gradient(circle,#fffbeb,#fde68a 65%,#ca8a04);border:1.5px solid #cbd5e1;box-shadow:0 0 6px rgba(254,240,138,0.6);display:block;"></span>
          <!-- LiDAR Scanner (Bottom-Right) -->
          <span style="position:absolute;bottom:13px;right:24px;width:17px;height:17px;border-radius:999px;background:#020617;border:1.5px solid #64748b;display:block;"></span>
          <!-- Tiny Mic Dot -->
          <span style="position:absolute;bottom:29px;right:12px;width:4px;height:4px;border-radius:999px;background:#020617;display:block;"></span>
        </button>
        <div style="text-align:right;font-size:10px;font-weight:900;color:#cbd5e1;opacity:0.85;padding-top:6px;">iPhone 16 Pro<br><span style="color:#94a3b8;font-size:9px;">Titanium</span></div>
      </div>
      <!-- Centered Metallic Apple-Style Back Emblem -->
      <div style="text-align:center;margin:22px 0;">
        <div style="display:inline-flex;align-items:center;justify-content:center;width:54px;height:54px;border-radius:999px;background:radial-gradient(circle at 30% 30%,rgba(255,255,255,0.22),rgba(255,255,255,0.04));border:1px solid rgba(255,255,255,0.16);font-size:28px;filter:drop-shadow(0 2px 6px rgba(0,0,0,0.45));"></div>
        <div style="font-size:10px;font-weight:800;color:#cbd5e1;margin-top:8px;">Tap the 3 camera lenses to take a photo or video!</div>
      </div>
      <button id="btnPhoneFlipToFront" type="button" style="width:100%;padding:10px;border-radius:14px;border:1.5px solid rgba(255,255,255,0.25);background:rgba(15,23,42,0.8);color:#fff;font-weight:900;font-size:12px;cursor:pointer;">🔄 Flip to Front Screen</button>
    </div>
    <div id="phoneLockedBox" style="display:none;padding:16px;flex-direction:column;gap:10px;text-align:center;">
      <div style="font-size:36px;">📱🔒</div>
      <div style="font-size:15px;font-weight:900;color:#f8fafc;">You Need an iPhone!</div>
      <div id="phoneLockedInfo" style="font-size:11px;font-weight:700;color:#cbd5e1;line-height:1.45;"></div>
      <button id="btnPhoneBuyNow" type="button" style="width:100%;padding:12px;border-radius:16px;border:none;background:linear-gradient(135deg,#0284c7,#38bdf8);color:#090d16;font-weight:900;font-size:12px;cursor:pointer;">🛒 Buy iPhone 16 Pro ($200)</button>
      <button id="btnPhoneLockedJobs" type="button" style="width:100%;padding:10px;border-radius:14px;border:1px solid rgba(16,185,129,0.5);background:#064e3b;color:#a7f3d0;font-weight:900;font-size:12px;cursor:pointer;">💼 Work a Paris Job for Cash</button>
    </div>
    <div id="phoneAppsBox" style="padding:12px;display:flex;flex-direction:column;gap:8px;max-height:72vh;overflow-y:auto;">
      <div id="phoneStats" style="background:#1e293b;border-radius:14px;padding:9px;font-size:11px;font-weight:800;line-height:1.45;color:#e2e8f0;"></div>
      <button id="btnPhoneCamera" type="button" style="width:100%;text-align:left;background:linear-gradient(135deg,#2563eb,#7c3aed);color:#f8fafc;border:none;border-radius:16px;padding:10px 12px;font-weight:900;cursor:pointer;display:flex;align-items:center;justify-content:space-between;">
        <div><div style="font-size:13px;">📸 iPhone Camera</div><div id="phoneCamSub" style="font-size:10px;opacity:0.9;">Take 3D Photos, Videos &amp; Gallery</div></div>
        <span style="font-size:18px;">📷</span>
      </button>
      <div id="phoneSimBuyBox" style="display:none;background:linear-gradient(135deg,#1e1b4b,#312e81);border:1.5px solid #818cf8;border-radius:16px;padding:9px;text-align:center;flex-direction:column;gap:5px;">
        <div id="phoneSimBuyTitle" style="font-size:11px;font-weight:900;color:#e0e7ff;">📵 No Local SIM Card</div>
        <div id="phoneSimBuyDesc" style="font-size:10px;font-weight:700;color:#c7d2fe;">Get a local 5G SIM card for this country to make calls!</div>
        <button id="btnPhoneBuySim" type="button" style="width:100%;padding:8px;border-radius:12px;border:none;background:linear-gradient(135deg,#38bdf8,#0284c7);color:#090d16;font-weight:900;font-size:11px;cursor:pointer;">📶 Open SIM Store</button>
        <div id="phoneSimMsg" style="display:none;font-size:10px;font-weight:900;"></div>
      </div>
      <div id="phoneSimWelcomeBox" style="display:none;background:#064e3b;border:1.5px solid #34d399;border-radius:14px;padding:8px;text-align:center;font-size:11px;font-weight:900;color:#a7f3d0;"></div>
      <button id="btnPhoneOpenSims" type="button" style="width:100%;text-align:left;background:linear-gradient(135deg,#1e293b,#334155);color:#f8fafc;border:1.5px solid #38bdf8;border-radius:16px;padding:9px 12px;font-weight:900;cursor:pointer;display:flex;align-items:center;justify-content:space-between;">
        <div><div style="font-size:13px;">💳 SIMs</div><div id="phoneSimsBtnSub" style="font-size:10px;color:#7dd3fc;">Manage &amp; Switch SIM Cards</div></div>
        <span style="font-size:16px;">📶</span>
      </button>
      <button id="btnPhoneCallMech" type="button" style="width:100%;text-align:left;background:linear-gradient(135deg,#b45309,#f59e0b);color:#090d16;border:none;border-radius:16px;padding:10px 12px;font-weight:900;cursor:pointer;display:flex;align-items:center;justify-content:space-between;">
        <div><div style="font-size:13px;">🔧 Paris Mechanic</div><div id="phoneMechSub" style="font-size:10px;opacity:0.85;">Call Tow Truck &amp; Fix Car</div></div>
        <span style="font-size:18px;">📞</span>
      </button>
      <button id="btnPhoneCallDoc" type="button" style="width:100%;text-align:left;background:linear-gradient(135deg,#be123c,#f43f5e);color:#fff;border:none;border-radius:16px;padding:10px 12px;font-weight:900;cursor:pointer;display:flex;align-items:center;justify-content:space-between;">
        <div><div style="font-size:13px;">🚑 Paris Doctor (SAMU)</div><div id="phoneDocSub" style="font-size:10px;opacity:0.9;">Call 3D Ambulance (FREE)</div></div>
        <span style="font-size:18px;">📞</span>
      </button>
      <button id="btnPhoneJobs" type="button" style="width:100%;text-align:left;background:linear-gradient(135deg,#047857,#10b981);color:#052e16;border:none;border-radius:16px;padding:10px 12px;font-weight:900;cursor:pointer;display:flex;align-items:center;justify-content:space-between;">
        <div><div style="font-size:13px;">💼 Paris Jobs App</div><div style="font-size:10px;opacity:0.85;">Work &amp; earn cash</div></div>
        <span style="font-size:16px;">💵</span>
      </button>
    </div>
  `;
  host.appendChild(phone);

  // Floating iPhone Store Proximity Banner when near the 3D iPhone Store without an iPhone
  const storeBan = document.createElement('button');
  storeBan.id = 'btnParisIphoneStorePrompt';
  storeBan.type = 'button';
  storeBan.style.cssText = 'display:none;pointer-events:auto;position:absolute;top:124px;left:50%;transform:translateX(-50%);z-index:40;background:linear-gradient(135deg,#0284c7,#38bdf8);color:#090d16;border:2px solid #fff;border-radius:18px;padding:10px 18px;font-weight:900;font-size:12px;cursor:pointer;box-shadow:0 12px 32px rgba(0,0,0,0.6);';
  storeBan.onclick = () => buyParisIphone();
  host.appendChild(storeBan);

  document.getElementById('btnPhoneClose').onclick = () => toggleParisPhone(false);
  const flipBackBtn = document.getElementById('btnPhoneFlipBack');
  const flipFrontBtn = document.getElementById('btnPhoneFlipToFront');
  const backCamLens = document.getElementById('btnPhoneBackCamLens');
  const setPhoneBackMode = (showBack) => {
    c3._phoneShowingBack = !!showBack;
    const backBox = document.getElementById('phoneBackBox');
    const appsBox = document.getElementById('phoneAppsBox');
    if (backBox) backBox.style.display = c3._phoneShowingBack ? 'flex' : 'none';
    if (appsBox) appsBox.style.display = c3._phoneShowingBack ? 'none' : 'flex';
    if (flipBackBtn) flipBackBtn.textContent = c3._phoneShowingBack ? '🔄 Front' : '🔄 Back';
  };
  if (flipBackBtn) flipBackBtn.onclick = () => setPhoneBackMode(!c3._phoneShowingBack);
  if (flipFrontBtn) flipFrontBtn.onclick = () => setPhoneBackMode(false);
  if (backCamLens) backCamLens.onclick = () => { setPhoneBackMode(false); toggleParisPhone(false); if (typeof openParisIphoneCamera === 'function') openParisIphoneCamera(); };
  document.getElementById('btnPhoneBuyNow').onclick = () => buyParisIphone();
  const simBtn = document.getElementById('btnPhoneBuySim');
  if (simBtn) simBtn.onclick = () => buyParisSimCard();
  const openSimsBtn = document.getElementById('btnPhoneOpenSims');
  if (openSimsBtn) openSimsBtn.onclick = () => { toggleParisPhone(false); openMySimsModal(); };
  document.getElementById('btnPhoneLockedJobs').onclick = () => { toggleParisPhone(false); openParisJobsModal(); };
  document.getElementById('btnPhoneCallMech').onclick = () => {
    if (!hasWorkingSimInCurrentCountry()) {
      const curDef = getSimCountryDef(currentCountry);
      if (typeof playSFX === 'function') playSFX('gameover');
      if (typeof addFH6Skill === 'function') addFH6Skill('📵 NEED ' + curDef.flag + ' ' + curDef.name.toUpperCase() + ' SIM TO CALL!', 0);
      const msgEl = document.getElementById('phoneSimMsg');
      if (msgEl) { msgEl.style.display = 'block'; msgEl.style.color = '#fb7185'; msgEl.textContent = '📵 Cannot use another country\'s SIM in ' + curDef.flag + ' ' + curDef.name + '! Buy/insert a ' + curDef.name + ' SIM!'; }
      return;
    }
    toggleParisPhone(false);
    if (c3.carHealth >= 100) {
      if (typeof addFH6Skill === 'function') addFH6Skill('🔧 CAR ALREADY 100%!', 0);
    } else {
      towCarToMechanic();
    }
  };
  document.getElementById('btnPhoneCallDoc').onclick = () => callParisDoctor();
  document.getElementById('btnPhoneJobs').onclick = () => {
    toggleParisPhone(false);
    openParisJobsModal();
  };
  const camBtn = document.getElementById('btnPhoneCamera');
  if (camBtn) camBtn.onclick = () => {
    toggleParisPhone(false);
    if (typeof openParisIphoneCamera === 'function') openParisIphoneCamera();
  };
}

function refreshParisPhoneUI() {
  const lockedBox = document.getElementById('phoneLockedBox');
  const appsBox = document.getElementById('phoneAppsBox');
  const lockInfo = document.getElementById('phoneLockedInfo');
  const buyBtn = document.getElementById('btnPhoneBuyNow');
  const pBtn = document.getElementById('parisPhoneBtn');
  if (pBtn) {
    const keyTxt = typeof formatKeyCode === 'function' ? formatKeyCode(c3Controls.phone) : 'P';
    pBtn.textContent = '📱 Phone (' + keyTxt + ')';
  }
  if (lockedBox && appsBox) {
    lockedBox.style.display = parisHasIphone ? 'none' : 'flex';
    appsBox.style.display = (parisHasIphone && !c3._phoneShowingBack) ? 'flex' : 'none';
  }
  const curX = c3.onFoot ? c3.wx : c3.px;
  const curZ = c3.onFoot ? c3.wz : c3.pz;
  const stPos = c3.iphoneStorePos || { x: -22, z: 99 };
  const dStore = Math.round(Math.hypot(curX - stPos.x, curZ - stPos.z));
  const atStore = dStore < 9.5;
  if (lockInfo) {
    lockInfo.innerHTML = atStore
      ? ('You are at the <span style="color:#38bdf8;font-weight:900">Paris iPhone Store</span>!<br>Cash: <span style="color:#4ade80">$' + carCoins + '</span> / $' + IPHONE_PRICE)
      : ('Visit the blue <span style="color:#38bdf8;font-weight:900">iPhone Store</span> (' + dStore + 'm away on the minimap) to buy your iPhone 16 Pro!<br>Cash: <span style="color:#4ade80">$' + carCoins + '</span> / $' + IPHONE_PRICE);
  }
  if (buyBtn) {
    if (!atStore) {
      buyBtn.textContent = '📍 Drive/Walk to iPhone Store (' + dStore + 'm)';
      buyBtn.disabled = true;
      buyBtn.style.opacity = '0.6';
    } else if (carCoins < IPHONE_PRICE) {
      buyBtn.textContent = '🔒 Need $' + IPHONE_PRICE + ' (Have $' + carCoins + ')';
      buyBtn.disabled = false;
      buyBtn.style.opacity = '0.85';
    } else {
      buyBtn.textContent = '🛒 Buy iPhone 16 Pro ($' + IPHONE_PRICE + ')';
      buyBtn.disabled = false;
      buyBtn.style.opacity = '1';
    }
  }
  const st = document.getElementById('phoneStats');
  const mSub = document.getElementById('phoneMechSub');
  const dSub = document.getElementById('phoneDocSub');
  const sigEl = document.getElementById('phoneSignalStatus');
  const simBox = document.getElementById('phoneSimBuyBox');
  const simWel = document.getElementById('phoneSimWelcomeBox');
  const cost = getMechanicRepairCost();
  const dHp = Math.round(typeof c3.driverHealth === 'number' ? c3.driverHealth : 100);
  const curDef = getSimCountryDef(currentCountry);
  const simWorks = hasWorkingSimInCurrentCountry();
  const actSim = getActiveSimObj();
  const hasLocalOwned = parisOwnedCarrierSims.some(s => s.country === currentCountry);
  const activeDef = actSim ? getSimCountryDef(actSim.country) : null;
  const activeNum = actSim ? actSim.number : '';

  if (sigEl) {
    if (simWorks && actSim) {
      sigEl.textContent = '📶 ' + actSim.carrier;
      sigEl.style.color = '#38bdf8';
    } else if (actSim && activeDef) {
      sigEl.textContent = '📵 NO SERVICE (' + actSim.carrier + ')';
      sigEl.style.color = '#fb7185';
    } else {
      sigEl.textContent = '📵 NO SIM';
      sigEl.style.color = '#fb7185';
    }
  }
  // Update compact '💳 SIMs' button subtitle (keeps iPhone compact even with 40+ SIMs!)
  const simsSub = document.getElementById('phoneSimsBtnSub');
  if (simsSub) {
    const cnt = parisOwnedCarrierSims.length;
    simsSub.textContent = cnt > 0
      ? (cnt + ' SIM' + (cnt === 1 ? '' : 's') + ' owned • Tap to switch or get more')
      : 'No SIMs yet • Tap to open SIM Store';
  }
  // Buy Local SIM at Store Box (shown whenever you don't have a working SIM for this country!)
  if (simBox) {
    simBox.style.display = simWorks ? 'none' : 'flex';
    const bTitle = document.getElementById('phoneSimBuyTitle');
    const bDesc = document.getElementById('phoneSimBuyDesc');
    const bBtn = document.getElementById('btnPhoneBuySim');
    const carriersPreview = (COUNTRY_CARRIERS[currentCountry] || []).map(c => c.name.replace(' 5G', '')).join(' / ');
    if (hasLocalOwned && !simWorks) {
      if (bTitle) bTitle.textContent = '⚠️ Wrong Country SIM Inserted!';
      if (bDesc) bDesc.textContent = 'You already own a ' + curDef.flag + ' ' + curDef.name + ' SIM! Tap below to insert it.';
      if (bBtn) bBtn.textContent = '💳 Insert ' + curDef.flag + ' ' + curDef.name + ' SIM';
    } else {
      if (bTitle) bTitle.textContent = actSim
        ? ('📵 ' + actSim.carrier + ' Blocked in ' + curDef.flag + ' ' + curDef.name + '!')
        : ('📵 No ' + curDef.flag + ' ' + curDef.name + ' SIM Card');
      if (bDesc) bDesc.textContent = 'Go to the blue Store (' + dStore + 'm) to buy ' + carriersPreview + ' SIM!';
      if (bBtn) bBtn.textContent = atStore
        ? ('🏪 Open SIM Store (' + carriersPreview + ')')
        : ('📍 Go to SIM Store (' + dStore + 'm)');
    }
  }
  if (simWel) {
    if (simWorks && actSim && c3._justBoughtSim === actSim.id) {
      simWel.style.display = 'block';
      simWel.innerHTML = '✅ ' + actSim.carrier + ' Activated!<br>Your Number: <span style="color:#fff;font-size:12px;">' + activeNum + '</span>';
    } else {
      simWel.style.display = 'none';
    }
  }
  if (st) {
    const locLine = '🌍 In: <span style="color:#38bdf8">' + curDef.flag + ' ' + curDef.name + ' (' + curDef.city + ')</span>';
    const numLine = (simWorks && actSim)
      ? ('<br>📞 ' + actSim.carrier + ': <span style="color:#fde047">' + activeNum + '</span>')
      : (actSim
        ? ('<br>📵 <span style="color:#fb7185">' + actSim.carrier + ' has NO SERVICE here!</span>')
        : '<br>📵 <span style="color:#fb7185">No SIM Card (Go to Store!)</span>');
    st.innerHTML = `${locLine} &nbsp;|&nbsp; 💵 <span style="color:#4ade80">$${carCoins}</span>${numLine}<br>🏎️ Car HP: <span style="color:${c3.carHealth < 40 ? '#fb7185' : '#38bdf8'}">${Math.round(c3.carHealth)}%</span> &nbsp;|&nbsp; ❤️ Driver: <span style="color:${dHp < 60 ? '#fb7185' : '#4ade80'}">${dHp}%</span>`;
  }
  if (mSub) mSub.textContent = !simWorks ? ('📵 Need ' + curDef.flag + ' ' + curDef.name + ' SIM to call') : (cost > 0 ? ('Tow & Fix Cost: $' + cost) : 'Car is 100% Healthy!');
  if (dSub) dSub.textContent = !simWorks ? ('📵 Need ' + curDef.flag + ' ' + curDef.name + ' SIM to call') : (c3.docState !== 'idle' ? '🚑 Ambulance on the way!' : (carCoins >= 50 ? 'Call 3D Ambulance ($50)' : 'Emergency Ambulance (FREE)'));
  const cSub = document.getElementById('phoneCamSub');
  if (cSub && typeof getIphonePhotosList === 'function') {
    const cnt = getIphonePhotosList().length;
    cSub.textContent = cnt > 0 ? ('Take Photos • ' + cnt + ' Saved in Gallery') : 'Take 3D Photos & View Gallery';
  }
}

function isUsingParisPhone() {
  if (c3.phoneOpen || c3.iphoneCameraOpen) return true;
  const simsM = document.getElementById('parisMySimsModal');
  if (simsM && simsM.style.display === 'flex') return true;
  return false;
}

function buildHeld3DIphoneMesh() {
  const g = new THREE.Group();
  const bodyMat = new THREE.MeshStandardMaterial({ color: '#475569', metalness: 0.72, roughness: 0.25 });
  const scrMat = new THREE.MeshBasicMaterial({ color: '#38bdf8' });
  const darkMat = new THREE.MeshStandardMaterial({ color: '#020617', metalness: 0.9, roughness: 0.1 });
  const ringMat = new THREE.MeshStandardMaterial({ color: '#e2e8f0', metalness: 0.92, roughness: 0.12 });
  // Titanium iPhone 16 Pro Chassis
  const body = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.48, 0.045), bodyMat);
  g.add(body);
  // Bright Glowing Front Screen (+Z facing the player's eyes) + Dynamic Island
  const scr = new THREE.Mesh(new THREE.PlaneGeometry(0.21, 0.44), scrMat);
  scr.position.z = 0.024; g.add(scr);
  const isl = new THREE.Mesh(new THREE.BoxGeometry(0.068, 0.018, 0.008), darkMat);
  isl.position.set(0, 0.18, 0.026); g.add(isl);
  // Iconic Apple Triple-Lens Camera Plateau on the Back (-Z)
  const bump = new THREE.Mesh(new THREE.BoxGeometry(0.115, 0.115, 0.014), new THREE.MeshStandardMaterial({ color: '#334155', metalness: 0.6, roughness: 0.25 }));
  bump.position.set(0.045, 0.155, -0.026); g.add(bump);
  [[0.072, 0.184], [0.072, 0.126], [0.018, 0.155]].forEach(([lx, ly]) => {
    const r = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.014, 12), ringMat);
    r.rotation.x = Math.PI / 2; r.position.set(lx, ly, -0.034); g.add(r);
    const l = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.016, 12), darkMat);
    l.rotation.x = Math.PI / 2; l.position.set(lx, ly, -0.035); g.add(l);
  });
  const fl = new THREE.Mesh(new THREE.CylinderGeometry(0.010, 0.010, 0.012, 10), new THREE.MeshBasicMaterial({ color: '#fef08a' }));
  fl.rotation.x = Math.PI / 2; fl.position.set(0.018, 0.192, -0.033); g.add(fl);
  return g;
}

function toggleParisPhone(forceState) {
  initParisPhoneUI();
  c3.phoneOpen = typeof forceState === 'boolean' ? forceState : !c3.phoneOpen;
  const phone = document.getElementById('parisPhoneModal');
  if (phone) phone.style.display = c3.phoneOpen ? 'block' : 'none';
  if (c3.phoneOpen) refreshParisPhoneUI();
}

window.addEventListener('keydown', (e) => {
  if (!e.isTrusted) return;
  if (typeof isReal3DCarActive === 'function' && !isReal3DCarActive()) return;
  if (c3RebindingKey) return;
  if (c3Controls.phone && e.code === c3Controls.phone) toggleParisPhone();
});

// ============================================================================
// ⚙️ PARIS RACING CONTROLS VIEWER & CUSTOM KEYBIND EDITOR (100% Pure JS!)
// Click "⚙️ Controls" at top-right to view or rebind any key!
// ============================================================================
const DEFAULT_PARIS_CONTROLS = {
  gas:        'KeyW',
  brake:      'KeyS',
  left:       'KeyA',
  right:      'KeyD',
  handbrake:  'Space',
  gearUp:     'KeyE',
  gearDown:   'KeyQ',
  camera:     'KeyC',
  phone:      'KeyP',
  jobs:       'KeyJ',
  mechanic:   'KeyB',
  exitCar:    'KeyX',
  engine:     'KeyI',
  horn:       'KeyH',
  blinkLeft:  'KeyF',
  blinkRight: 'KeyG',
  rewind:     'KeyR'
};

const CONTROL_LABELS = [
  ['gas',        '⬆️ Gas / Accelerate'],
  ['brake',      '⬇️ Brake (Stop Only)'],
  ['left',       '⬅️ Steer Left'],
  ['right',      '➡️ Steer Right'],
  ['handbrake',  '🛑 Handbrake'],
  ['gearUp',     '⚙️ Shift Gear Up'],
  ['gearDown',   '⚙️ Shift Gear Down'],
  ['camera',     '🎥 Change Camera'],
  ['phone',      '📱 Open Phone (Doctor / Mechanic)'],
  ['jobs',       '💼 Open Paris Jobs'],
  ['mechanic',   '🚛 Call Mechanic / Fix Car'],
  ['exitCar',    '🚶 Exit / Enter Car'],
  ['engine',     '🔑 Turn Car Engine ON / OFF'],
  ['horn',       '📯 Car Horn'],
  ['blinkLeft',  '◀️ Left Turn Signal'],
  ['blinkRight', '▶️ Right Turn Signal'],
  ['rewind',     '⏪ Rewind']
];

let c3Controls = Object.assign({}, DEFAULT_PARIS_CONTROLS);
try {
  const savedC = JSON.parse(localStorage.getItem('parisControls_v1') || 'null');
  if (savedC && typeof savedC === 'object') c3Controls = Object.assign({}, DEFAULT_PARIS_CONTROLS, savedC);
} catch (e) {}
// Sanitize any previously saved duplicate keyboard bindings so NO key can ever do 2 things!
(function dedupeKb() {
  const seen = new Set();
  Object.keys(c3Controls).forEach(k => {
    const v = c3Controls[k];
    if (v && seen.has(v)) c3Controls[k] = '';
    else if (v) seen.add(v);
  });
})();

// PS5 DualSense Controller Default Button Indices (Standard Gamepad API)
const DEFAULT_PS5_CONTROLS = {
  gas:        7,  // R2
  brake:      6,  // L2
  handbrake:  5,  // R1
  gearUp:     0,  // Cross (✕)
  gearDown:   2,  // Square (□)
  camera:     4,  // L1
  phone:      13, // D-Pad Down
  jobs:       9,  // Options
  mechanic:   8,  // Create / Share
  exitCar:    12, // D-Pad Up
  horn:       1,  // Circle (○)
  blinkLeft:  14, // D-Pad Left
  blinkRight: 15, // D-Pad Right
  rewind:     3   // Triangle (△)
};

const PS5_BTN_NAMES = {
  0: '✕ Cross', 1: '○ Circle', 2: '□ Square', 3: '△ Triangle',
  4: 'L1', 5: 'R1', 6: 'L2', 7: 'R2',
  8: 'Create', 9: 'Options', 10: 'L3', 11: 'R3',
  12: 'D-Pad ▲', 13: 'D-Pad ▼', 14: 'D-Pad ◀', 15: 'D-Pad ▶',
  16: 'PS', 17: 'Touchpad'
};

let c3PS5Controls = Object.assign({}, DEFAULT_PS5_CONTROLS);
try {
  const savedP = JSON.parse(localStorage.getItem('parisPS5Controls_v1') || 'null');
  if (savedP && typeof savedP === 'object') c3PS5Controls = Object.assign({}, DEFAULT_PS5_CONTROLS, savedP);
} catch (e) {}
// Sanitize any previously saved duplicate PS5 bindings so NO PS5 button can ever do 2 things!
(function dedupePS5() {
  const seen = new Set();
  Object.keys(c3PS5Controls).forEach(k => {
    const v = c3PS5Controls[k];
    if (typeof v === 'number' && v >= 0) {
      if (seen.has(v)) c3PS5Controls[k] = -1;
      else seen.add(v);
    }
  });
})();

const c3PS5Live = { gas: 0, brake: 0, steer: 0, handbrake: false, connected: false, name: '' };
const c3PS5PrevBtns = {};
let c3ControlsTab = 'keyboard'; // 'keyboard' | 'ps5'
let c3RebindingPS5 = null;

function savePS5Controls() {
  try { localStorage.setItem('parisPS5Controls_v1', JSON.stringify(c3PS5Controls)); } catch (e) {}
}

function triggerParisAction(action) {
  if (action === 'phone') toggleParisPhone();
  else if (action === 'jobs') openParisJobsModal();
  else if (action === 'mechanic') handleMechanicKeyOrButton();
  else if (action === 'engine') toggleCarEngine();
  else if (action === 'horn') { if (typeof playRealCarHorn === 'function') playRealCarHorn(); }
  else if (action === 'blinkLeft') { c3.blinkSignal = c3.blinkSignal === -1 ? 0 : -1; c3.blinkStartHeading = c3.heading; c3.blinkTurned = false; if (typeof playSFX === 'function') playSFX('eat'); }
  else if (action === 'blinkRight') { c3.blinkSignal = c3.blinkSignal === 1 ? 0 : 1; c3.blinkStartHeading = c3.heading; c3.blinkTurned = false; if (typeof playSFX === 'function') playSFX('eat'); }
  else if (c3._actions && typeof c3._actions[action] === 'function') {
    c3._actions[action]();
  }
}

function pollParisPS5Controller() {
  const pads = navigator.getGamepads ? navigator.getGamepads() : [];
  let gp = null;
  for (let i = 0; i < pads.length; i++) {
    if (pads[i] && pads[i].connected) { gp = pads[i]; break; }
  }
  c3PS5Live.connected = !!gp;
  if (!gp) {
    c3PS5Live.gas = 0; c3PS5Live.brake = 0; c3PS5Live.steer = 0; c3PS5Live.handbrake = false;
    return;
  }
  c3PS5Live.name = gp.id || 'PS5 DualSense';

  // If user is currently rebinding a PS5 button in the Controls modal, capture the first newly pressed button!
  // Enforce strict 1-to-1 mapping: clear any other action that previously used this button so NO button ever does 2 things!
  if (c3RebindingPS5) {
    for (let bi = 0; bi < gp.buttons.length; bi++) {
      const pressed = gp.buttons[bi] && (gp.buttons[bi].pressed || gp.buttons[bi].value > 0.5);
      if (pressed && !c3PS5PrevBtns[bi]) {
        Object.keys(c3PS5Controls).forEach(k => {
          if (k !== c3RebindingPS5 && c3PS5Controls[k] === bi) c3PS5Controls[k] = -1;
        });
        c3PS5Controls[c3RebindingPS5] = bi;
        savePS5Controls();
        c3RebindingPS5 = null;
        if (typeof playSFX === 'function') playSFX('eat');
        renderParisControlsList();
        break;
      }
    }
    for (let bi = 0; bi < gp.buttons.length; bi++) {
      c3PS5PrevBtns[bi] = !!(gp.buttons[bi] && (gp.buttons[bi].pressed || gp.buttons[bi].value > 0.5));
    }
    return;
  }

  // Smooth Analog Left Stick Steering & Walking (with 0.14 deadzone)
  const rawX = (gp.axes && gp.axes.length > 0) ? gp.axes[0] : 0;
  const rawY = (gp.axes && gp.axes.length > 1) ? gp.axes[1] : 0;
  c3PS5Live.steer = Math.abs(rawX) > 0.14 ? rawX : 0;
  c3PS5Live.stickY = Math.abs(rawY) > 0.14 ? rawY : 0;
  const bVal = (idx) => (idx >= 0 && gp.buttons[idx] ? (gp.buttons[idx].value || (gp.buttons[idx].pressed ? 1 : 0)) : 0);
  c3PS5Live.gas = bVal(c3PS5Controls.gas);
  c3PS5Live.brake = bVal(c3PS5Controls.brake);
  c3PS5Live.handbrake = bVal(c3PS5Controls.handbrake) > 0.4;

  // Edge-triggered PS5 action buttons
  const actions = ['gearUp', 'gearDown', 'camera', 'phone', 'jobs', 'mechanic', 'exitCar', 'horn', 'blinkLeft', 'blinkRight', 'rewind'];
  actions.forEach(act => {
    const idx = c3PS5Controls[act];
    const nowDown = bVal(idx) > 0.5;
    if (nowDown && !c3PS5PrevBtns[idx]) triggerParisAction(act);
  });
  for (let bi = 0; bi < gp.buttons.length; bi++) {
    c3PS5PrevBtns[bi] = bVal(bi) > 0.5;
  }
}

const c3HeldKeys = {};
let c3RebindingKey = null;

function isCustomKeyHeld(action) {
  return !!(c3Controls[action] && c3HeldKeys[c3Controls[action]]);
}

function formatKeyCode(code) {
  if (!code) return 'Unbound';
  if (code.startsWith('Key')) return code.slice(3);
  if (code.startsWith('Digit')) return code.slice(5);
  if (code === 'Space') return 'SPACE';
  return code.replace('Arrow', 'Arrow ');
}

function saveParisControls() {
  try { localStorage.setItem('parisControls_v1', JSON.stringify(c3Controls)); } catch (e) {}
  if (typeof refreshParisPhoneUI === 'function') refreshParisPhoneUI();
}

function renderParisControlsList() {
  const list = document.getElementById('parisControlsList');
  const tabKb = document.getElementById('btnTabKb');
  const tabPs = document.getElementById('btnTabPs5');
  const psStat = document.getElementById('ps5ConnStatus');
  if (tabKb) tabKb.style.background = c3ControlsTab === 'keyboard' ? '#0284c7' : '#1e293b';
  if (tabPs) tabPs.style.background = c3ControlsTab === 'ps5' ? '#6366f1' : '#1e293b';
  if (psStat) {
    psStat.style.display = c3ControlsTab === 'ps5' ? 'block' : 'none';
    psStat.textContent = c3PS5Live.connected
      ? ('🟢 Connected: ' + c3PS5Live.name + '  |  Left Stick = Steer')
      : '⚪ Connect your PS5 DualSense via Bluetooth or USB-C & press any button (Left Stick = Steer)';
  }
  if (!list) return;
  list.innerHTML = '';

  if (c3ControlsTab === 'keyboard') {
    CONTROL_LABELS.forEach(([key, label]) => {
      const row = document.createElement('div');
      row.style.cssText = 'display:flex;align-items:center;justify-content:space-between;gap:10px;padding:7px 10px;border-radius:12px;background:#1e293b;border:1px solid rgba(255,255,255,0.08);';
      const lbl = document.createElement('span');
      lbl.textContent = label;
      lbl.style.cssText = 'font-size:12px;font-weight:800;color:#e2e8f0;';
      const btn = document.createElement('button');
      btn.type = 'button';
      const isListening = (c3RebindingKey === key);
      btn.textContent = isListening ? 'Press any key...' : formatKeyCode(c3Controls[key]);
      btn.style.cssText = isListening
        ? 'min-width:96px;padding:5px 10px;border-radius:9px;border:2px solid #facc15;background:#f59e0b;color:#090d16;font-size:11px;font-weight:900;cursor:pointer;'
        : 'min-width:74px;padding:5px 10px;border-radius:9px;border:1px solid rgba(56,189,248,0.5);background:#0f172a;color:#38bdf8;font-size:11px;font-weight:900;cursor:pointer;';
      btn.onclick = () => {
        c3RebindingKey = isListening ? null : key;
        c3RebindingPS5 = null;
        renderParisControlsList();
      };
      row.appendChild(lbl);
      row.appendChild(btn);
      list.appendChild(row);
    });
  } else {
    // PS5 DualSense Button Mapping List (click any button to remap with your PS5 controller!)
    const ps5Rows = CONTROL_LABELS.filter(([k]) => k !== 'left' && k !== 'right');
    ps5Rows.forEach(([key, label]) => {
      const row = document.createElement('div');
      row.style.cssText = 'display:flex;align-items:center;justify-content:space-between;gap:10px;padding:7px 10px;border-radius:12px;background:#1e293b;border:1px solid rgba(255,255,255,0.08);';
      const lbl = document.createElement('span');
      lbl.textContent = label;
      lbl.style.cssText = 'font-size:12px;font-weight:800;color:#e2e8f0;';
      const btn = document.createElement('button');
      btn.type = 'button';
      const isListening = (c3RebindingPS5 === key);
      const bIdx = c3PS5Controls[key];
      btn.textContent = isListening ? 'Press PS5 btn...' : (bIdx < 0 ? 'Unbound' : (PS5_BTN_NAMES[bIdx] || ('Btn ' + bIdx)));
      btn.style.cssText = isListening
        ? 'min-width:106px;padding:5px 10px;border-radius:9px;border:2px solid #facc15;background:#f59e0b;color:#090d16;font-size:11px;font-weight:900;cursor:pointer;'
        : 'min-width:86px;padding:5px 10px;border-radius:9px;border:1px solid rgba(129,140,248,0.6);background:#0f172a;color:#a5b4fc;font-size:11px;font-weight:900;cursor:pointer;';
      btn.onclick = () => {
        c3RebindingPS5 = isListening ? null : key;
        c3RebindingKey = null;
        renderParisControlsList();
      };
      row.appendChild(lbl);
      row.appendChild(btn);
      list.appendChild(row);
    });
  }
}

function toggleParisControlsModal(forceOpen) {
  initParisControlsUI();
  const modal = document.getElementById('parisControlsModal');
  if (!modal) return;
  const open = typeof forceOpen === 'boolean' ? forceOpen : (modal.style.display === 'none');
  modal.style.display = open ? 'flex' : 'none';
  c3RebindingKey = null;
  c3RebindingPS5 = null;
  if (open) renderParisControlsList();
}

function initParisControlsUI() {
  if (document.getElementById('parisControlsBtn')) return;
  const host = document.getElementById('car3DHudOverlay') || document.body;
  const topBar = getParisTopRightBar();

  // Floating ⚙️ Controls Button inside clean flex bar (never overlaps!)
  const cBtn = document.createElement('button');
  cBtn.id = 'parisControlsBtn';
  cBtn.type = 'button';
  cBtn.textContent = '⚙️ Controls';
  cBtn.style.cssText = 'pointer-events:auto;background:linear-gradient(135deg,#0284c7,#0369a1);color:#f8fafc;border:2px solid #7dd3fc;border-radius:14px;padding:7px 12px;font-weight:900;font-size:12px;cursor:pointer;box-shadow:0 8px 24px rgba(0,0,0,0.55);white-space:nowrap;';
  cBtn.onclick = () => toggleParisControlsModal();
  topBar.appendChild(cBtn);

  // Keep the bottom-right toolbar ultra-clean: ONLY show Garage & Jobs!
  const garBtn = document.getElementById('btnCar3DGarage');
  if (garBtn && garBtn.parentElement) {
    Array.from(garBtn.parentElement.children).forEach(ch => {
      if (ch.id !== 'btnCar3DGarage' && ch.id !== 'btnCar3DJobs') {
        ch.style.display = 'none';
      }
    });
  }

  // Full Controls & Keybind Editor Modal (with ⌨️ Keyboard & 🎮 PS5 Controller Tabs!)
  const modal = document.createElement('div');
  modal.id = 'parisControlsModal';
  modal.style.cssText = 'display:none;pointer-events:auto;position:absolute;inset:0;z-index:65;background:rgba(2,6,23,0.78);backdrop-filter:blur(6px);align-items:center;justify-content:center;padding:16px;font-family:system-ui,sans-serif;';
  modal.innerHTML = `
    <div style="width:100%;max-width:460px;max-height:85vh;background:#0f172a;border:2px solid rgba(56,189,248,0.45);border-radius:24px;box-shadow:0 24px 60px rgba(0,0,0,0.8);display:flex;flex-direction:column;overflow:hidden;color:#fff;">
      <div style="padding:14px 18px;background:linear-gradient(90deg,#1e293b,#0f172a);border-bottom:1px solid rgba(255,255,255,0.1);display:flex;align-items:center;justify-content:space-between;">
        <div>
          <div style="font-size:16px;font-weight:900;">⚙️ Paris Racing Controls</div>
          <div style="font-size:11px;color:#94a3b8;font-weight:700;">Customize Keyboard or PS5 DualSense Controller!</div>
        </div>
        <button id="btnControlsClose" type="button" style="width:30px;height:30px;border-radius:999px;background:rgba(255,255,255,0.14);color:#fff;border:none;font-weight:900;cursor:pointer;">✕</button>
      </div>
      <div style="display:flex;gap:8px;padding:10px 14px 4px;background:#0f172a;">
        <button id="btnTabKb" type="button" style="flex:1;padding:8px;border-radius:12px;border:1px solid rgba(255,255,255,0.15);color:#fff;font-size:12px;font-weight:900;cursor:pointer;background:#0284c7;">⌨️ Keyboard</button>
        <button id="btnTabPs5" type="button" style="flex:1;padding:8px;border-radius:12px;border:1px solid rgba(255,255,255,0.15);color:#fff;font-size:12px;font-weight:900;cursor:pointer;background:#1e293b;">🎮 PS5 Controller</button>
      </div>
      <div id="ps5ConnStatus" style="display:none;margin:6px 14px 0;padding:8px 10px;border-radius:10px;background:#1e1b4b;border:1px solid rgba(129,140,248,0.4);font-size:11px;font-weight:800;color:#c7d2fe;"></div>
      <div id="parisControlsList" style="padding:12px 14px;overflow-y:auto;display:flex;flex-direction:column;gap:7px;flex:1;"></div>
      <div style="padding:12px 16px;border-top:1px solid rgba(255,255,255,0.1);display:flex;justify-content:space-between;align-items:center;gap:10px;background:#090d16;">
        <button id="btnControlsReset" type="button" style="padding:8px 14px;border-radius:12px;background:#334155;color:#f8fafc;border:1px solid rgba(255,255,255,0.15);font-size:12px;font-weight:800;cursor:pointer;">🔄 Reset Defaults</button>
        <button id="btnControlsDone" type="button" style="padding:8px 18px;border-radius:12px;background:#10b981;color:#052e16;border:none;font-size:12px;font-weight:900;cursor:pointer;">✅ Done</button>
      </div>
    </div>
  `;
  host.appendChild(modal);

  document.getElementById('btnTabKb').onclick = () => { c3ControlsTab = 'keyboard'; c3RebindingPS5 = null; renderParisControlsList(); };
  document.getElementById('btnTabPs5').onclick = () => { c3ControlsTab = 'ps5'; c3RebindingKey = null; renderParisControlsList(); };
  document.getElementById('btnControlsClose').onclick = () => toggleParisControlsModal(false);
  document.getElementById('btnControlsDone').onclick = () => toggleParisControlsModal(false);
  document.getElementById('btnControlsReset').onclick = () => {
    if (c3ControlsTab === 'ps5') {
      c3PS5Controls = Object.assign({}, DEFAULT_PS5_CONTROLS);
      c3RebindingPS5 = null;
      savePS5Controls();
    } else {
      c3Controls = Object.assign({}, DEFAULT_PARIS_CONTROLS);
      c3RebindingKey = null;
      saveParisControls();
    }
    renderParisControlsList();
    if (typeof playSFX === 'function') playSFX('eat');
  };
}

window.addEventListener('keydown', (e) => {
  if (!e.isTrusted) return; // Only track real physical keyboard presses!
  if (c3RebindingKey) {
    e.preventDefault();
    e.stopPropagation();
    if (e.code !== 'Escape') {
      // Enforce strict 1-to-1 mapping: unbind any other action that previously used this key!
      Object.keys(c3Controls).forEach(k => {
        if (k !== c3RebindingKey && c3Controls[k] === e.code) c3Controls[k] = '';
      });
      c3Controls[c3RebindingKey] = e.code;
      saveParisControls();
      if (typeof playSFX === 'function') playSFX('eat');
    }
    c3RebindingKey = null;
    renderParisControlsList();
    return;
  }
  if (e.code === 'Space' && typeof isReal3DCarActive === 'function' && isReal3DCarActive()) {
    e.preventDefault(); // Prevent Space (Handbrake) from accidentally clicking any focused HUD button!
    if (document.activeElement && document.activeElement.tagName === 'BUTTON') document.activeElement.blur();
  }
  c3HeldKeys[e.code] = true;
}, true);

window.addEventListener('keyup', (e) => {
  if (!e.isTrusted) return;
  c3HeldKeys[e.code] = false;
}, true);

setTimeout(() => { initParisPhoneUI(); initParisControlsUI(); initParisMapUI(); saveParisControls(); }, 250);
window.addEventListener('load', () => { initParisPhoneUI(); initParisControlsUI(); initParisMapUI(); saveParisControls(); });

// ============================================================================
// 🗺️ FULL INTERACTIVE PARIS GPS MAP (Press M or click 🗺️ Map!)
// Shows all Paris roads, buildings, Seine River, Eiffel Tower, Louvre,
// Paris Mechanic, iPhone Store, Active Job, Tow Truck, Ambulance & Click-to-Pin GPS!
// ============================================================================
c3.mapOpen = false;
c3.gpsPin = null;
c3.gpsBeacon = null;

function setParisGpsPin(wx, wz, label) {
  if (c3.gpsBeacon && c3.scene) c3.scene.remove(c3.gpsBeacon);
  c3.gpsBeacon = null;
  if (wx === null || wz === null) {
    c3.gpsPin = null;
    const gEl = document.getElementById('parisGpsHudPill');
    if (gEl) gEl.style.display = 'none';
    if (c3.mapOpen) drawFullParisMap();
    return;
  }
  c3.gpsPin = { x: wx, z: wz, label: label || 'GPS Waypoint' };
  if (c3.scene) {
    const grp = new THREE.Group();
    const beam = new THREE.Mesh(
      new THREE.CylinderGeometry(1.1, 1.1, 34, 14, 1, true),
      new THREE.MeshBasicMaterial({ color: '#a855f7', transparent: true, opacity: 0.30, side: THREE.DoubleSide, depthWrite: false })
    );
    beam.position.y = 17;
    const ring = new THREE.Mesh(
      new THREE.RingGeometry(1.8, 2.5, 24),
      new THREE.MeshBasicMaterial({ color: '#c084fc', transparent: true, opacity: 0.85, side: THREE.DoubleSide })
    );
    ring.rotation.x = -Math.PI / 2; ring.position.y = 0.14;
    grp.add(beam, ring);
    grp.position.set(wx, 0, wz);
    c3.scene.add(grp);
    c3.gpsBeacon = grp;
  }
  if (typeof playSFX === 'function') playSFX('eat');
  if (c3.mapOpen) drawFullParisMap();
}

function drawFullParisMap() {
  const cv = document.getElementById('parisFullMapCanvas');
  if (!cv) return;
  const ctx = cv.getContext('2d');
  const W = cv.width, H = cv.height;
  const toX = (wx) => ((wx + 190) / 380) * W;
  const toY = (wz) => ((wz + 190) / 380) * H;
  const sc = W / 380;

  // Base Paris city background
  ctx.fillStyle = '#0f172a';
  ctx.fillRect(0, 0, W, H);

  // River Seine (West side)
  ctx.fillStyle = '#1d4ed8';
  ctx.fillRect(0, 0, toX(-160), H);
  ctx.fillStyle = '#93c5fd';
  ctx.font = '900 11px system-ui, sans-serif';
  ctx.save(); ctx.translate(16, H / 2); ctx.rotate(-Math.PI / 2);
  ctx.textAlign = 'center'; ctx.fillText('RIVER SEINE', 0, 0); ctx.restore();

  // Green Park Lawns
  ctx.fillStyle = '#14532d';
  [[-55, -55], [55, -55], [-55, 55], [55, 55]].forEach(([lx, lz]) => {
    ctx.fillRect(toX(lx - 38), toY(lz - 38), 76 * sc, 76 * sc);
  });

  // Paris Boulevards & Outer Circuit Ring
  ctx.strokeStyle = '#334155';
  ctx.lineWidth = 14 * sc;
  ctx.lineJoin = 'round';
  ctx.beginPath();
  ctx.roundRect(toX(-110), toY(-110), 220 * sc, 220 * sc, 24 * sc);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(toX(0), toY(-110)); ctx.lineTo(toX(0), toY(110));
  ctx.moveTo(toX(-110), toY(0)); ctx.lineTo(toX(110), toY(0));
  ctx.stroke();

  // Subtle dashed road centerlines
  ctx.strokeStyle = 'rgba(255,255,255,0.28)';
  ctx.lineWidth = 1.2;
  ctx.setLineDash([5, 5]);
  ctx.beginPath();
  ctx.roundRect(toX(-110), toY(-110), 220 * sc, 220 * sc, 24 * sc);
  ctx.moveTo(toX(0), toY(-110)); ctx.lineTo(toX(0), toY(110));
  ctx.moveTo(toX(-110), toY(0)); ctx.lineTo(toX(110), toY(0));
  ctx.stroke();
  ctx.setLineDash([]);

  // Haussmann Buildings
  ctx.fillStyle = '#475569';
  const bSpots = [
    [-30,-34],[-30,-68],[-68,-34],[-68,-68],[30,-34],[30,-68],[68,-34],[68,-68],
    [-30,34],[-30,68],[-68,34],[-68,68],[30,34],[30,68],[68,34],[68,68],
    [-136,-65],[-136,-22],[-136,22],[-136,65],[136,-65],[136,-22],[136,22],[136,65],
    [-65,-136],[-22,-136],[22,-136],[65,-136],[-65,136],[-22,136],[22,136],[65,136]
  ];
  bSpots.forEach(([bx, bz]) => {
    ctx.fillRect(toX(bx - 9), toY(bz - 8), 18 * sc, 16 * sc);
  });

  // Helper for crisp map landmark badges
  const drawPin = (wx, wz, col, icon, label) => {
    const x = toX(wx), y = toY(wz);
    ctx.fillStyle = col;
    ctx.beginPath(); ctx.arc(x, y, 9, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#fff'; ctx.lineWidth = 2; ctx.stroke();
    ctx.font = '11px system-ui, sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(icon, x, y + 0.5);
    if (label) {
      ctx.font = '900 10px system-ui, sans-serif';
      ctx.fillStyle = '#f8fafc';
      ctx.fillText(label, x, y + 17);
    }
  };

  // Landmarks & Key Locations
  drawPin(0, -155, '#b45309', '🗼', 'Eiffel Tower');
  drawPin(55, -55, '#0284c7', '🔺', 'Louvre');
  drawPin(0, -56, '#78716c', '🏛️', '');
  drawPin(0, 56, '#78716c', '🏛️', '');
  drawPin(22, 96, '#10b981', '🔧', 'Mechanic');
  drawPin(-22, 96, '#38bdf8', '📱', 'iPhone Store');
  drawPin(-22, 119, '#ef4444', '🚗', 'Car Store');
  drawPin(-104, -104, '#0ea5e9', '✈️', 'Airport');

  // Always show all 3 Paris Job Buildings right on the map (synced 1:1 with PARIS_JOBS_DEF!)
  const mapJobHubs = [
    { key: 'cafe',    x: PARIS_JOBS_DEF.cafe.hub.x,    z: PARIS_JOBS_DEF.cafe.hub.z,    col: '#d97706', icon: '🥐', label: 'Café ($60)' },
    { key: 'courier', x: PARIS_JOBS_DEF.courier.hub.x, z: PARIS_JOBS_DEF.courier.hub.z, col: '#0284c7', icon: '📦', label: 'Courier ($85)' },
    { key: 'taxi',    x: PARIS_JOBS_DEF.taxi.hub.x,    z: PARIS_JOBS_DEF.taxi.hub.z,    col: '#c026d3', icon: '🚖', label: 'VIP Hotel ($120)' }
  ];
  mapJobHubs.forEach(jh => drawPin(jh.x, jh.z, jh.col, jh.icon, jh.label));

  const curX = c3.onFoot ? c3.wx : c3.px;
  const curZ = c3.onFoot ? c3.wz : c3.pz;

  // Active Job Target + Route Line
  if (c3.jobTarget) {
    ctx.strokeStyle = '#facc15'; ctx.lineWidth = 2.5; ctx.setLineDash([6, 4]);
    ctx.beginPath(); ctx.moveTo(toX(curX), toY(curZ)); ctx.lineTo(toX(c3.jobTarget.x), toY(c3.jobTarget.z)); ctx.stroke();
    ctx.setLineDash([]);
    drawPin(c3.jobTarget.x, c3.jobTarget.z, '#eab308', '💼', 'Job');
  }

  // Custom Clicked GPS Waypoint + Route Line
  if (c3.gpsPin) {
    ctx.strokeStyle = '#c084fc'; ctx.lineWidth = 2.5; ctx.setLineDash([6, 4]);
    ctx.beginPath(); ctx.moveTo(toX(curX), toY(curZ)); ctx.lineTo(toX(c3.gpsPin.x), toY(c3.gpsPin.z)); ctx.stroke();
    ctx.setLineDash([]);
    drawPin(c3.gpsPin.x, c3.gpsPin.z, '#9333ea', '📍', c3.gpsPin.label);
  }

  // Live Mechanic Tow Truck & Doctor Ambulance Icons
  if (c3.towTruck && c3.towState !== 'idle') {
    drawPin(c3.towTruck.grp.position.x, c3.towTruck.grp.position.z, '#f59e0b', '🚛', 'Tow');
  }
  if (c3.docAmbulance && c3.docState !== 'idle') {
    drawPin(c3.docAmbulance.grp.position.x, c3.docAmbulance.grp.position.z, '#ef4444', '🚑', 'Doctor');
  }

  // Player Live Position & Direction Arrow
  const px = toX(curX), py = toY(curZ);
  ctx.save();
  ctx.translate(px, py);
  ctx.rotate(-(c3.onFoot ? c3.wyaw : c3.heading));
  ctx.fillStyle = '#ef4444';
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(0, -10); ctx.lineTo(-7, 7); ctx.lineTo(0, 4); ctx.lineTo(7, 7);
  ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.restore();
}

function stepParisMapAndWaypoint() {
  // Smoothly animate 3D hinged Job Building doors + show interactive '🚪 Open/Close Door (O)' prompt on foot!
  if (Array.isArray(c3.jobDoors) && c3.jobDoors.length) {
    let nearDoor = null;
    const ux = c3.onFoot ? c3.wx : c3.px;
    const uz = c3.onFoot ? c3.wz : c3.pz;
    c3.jobDoors.forEach(d => {
      const dist = Math.hypot(ux - d.x, uz - d.z);
      if (c3.onFoot && dist < 4.2) nearDoor = d;
      if (d.isOpen && dist > 14) { d.isOpen = false; d.collider.isOpen = false; }
      if (d._npcHold > 0) d._npcHold--;
      const targetAng = (d.isOpen || d._npcHold > 0) ? -Math.PI * 0.54 : 0;
      d.angle += (targetAng - d.angle) * 0.16;
      d.pivot.rotation.y = d.angle;
    });
    if (typeof updateParisShopCustomers === 'function') updateParisShopCustomers();
    if (typeof stepAirportAndFlight === 'function') stepAirportAndFlight();
    let doorBtn = document.getElementById('btnParisDoorPrompt');
    if (!doorBtn) {
      const host = document.getElementById('car3DHudOverlay') || document.body;
      doorBtn = document.createElement('button');
      doorBtn.id = 'btnParisDoorPrompt';
      doorBtn.type = 'button';
      doorBtn.style.cssText = 'display:none;pointer-events:auto;position:absolute;bottom:140px;left:50%;transform:translateX(-50%);z-index:45;background:linear-gradient(135deg,#f59e0b,#d97706);color:#090d16;border:2px solid #fef08a;border-radius:16px;padding:10px 20px;font-weight:900;font-size:13px;cursor:pointer;box-shadow:0 12px 30px rgba(0,0,0,0.65);';
      doorBtn.onclick = () => toggleNearestJobDoor();
      host.appendChild(doorBtn);
    }
    c3._nearDoor = nearDoor;
    if (nearDoor) {
      doorBtn.style.display = 'block';
      doorBtn.textContent = nearDoor.isOpen
        ? ('🚪 Close ' + nearDoor.label + ' (O)')
        : ('🚪 Open ' + nearDoor.label + ' (O)');
    } else {
      doorBtn.style.display = 'none';
    }
  }
  if (c3.mapOpen && c3.frame % 6 === 0) drawFullParisMap();
  if (c3.gpsPin) {
    const curX = c3.onFoot ? c3.wx : c3.px;
    const curZ = c3.onFoot ? c3.wz : c3.pz;
    const d = Math.hypot(curX - c3.gpsPin.x, curZ - c3.gpsPin.z);
    const pill = document.getElementById('parisGpsHudPill');
    if (pill) {
      pill.style.display = 'block';
      pill.textContent = '📍 ' + c3.gpsPin.label + ': ' + Math.round(d) + 'm';
    }
    if (d < 6.5) {
      if (typeof addFH6Skill === 'function') addFH6Skill('📍 ARRIVED AT ' + c3.gpsPin.label.toUpperCase(), 50);
      setParisGpsPin(null, null);
    }
  }
}

function toggleParisMapModal(forceOpen) {
  initParisMapUI();
  const modal = document.getElementById('parisMapModal');
  if (!modal) return;
  c3.mapOpen = typeof forceOpen === 'boolean' ? forceOpen : !c3.mapOpen;
  modal.style.display = c3.mapOpen ? 'flex' : 'none';
  if (c3.mapOpen) drawFullParisMap();
}

function initParisMapUI() {
  if (document.getElementById('parisMapBtn')) return;
  const host = document.getElementById('car3DHudOverlay') || document.body;
  const topBar = getParisTopRightBar();

  // Floating 🗺️ Map (M) Button inside clean flex bar (never overlaps!)
  const mBtn = document.createElement('button');
  mBtn.id = 'parisMapBtn';
  mBtn.type = 'button';
  mBtn.textContent = '🗺️ Map (M)';
  mBtn.style.cssText = 'pointer-events:auto;background:linear-gradient(135deg,#4f46e5,#7c3aed);color:#f8fafc;border:2px solid #c4b5fd;border-radius:14px;padding:7px 12px;font-weight:900;font-size:12px;cursor:pointer;box-shadow:0 8px 24px rgba(0,0,0,0.55);white-space:nowrap;';
  mBtn.onclick = () => toggleParisMapModal();
  topBar.appendChild(mBtn);

  // 🔑 Car Engine ON/OFF Button inside the clean top-right flex bar!
  const engBtn = document.createElement('button');
  engBtn.id = 'parisEngineBtn';
  engBtn.type = 'button';
  engBtn.style.cssText = 'pointer-events:auto;border-radius:14px;padding:7px 12px;font-weight:900;font-size:12px;cursor:pointer;box-shadow:0 8px 24px rgba(0,0,0,0.55);white-space:nowrap;';
  engBtn.onclick = () => toggleCarEngine();
  topBar.appendChild(engBtn);
  updateCarEngineBtnUI();

  // Live GPS Distance Pill (shown when a waypoint is pinned)
  const gpsPill = document.createElement('div');
  gpsPill.id = 'parisGpsHudPill';
  gpsPill.style.cssText = 'display:none;pointer-events:none;position:absolute;top:120px;left:16px;z-index:35;background:rgba(15,23,42,0.88);color:#d8b4fe;border:1.5px solid #a855f7;border-radius:14px;padding:6px 12px;font-size:11px;font-weight:900;box-shadow:0 6px 20px rgba(0,0,0,0.5);';
  host.appendChild(gpsPill);

  // Full Interactive Paris Map Modal
  const modal = document.createElement('div');
  modal.id = 'parisMapModal';
  modal.style.cssText = 'display:none;pointer-events:auto;position:absolute;inset:0;z-index:66;background:rgba(2,6,23,0.82);backdrop-filter:blur(6px);align-items:center;justify-content:center;padding:14px;font-family:system-ui,sans-serif;';
  modal.innerHTML = `
    <div style="width:100%;max-width:540px;background:#0f172a;border:2px solid rgba(168,85,247,0.55);border-radius:24px;box-shadow:0 24px 60px rgba(0,0,0,0.85);overflow:hidden;color:#fff;display:flex;flex-direction:column;">
      <div style="padding:12px 16px;background:linear-gradient(90deg,#1e1b4b,#0f172a);border-bottom:1px solid rgba(255,255,255,0.1);display:flex;align-items:center;justify-content:space-between;">
        <div>
          <div style="font-size:16px;font-weight:900;">🗺️ Paris Interactive GPS Map</div>
          <div style="font-size:11px;color:#cbd5e1;font-weight:700;">Click anywhere on the map to set a 3D purple GPS waypoint!</div>
        </div>
        <button id="btnMapClose" type="button" style="width:30px;height:30px;border-radius:999px;background:rgba(255,255,255,0.14);color:#fff;border:none;font-weight:900;cursor:pointer;">✕</button>
      </div>
      <div style="padding:12px;display:flex;justify-content:center;background:#090d16;">
        <canvas id="parisFullMapCanvas" width="480" height="420" style="width:100%;max-width:480px;height:auto;border-radius:16px;border:2px solid rgba(255,255,255,0.15);cursor:crosshair;"></canvas>
      </div>
      <div style="padding:10px 14px;background:#0f172a;border-top:1px solid rgba(255,255,255,0.1);display:flex;flex-wrap:wrap;gap:6px;justify-content:center;">
        <button id="btnPinMech" type="button" style="padding:6px 10px;border-radius:10px;background:#065f46;color:#a7f3d0;border:none;font-size:11px;font-weight:900;cursor:pointer;">🔧 Mechanic</button>
        <button id="btnPinCarStore" type="button" style="padding:6px 10px;border-radius:10px;background:#b91c1c;color:#fef08a;border:none;font-size:11px;font-weight:900;cursor:pointer;">🚗 Car Store</button>
        <button id="btnPinIphone" type="button" style="padding:6px 10px;border-radius:10px;background:#0369a1;color:#e0f2fe;border:none;font-size:11px;font-weight:900;cursor:pointer;">📱 iPhone</button>
        <button id="btnMapJobCafe" type="button" style="padding:6px 10px;border-radius:10px;background:#b45309;color:#fef3c7;border:none;font-size:11px;font-weight:900;cursor:pointer;">🥐 Café ($60)</button>
        <button id="btnMapJobCourier" type="button" style="padding:6px 10px;border-radius:10px;background:#0284c7;color:#e0f2fe;border:none;font-size:11px;font-weight:900;cursor:pointer;">📦 Courier ($85)</button>
        <button id="btnMapJobTaxi" type="button" style="padding:6px 10px;border-radius:10px;background:#a21caf;color:#fae8ff;border:none;font-size:11px;font-weight:900;cursor:pointer;">🚖 VIP ($120)</button>
        <button id="btnPinEiffel" type="button" style="padding:6px 10px;border-radius:10px;background:#78350f;color:#fef3c7;border:none;font-size:11px;font-weight:900;cursor:pointer;">🗼 Eiffel</button>
        <button id="btnPinLouvre" type="button" style="padding:6px 10px;border-radius:10px;background:#1d4ed8;color:#dbeafe;border:none;font-size:11px;font-weight:900;cursor:pointer;">🔺 Louvre</button>
        <button id="btnPinClear" type="button" style="padding:6px 10px;border-radius:10px;background:#334155;color:#f8fafc;border:none;font-size:11px;font-weight:900;cursor:pointer;">✕ Clear Pin</button>
      </div>
    </div>
  `;
  host.appendChild(modal);

  document.getElementById('btnMapClose').onclick = () => toggleParisMapModal(false);
  document.getElementById('btnPinMech').onclick = () => setParisGpsPin(22, 99, 'Paris Mechanic');
  document.getElementById('btnPinCarStore').onclick = () => setParisGpsPin(-22, 111.5, 'Paris Car Store');
  document.getElementById('btnPinIphone').onclick = () => setParisGpsPin(-22, 99, 'iPhone Store');
  document.getElementById('btnMapJobCafe').onclick = () => { toggleParisMapModal(false); startParisJob('cafe'); };
  document.getElementById('btnMapJobCourier').onclick = () => { toggleParisMapModal(false); startParisJob('courier'); };
  document.getElementById('btnMapJobTaxi').onclick = () => { toggleParisMapModal(false); startParisJob('taxi'); };
  document.getElementById('btnPinEiffel').onclick = () => setParisGpsPin(0, -135, 'Eiffel Tower');
  document.getElementById('btnPinLouvre').onclick = () => setParisGpsPin(40, -48, 'Louvre Pyramid');
  document.getElementById('btnPinClear').onclick = () => setParisGpsPin(null, null);

  const cv = document.getElementById('parisFullMapCanvas');
  cv.addEventListener('click', (e) => {
    const r = cv.getBoundingClientRect();
    const nx = (e.clientX - r.left) / r.width;
    const ny = (e.clientY - r.top) / r.height;
    const wx = Math.max(-152, Math.min(175, nx * 380 - 190));
    const wz = Math.max(-175, Math.min(175, ny * 380 - 190));
    // If you clicked directly on one of the 3 Job Buildings on the map, start that job!
    const mapJobHubs = [
      { key: 'cafe',    x: PARIS_JOBS_DEF.cafe.hub.x,    z: PARIS_JOBS_DEF.cafe.hub.z },
      { key: 'courier', x: PARIS_JOBS_DEF.courier.hub.x, z: PARIS_JOBS_DEF.courier.hub.z },
      { key: 'taxi',    x: PARIS_JOBS_DEF.taxi.hub.x,    z: PARIS_JOBS_DEF.taxi.hub.z }
    ];
    for (let i = 0; i < mapJobHubs.length; i++) {
      if (Math.hypot(wx - mapJobHubs[i].x, wz - mapJobHubs[i].z) < 16) {
        toggleParisMapModal(false);
        startParisJob(mapJobHubs[i].key);
        return;
      }
    }
    setParisGpsPin(wx, wz, 'GPS Waypoint');
  });
}

function toggleNearestJobDoor() {
  if (!c3._nearDoor) return;
  c3._nearDoor.isOpen = !c3._nearDoor.isOpen;
  c3._nearDoor.collider.isOpen = c3._nearDoor.isOpen;
  if (typeof playSFX === 'function') playSFX('eat');
}

window.addEventListener('keydown', (e) => {
  if (!e.isTrusted) return;
  if (typeof isReal3DCarActive === 'function' && !isReal3DCarActive()) return;
  if (c3RebindingKey) return;
  if (e.code === 'KeyM') toggleParisMapModal();
  if (e.code === 'KeyO') toggleNearestJobDoor();
});

// ============================================================================
// 3D LIVE PARIS SHOP CUSTOMERS (People walk in, queue, order, buy & leave!)
// ============================================================================
const PARIS_CUSTOMER_NAMES = ['Marie', 'Lucas', 'Chloé', 'Léo', 'Camille', 'Hugo', 'Emma', 'Louis', 'Inès', 'Adam', 'Jade', 'Raphaël'];
const PARIS_CAFE_MENU_LIST = [
  { id: 'croissant', icon: '🥐', label: 'Croissant' },
  { id: 'espresso',  icon: '☕', label: 'Espresso' },
  { id: 'baguette',  icon: '🥖', label: 'Baguette' },
  { id: 'macaron',   icon: '🧁', label: 'Macaron' }
];

function makeCustomerBubbleSprite(line1, line2, bgHex, borderHex) {
  const cv = document.createElement('canvas');
  cv.width = 384; cv.height = 128;
  const g = cv.getContext('2d');
  g.clearRect(0, 0, 384, 128);
  g.fillStyle = bgHex || 'rgba(15,23,42,0.92)';
  g.strokeStyle = borderHex || '#fbbf24';
  g.lineWidth = 6;
  const r = 24;
  g.beginPath();
  g.moveTo(10 + r, 10); g.lineTo(374 - r, 10); g.quadraticCurveTo(374, 10, 374, 10 + r);
  g.lineTo(374, 100 - r); g.quadraticCurveTo(374, 100, 374 - r, 100);
  g.lineTo(208, 100); g.lineTo(192, 122); g.lineTo(176, 100);
  g.lineTo(10 + r, 100); g.quadraticCurveTo(10, 100, 10, 100 - r);
  g.lineTo(10, 10 + r); g.quadraticCurveTo(10, 10, 10 + r, 10);
  g.closePath(); g.fill(); g.stroke();
  g.fillStyle = '#f8fafc';
  g.font = '900 26px system-ui, sans-serif';
  g.textAlign = 'center'; g.textBaseline = 'middle';
  g.fillText(line1, 192, 38);
  g.fillStyle = borderHex || '#fbbf24';
  g.font = '900 28px system-ui, sans-serif';
  g.fillText(line2, 192, 74);
  const tex = new THREE.CanvasTexture(cv);
  const mat = new THREE.SpriteMaterial({ map: tex, transparent: true, depthTest: false });
  const sp = new THREE.Sprite(mat);
  sp.scale.set(2.55, 0.85, 1);
  sp.position.set(0, 2.55, 0);
  return sp;
}

function updateCustomerBubble(cust, line1, line2, bgHex, borderHex) {
  if (!cust || !cust.mesh) return;
  if (cust.bubble) {
    cust.mesh.remove(cust.bubble);
    if (cust.bubble.material && cust.bubble.material.map) cust.bubble.material.map.dispose();
    if (cust.bubble.material) cust.bubble.material.dispose();
  }
  cust.bubble = makeCustomerBubbleSprite(line1, line2, bgHex, borderHex);
  cust.mesh.add(cust.bubble);
}

function build3DShopCustomerMesh(shopKey) {
  const grp = new THREE.Group();
  const shirtCols = ['#ef4444', '#3b82f6', '#10b981', '#a855f7', '#f97316', '#ec4899', '#0ea5e9', '#eab308'];
  const pantCols  = ['#1e293b', '#334155', '#1d4ed8', '#3f3f46', '#78350f'];
  const skinCols  = ['#fde68a', '#fed7aa', '#f5cba7', '#d4a373', '#8d5524'];
  const hairCols  = ['#18181b', '#451a03', '#b45309', '#78350f', '#cbd5e1'];
  const shirtMat = new THREE.MeshStandardMaterial({ color: shirtCols[Math.floor(Math.random() * shirtCols.length)], roughness: 0.65 });
  const pantMat  = new THREE.MeshStandardMaterial({ color: pantCols[Math.floor(Math.random() * pantCols.length)], roughness: 0.75 });
  const skinMat  = new THREE.MeshStandardMaterial({ color: skinCols[Math.floor(Math.random() * skinCols.length)], roughness: 0.6 });
  const hairMat  = new THREE.MeshStandardMaterial({ color: hairCols[Math.floor(Math.random() * hairCols.length)], roughness: 0.7 });
  const shoeMat  = new THREE.MeshStandardMaterial({ color: '#0f172a', roughness: 0.5 });

  // Legs (articulated pivots at hip y=0.82)
  const legL = new THREE.Group(); legL.position.set(-0.14, 0.82, 0);
  const legLMesh = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.72, 0.20), pantMat); legLMesh.position.y = -0.36; legL.add(legLMesh);
  const shoeL = new THREE.Mesh(new THREE.BoxGeometry(0.19, 0.12, 0.28), shoeMat); shoeL.position.set(0, -0.76, 0.04); legL.add(shoeL);
  grp.add(legL);

  const legR = new THREE.Group(); legR.position.set(0.14, 0.82, 0);
  const legRMesh = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.72, 0.20), pantMat); legRMesh.position.y = -0.36; legR.add(legRMesh);
  const shoeR = new THREE.Mesh(new THREE.BoxGeometry(0.19, 0.12, 0.28), shoeMat); shoeR.position.set(0, -0.76, 0.04); legR.add(shoeR);
  grp.add(legR);

  // Torso
  const torso = new THREE.Mesh(new THREE.BoxGeometry(0.52, 0.68, 0.28), shirtMat);
  torso.position.y = 1.18; torso.castShadow = true; grp.add(torso);

  // Arms (articulated pivots at shoulder y=1.46)
  const armL = new THREE.Group(); armL.position.set(-0.35, 1.46, 0);
  const armLMesh = new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.58, 0.16), shirtMat); armLMesh.position.y = -0.26; armL.add(armLMesh);
  const handL = new THREE.Mesh(new THREE.BoxGeometry(0.13, 0.13, 0.13), skinMat); handL.position.y = -0.58; armL.add(handL);
  grp.add(armL);

  const armR = new THREE.Group(); armR.position.set(0.35, 1.46, 0);
  const armRMesh = new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.58, 0.16), shirtMat); armRMesh.position.y = -0.26; armR.add(armRMesh);
  const handR = new THREE.Mesh(new THREE.BoxGeometry(0.13, 0.13, 0.13), skinMat); handR.position.y = -0.58; armR.add(handR);
  // Carried item (bakery bag or express parcel) — hidden until they buy!
  const bagMat = new THREE.MeshStandardMaterial({ color: shopKey === 'cafe' ? '#fef3c7' : '#d97706', roughness: 0.75 });
  const carriedItem = new THREE.Mesh(
    shopKey === 'cafe' ? new THREE.BoxGeometry(0.28, 0.34, 0.18) : new THREE.BoxGeometry(0.38, 0.32, 0.38),
    bagMat
  );
  carriedItem.position.set(0, -0.68, 0.14);
  carriedItem.visible = false;
  armR.add(carriedItem);
  grp.add(armR);

  // Head + Hair/Beret + Eyes
  const head = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.38, 0.38), skinMat);
  head.position.y = 1.74; head.castShadow = true; grp.add(head);
  const hair = new THREE.Mesh(new THREE.BoxGeometry(0.41, 0.14, 0.41), hairMat);
  hair.position.y = 1.93; grp.add(hair);
  const eyeMat = new THREE.MeshBasicMaterial({ color: '#0f172a' });
  const eyeL = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.05, 0.02), eyeMat); eyeL.position.set(-0.09, 1.76, 0.195); grp.add(eyeL);
  const eyeR = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.05, 0.02), eyeMat); eyeR.position.set(0.09, 1.76, 0.195); grp.add(eyeR);

  return { grp, legL, legR, armL, armR, carriedItem };
}

function getShopQueueSpot(shopKey, idx) {
  const wx = shopKey === 'cafe' ? -46 : 46;
  const wz = 92;
  // Neat line right in front of the Cash Register, facing you behind the cashier counter!
  return { x: wx, z: wz - 0.25 + idx * 1.65 };
}

function spawnShopCustomer(shopKey, queueIdx, startInside) {
  if (!c3 || !c3.scene) return null;
  const wx = shopKey === 'cafe' ? -46 : 46;
  const wz = 92;
  const name = PARIS_CUSTOMER_NAMES[Math.floor(Math.random() * PARIS_CUSTOMER_NAMES.length)];
  const order = shopKey === 'cafe'
    ? [0, 1, 2].map(() => PARIS_CAFE_MENU_LIST[Math.floor(Math.random() * PARIS_CAFE_MENU_LIST.length)])
    : null;
  const rig = build3DShopCustomerMesh(shopKey);
  const spot = getShopQueueSpot(shopKey, queueIdx);
  const sx = startInside ? spot.x : (wx + (Math.random() < 0.5 ? -2.8 : 2.8));
  const sz = startInside ? spot.z : (wz + 8.6 + queueIdx * 1.1);
  rig.grp.position.set(sx, 0.12, sz);
  c3.scene.add(rig.grp);

  const cust = {
    shopKey, name, order, queueIdx,
    x: sx, z: sz, rotY: Math.PI,
    state: startInside ? 'waiting' : 'entering', // entering -> waiting -> dining/leaving
    waypoints: startInside ? [] : [{ x: wx, z: wz + 6.4 }, { x: wx, z: wz + 4.0 }, { x: spot.x, z: spot.z }],
    dineTimer: 0,
    walkPhase: Math.random() * 6,
    mesh: rig.grp,
    rig,
    bubble: null
  };
  const orderLine = shopKey === 'cafe'
    ? (order.map(o => o.icon).join(' ') + '  $60')
    : '📦 Ship Parcel  $85';
  updateCustomerBubble(
    cust,
    '👤 ' + name + (queueIdx === 0 ? ' (Buying!)' : ''),
    orderLine,
    'rgba(15,23,42,0.92)',
    shopKey === 'cafe' ? '#fbbf24' : '#38bdf8'
  );
  return cust;
}

function initParisShopCustomers() {
  if (Array.isArray(c3.shopCustomers)) {
    c3.shopCustomers.forEach(c => { if (c.mesh && c3.scene) c3.scene.remove(c.mesh); });
  }
  c3.shopCustomers = [];
  ['cafe', 'courier'].forEach(shopKey => {
    // 2 buyers already waiting inside + 1 walking in through the door!
    for (let i = 0; i < 3; i++) {
      const cust = spawnShopCustomer(shopKey, i, i < 2);
      if (cust) c3.shopCustomers.push(cust);
    }
  });
}

function getFrontShopCustomer(shopKey) {
  if (!Array.isArray(c3.shopCustomers)) return null;
  // Prefer the customer at queueIdx 0 who is waiting or entering
  const waiting = c3.shopCustomers.filter(c => c.shopKey === shopKey && (c.state === 'waiting' || c.state === 'entering'));
  waiting.sort((a, b) => a.queueIdx - b.queueIdx);
  return waiting[0] || null;
}

function onShopCustomerServed(shopKey, pay) {
  if (!Array.isArray(c3.shopCustomers)) return;
  if (shopKey !== 'cafe' && shopKey !== 'courier') return;
  const buyer = getFrontShopCustomer(shopKey);
  const wx = shopKey === 'cafe' ? -46 : 46;
  const wz = 92;
  if (buyer) {
    buyer.rig.carriedItem.visible = true;
    buyer.rig.armR.rotation.x = -0.65;
    updateCustomerBubble(buyer, '✅ Merci! (' + buyer.name + ')', 'Paid +$' + (pay || 60) + ' 💵', 'rgba(6,78,59,0.94)', '#34d399');
    if (shopKey === 'cafe' && Math.random() < 0.55) {
      // Walk to one of the indoor bistro tables to enjoy their coffee & croissant!
      const tblX = Math.random() < 0.5 ? (wx - 4.6) : (wx + 4.6);
      buyer.state = 'dining';
      buyer.dineTimer = 320;
      buyer.waypoints = [{ x: tblX, z: wz + 0.65 }];
    } else {
      // Walk happily out the front door with their purchase!
      buyer.state = 'leaving';
      buyer.waypoints = [{ x: wx, z: wz + 4.0 }, { x: wx, z: wz + 6.6 }, { x: wx + (Math.random() < 0.5 ? -4.5 : 4.5), z: wz + 9.2 }];
    }
    buyer.queueIdx = 99;
  }
  // Advance everyone else in that shop's queue forward!
  const remaining = c3.shopCustomers.filter(c => c.shopKey === shopKey && (c.state === 'waiting' || c.state === 'entering'));
  remaining.sort((a, b) => a.queueIdx - b.queueIdx);
  remaining.forEach((c, idx) => {
    c.queueIdx = idx;
    const spot = getShopQueueSpot(shopKey, idx);
    if (c.state === 'waiting') {
      c.waypoints = [{ x: spot.x, z: spot.z }];
    } else if (c.waypoints.length) {
      c.waypoints[c.waypoints.length - 1] = { x: spot.x, z: spot.z };
    }
    const orderLine = shopKey === 'cafe'
      ? (c.order.map(o => o.icon).join(' ') + '  $60')
      : '📦 Ship Parcel  $85';
    updateCustomerBubble(
      c,
      '👤 ' + c.name + (idx === 0 ? ' (Buying!)' : ''),
      orderLine,
      'rgba(15,23,42,0.92)',
      shopKey === 'cafe' ? '#fbbf24' : '#38bdf8'
    );
  });
  // Spawn a brand-new customer walking in from the street to keep the shop lively!
  const fresh = spawnShopCustomer(shopKey, remaining.length, false);
  if (fresh) c3.shopCustomers.push(fresh);
}

function updateParisShopCustomers() {
  if (!Array.isArray(c3.shopCustomers) || !c3.shopCustomers.length) return;
  const toRemove = [];
  c3.shopCustomers.forEach(c => {
    const wx = c.shopKey === 'cafe' ? -46 : 46;
    const wz = 92;
    let moving = false;
    if (c.waypoints && c.waypoints.length > 0) {
      const wp = c.waypoints[0];
      const dx = wp.x - c.x;
      const dz = wp.z - c.z;
      const dist = Math.hypot(dx, dz);
      if (dist < 0.22) {
        c.x = wp.x; c.z = wp.z;
        c.waypoints.shift();
        if (c.waypoints.length === 0) {
          if (c.state === 'entering') c.state = 'waiting';
          else if (c.state === 'leaving') toRemove.push(c);
        }
      } else {
        const spd = 0.068;
        c.x += (dx / dist) * spd;
        c.z += (dz / dist) * spd;
        c.rotY = Math.atan2(dx, dz);
        moving = true;
      }
    } else if (c.state === 'waiting') {
      // Face the counter (-Z)
      const targetRot = Math.PI;
      c.rotY += (targetRot - c.rotY) * 0.12;
    } else if (c.state === 'dining') {
      // Enjoying their pastry at the bistro table, then walk out!
      c.dineTimer--;
      if (c.dineTimer <= 0) {
        c.state = 'leaving';
        c.waypoints = [{ x: wx, z: wz + 4.0 }, { x: wx, z: wz + 6.6 }, { x: wx + 4.2, z: wz + 9.2 }];
      }
    }

    // Hold the front door open briefly whenever a customer walks through it!
    if (Array.isArray(c3.jobDoors)) {
      c3.jobDoors.forEach(d => {
        if (Math.hypot(c.x - d.x, c.z - d.z) < 2.2) d._npcHold = 24;
      });
    }

    // Update 3D position, facing & walking limb swing
    c.mesh.position.set(c.x, 0.12, c.z);
    c.mesh.rotation.y = c.rotY;
    if (moving) {
      c.walkPhase += 0.22;
      const sw = Math.sin(c.walkPhase) * 0.55;
      c.rig.legL.rotation.x = sw;
      c.rig.legR.rotation.x = -sw;
      c.rig.armL.rotation.x = -sw * 0.7;
      if (!c.rig.carriedItem.visible) c.rig.armR.rotation.x = sw * 0.7;
    } else {
      c.rig.legL.rotation.x *= 0.8;
      c.rig.legR.rotation.x *= 0.8;
      c.rig.armL.rotation.x *= 0.8;
      if (!c.rig.carriedItem.visible) c.rig.armR.rotation.x *= 0.8;
    }
    // Gentle bob on the front buyer's floating order bubble
    if (c.bubble) {
      c.bubble.position.y = 2.55 + (c.queueIdx === 0 && c.state === 'waiting' ? Math.sin(c3.frame * 0.1) * 0.08 : 0);
    }
  });

  if (toRemove.length) {
    toRemove.forEach(c => {
      if (c.mesh && c3.scene) c3.scene.remove(c.mesh);
    });
    c3.shopCustomers = c3.shopCustomers.filter(c => !toRemove.includes(c));
  }
}

// ============================================================================
// PERSISTENT PARIS CAFÉ FOOD STOCK & 3D COUNTER DISPLAY (Cook Anytime & It Stays!)
// ============================================================================
function initCafeFoodStock() {
  let saved = null;
  try { saved = JSON.parse(localStorage.getItem('parisCafeFoodStock_v1') || 'null'); } catch (e) {}
  c3.cafeStock = {
    croissant: (saved && Number.isFinite(saved.croissant)) ? Math.max(0, saved.croissant) : 0,
    espresso:  (saved && Number.isFinite(saved.espresso))  ? Math.max(0, saved.espresso)  : 0,
    baguette:  (saved && Number.isFinite(saved.baguette))  ? Math.max(0, saved.baguette)  : 0,
    macaron:   (saved && Number.isFinite(saved.macaron))   ? Math.max(0, saved.macaron)   : 0
  };
  rebuildCafeFoodDisplay3D();
}

function saveCafeFoodStock() {
  try { localStorage.setItem('parisCafeFoodStock_v1', JSON.stringify(c3.cafeStock)); } catch (e) {}
}

function rebuildCafeFoodDisplay3D() {
  const grp = c3.cafeFoodDisplayGroup;
  if (!grp) return;
  while (grp.children.length) grp.remove(grp.children[0]);
  const st = c3.cafeStock || { croissant: 0, espresso: 0, baguette: 0, macaron: 0 };

  // 1) 🥐 Golden 3D Croissants lined up on the bakery tray (x: 1.4..3.4)
  const croiMat = new THREE.MeshStandardMaterial({ color: '#d97706', roughness: 0.52 });
  const nCroi = Math.min(st.croissant, 12);
  for (let i = 0; i < nCroi; i++) {
    const col = i % 4, row = Math.floor(i / 4);
    const cr = new THREE.Mesh(new THREE.TorusGeometry(0.11, 0.055, 8, 12, Math.PI * 1.25), croiMat);
    cr.rotation.x = Math.PI / 2;
    cr.rotation.z = -0.5;
    cr.position.set(1.55 + col * 0.48, 0.14 + row * 0.10, -0.18 + (col % 2) * 0.24);
    grp.add(cr);
  }

  // 2) 🥖 Crispy 3D Baguettes stacked on the right side of the counter (x: 3.7..4.5)
  const bagMat = new THREE.MeshStandardMaterial({ color: '#b45309', roughness: 0.65 });
  const nBag = Math.min(st.baguette, 8);
  for (let i = 0; i < nBag; i++) {
    const col = i % 2, row = Math.floor(i / 2);
    const bg = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.66, 8), bagMat);
    bg.rotation.x = Math.PI / 2;
    bg.rotation.z = 0.18;
    bg.position.set(3.85 + col * 0.34, 0.06 + row * 0.11, 0);
    grp.add(bg);
  }

  // 3) ☕ Ceramic 3D Espresso Cups beside the espresso machine (x: -4.4..-3.4 & -2.2..-1.3)
  const cupMat = new THREE.MeshStandardMaterial({ color: '#f8fafc', roughness: 0.25 });
  const cofMat = new THREE.MeshStandardMaterial({ color: '#451a03', roughness: 0.2 });
  const nEsp = Math.min(st.espresso, 10);
  for (let i = 0; i < nEsp; i++) {
    const cupGrp = new THREE.Group();
    const cup = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.065, 0.15, 10), cupMat);
    cup.position.y = 0.075; cupGrp.add(cup);
    const top = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.075, 0.02, 10), cofMat);
    top.position.y = 0.145; cupGrp.add(top);
    const col = i % 5, row = Math.floor(i / 5);
    cupGrp.position.set(-4.35 + col * 0.24 + (col >= 2 ? 1.55 : 0), 0.0, -0.22 + row * 0.34);
    grp.add(cupGrp);
  }

  // 4) 🧁 Pastel 3D Macarons stacked neatly near the middle-left (x: -1.6..-0.7)
  const macCols = ['#f472b6', '#34d399', '#fbbf24', '#c084fc'];
  const creamMat = new THREE.MeshStandardMaterial({ color: '#fffbeb', roughness: 0.4 });
  const nMac = Math.min(st.macaron, 12);
  for (let i = 0; i < nMac; i++) {
    const col = i % 3, row = Math.floor(i / 3);
    const mMat = new THREE.MeshStandardMaterial({ color: macCols[i % macCols.length], roughness: 0.45 });
    const mg = new THREE.Group();
    const bot = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.04, 12), mMat); bot.position.y = 0.02; mg.add(bot);
    const mid = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.085, 0.025, 12), creamMat); mid.position.y = 0.05; mg.add(mid);
    const top = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.04, 12), mMat); top.position.y = 0.08; mg.add(top);
    mg.position.set(-1.55 + col * 0.28, row * 0.10, 0.12 - (col % 2) * 0.22);
    grp.add(mg);
  }
}

function openCafeCounterOrCookModal(initialTab) {
  const wm = document.getElementById('car3DJobWorkModal');
  const titleEl = document.getElementById('car3DWorkTitle');
  const subEl = document.getElementById('car3DWorkSub');
  const bodyEl = document.getElementById('car3DWorkBody');
  const closeBtn = document.getElementById('btnCar3DWorkClose');
  if (!wm || !bodyEl) return;
  if (!c3.cafeStock) initCafeFoodStock();

  c3.jobWorking = true;
  c3.kmh = 0;
  wm.classList.remove('hidden');
  if (closeBtn) {
    closeBtn.onclick = () => {
      c3.jobWorking = false;
      c3.jobWorkState = null;
      wm.classList.add('hidden');
      c3.jobCooldown = 90;
    };
  }

  let activeTab = initialTab || 'cook'; // 'cook' | 'cashier'
  let cookingItemId = null;             // null = picker view, or 'croissant'|'espresso'|'baguette'|'macaron'
  let subStep = 0;
  let cookPct = 0;
  let cookingLive = false;
  let statusBanner = '';

  c3.jobWorkState = {
    type: 'cafe_free_cook',
    tick: () => {
      if (!cookingLive || !cookingItemId) return;
      const spd = cookingItemId === 'espresso' ? 1.55 : 1.25;
      cookPct += spd;
      if (cookPct >= 100) {
        cookPct = 100;
        cookingLive = false;
        if (typeof playSFX === 'function') playSFX('gameover');
        statusBanner = cookingItemId === 'espresso' ? '☕ Overflowed! Try brewing again!' : '🔥 Burnt in the oven! Bake again!';
        renderModal();
        return;
      }
      const bar = document.getElementById('cafeCookBar');
      const lbl = document.getElementById('cafeCookStatus');
      if (bar) bar.style.width = cookPct + '%';
      if (lbl) {
        if (cookPct < 55) lbl.textContent = cookingItemId === 'espresso' ? '☕ Pouring espresso...' : '🔥 Heating up in oven...';
        else if (cookPct <= 88) lbl.textContent = cookingItemId === 'espresso' ? '✨ PERFECT CREMA! TAP SERVE!' : '✨ GOLDEN BROWN! TAKE OUT NOW!';
        else lbl.textContent = '⚠️ ALMOST BURNT! HURRY!';
      }
    }
  };

  const finishCookingOneItem = (itemId) => {
    cookingLive = false;
    cookPct = 0;
    subStep = 0;
    cookingItemId = null;
    c3.cafeStock[itemId] = (c3.cafeStock[itemId] || 0) + 1;
    saveCafeFoodStock();
    rebuildCafeFoodDisplay3D();
    if (typeof playSFX === 'function') playSFX('eat');
    const meta = PARIS_CAFE_MENU_LIST.find(m => m.id === itemId);
    statusBanner = '✅ Made fresh ' + (meta ? (meta.icon + ' ' + meta.label) : itemId) + '! It stays on your counter!';
    renderModal();
  };

  const renderModal = () => {
    const st = c3.cafeStock;
    const buyer = (typeof getFrontShopCustomer === 'function') ? getFrontShopCustomer('cafe') : null;
    const buyerName = buyer ? buyer.name : 'Customer';
    const order = (buyer && Array.isArray(buyer.order) && buyer.order.length === 3) ? buyer.order : null;

    if (titleEl) titleEl.textContent = activeTab === 'cook' ? '👨‍🍳 Paris Bakery Kitchen — Make Food' : ('💵 Cashier — Serving ' + buyerName);
    if (subEl) subEl.textContent = activeTab === 'cook'
      ? 'Make any food whenever you want — it stays on your 3D display counter!'
      : 'Serve ' + buyerName + ' using the food on your counter (+$60)';

    const tabsHtml = `
      <div class="grid grid-cols-2 gap-2">
        <button id="tabCafeCook" type="button" class="py-2 rounded-xl font-black text-xs uppercase cursor-pointer border ${activeTab === 'cook' ? 'bg-amber-500 text-slate-950 border-amber-300' : 'bg-slate-800 text-slate-300 border-white/10'}">👨‍🍳 Make Food</button>
        <button id="tabCafeCashier" type="button" class="py-2 rounded-xl font-black text-xs uppercase cursor-pointer border ${activeTab === 'cashier' ? 'bg-emerald-500 text-slate-950 border-emerald-300' : 'bg-slate-800 text-slate-300 border-white/10'}">💵 Cashier (${buyerName})</button>
      </div>
      <div class="flex items-center justify-around bg-slate-900/90 rounded-xl px-3 py-2 border border-white/10 text-xs font-black">
        <span>🥐 ${st.croissant}</span>
        <span>☕ ${st.espresso}</span>
        <span>🥖 ${st.baguette}</span>
        <span>🧁 ${st.macaron}</span>
      </div>
      ${statusBanner ? `<div class="text-center text-xs font-black text-emerald-300 bg-emerald-950/60 border border-emerald-400/30 rounded-xl px-3 py-1.5">${statusBanner}</div>` : ''}
    `;

    let mainHtml = '';

    if (cookingItemId) {
      // Hands-on cooking station for the chosen food item!
      const curId = cookingItemId;
      if (curId === 'croissant') {
        if (subStep < 2) {
          mainHtml = `
            <div class="bg-slate-800/90 rounded-2xl p-4 border border-amber-400/30 text-center flex flex-col gap-3">
              <div class="text-xs font-black text-amber-300 uppercase">Step 1: Roll &amp; Fold Croissant Dough (${subStep}/2)</div>
              <div class="text-4xl">${subStep === 0 ? '🥣' : '🥐'}</div>
              <button id="btnCafePrep" type="button" class="w-full py-3 rounded-2xl bg-amber-500 hover:bg-amber-400 active:scale-95 text-slate-950 font-black text-sm uppercase cursor-pointer shadow-lg">🥣 Roll Dough (${subStep + 1}/2)</button>
            </div>
          `;
        } else {
          cookingLive = true; cookPct = 5;
          mainHtml = `
            <div class="bg-slate-800/90 rounded-2xl p-4 border border-orange-400/40 text-center flex flex-col gap-3">
              <div class="text-xs font-black text-orange-300 uppercase">Step 2: Bake Croissant in Paris Oven!</div>
              <div class="relative w-full h-8 rounded-xl bg-slate-950 border border-white/15 overflow-hidden">
                <div class="absolute top-0 bottom-0 left-[55%] w-[33%] bg-amber-400/35 border-x-2 border-amber-300"></div>
                <div id="cafeCookBar" class="h-full bg-gradient-to-r from-amber-500 to-orange-500" style="width:5%"></div>
              </div>
              <div id="cafeCookStatus" class="text-xs font-black text-amber-200">🔥 Heating up in oven...</div>
              <button id="btnCafePull" type="button" class="w-full py-3 rounded-2xl bg-orange-500 hover:bg-orange-400 active:scale-95 text-slate-950 font-black text-sm uppercase cursor-pointer shadow-lg">🥐 Take Out &amp; Put on Counter!</button>
            </div>
          `;
        }
      } else if (curId === 'baguette') {
        if (subStep < 3) {
          mainHtml = `
            <div class="bg-slate-800/90 rounded-2xl p-4 border border-amber-400/30 text-center flex flex-col gap-3">
              <div class="text-xs font-black text-amber-300 uppercase">Step 1: Score Baguette Crust (${subStep}/3)</div>
              <div class="text-4xl">${'🔪'.repeat(subStep)}🥖</div>
              <button id="btnCafePrep" type="button" class="w-full py-3 rounded-2xl bg-amber-500 hover:bg-amber-400 active:scale-95 text-slate-950 font-black text-sm uppercase cursor-pointer shadow-lg">🔪 Slice Crust (${subStep + 1}/3)</button>
            </div>
          `;
        } else {
          cookingLive = true; cookPct = 5;
          mainHtml = `
            <div class="bg-slate-800/90 rounded-2xl p-4 border border-orange-400/40 text-center flex flex-col gap-3">
              <div class="text-xs font-black text-orange-300 uppercase">Step 2: Stone-Oven Bake Baguette!</div>
              <div class="relative w-full h-8 rounded-xl bg-slate-950 border border-white/15 overflow-hidden">
                <div class="absolute top-0 bottom-0 left-[55%] w-[33%] bg-amber-400/35 border-x-2 border-amber-300"></div>
                <div id="cafeCookBar" class="h-full bg-gradient-to-r from-amber-500 to-orange-500" style="width:5%"></div>
              </div>
              <div id="cafeCookStatus" class="text-xs font-black text-amber-200">🔥 Baking crispy crust...</div>
              <button id="btnCafePull" type="button" class="w-full py-3 rounded-2xl bg-orange-500 hover:bg-orange-400 active:scale-95 text-slate-950 font-black text-sm uppercase cursor-pointer shadow-lg">🥖 Pull &amp; Put on Counter!</button>
            </div>
          `;
        }
      } else if (curId === 'espresso') {
        if (subStep < 1) {
          mainHtml = `
            <div class="bg-slate-800/90 rounded-2xl p-4 border border-amber-400/30 text-center flex flex-col gap-3">
              <div class="text-xs font-black text-amber-300 uppercase">Step 1: Grind &amp; Tamp Coffee Beans</div>
              <div class="text-4xl">🫘</div>
              <button id="btnCafePrep" type="button" class="w-full py-3 rounded-2xl bg-amber-500 hover:bg-amber-400 active:scale-95 text-slate-950 font-black text-sm uppercase cursor-pointer shadow-lg">🫘 Grind &amp; Tamp Espresso</button>
            </div>
          `;
        } else {
          cookingLive = true; cookPct = 5;
          mainHtml = `
            <div class="bg-slate-800/90 rounded-2xl p-4 border border-emerald-400/40 text-center flex flex-col gap-3">
              <div class="text-xs font-black text-emerald-300 uppercase">Step 2: Pull Espresso Shot (Green Zone!)</div>
              <div class="relative w-full h-8 rounded-xl bg-slate-950 border border-white/15 overflow-hidden">
                <div class="absolute top-0 bottom-0 left-[55%] w-[33%] bg-emerald-400/35 border-x-2 border-emerald-300"></div>
                <div id="cafeCookBar" class="h-full bg-gradient-to-r from-amber-800 to-amber-500" style="width:5%"></div>
              </div>
              <div id="cafeCookStatus" class="text-xs font-black text-emerald-200">☕ Pouring espresso...</div>
              <button id="btnCafePull" type="button" class="w-full py-3 rounded-2xl bg-emerald-500 hover:bg-emerald-400 active:scale-95 text-slate-950 font-black text-sm uppercase cursor-pointer shadow-lg">☕ Stop &amp; Put on Counter!</button>
            </div>
          `;
        }
      } else {
        const macSteps = [
          { icon: '🥣', label: '1. Pipe Bottom Shell' },
          { icon: '🍓', label: '2. Add Cream Filling' },
          { icon: '🧁', label: '3. Sandwich Top Shell!' }
        ];
        const ms = macSteps[subStep] || macSteps[0];
        mainHtml = `
          <div class="bg-slate-800/90 rounded-2xl p-4 border border-pink-400/40 text-center flex flex-col gap-3">
            <div class="text-xs font-black text-pink-300 uppercase">Pastry Station: Make Macaron (${subStep}/3)</div>
            <div class="text-4xl">${ms.icon}</div>
            <button id="btnCafeMacaron" type="button" class="w-full py-3 rounded-2xl bg-pink-500 hover:bg-pink-400 active:scale-95 text-white font-black text-sm uppercase cursor-pointer shadow-lg">${ms.icon} ${ms.label}</button>
          </div>
        `;
      }
      mainHtml += `<button id="btnCafeCancelCook" type="button" class="w-full py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold text-xs cursor-pointer">← Back to Menu</button>`;
    } else if (activeTab === 'cook') {
      // Free-Cook Menu: pick ANY food you want to bake/brew right now!
      mainHtml = `
        <div class="grid grid-cols-2 gap-2.5">
          ${PARIS_CAFE_MENU_LIST.map(m => `
            <button data-cook-pick="${m.id}" type="button" class="p-3 rounded-2xl bg-slate-800 hover:bg-amber-500/25 border border-white/15 font-black text-sm flex flex-col items-center gap-1 cursor-pointer active:scale-95 transition-all">
              <span class="text-2xl">${m.icon}</span>
              <span>Make ${m.label}</span>
              <span class="text-[10px] text-amber-300">On Counter: ${st[m.id] || 0}</span>
            </button>
          `).join('')}
        </div>
      `;
    } else {
      // Cashier Tab: check if we have the customer's 3 requested items ready on the counter!
      const reqCounts = {};
      if (order) order.forEach(o => { reqCounts[o.id] = (reqCounts[o.id] || 0) + 1; });
      const missingIds = Object.keys(reqCounts).filter(id => (st[id] || 0) < reqCounts[id]);
      const canServeAll = order && missingIds.length === 0;
      const usedSoFar = {};
      mainHtml = order ? `
        <div class="bg-slate-800/90 rounded-2xl p-3 border border-emerald-400/30 text-center flex flex-col gap-3">
          <div class="text-[11px] font-black uppercase tracking-wider text-slate-300">${buyerName} Wants to Buy:</div>
          <div class="flex items-center justify-center gap-2.5">
            ${order.map(it => {
              usedSoFar[it.id] = (usedSoFar[it.id] || 0) + 1;
              const haveIt = (st[it.id] || 0) >= usedSoFar[it.id];
              return `<button data-cook-missing="${it.id}" type="button" class="px-3 py-2 rounded-xl border-2 cursor-pointer ${haveIt ? 'bg-emerald-500/20 border-emerald-400' : 'bg-rose-500/15 border-rose-400 hover:bg-amber-500/25'}">
                <div class="text-2xl">${it.icon}</div>
                <div class="text-[10px] font-black mt-0.5">${it.label}</div>
                <div class="text-[9px] font-black ${haveIt ? 'text-emerald-300' : 'text-rose-300'}">${haveIt ? '✅ READY' : '👨‍🍳 COOK'}</div>
              </button>`;
            }).join('')}
          </div>
          ${canServeAll
            ? `<button id="btnServeFromCounter" type="button" class="w-full py-3.5 rounded-2xl bg-emerald-500 hover:bg-emerald-400 active:scale-95 text-slate-950 font-black text-sm uppercase tracking-wider cursor-pointer shadow-lg">💵 Serve ${buyerName} From Counter (+$60)</button>`
            : `<button id="btnCookNextMissing" type="button" class="w-full py-3 rounded-2xl bg-amber-500 hover:bg-amber-400 active:scale-95 text-slate-950 font-black text-sm uppercase tracking-wider cursor-pointer shadow-lg">👨‍🍳 Cook Missing ${PARIS_CAFE_MENU_LIST.find(m => m.id === missingIds[0]).icon} ${PARIS_CAFE_MENU_LIST.find(m => m.id === missingIds[0]).label}</button>`
          }
        </div>
      ` : `<div class="text-center text-xs text-slate-300 p-4">Waiting for next customer to walk up to the counter...</div>`;
    }

    bodyEl.innerHTML = tabsHtml + mainHtml;

    const tCook = document.getElementById('tabCafeCook');
    if (tCook) tCook.onclick = () => { cookingLive = false; cookingItemId = null; activeTab = 'cook'; statusBanner = ''; renderModal(); };
    const tCash = document.getElementById('tabCafeCashier');
    if (tCash) tCash.onclick = () => { cookingLive = false; cookingItemId = null; activeTab = 'cashier'; statusBanner = ''; renderModal(); };

    bodyEl.querySelectorAll('[data-cook-pick]').forEach(btn => {
      btn.onclick = () => {
        cookingItemId = btn.getAttribute('data-cook-pick');
        subStep = 0; cookPct = 0; cookingLive = false; statusBanner = '';
        renderModal();
      };
    });
    bodyEl.querySelectorAll('[data-cook-missing]').forEach(btn => {
      btn.onclick = () => {
        cookingItemId = btn.getAttribute('data-cook-missing');
        subStep = 0; cookPct = 0; cookingLive = false; statusBanner = '';
        renderModal();
      };
    });
    const cookNextBtn = document.getElementById('btnCookNextMissing');
    if (cookNextBtn && order) {
      cookNextBtn.onclick = () => {
        const reqC = {}; order.forEach(o => { reqC[o.id] = (reqC[o.id] || 0) + 1; });
        const miss = Object.keys(reqC).find(id => (st[id] || 0) < reqC[id]);
        if (miss) { cookingItemId = miss; subStep = 0; cookPct = 0; cookingLive = false; statusBanner = ''; renderModal(); }
      };
    }
    const serveBtn = document.getElementById('btnServeFromCounter');
    if (serveBtn && order) {
      serveBtn.onclick = () => {
        order.forEach(o => { c3.cafeStock[o.id] = Math.max(0, (c3.cafeStock[o.id] || 0) - 1); });
        saveCafeFoodStock();
        rebuildCafeFoodDisplay3D();
        c3.activeJob = 'cafe';
        finishCurrentJobPayout(0, 'SERVED FROM COUNTER');
      };
    }
    const cancelBtn = document.getElementById('btnCafeCancelCook');
    if (cancelBtn) cancelBtn.onclick = () => { cookingLive = false; cookingItemId = null; renderModal(); };

    const prepBtn = document.getElementById('btnCafePrep');
    if (prepBtn) prepBtn.onclick = () => { subStep++; if (typeof playSFX === 'function') playSFX('eat'); renderModal(); };
    const pullBtn = document.getElementById('btnCafePull');
    if (pullBtn) {
      pullBtn.onclick = () => {
        if (cookPct >= 52 && cookPct <= 90) {
          finishCookingOneItem(cookingItemId);
        } else {
          cookingLive = false;
          if (typeof playSFX === 'function') playSFX('gameover');
          statusBanner = cookPct < 52 ? '⏳ Too raw! Wait for the bright zone!' : '🔥 Overcooked! Try again!';
          renderModal();
        }
      };
    }
    const macBtn = document.getElementById('btnCafeMacaron');
    if (macBtn) {
      macBtn.onclick = () => {
        subStep++;
        if (typeof playSFX === 'function') playSFX('eat');
        if (subStep >= 3) finishCookingOneItem('macaron');
        else renderModal();
      };
    }
  };

  renderModal();
}

function updateCarEngineBtnUI() {
  const btn = document.getElementById('parisEngineBtn');
  if (!btn) return;
  const keyLbl = (typeof formatKeyCode === 'function') ? formatKeyCode((c3Controls && c3Controls.engine) || 'KeyI') : 'I';
  if (c3.engineOn === false) {
    btn.textContent = '🔴 Engine: OFF (' + keyLbl + ')';
    btn.style.background = 'linear-gradient(135deg,#dc2626,#991b1b)';
    btn.style.color = '#fef2f2';
    btn.style.border = '2px solid #fca5a5';
  } else {
    btn.textContent = '🟢 Engine: ON (' + keyLbl + ')';
    btn.style.background = 'linear-gradient(135deg,#059669,#047857)';
    btn.style.color = '#ecfdf5';
    btn.style.border = '2px solid #6ee7b7';
  }
}

function toggleCarEngine() {
  if (c3.onFoot) {
    if (typeof addFH6Skill === 'function') addFH6Skill('🚗 GET IN YOUR CAR FIRST!', 0);
    return;
  }
  if (c3.carBroken) {
    if (typeof addFH6Skill === 'function') addFH6Skill('🔧 CAR BROKEN — CALL MECHANIC!', 0);
    return;
  }
  c3.engineOn = (c3.engineOn === false) ? true : false;
  updateCarEngineBtnUI();
  if (c3.engineOn) {
    c3.rpm = 2200;
    if (typeof playSFX === 'function') playSFX('powerup');
    if (typeof addFH6Skill === 'function') addFH6Skill('🔑 ENGINE STARTED', 0);
  } else {
    c3.rpm = 0;
    updateCarEngineSound(0, 0, false);
    if (typeof playSFX === 'function') playSFX('eat');
    if (typeof addFH6Skill === 'function') addFH6Skill('🔴 ENGINE TURNED OFF', 0);
  }
}

// ============================================================================
// 📸 PARIS iPHONE 16 PRO CAMERA APP & PHOTO GALLERY
// ============================================================================
function getIphonePhotosList() {
  try {
    const arr = JSON.parse(localStorage.getItem('parisIphonePhotos_v1') || '[]');
    if (Array.isArray(arr)) return arr;
  } catch (e) {}
  return [];
}

function saveIphonePhotosList(arr) {
  try { localStorage.setItem('parisIphonePhotos_v1', JSON.stringify(arr.slice(0, 12))); } catch (e) {}
}

function closeParisIphoneCamera() {
  const ov = document.getElementById('parisIphoneCameraOverlay');
  if (ov) ov.style.display = 'none';
  c3.iphoneCameraOpen = false;
  if (c3.camera) {
    c3.camera.fov = 60;
    c3.camera.updateProjectionMatrix();
  }
}

function openParisIphoneCamera() {
  if (!parisHasIphone) {
    toggleParisPhone(true);
    return;
  }
  const host = document.body;
  let ov = document.getElementById('parisIphoneCameraOverlay');
  if (!ov) {
    ov = document.createElement('div');
    ov.id = 'parisIphoneCameraOverlay';
    ov.style.cssText = 'display:none;pointer-events:none;position:fixed;inset:0;z-index:99999;font-family:system-ui,sans-serif;';
    ov.innerHTML = `
      <div id="iphoneCamFilterTint" style="position:absolute;inset:0;pointer-events:none;transition:background 0.2s;"></div>
      <div id="iphoneCamFlash" style="position:absolute;inset:0;background:#fff;opacity:0;pointer-events:none;transition:opacity 0.22s;"></div>
      <!-- Rule of thirds viewfinder grid -->
      <div style="position:absolute;inset:24px;border:2px solid rgba(255,255,255,0.45);border-radius:24px;pointer-events:none;box-shadow:inset 0 0 0 1px rgba(0,0,0,0.25);">
        <div style="position:absolute;left:33.3%;top:0;bottom:0;width:1px;background:rgba(255,255,255,0.22);"></div>
        <div style="position:absolute;left:66.6%;top:0;bottom:0;width:1px;background:rgba(255,255,255,0.22);"></div>
        <div style="position:absolute;top:33.3%;left:0;right:0;height:1px;background:rgba(255,255,255,0.22);"></div>
        <div style="position:absolute;top:66.6%;left:0;right:0;height:1px;background:rgba(255,255,255,0.22);"></div>
      </div>
      <!-- Always-visible Big Exit Camera Button in Top-Right -->
      <button id="btnIphoneCamClose" type="button" style="pointer-events:auto;position:fixed;top:18px;right:18px;z-index:100005;padding:10px 18px;border-radius:16px;border:2px solid #fecaca;font-size:13px;font-weight:900;cursor:pointer;background:#dc2626;color:#fff;box-shadow:0 10px 28px rgba(0,0,0,0.75);">✕ Exit Camera (Esc)</button>
      <!-- Top Camera Filter Bar -->
      <div style="pointer-events:auto;position:fixed;top:18px;left:50%;transform:translateX(-50%);z-index:100001;display:flex;flex-wrap:wrap;justify-content:center;align-items:center;gap:6px;max-width:70vw;background:rgba(9,13,22,0.86);backdrop-filter:blur(8px);padding:8px 14px;border-radius:999px;border:1px solid rgba(255,255,255,0.18);">
        <span style="font-size:11px;font-weight:900;color:#fbbf24;">📸 iPHONE 16 PRO</span>
        <button data-cam-filter="none" type="button" style="padding:4px 10px;border-radius:999px;border:none;font-size:11px;font-weight:900;cursor:pointer;background:#fbbf24;color:#090d16;">Normal</button>
        <button data-cam-filter="vintage" type="button" style="padding:4px 10px;border-radius:999px;border:none;font-size:11px;font-weight:900;cursor:pointer;background:rgba(255,255,255,0.14);color:#fff;">Vintage</button>
        <button data-cam-filter="noir" type="button" style="padding:4px 10px;border-radius:999px;border:none;font-size:11px;font-weight:900;cursor:pointer;background:rgba(255,255,255,0.14);color:#fff;">Noir</button>
        <button data-cam-filter="warm" type="button" style="padding:4px 10px;border-radius:999px;border:none;font-size:11px;font-weight:900;cursor:pointer;background:rgba(255,255,255,0.14);color:#fff;">Sunset</button>
      </div>
      <!-- Bottom Shutter + Zoom + Gallery Bar -->
      <div style="pointer-events:auto;position:fixed;bottom:28px;left:50%;transform:translateX(-50%);z-index:100001;display:flex;flex-direction:column;align-items:center;gap:10px;">
        <div style="display:flex;gap:8px;background:rgba(9,13,22,0.78);padding:5px 10px;border-radius:999px;border:1px solid rgba(255,255,255,0.16);">
          <button data-cam-zoom="82" type="button" style="padding:4px 10px;border-radius:999px;border:none;font-size:11px;font-weight:900;cursor:pointer;background:rgba(255,255,255,0.14);color:#fff;">0.5x</button>
          <button data-cam-zoom="60" type="button" style="padding:4px 10px;border-radius:999px;border:none;font-size:11px;font-weight:900;cursor:pointer;background:#fbbf24;color:#090d16;">1x</button>
          <button data-cam-zoom="34" type="button" style="padding:4px 10px;border-radius:999px;border:none;font-size:11px;font-weight:900;cursor:pointer;background:rgba(255,255,255,0.14);color:#fff;">2x</button>
        </div>
        <div style="display:flex;align-items:center;gap:22px;background:rgba(9,13,22,0.86);backdrop-filter:blur(8px);padding:10px 24px;border-radius:999px;border:1px solid rgba(255,255,255,0.18);">
          <button id="btnIphoneCamGallery" type="button" style="width:48px;height:48px;border-radius:12px;border:2px solid rgba(255,255,255,0.5);background:#1e293b;color:#fff;font-size:18px;font-weight:900;cursor:pointer;overflow:hidden;padding:0;display:flex;align-items:center;justify-content:center;">🖼️</button>
          <button id="btnIphoneCamShutter" type="button" title="Take Photo" style="width:66px;height:66px;border-radius:999px;border:4px solid #fff;background:rgba(255,255,255,0.92);cursor:pointer;box-shadow:0 0 0 4px rgba(255,255,255,0.22);"></button>
          <div id="iphoneCamCountBadge" style="min-width:48px;text-align:center;font-size:11px;font-weight:900;color:#cbd5e1;">0 Photos</div>
        </div>
      </div>
      <!-- Gallery Modal inside Camera -->
      <div id="iphoneGalleryModal" style="display:none;pointer-events:auto;position:fixed;inset:0;background:rgba(2,6,23,0.94);backdrop-filter:blur(10px);z-index:100010;flex-direction:column;padding:22px;color:#fff;overflow-y:auto;">
        <div style="display:flex;align-items:center;justify-content:space-between;max-width:780px;width:100%;margin:0 auto 14px auto;">
          <div style="font-size:18px;font-weight:900;">🖼️ iPhone Paris Photo Gallery</div>
          <div style="display:flex;gap:8px;">
            <button id="btnIphoneGalClose" type="button" style="padding:7px 14px;border-radius:12px;border:none;background:#334155;color:#fff;font-weight:900;font-size:12px;cursor:pointer;">← Back to Camera</button>
            <button id="btnIphoneGalExitAll" type="button" style="padding:7px 14px;border-radius:12px;border:none;background:#dc2626;color:#fff;font-weight:900;font-size:12px;cursor:pointer;">✕ Exit</button>
          </div>
        </div>
        <div id="iphoneGalleryGrid" style="display:grid;grid-template-columns:repeat(auto-fill,minmax(190px,1fr));gap:12px;max-width:780px;width:100%;margin:0 auto;"></div>
      </div>
    `;
    host.appendChild(ov);

    c3._iphoneCamFilter = 'none';
    c3._iphoneCamZoom = 60;

    ov.querySelectorAll('[data-cam-filter]').forEach(btn => {
      btn.onclick = () => {
        c3._iphoneCamFilter = btn.getAttribute('data-cam-filter');
        ov.querySelectorAll('[data-cam-filter]').forEach(b => {
          const on = b === btn;
          b.style.background = on ? '#fbbf24' : 'rgba(255,255,255,0.14)';
          b.style.color = on ? '#090d16' : '#fff';
        });
        const tint = document.getElementById('iphoneCamFilterTint');
        if (tint) {
          if (c3._iphoneCamFilter === 'vintage') tint.style.background = 'rgba(180,120,50,0.18)';
          else if (c3._iphoneCamFilter === 'noir') tint.style.background = 'rgba(15,23,42,0.28)';
          else if (c3._iphoneCamFilter === 'warm') tint.style.background = 'rgba(249,115,22,0.16)';
          else tint.style.background = 'transparent';
        }
      };
    });

    ov.querySelectorAll('[data-cam-zoom]').forEach(btn => {
      btn.onclick = () => {
        const fov = Number(btn.getAttribute('data-cam-zoom')) || 60;
        c3._iphoneCamZoom = fov;
        if (c3.camera) { c3.camera.fov = fov; c3.camera.updateProjectionMatrix(); }
        ov.querySelectorAll('[data-cam-zoom]').forEach(b => {
          const on = b === btn;
          b.style.background = on ? '#fbbf24' : 'rgba(255,255,255,0.14)';
          b.style.color = on ? '#090d16' : '#fff';
        });
      };
    });

    document.getElementById('btnIphoneCamClose').onclick = () => closeParisIphoneCamera();
    document.getElementById('btnIphoneCamShutter').onclick = () => takeParisIphonePhoto();
    document.getElementById('btnIphoneCamGallery').onclick = () => openParisIphoneGallery();
    document.getElementById('btnIphoneGalClose').onclick = () => {
      const gm = document.getElementById('iphoneGalleryModal');
      if (gm) gm.style.display = 'none';
    };
    const galExitAll = document.getElementById('btnIphoneGalExitAll');
    if (galExitAll) galExitAll.onclick = () => {
      const gm = document.getElementById('iphoneGalleryModal');
      if (gm) gm.style.display = 'none';
      closeParisIphoneCamera();
    };
  }

  c3.iphoneCameraOpen = true;
  ov.style.display = 'block';
  if (c3.camera) {
    c3.camera.fov = c3._iphoneCamZoom || 60;
    c3.camera.updateProjectionMatrix();
  }
  refreshIphoneCameraThumb();
}

window.addEventListener('keydown', (e) => {
  if (!e.isTrusted || !c3.iphoneCameraOpen) return;
  if (e.code === 'Escape' || (c3Controls && e.code === c3Controls.phone)) {
    const gm = document.getElementById('iphoneGalleryModal');
    if (gm && gm.style.display !== 'none') gm.style.display = 'none';
    closeParisIphoneCamera();
  }
});

function refreshIphoneCameraThumb() {
  const photos = getIphonePhotosList();
  const galBtn = document.getElementById('btnIphoneCamGallery');
  const cntEl = document.getElementById('iphoneCamCountBadge');
  if (cntEl) cntEl.textContent = photos.length + (photos.length === 1 ? ' Photo' : ' Photos');
  if (galBtn) {
    if (photos.length > 0) {
      galBtn.innerHTML = `<img src="${photos[0].src}" style="width:100%;height:100%;object-fit:cover;">`;
    } else {
      galBtn.textContent = '🖼️';
    }
  }
}

function takeParisIphonePhoto() {
  if (!c3.renderer || !c3.scene || !c3.camera) return;
  try {
    c3.renderer.render(c3.scene, c3.camera);
    const srcCanvas = c3.renderer.domElement;
    const out = document.createElement('canvas');
    const maxW = 720;
    const scale = Math.min(1, maxW / Math.max(1, srcCanvas.width));
    out.width = Math.round(srcCanvas.width * scale);
    out.height = Math.round(srcCanvas.height * scale);
    const g = out.getContext('2d');
    if (c3._iphoneCamFilter === 'vintage') g.filter = 'sepia(0.45) contrast(1.08)';
    else if (c3._iphoneCamFilter === 'noir') g.filter = 'grayscale(1) contrast(1.25)';
    else if (c3._iphoneCamFilter === 'warm') g.filter = 'saturate(1.35) sepia(0.2)';
    g.drawImage(srcCanvas, 0, 0, out.width, out.height);
    g.filter = 'none';
    // Subtle iPhone watermark stamp
    g.fillStyle = 'rgba(0,0,0,0.45)';
    g.fillRect(10, out.height - 28, 178, 20);
    g.fillStyle = '#f8fafc';
    g.font = 'bold 11px system-ui, sans-serif';
    g.fillText('📸 Paris • iPhone 16 Pro', 16, out.height - 14);
    const dataUrl = out.toDataURL('image/jpeg', 0.84);

    // Camera Flash + Sound!
    const fl = document.getElementById('iphoneCamFlash');
    if (fl) { fl.style.opacity = '0.9'; setTimeout(() => { fl.style.opacity = '0'; }, 120); }
    if (typeof playSFX === 'function') playSFX('eat');

    const photos = getIphonePhotosList();
    photos.unshift({ id: Date.now(), src: dataUrl, time: new Date().toLocaleTimeString() });
    saveIphonePhotosList(photos);
    refreshIphoneCameraThumb();
    if (typeof addFH6Skill === 'function') addFH6Skill('📸 PHOTO SAVED TO iPHONE!', 0);
  } catch (e) {}
}

function openParisIphoneGallery() {
  const gm = document.getElementById('iphoneGalleryModal');
  const grid = document.getElementById('iphoneGalleryGrid');
  if (!gm || !grid) return;
  const photos = getIphonePhotosList();
  gm.style.display = 'flex';
  if (!photos.length) {
    grid.innerHTML = '<div style="grid-column:1/-1;text-align:center;color:#94a3b8;padding:40px;font-weight:800;">No photos yet! Tap the white shutter button to snap a photo of Paris!</div>';
    return;
  }
  grid.innerHTML = photos.map((p, idx) => `
    <div style="background:#0f172a;border:1px solid rgba(255,255,255,0.16);border-radius:16px;overflow:hidden;display:flex;flex-direction:column;">
      <img src="${p.src}" style="width:100%;height:132px;object-fit:cover;display:block;">
      <div style="padding:8px 10px;display:flex;align-items:center;justify-content:space-between;gap:6px;">
        <span style="font-size:10px;font-weight:800;color:#94a3b8;">${p.time || 'Paris'}</span>
        <div style="display:flex;gap:6px;">
          <a href="${p.src}" download="paris-iphone-${idx + 1}.jpg" style="padding:4px 8px;border-radius:8px;background:#0284c7;color:#fff;font-size:10px;font-weight:900;text-decoration:none;">⬇️ Save</a>
          <button data-del-photo="${p.id}" type="button" style="padding:4px 8px;border-radius:8px;border:none;background:#dc2626;color:#fff;font-size:10px;font-weight:900;cursor:pointer;">🗑️</button>
        </div>
      </div>
    </div>
  `).join('');
  grid.querySelectorAll('[data-del-photo]').forEach(btn => {
    btn.onclick = () => {
      const id = Number(btn.getAttribute('data-del-photo'));
      const next = getIphonePhotosList().filter(p => p.id !== id);
      saveIphonePhotosList(next);
      refreshIphoneCameraThumb();
      openParisIphoneGallery();
    };
  });
}

// ============================================================================
// ✈️ 3D INTERNATIONAL AIRPORT, AIRPLANE FLIGHTS & COUNTRY TRAVEL SYSTEM
// ============================================================================
function build3DInternationalAirport() {
  if (!c3 || !c3.scene) return;
  const ax = -104, az = -104;
  const tx = ax - 10, tz = az; // Walk-in Terminal centered at (-114, -104)
  c3.airportPos = { x: ax, z: az, termX: tx, termZ: tz, deskX: tx, deskZ: tz - 0.3 };

  const grp = new THREE.Group();
  // Asphalt Runway & Apron
  const runway = new THREE.Mesh(new THREE.BoxGeometry(16, 0.08, 68), new THREE.MeshStandardMaterial({ color: '#1e293b', roughness: 0.9 }));
  runway.position.set(12, 0.04, 0); grp.add(runway);
  for (let rz = -28; rz <= 28; rz += 7) {
    const dash = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.02, 3.6), new THREE.MeshBasicMaterial({ color: '#f8fafc' }));
    dash.position.set(12, 0.09, rz); grp.add(dash);
  }
  const rLightMat = new THREE.MeshBasicMaterial({ color: '#38bdf8' });
  for (let rz = -28; rz <= 28; rz += 14) {
    [-7.5, 7.5].forEach(ox => {
      const rl = new THREE.Mesh(new THREE.SphereGeometry(0.24, 6, 6), rLightMat);
      rl.position.set(12 + ox, 0.25, rz); grp.add(rl);
    });
  }

  // BIG WALK-IN 3D AIRPORT TERMINAL (16m wide x 12m deep x 6.4m tall) at local (-10, 0, 0) -> world (-114, -104)!
  const termGrp = new THREE.Group();
  termGrp.position.set(-10, 0, 0);
  const termMat = new THREE.MeshStandardMaterial({ color: '#e2e8f0', roughness: 0.45, metalness: 0.12 });
  const roofMat = new THREE.MeshStandardMaterial({ color: '#0369a1', roughness: 0.5 });
  const glassMat = new THREE.MeshStandardMaterial({ color: '#0ea5e9', roughness: 0.15, metalness: 0.75, transparent: true, opacity: 0.62 });

  // Polished Terminal Floor & Dual Bright Interior Lights
  const tFlr = new THREE.Mesh(new THREE.BoxGeometry(16.0, 0.12, 12.0), new THREE.MeshStandardMaterial({ color: '#cbd5e1', roughness: 0.4 }));
  tFlr.position.set(0, 0.06, 0); termGrp.add(tFlr);
  const tLight1 = new THREE.PointLight('#f0f9ff', 2.2, 24); tLight1.position.set(-3.5, 5.2, 0); termGrp.add(tLight1);
  const tLight2 = new THREE.PointLight('#f0f9ff', 2.2, 24); tLight2.position.set(3.5, 5.2, 0); termGrp.add(tLight2);

  // Back, Left, Right walls & High Roof
  const wBack = new THREE.Mesh(new THREE.BoxGeometry(16.0, 6.4, 0.45), termMat); wBack.position.set(0, 3.2, -5.8); termGrp.add(wBack);
  const wLeft = new THREE.Mesh(new THREE.BoxGeometry(0.45, 6.4, 12.0), termMat); wLeft.position.set(-7.8, 3.2, 0); termGrp.add(wLeft);
  const wRight = new THREE.Mesh(new THREE.BoxGeometry(0.45, 6.4, 12.0), glassMat); wRight.position.set(7.8, 3.2, 0); termGrp.add(wRight); // Big runway view window!
  const tRoof = new THREE.Mesh(new THREE.BoxGeometry(16.6, 0.55, 12.6), roofMat); tRoof.position.set(0, 6.55, 0); termGrp.add(tRoof);

  // Front wall (+Z) split around a wide 3.0m swinging glass Airport Entrance Door!
  const fLeft = new THREE.Mesh(new THREE.BoxGeometry(6.5, 6.4, 0.45), termMat); fLeft.position.set(-4.75, 3.2, 5.8); termGrp.add(fLeft);
  const fRight = new THREE.Mesh(new THREE.BoxGeometry(6.5, 6.4, 0.45), termMat); fRight.position.set(4.75, 3.2, 5.8); termGrp.add(fRight);
  const fTop = new THREE.Mesh(new THREE.BoxGeometry(3.2, 2.9, 0.45), termMat); fTop.position.set(0, 4.95, 5.8); termGrp.add(fTop);

  const doorPivot = new THREE.Group();
  doorPivot.position.set(-1.48, 0, 5.8);
  const doorFrame = new THREE.Mesh(new THREE.BoxGeometry(2.92, 3.4, 0.14), new THREE.MeshStandardMaterial({ color: '#0284c7', metalness: 0.45, roughness: 0.3 }));
  doorFrame.position.set(1.46, 1.72, 0); doorPivot.add(doorFrame);
  const doorGlass = new THREE.Mesh(new THREE.BoxGeometry(2.25, 2.3, 0.17), glassMat);
  doorGlass.position.set(1.46, 1.85, 0); doorPivot.add(doorGlass);
  const handle = new THREE.Mesh(new THREE.BoxGeometry(0.10, 0.48, 0.28), new THREE.MeshStandardMaterial({ color: '#facc15', metalness: 0.85 }));
  handle.position.set(2.62, 1.5, 0); doorPivot.add(handle);
  termGrp.add(doorPivot);

  // Register solid walls + swinging door + indoor camera room!
  c3.colliders.push({ minX: tx - 8.1, maxX: tx + 8.1, minZ: tz - 6.1, maxZ: tz - 5.5 }); // back
  c3.colliders.push({ minX: tx - 8.1, maxX: tx - 7.5, minZ: tz - 6.1, maxZ: tz + 6.1 }); // left
  c3.colliders.push({ minX: tx + 7.5, maxX: tx + 8.1, minZ: tz - 6.1, maxZ: tz + 6.1 }); // right
  c3.colliders.push({ minX: tx - 8.1, maxX: tx - 1.5, minZ: tz + 5.5, maxZ: tz + 6.1 }); // front-left
  c3.colliders.push({ minX: tx + 1.5, maxX: tx + 8.1, minZ: tz + 5.5, maxZ: tz + 6.1 }); // front-right
  const airDoorCol = { minX: tx - 1.55, maxX: tx + 1.55, minZ: tz + 5.5, maxZ: tz + 6.1, isDoor: true, isOpen: false };
  c3.colliders.push(airDoorCol);
  if (!Array.isArray(c3.jobDoors)) c3.jobDoors = [];
  c3.jobDoors.push({ label: 'Airport Terminal Door', x: tx, z: tz + 5.8, pivot: doorPivot, collider: airDoorCol, isOpen: false, angle: 0 });
  if (!Array.isArray(c3.walkInBuildings)) c3.walkInBuildings = [];
  c3.walkInBuildings.push({ minX: tx - 7.6, maxX: tx + 7.6, minZ: tz - 5.6, maxZ: tz + 5.6, hideList: [] });

  // INTERIOR: Check-In Desk, Computers, Departures Board, 3D Check-In Agent & Waiting Benches!
  const deskMesh = new THREE.Mesh(new THREE.BoxGeometry(9.6, 1.05, 1.25), new THREE.MeshStandardMaterial({ color: '#0f172a', roughness: 0.45, metalness: 0.3 }));
  deskMesh.position.set(0, 0.54, -2.6); termGrp.add(deskMesh);
  c3.colliders.push({ minX: tx - 4.8, maxX: tx + 4.8, minZ: tz - 3.25, maxZ: tz - 1.95 });
  [-2.6, 0, 2.6].forEach(mx => {
    const mon = new THREE.Mesh(new THREE.BoxGeometry(0.75, 0.5, 0.08), new THREE.MeshBasicMaterial({ color: '#38bdf8' }));
    mon.position.set(mx, 1.38, -2.55); termGrp.add(mon);
  });
  // Glowing 3D Departures Flight Board on the back wall inside!
  const depC = document.createElement('canvas'); depC.width = 512; depC.height = 256;
  const dg = depC.getContext('2d');
  dg.fillStyle = '#020617'; dg.fillRect(0, 0, 512, 256);
  dg.strokeStyle = '#38bdf8'; dg.lineWidth = 6; dg.strokeRect(4, 4, 504, 248);
  dg.fillStyle = '#fbbf24'; dg.font = '900 24px system-ui, sans-serif'; dg.textAlign = 'center';
  dg.fillText('✈️ DEPARTURES — FLIGHT NUMBERS', 256, 34);
  dg.font = '900 18px monospace'; dg.textAlign = 'left';
  SIM_COUNTRIES.forEach((c, idx) => {
    const col = idx < 4 ? 0 : 1;
    const row = idx % 4;
    dg.fillStyle = '#38bdf8';
    dg.fillText(c.flightNo, 22 + col * 250, 76 + row * 44);
    dg.fillStyle = '#f8fafc';
    dg.fillText(c.city, 106 + col * 250, 76 + row * 44);
  });
  const depBoard = new THREE.Mesh(new THREE.BoxGeometry(8.6, 3.2, 0.16), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(depC) }));
  depBoard.position.set(0, 3.9, -5.45); termGrp.add(depBoard);

  // 3D Check-In Agent standing behind the desk!
  const agGrp = new THREE.Group();
  const agSuit = new THREE.MeshStandardMaterial({ color: '#1d4ed8', roughness: 0.5 });
  const agSkin = new THREE.MeshStandardMaterial({ color: '#fed7aa', roughness: 0.6 });
  const agTorso = new THREE.Mesh(new THREE.BoxGeometry(0.54, 0.72, 0.28), agSuit); agTorso.position.y = 1.22; agGrp.add(agTorso);
  const agHead = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.38, 0.38), agSkin); agHead.position.y = 1.78; agGrp.add(agHead);
  const agCap = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.14, 0.46), new THREE.MeshStandardMaterial({ color: '#0f172a' })); agCap.position.set(0, 2.0, 0.04); agGrp.add(agCap);
  if (typeof makeCustomerBubbleSprite === 'function') {
    const agBub = makeCustomerBubbleSprite('👩‍✈️ Check-In Desk', 'Tell me your Flight #!', 'rgba(15,23,42,0.94)', '#38bdf8');
    agBub.position.set(0, 2.75, 0);
    agGrp.add(agBub);
  }
  agGrp.position.set(0, 0.12, -3.7);
  termGrp.add(agGrp);

  // Waiting Lounge Benches inside Terminal
  [-5.2, 5.2].forEach(bx => {
    const bench = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.55, 3.8), new THREE.MeshStandardMaterial({ color: '#1e293b', roughness: 0.7 }));
    bench.position.set(bx, 0.35, 2.0); termGrp.add(bench);
  });

  // Glowing Cyan Check-In Pad RIGHT IN FRONT OF THE CHECK-IN DESK INSIDE THE AIRPORT!
  const bPad = new THREE.Mesh(
    new THREE.RingGeometry(1.3, 1.9, 28),
    new THREE.MeshBasicMaterial({ color: '#38bdf8', transparent: true, opacity: 0.85, side: THREE.DoubleSide })
  );
  bPad.rotation.x = -Math.PI / 2;
  bPad.position.set(0, 0.16, -0.3);
  termGrp.add(bPad);
  c3.airportPadMesh = bPad;

  // Control Tower on top of Terminal Roof
  const towerShaft = new THREE.Mesh(new THREE.CylinderGeometry(1.4, 1.8, 7.5, 10), termMat);
  towerShaft.position.set(-4, 10.2, -3); termGrp.add(towerShaft);
  const towerCab = new THREE.Mesh(new THREE.CylinderGeometry(2.6, 2.0, 2.2, 10), glassMat);
  towerCab.position.set(-4, 14.7, -3); termGrp.add(towerCab);
  const towerRoof = new THREE.Mesh(new THREE.CylinderGeometry(2.8, 2.8, 0.35, 10), roofMat);
  towerRoof.position.set(-4, 15.9, -3); termGrp.add(towerRoof);

  // Front Exterior Airport Sign above the entrance door (+Z)
  const signCanvas = document.createElement('canvas');
  signCanvas.width = 512; signCanvas.height = 128;
  const sg = signCanvas.getContext('2d');
  sg.fillStyle = '#0f172a'; sg.fillRect(0, 0, 512, 128);
  sg.strokeStyle = '#38bdf8'; sg.lineWidth = 8; sg.strokeRect(4, 4, 504, 120);
  sg.fillStyle = '#38bdf8'; sg.font = '900 34px system-ui, sans-serif'; sg.textAlign = 'center';
  sg.fillText('✈️ INTERNATIONAL AIRPORT', 256, 54);
  sg.fillStyle = '#fef08a'; sg.font = '900 22px system-ui, sans-serif';
  sg.fillText('OPEN DOOR (O) • CHECK IN INSIDE', 256, 94);
  const signBoard = new THREE.Mesh(new THREE.BoxGeometry(11.6, 2.2, 0.25), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(signCanvas) }));
  signBoard.position.set(0, 7.8, 6.1); termGrp.add(signBoard);

  grp.add(termGrp);

  // Detailed 3D Passenger Jumbo Airplane parked on the runway!
  const plane = new THREE.Group();
  const bodyMat = new THREE.MeshStandardMaterial({ color: '#f8fafc', roughness: 0.28, metalness: 0.35 });
  const tailMat = new THREE.MeshStandardMaterial({ color: '#0284c7', roughness: 0.35, metalness: 0.3 });
  const engMat  = new THREE.MeshStandardMaterial({ color: '#334155', roughness: 0.4, metalness: 0.7 });
  const fuse = new THREE.Mesh(new THREE.CylinderGeometry(1.55, 1.55, 16.5, 16), bodyMat);
  fuse.rotation.x = Math.PI / 2; fuse.position.y = 2.6; fuse.castShadow = true; plane.add(fuse);
  c3.planeOuterFuse = fuse;
  const nose = new THREE.Mesh(new THREE.SphereGeometry(1.55, 16, 12), bodyMat);
  nose.scale.set(1, 0.92, 1.5); nose.position.set(0, 2.55, -8.3); plane.add(nose);
  c3.planeOuterNose = nose;
  const cockpit = new THREE.Mesh(new THREE.BoxGeometry(1.75, 0.55, 1.2), glassMat);
  cockpit.position.set(0, 3.15, -8.8); plane.add(cockpit);
  c3.planeOuterCockpit = cockpit;

  // REAL 3D AIRPLANE CABIN INTERIOR (clean, spacious, panoramic windows & cockpit view!)
  const cabin = new THREE.Group();
  const cabFloor = new THREE.Mesh(new THREE.BoxGeometry(2.8, 0.12, 14.8), new THREE.MeshStandardMaterial({ color: '#1e293b', roughness: 0.9 }));
  cabFloor.position.set(0, 1.50, 0); cabin.add(cabFloor);
  const cabAisle = new THREE.Mesh(new THREE.BoxGeometry(0.84, 0.13, 14.6), new THREE.MeshStandardMaterial({ color: '#1d4ed8', roughness: 0.85 }));
  cabAisle.position.set(0, 1.51, 0); cabin.add(cabAisle);
  [-0.42, 0.42].forEach(gx => {
    const strip = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.02, 14.2), new THREE.MeshBasicMaterial({ color: '#38bdf8' }));
    strip.position.set(gx, 1.58, 0); cabin.add(strip);
  });
  const cabCeil = new THREE.Mesh(new THREE.BoxGeometry(2.8, 0.14, 14.8), new THREE.MeshStandardMaterial({ color: '#f8fafc', roughness: 0.5 }));
  cabCeil.position.set(0, 3.88, 0); cabin.add(cabCeil);
  const ledStrip = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.04, 14.0), new THREE.MeshBasicMaterial({ color: '#bae6fd' }));
  ledStrip.position.set(0, 3.79, 0); cabin.add(ledStrip);
  const cabLight1 = new THREE.PointLight('#f0f9ff', 2.4, 18); cabLight1.position.set(0, 3.45, -2.5); cabin.add(cabLight1);
  const cabLight2 = new THREE.PointLight('#f0f9ff', 2.4, 18); cabLight2.position.set(0, 3.45, 3.5); cabin.add(cabLight2);
  const cabWallMat = new THREE.MeshStandardMaterial({ color: '#f1f5f9', roughness: 0.5 });
  const binMat = new THREE.MeshStandardMaterial({ color: '#e2e8f0', roughness: 0.45 });
  [-1.40, 1.40].forEach(sx => {
    const lowW = new THREE.Mesh(new THREE.BoxGeometry(0.10, 0.80, 14.8), cabWallMat);
    lowW.position.set(sx, 1.92, 0); cabin.add(lowW);
    const highW = new THREE.Mesh(new THREE.BoxGeometry(0.10, 0.65, 14.8), cabWallMat);
    highW.position.set(sx, 3.52, 0); cabin.add(highW);
    const bin = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.36, 13.8), binMat);
    bin.position.set(sx * 0.80, 3.60, 0); cabin.add(bin);
    for (let wz = -6.4; wz <= 6.4; wz += 2.1) {
      const pil = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.90, 0.42), cabWallMat);
      pil.position.set(sx, 2.75, wz); cabin.add(pil);
    }
  });
  // Low Cockpit Dashboard so you have a HUGE panoramic view of the runway & 3D clouds ahead!
  const cockDash = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.85, 0.9), new THREE.MeshStandardMaterial({ color: '#0f172a', roughness: 0.45 }));
  cockDash.position.set(0, 1.95, -6.9); cabin.add(cockDash);
  [-0.75, 0, 0.75].forEach(dx => {
    const scr = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.32, 0.05), new THREE.MeshBasicMaterial({ color: dx === 0 ? '#34d399' : '#38bdf8' }));
    scr.position.set(dx, 2.22, -6.42); cabin.add(scr);
  });
  // 5 Clean Rows of Modern Airline Seats (carefully spaced so camera NEVER clips into any seat!)
  const seatBlue = new THREE.MeshStandardMaterial({ color: '#1e40af', roughness: 0.65 });
  const headWhite = new THREE.MeshStandardMaterial({ color: '#f8fafc', roughness: 0.55 });
  for (let r = 0; r < 5; r++) {
    const sz = -4.6 + r * 2.3;
    [-0.90, 0.90].forEach(sx => {
      const cush = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.16, 0.62), seatBlue);
      cush.position.set(sx, 1.84, sz); cabin.add(cush);
      const back = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.84, 0.14), seatBlue);
      back.position.set(sx, 2.28, sz + 0.28); cabin.add(back);
      const hr = new THREE.Mesh(new THREE.BoxGeometry(0.54, 0.20, 0.16), headWhite);
      hr.position.set(sx, 2.60, sz + 0.28); cabin.add(hr);
    });
  }
  cabin.visible = false;
  plane.add(cabin);
  c3.planeCabinGroup = cabin;

  // Exact Camera Anchor inside Cabin Aisle/Window View (moves & tilts 100% smoothly with the airplane!)
  const camAnchor = new THREE.Object3D();
  camAnchor.position.set(0, 2.88, 3.6);
  plane.add(camAnchor);
  c3.planeCamAnchor = camAnchor;

  // Fluffy 3D Sky Clouds above the runway so you literally fly through the clouds during takeoff!
  const cloudMat = new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 0.95, transparent: true, opacity: 0.92 });
  for (let ci = 0; ci < 14; ci++) {
    const cg = new THREE.Group();
    for (let pi = 0; pi < 3; pi++) {
      const puff = new THREE.Mesh(new THREE.SphereGeometry(2.6 + (pi === 1 ? 1.0 : 0), 8, 8), cloudMat);
      puff.position.set((pi - 1) * 2.4, pi === 1 ? 0.6 : 0, (pi % 2) * 0.8);
      puff.scale.set(1.3, 0.72, 1.0);
      cg.add(puff);
    }
    cg.position.set(-22 + (ci % 5) * 18, 22 + (ci % 4) * 9, -20 - ci * 12);
    grp.add(cg);
  }

  // 3D Mobile Boarding Stairs right beside the Airplane Door!
  const stairsGrp = new THREE.Group();
  const stairMat = new THREE.MeshStandardMaterial({ color: '#475569', metalness: 0.5, roughness: 0.5 });
  const railMat = new THREE.MeshStandardMaterial({ color: '#facc15', roughness: 0.4 });
  for (let st = 0; st < 7; st++) {
    const stepM = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.18, 1.4), stairMat);
    stepM.position.set(st * 0.46, 0.22 + st * 0.26, 0);
    stairsGrp.add(stepM);
  }
  const topPlat = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.2, 1.5), stairMat);
  topPlat.position.set(3.4, 2.02, 0); stairsGrp.add(topPlat);
  const rail1 = new THREE.Mesh(new THREE.BoxGeometry(3.4, 0.08, 0.08), railMat);
  rail1.position.set(1.5, 1.85, 0.72); rail1.rotation.z = 0.52; stairsGrp.add(rail1);
  const rail2 = new THREE.Mesh(new THREE.BoxGeometry(3.4, 0.08, 0.08), railMat);
  rail2.position.set(1.5, 1.85, -0.72); rail2.rotation.z = 0.52; stairsGrp.add(rail2);
  stairsGrp.position.set(6.9, 0, 6.2);
  grp.add(stairsGrp);
  const stairPad = new THREE.Mesh(
    new THREE.RingGeometry(1.3, 1.9, 24),
    new THREE.MeshBasicMaterial({ color: '#38bdf8', transparent: true, opacity: 0.85, side: THREE.DoubleSide })
  );
  stairPad.rotation.x = -Math.PI / 2;
  stairPad.position.set(5.4, 0.14, 6.2);
  grp.add(stairPad);
  c3.airportPos.stairsX = ax + 5.4;
  c3.airportPos.stairsZ = az + 6.2;
  const tailCone = new THREE.Mesh(new THREE.ConeGeometry(1.55, 4.2, 16), bodyMat);
  tailCone.rotation.x = Math.PI / 2; tailCone.position.set(0, 2.6, 10.3); plane.add(tailCone);
  const wingL = new THREE.Mesh(new THREE.BoxGeometry(11.5, 0.28, 3.2), bodyMat);
  wingL.position.set(-5.8, 2.15, 0.5); wingL.rotation.y = 0.24; wingL.castShadow = true; plane.add(wingL);
  const wingR = new THREE.Mesh(new THREE.BoxGeometry(11.5, 0.28, 3.2), bodyMat);
  wingR.position.set(5.8, 2.15, 0.5); wingR.rotation.y = -0.24; wingR.castShadow = true; plane.add(wingR);
  [-4.2, 4.2].forEach(ex => {
    const eng = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.56, 2.5, 12), engMat);
    eng.rotation.x = Math.PI / 2; eng.position.set(ex, 1.45, -0.6); plane.add(eng);
  });
  const vFin = new THREE.Mesh(new THREE.BoxGeometry(0.28, 4.4, 3.2), tailMat);
  vFin.position.set(0, 5.1, 9.4); vFin.rotation.x = -0.28; plane.add(vFin);
  const hFin = new THREE.Mesh(new THREE.BoxGeometry(6.2, 0.22, 1.6), tailMat);
  hFin.position.set(0, 3.0, 9.8); plane.add(hFin);
  const wheelMat = new THREE.MeshStandardMaterial({ color: '#0f172a', roughness: 0.9 });
  [[0, 0.55, -6.5], [-2.2, 0.55, 1.5], [2.2, 0.55, 1.5]].forEach(([wx, wy, wz]) => {
    const wh = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.55, 0.4, 10), wheelMat);
    wh.rotation.z = Math.PI / 2; wh.position.set(wx, wy, wz); plane.add(wh);
  });
  plane.position.set(12, 0, 12);
  grp.add(plane);
  c3.airportPlane = plane;

  grp.position.set(ax, 0, az);
  c3.scene.add(grp);

  // Add Country Flag & Airport Shortcut Pill to the Top-Right Bar!
  const topBar = getParisTopRightBar();
  if (!document.getElementById('parisCountryBtn')) {
    const cBtn = document.createElement('button');
    cBtn.id = 'parisCountryBtn';
    cBtn.type = 'button';
    cBtn.style.cssText = 'pointer-events:auto;background:linear-gradient(135deg,#0284c7,#0369a1);color:#f8fafc;border:2px solid #7dd3fc;border-radius:14px;padding:7px 12px;font-weight:900;font-size:12px;cursor:pointer;box-shadow:0 8px 24px rgba(0,0,0,0.55);white-space:nowrap;';
    cBtn.onclick = () => {
      const cx = c3.onFoot ? c3.wx : c3.px, cz = c3.onFoot ? c3.wz : c3.pz;
      if (Math.hypot(cx - tx, cz - tz) < 28) openAirportFlightModal();
      else {
        setParisGpsPin(tx, tz + 9.5, '✈️ Airport Entrance');
        if (typeof addFH6Skill === 'function') addFH6Skill('✈️ GPS SET TO AIRPORT! WALK INSIDE TO CHECK IN!', 0);
      }
    };
    topBar.appendChild(cBtn);
  }
  applyCurrentCountryAtmosphere();
}

function isCarAvailableInCurrentCountry() {
  return true;
}

function updateCarPresenceForCountry() {
  const hasCarHere = isCarAvailableInCurrentCountry();
  if (c3.playerCar) c3.playerCar.visible = hasCarHere;
  const btnEx = document.getElementById('btnCar3DExit');
  if (!hasCarHere) {
    if (btnEx) btnEx.textContent = 'Rent Car (FREE)';
  } else {
    if (btnEx) btnEx.textContent = c3.onFoot ? 'Enter Car (X)' : 'Exit Car (X)';
  }
  // Show/hide quick Airport Car Rental button when you don't have a car in this country!
  let rBtn = document.getElementById('btnParisRentCar');
  if (!rBtn) {
    const topBar = getParisTopRightBar();
    rBtn = document.createElement('button');
    rBtn.id = 'btnParisRentCar';
    rBtn.type = 'button';
    rBtn.style.cssText = 'display:none;pointer-events:auto;background:linear-gradient(135deg,#f59e0b,#d97706);color:#090d16;border:2px solid #fef08a;border-radius:14px;padding:7px 12px;font-weight:900;font-size:12px;cursor:pointer;box-shadow:0 8px 24px rgba(0,0,0,0.55);white-space:nowrap;';
    rBtn.onclick = () => openAirportCarRentalModal();
    topBar.appendChild(rBtn);
  }
  rBtn.style.display = hasCarHere ? 'none' : 'inline-block';
  if (!hasCarHere) {
    const pDef = getSimCountryDef(carParkedCountry);
    rBtn.textContent = '🚗 Rent Car (Car in ' + pDef.flag + ')';
  }
}

function openAirportCarRentalModal() {
  const host = document.body;
  let modal = document.getElementById('parisCarRentalModal');
  if (!modal) {
    modal = document.createElement('div');
    modal.id = 'parisCarRentalModal';
    modal.style.cssText = 'display:none;pointer-events:auto;position:fixed;inset:0;z-index:99996;background:rgba(2,6,23,0.84);backdrop-filter:blur(8px);align-items:center;justify-content:center;padding:16px;font-family:system-ui,sans-serif;';
    host.appendChild(modal);
  }
  const curDef = getSimCountryDef(currentCountry);
  const pDef = getSimCountryDef(carParkedCountry);
  const rentCost = 0;
  const shipCost = 0;
  modal.style.display = 'flex';
  modal.innerHTML = `
    <div style="width:100%;max-width:420px;background:#0f172a;border:2px solid #f59e0b;border-radius:24px;box-shadow:0 24px 60px rgba(0,0,0,0.85);overflow:hidden;color:#fff;">
      <div style="background:linear-gradient(135deg,#d97706,#b45309);padding:14px 18px;display:flex;align-items:center;justify-content:space-between;">
        <div style="font-size:15px;font-weight:900;">🚗 ${curDef.flag} ${curDef.city} Airport Car Rental</div>
        <button id="btnRentClose" type="button" style="background:rgba(255,255,255,0.2);color:#fff;border:none;border-radius:999px;width:28px;height:28px;font-weight:900;cursor:pointer;">✕</button>
      </div>
      <div style="padding:16px;display:flex;flex-direction:column;gap:10px;">
        <div style="font-size:12px;font-weight:800;color:#fde68a;background:rgba(245,158,11,0.12);border:1px solid rgba(245,158,11,0.35);border-radius:12px;padding:10px;">
          📍 Your personal car is still parked in <b>${pDef.flag} ${pDef.name}</b>!<br>Cash: <span style="color:#4ade80">$${carCoins}</span>
        </div>
        <button id="btnDoRentCar" type="button" style="width:100%;padding:12px;border-radius:14px;border:none;background:linear-gradient(135deg,#10b981,#059669);color:#052e16;font-weight:900;font-size:13px;cursor:pointer;">🔑 Rent Local Car in ${curDef.name} (${rentCost > 0 ? '$' + rentCost : 'FREE'})</button>
        <button id="btnDoShipCar" type="button" style="width:100%;padding:12px;border-radius:14px;border:none;background:linear-gradient(135deg,#38bdf8,#0284c7);color:#090d16;font-weight:900;font-size:13px;cursor:pointer;">✈️ Air-Ship My Car to ${curDef.name} ($${shipCost})</button>
        <button id="btnRentNoThanks" type="button" style="width:100%;padding:10px;border-radius:14px;border:1px solid rgba(255,255,255,0.2);background:#1e293b;color:#cbd5e1;font-weight:900;font-size:12px;cursor:pointer;">🚶 No Thanks — Keep Walking</button>
        <div id="rentCarMsg" style="display:none;text-align:center;font-size:11px;font-weight:900;color:#fb7185;"></div>
      </div>
    </div>
  `;
  modal.onclick = (ev) => { if (ev.target === modal) modal.style.display = 'none'; };
  document.getElementById('btnRentClose').onclick = () => { modal.style.display = 'none'; };
  document.getElementById('btnRentNoThanks').onclick = () => { modal.style.display = 'none'; };
  document.getElementById('btnDoRentCar').onclick = () => {
    if (rentCost > 0) {
      carCoins -= rentCost;
      try { localStorage.setItem('snakeHubCarCoins_v1', String(carCoins)); } catch (e) {}
      if (typeof updateMiniGameHUD === 'function') updateMiniGameHUD();
    }
    c3.rentedCarCountry = currentCountry;
    c3.px = c3.wx + 3.0; c3.pz = c3.wz; c3.heading = Math.PI;
    c3.onFoot = false;
    if (c3.walkerGrp) c3.walkerGrp.visible = false;
    updateCarPresenceForCountry();
    modal.style.display = 'none';
    if (typeof playSFX === 'function') playSFX('powerup');
    if (typeof addFH6Skill === 'function') addFH6Skill('🚗 RENTED LOCAL CAR IN ' + curDef.flag + ' ' + curDef.name.toUpperCase() + '!', 0);
  };
  document.getElementById('btnDoShipCar').onclick = () => {
    if (carCoins < shipCost) {
      const m = document.getElementById('rentCarMsg');
      if (m) { m.style.display = 'block'; m.textContent = '🔒 Need $' + (shipCost - carCoins) + ' more to air-ship your car!'; }
      if (typeof playSFX === 'function') playSFX('gameover');
      return;
    }
    carCoins -= shipCost;
    carParkedCountry = currentCountry;
    try {
      localStorage.setItem('snakeHubCarCoins_v1', String(carCoins));
      localStorage.setItem('parisCarParkedCountry_v1', carParkedCountry);
    } catch (e) {}
    if (typeof updateMiniGameHUD === 'function') updateMiniGameHUD();
    c3.px = c3.wx + 3.0; c3.pz = c3.wz; c3.heading = Math.PI;
    c3.onFoot = false;
    if (c3.walkerGrp) c3.walkerGrp.visible = false;
    updateCarPresenceForCountry();
    modal.style.display = 'none';
    if (typeof playSFX === 'function') playSFX('powerup');
    if (typeof addFH6Skill === 'function') addFH6Skill('✈️ YOUR CAR ARRIVED IN ' + curDef.flag + ' ' + curDef.name.toUpperCase() + '!', 50);
  };
}

function applyCurrentCountryAtmosphere() {
  const def = getSimCountryDef(currentCountry);
  const cBtn = document.getElementById('parisCountryBtn');
  if (cBtn) cBtn.textContent = '✈️ ' + def.flag + ' ' + def.name;
  if (c3.scene) {
    c3.scene.background = new THREE.Color(def.skyBg);
    if (c3.scene.fog) c3.scene.fog.color.set(def.fogCol);
  }
  if (c3.skyDome) c3.skyDome.visible = (currentCountry === 'FR');
  if (c3.sunLight) c3.sunLight.color.set(def.sunCol);
  if (typeof rebuildCountryWorldLandmarks === 'function') rebuildCountryWorldLandmarks(currentCountry);
  updateCarPresenceForCountry();
  if (typeof refreshParisPhoneUI === 'function') refreshParisPhoneUI();
}

function rebuildCountryWorldLandmarks(code) {
  if (!c3 || !c3.scene) return;
  const isParis = (code === 'FR');
  if (c3.eiffelGroup) c3.eiffelGroup.visible = isParis;
  if (c3.louvrePyr) c3.louvrePyr.visible = isParis;
  if (c3.louvreBase) c3.louvreBase.visible = isParis;

  // Tint the 3D ground terrain to match the country (desert sand, green park, city stone!)
  if (c3.groundMesh && c3.groundMesh.material) {
    const groundTints = {
      FR: '#ffffff',
      SA: '#f6c88a',
      AE: '#f5cc8c',
      KW: '#f4c684',
      QA: '#f2be7e',
      EG: '#e6b170',
      US: '#cbd5e1',
      GB: '#a7f3d0'
    };
    c3.groundMesh.material.color.set(groundTints[code] || '#ffffff');
  }

  if (c3.countryWorldGroup) {
    c3.scene.remove(c3.countryWorldGroup);
    c3.countryWorldGroup = null;
  }
  const grp = new THREE.Group();
  const def = getSimCountryDef(code);

  // Helper: Big Glowing Welcome Arch right outside the Airport + on Main Boulevard!
  const addWelcomeArch = (x, z, title, sub, accentHex) => {
    const ag = new THREE.Group();
    const pilMat = new THREE.MeshStandardMaterial({ color: '#1e293b', metalness: 0.4, roughness: 0.4 });
    [-6.2, 6.2].forEach(px => {
      const p = new THREE.Mesh(new THREE.BoxGeometry(0.8, 7.2, 0.8), pilMat);
      p.position.set(px, 3.6, 0); ag.add(p);
    });
    const cv = document.createElement('canvas'); cv.width = 512; cv.height = 128;
    const g = cv.getContext('2d');
    g.fillStyle = '#090d16'; g.fillRect(0, 0, 512, 128);
    g.strokeStyle = accentHex; g.lineWidth = 8; g.strokeRect(4, 4, 504, 120);
    g.fillStyle = accentHex; g.font = '900 32px system-ui, sans-serif'; g.textAlign = 'center';
    g.fillText(title, 256, 54);
    g.fillStyle = '#f8fafc'; g.font = '900 22px system-ui, sans-serif';
    g.fillText(sub, 256, 96);
    const board = new THREE.Mesh(new THREE.BoxGeometry(13.2, 2.5, 0.35), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(cv) }));
    board.position.set(0, 6.8, 0); ag.add(board);
    ag.position.set(x, 0, z);
    grp.add(ag);
  };

  // Helper: 3D Desert Palm Tree
  const addPalmTree = (px, pz) => {
    const pg = new THREE.Group();
    const tr = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.42, 7.2, 7), new THREE.MeshStandardMaterial({ color: '#78350f', roughness: 0.9 }));
    tr.position.y = 3.6; pg.add(tr);
    const leafMat = new THREE.MeshStandardMaterial({ color: '#15803d', roughness: 0.7 });
    for (let li = 0; li < 6; li++) {
      const ang = (li / 6) * Math.PI * 2;
      const lf = new THREE.Mesh(new THREE.BoxGeometry(0.75, 0.14, 3.2), leafMat);
      lf.position.set(Math.sin(ang) * 1.3, 7.2, Math.cos(ang) * 1.3);
      lf.rotation.y = ang; lf.rotation.x = 0.38;
      pg.add(lf);
    }
    pg.position.set(px, 0, pz);
    grp.add(pg);
  };

  if (!isParis) {
    const accent = code === 'SA' ? '#22c55e' : (code === 'AE' ? '#38bdf8' : (code === 'EG' ? '#f59e0b' : (code === 'US' ? '#ef4444' : '#60a5fa')));
    addWelcomeArch(-114, -84, 'WELCOME TO ' + def.name.toUpperCase(), def.flag + ' ' + def.city.toUpperCase() + ' • ' + def.carrier, accent);
    addWelcomeArch(0, 38, def.flag + ' ' + def.name.toUpperCase(), def.city.toUpperCase() + ' CITY CENTER', accent);
  }

  if (code === 'SA') {
    // 🇸🇦 SAUDI ARABIA (RIYADH): Iconic Kingdom Centre Tower (with glowing skybridge arch!) + Al Faisaliah + Palm Trees!
    const kc = new THREE.Group();
    const kMat = new THREE.MeshStandardMaterial({ color: '#cbd5e1', metalness: 0.65, roughness: 0.2 });
    const kGlass = new THREE.MeshStandardMaterial({ color: '#38bdf8', metalness: 0.85, roughness: 0.12 });
    const base = new THREE.Mesh(new THREE.BoxGeometry(24, 62, 11), kMat); base.position.y = 31; kc.add(base);
    const leftLeg = new THREE.Mesh(new THREE.BoxGeometry(7, 46, 10), kGlass); leftLeg.position.set(-8.5, 84, 0); leftLeg.rotation.z = -0.06; kc.add(leftLeg);
    const rightLeg = new THREE.Mesh(new THREE.BoxGeometry(7, 46, 10), kGlass); rightLeg.position.set(8.5, 84, 0); rightLeg.rotation.z = 0.06; kc.add(rightLeg);
    const bridge = new THREE.Mesh(new THREE.BoxGeometry(24, 3.8, 7), new THREE.MeshBasicMaterial({ color: '#34d399' })); bridge.position.y = 104; kc.add(bridge);
    kc.position.set(0, 0, -155); grp.add(kc);
    // Al Faisaliah Tower (pyramid skyscraper with golden sphere!) at (55, -55)
    const fais = new THREE.Group();
    const fPyr = new THREE.Mesh(new THREE.ConeGeometry(13, 62, 4), kGlass); fPyr.position.y = 31; fPyr.rotation.y = Math.PI / 4; fais.add(fPyr);
    const fOrb = new THREE.Mesh(new THREE.SphereGeometry(5.5, 16, 12), new THREE.MeshStandardMaterial({ color: '#fbbf24', metalness: 0.8, roughness: 0.15 })); fOrb.position.y = 48; fais.add(fOrb);
    fais.position.set(55, 0, -55); grp.add(fais);
    [[-16, 20], [16, 20], [-16, -20], [16, -20], [-16, -65], [16, -65], [-92, -75], [-126, -75]].forEach(([x, z]) => addPalmTree(x, z));
  } else if (code === 'AE') {
    // 🇦🇪 UAE (DUBAI): Towering Burj Khalifa + Burj Al Arab Sail + Palms!
    const bk = new THREE.Group();
    const bMat = new THREE.MeshStandardMaterial({ color: '#e0f2fe', metalness: 0.85, roughness: 0.15 });
    [[14, 34, 17], [10.5, 32, 48], [7.5, 30, 76], [4.6, 28, 102], [2.2, 26, 126], [0.6, 22, 146]].forEach(([r, h, y]) => {
      const seg = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.82, r, h, 6), bMat); seg.position.y = y; bk.add(seg);
    });
    bk.position.set(0, 0, -155); grp.add(bk);
    const sail = new THREE.Mesh(new THREE.ConeGeometry(16, 56, 3), new THREE.MeshStandardMaterial({ color: '#f8fafc', metalness: 0.4, roughness: 0.25 }));
    sail.position.set(55, 28, -55); grp.add(sail);
    [[-16, 20], [16, 20], [-16, -20], [16, -20], [-92, -75], [-126, -75]].forEach(([x, z]) => addPalmTree(x, z));
  } else if (code === 'EG') {
    // 🇪🇬 EGYPT (CAIRO): 3 Giant Great Pyramids of Giza + Sphinx + Palms!
    const pyrMat = new THREE.MeshStandardMaterial({ color: '#d97706', roughness: 0.88 });
    [[0, -155, 36, 46], [-42, -142, 26, 34], [40, -142, 22, 28]].forEach(([px, pz, r, h]) => {
      const p = new THREE.Mesh(new THREE.ConeGeometry(r, h, 4), pyrMat);
      p.position.set(px, h / 2, pz); p.rotation.y = Math.PI / 4; grp.add(p);
    });
    const sphinx = new THREE.Mesh(new THREE.BoxGeometry(10, 9, 22), pyrMat); sphinx.position.set(55, 4.5, -55); grp.add(sphinx);
    [[-16, 20], [16, 20], [-92, -75], [-126, -75]].forEach(([x, z]) => addPalmTree(x, z));
  } else if (code === 'KW') {
    // 🇰🇼 KUWAIT: Iconic Kuwait Towers (slender white spires with turquoise-blue spheres!)
    const kt = new THREE.Group();
    const spMat = new THREE.MeshStandardMaterial({ color: '#f8fafc', roughness: 0.35 });
    const orbMat = new THREE.MeshStandardMaterial({ color: '#0284c7', metalness: 0.75, roughness: 0.15 });
    const t1 = new THREE.Mesh(new THREE.CylinderGeometry(0.9, 2.8, 92, 12), spMat); t1.position.set(-10, 46, 0); kt.add(t1);
    const o1 = new THREE.Mesh(new THREE.SphereGeometry(8.5, 16, 12), orbMat); o1.position.set(-10, 42, 0); kt.add(o1);
    const o2 = new THREE.Mesh(new THREE.SphereGeometry(5.2, 16, 12), orbMat); o2.position.set(-10, 68, 0); kt.add(o2);
    const t2 = new THREE.Mesh(new THREE.CylinderGeometry(0.8, 2.4, 72, 12), spMat); t2.position.set(12, 36, 6); kt.add(t2);
    const o3 = new THREE.Mesh(new THREE.SphereGeometry(7.0, 16, 12), orbMat); o3.position.set(12, 36, 6); kt.add(o3);
    kt.position.set(0, 0, -155); grp.add(kt);
    [[-16, 20], [16, 20], [-92, -75], [-126, -75]].forEach(([x, z]) => addPalmTree(x, z));
  } else if (code === 'QA') {
    // 🇶🇦 QATAR (DOHA): Torch Doha Tower + Crescent Katara Towers!
    const torch = new THREE.Mesh(new THREE.CylinderGeometry(6, 11, 96, 12), new THREE.MeshStandardMaterial({ color: '#38bdf8', metalness: 0.75, roughness: 0.2 }));
    torch.position.set(0, 48, -155); grp.add(torch);
    const flame = new THREE.Mesh(new THREE.SphereGeometry(5, 12, 10), new THREE.MeshBasicMaterial({ color: '#fbbf24' }));
    flame.position.set(0, 99, -155); grp.add(flame);
    const kat = new THREE.Mesh(new THREE.TorusGeometry(14, 3.6, 10, 24, Math.PI), new THREE.MeshStandardMaterial({ color: '#e2e8f0', metalness: 0.6 }));
    kat.position.set(55, 16, -55); grp.add(kat);
    [[-16, 20], [16, 20], [-92, -75], [-126, -75]].forEach(([x, z]) => addPalmTree(x, z));
  } else if (code === 'US') {
    // 🇺🇸 USA (NEW YORK): Empire State Building + Statue of Liberty!
    const emp = new THREE.Group();
    const eMat = new THREE.MeshStandardMaterial({ color: '#94a3b8', metalness: 0.45, roughness: 0.35 });
    const b1 = new THREE.Mesh(new THREE.BoxGeometry(22, 55, 18), eMat); b1.position.y = 27.5; emp.add(b1);
    const b2 = new THREE.Mesh(new THREE.BoxGeometry(14, 38, 12), eMat); b2.position.y = 74; emp.add(b2);
    const sp = new THREE.Mesh(new THREE.CylinderGeometry(0.4, 2.2, 26, 8), eMat); sp.position.y = 106; emp.add(sp);
    emp.position.set(0, 0, -155); grp.add(emp);
    const lib = new THREE.Group();
    const copMat = new THREE.MeshStandardMaterial({ color: '#2dd4bf', roughness: 0.5 });
    const ped = new THREE.Mesh(new THREE.BoxGeometry(10, 14, 10), new THREE.MeshStandardMaterial({ color: '#78716c' })); ped.position.y = 7; lib.add(ped);
    const body = new THREE.Mesh(new THREE.CylinderGeometry(2.4, 4.2, 18, 10), copMat); body.position.y = 23; lib.add(body);
    const torch = new THREE.Mesh(new THREE.SphereGeometry(1.8, 10, 10), new THREE.MeshBasicMaterial({ color: '#facc15' })); torch.position.set(2.5, 36, 0); lib.add(torch);
    lib.position.set(55, 0, -55); grp.add(lib);
  } else if (code === 'GB') {
    // 🇬🇧 UK (LONDON): Big Ben Clock Tower + London Eye Ferris Wheel!
    const ben = new THREE.Group();
    const stone = new THREE.MeshStandardMaterial({ color: '#d6d3d1', roughness: 0.7 });
    const sh = new THREE.Mesh(new THREE.BoxGeometry(11, 76, 11), stone); sh.position.y = 38; ben.add(sh);
    const clk = new THREE.Mesh(new THREE.CylinderGeometry(4.2, 4.2, 11.4, 16), new THREE.MeshBasicMaterial({ color: '#fef08a' }));
    clk.rotation.x = Math.PI / 2; clk.position.y = 66; ben.add(clk);
    const spire = new THREE.Mesh(new THREE.ConeGeometry(7.5, 22, 4), new THREE.MeshStandardMaterial({ color: '#334155' }));
    spire.position.y = 87; spire.rotation.y = Math.PI / 4; ben.add(spire);
    ben.position.set(0, 0, -155); grp.add(ben);
    const eye = new THREE.Mesh(new THREE.TorusGeometry(20, 1.2, 10, 28), new THREE.MeshStandardMaterial({ color: '#f8fafc', metalness: 0.6 }));
    eye.position.set(55, 24, -55); grp.add(eye);
  } else if (code === 'AU') {
    // 🇦🇺 AUSTRALIA (SYDNEY): Iconic 3D Sydney Opera House Sails + Harbour Bridge Arch!
    const op = new THREE.Group();
    const sailMat = new THREE.MeshStandardMaterial({ color: '#f8fafc', roughness: 0.3, metalness: 0.2 });
    [[-16, 18, 0], [-4, 24, -4], [10, 20, 2], [22, 15, 0]].forEach(([sx, sh, sz]) => {
      const s = new THREE.Mesh(new THREE.ConeGeometry(8.5, sh, 4), sailMat);
      s.position.set(sx, sh / 2, sz); s.scale.set(1.1, 1, 0.7); s.rotation.z = -0.18; op.add(s);
    });
    op.position.set(0, 0, -155); grp.add(op);
    const bridge = new THREE.Mesh(new THREE.TorusGeometry(26, 2.2, 10, 28, Math.PI), new THREE.MeshStandardMaterial({ color: '#64748b', metalness: 0.65 }));
    bridge.position.set(55, 0, -55); grp.add(bridge);
    [[-16, 20], [16, 20], [-92, -75], [-126, -75]].forEach(([x, z]) => addPalmTree(x, z));
  }

  c3.countryWorldGroup = grp;
  c3.scene.add(grp);
}

function openAirportFlightModal() {
  if (c3.flightActive) return;
  const host = document.body;
  let modal = document.getElementById('parisAirportModal');
  if (!modal) {
    modal = document.createElement('div');
    modal.id = 'parisAirportModal';
    modal.style.cssText = 'display:none;pointer-events:auto;position:fixed;inset:0;z-index:99995;background:rgba(2,6,23,0.86);backdrop-filter:blur(8px);align-items:center;justify-content:center;padding:16px;font-family:system-ui,sans-serif;';
    host.appendChild(modal);
  }
  const curDef = getSimCountryDef(currentCountry);
  const ticketCost = carCoins >= FLIGHT_TICKET_PRICE ? FLIGHT_TICKET_PRICE : 0;
  modal.style.display = 'flex';
  modal.innerHTML = `
    <div style="width:100%;max-width:500px;background:#0f172a;border:2px solid #38bdf8;border-radius:24px;box-shadow:0 24px 60px rgba(0,0,0,0.85);overflow:hidden;color:#fff;display:flex;flex-direction:column;">
      <div style="background:linear-gradient(135deg,#0284c7,#1d4ed8);padding:14px 18px;display:flex;align-items:center;justify-content:space-between;">
        <div>
          <div style="font-size:16px;font-weight:900;">👩‍✈️ Airport Check-In Counter</div>
          <div style="font-size:11px;font-weight:700;opacity:0.9;">Currently in: ${curDef.flag} ${curDef.name} (${curDef.city}) • Cash: $${carCoins}</div>
        </div>
        <button id="btnAirportClose" type="button" style="background:rgba(255,255,255,0.2);color:#fff;border:none;border-radius:999px;width:30px;height:30px;font-weight:900;cursor:pointer;">✕</button>
      </div>
      <div style="padding:14px;display:flex;flex-direction:column;gap:10px;max-height:72vh;overflow-y:auto;">
        <!-- Tell Check-In Agent Your Flight Number! -->
        <div style="background:#1e293b;border:1.5px solid #38bdf8;border-radius:16px;padding:12px;display:flex;flex-direction:column;gap:8px;">
          <div style="font-size:12px;font-weight:900;color:#7dd3fc;">👩‍✈️ Agent: "Welcome! What is your Flight Number?"</div>
          <div style="display:flex;gap:8px;">
            <input id="airportFlightInput" type="text" placeholder="Type Flight # (e.g. SV 402)" autocomplete="off" style="flex:1;padding:10px 12px;border-radius:12px;border:2px solid rgba(56,189,248,0.5);background:#020617;color:#fff;font-size:14px;font-weight:900;text-transform:uppercase;outline:none;">
            <button id="btnAirportCheckIn" type="button" style="padding:10px 16px;border-radius:12px;border:none;background:linear-gradient(135deg,#10b981,#059669);color:#052e16;font-size:12px;font-weight:900;cursor:pointer;white-space:nowrap;">🎫 Check In (${ticketCost > 0 ? '$' + ticketCost : 'FREE'})</button>
          </div>
          <div id="airportAgentReply" style="font-size:11px;font-weight:800;color:#cbd5e1;">Look at the Departures Board below, type the Flight Number (or tap one to fill it), and click Check In!</div>
        </div>
        <!-- Live Departures Board -->
        <div style="font-size:11px;font-weight:900;color:#fbbf24;text-transform:uppercase;letter-spacing:0.06em;">📺 Live Departures Board</div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:7px;">
          ${SIM_COUNTRIES.map(c => {
            const isHere = c.code === currentCountry;
            const hasSim = !!parisOwnedSims[c.code];
            return `
              <button data-fill-flight="${c.flightNo}" type="button" ${isHere ? 'disabled' : ''} style="text-align:left;background:${isHere ? 'rgba(16,185,129,0.14)' : '#1e293b'};border:1.5px solid ${isHere ? '#34d399' : 'rgba(255,255,255,0.14)'};border-radius:12px;padding:8px 10px;color:#fff;cursor:${isHere ? 'default' : 'pointer'};display:flex;flex-direction:column;gap:2px;">
                <div style="display:flex;align-items:center;justify-content:space-between;">
                  <span style="font-size:12px;font-weight:900;color:#38bdf8;font-family:monospace;">${c.flightNo}</span>
                  <span style="font-size:10px;font-weight:900;color:${isHere ? '#34d399' : (hasSim ? '#4ade80' : '#fbbf24')};">${isHere ? '📍 Here' : (hasSim ? '📶 SIM OK' : '📵 Need SIM')}</span>
                </div>
                <div style="font-size:12px;font-weight:900;">${c.flag} ${c.name} <span style="font-size:10px;color:#94a3b8;">(${c.city})</span></div>
              </button>
            `;
          }).join('')}
        </div>
      </div>
    </div>
  `;
  const inp = document.getElementById('airportFlightInput');
  const rep = document.getElementById('airportAgentReply');
  document.getElementById('btnAirportClose').onclick = () => { modal.style.display = 'none'; };
  if (inp) {
    inp.addEventListener('keydown', (e) => {
      e.stopPropagation();
      if (e.key === 'Enter') document.getElementById('btnAirportCheckIn').click();
    });
    setTimeout(() => inp.focus(), 40);
  }
  modal.querySelectorAll('[data-fill-flight]').forEach(btn => {
    btn.onclick = () => {
      if (inp) { inp.value = btn.getAttribute('data-fill-flight'); inp.focus(); }
      if (typeof playSFX === 'function') playSFX('eat');
    };
  });
  document.getElementById('btnAirportCheckIn').onclick = () => {
    const raw = (inp ? inp.value : '').toUpperCase().replace(/[^A-Z0-9]/g, '');
    const match = SIM_COUNTRIES.find(c => c.flightNo.replace(/\s+/g, '').toUpperCase() === raw);
    if (!match) {
      if (typeof playSFX === 'function') playSFX('gameover');
      if (rep) { rep.style.color = '#fb7185'; rep.textContent = '❌ Agent: "I don\'t see flight \'' + (inp ? inp.value : '') + '\' on the board! Check the Departures Board below (e.g. SV 402)."'; }
      return;
    }
    if (match.code === currentCountry) {
      if (typeof playSFX === 'function') playSFX('gameover');
      if (rep) { rep.style.color = '#fbbf24'; rep.textContent = '📍 Agent: "You are already in ' + match.flag + ' ' + match.name + '! Pick a different flight number!"'; }
      return;
    }
    c3.boardingPass = match;
    if (rep) { rep.style.color = '#34d399'; rep.textContent = '✅ Agent: "Boarding pass confirmed for ' + match.flightNo + ' to ' + match.flag + ' ' + match.name + '! Stepping inside the plane now!"'; }
    setTimeout(() => {
      modal.style.display = 'none';
      enterAirplaneCabin(true);
    }, 550);
  };
}

function setAirplaneCabinView(inside) {
  c3.planeCabinView = !!inside;
  if (c3.planeCabinGroup) c3.planeCabinGroup.visible = !!inside;
  if (c3.planeOuterFuse) c3.planeOuterFuse.visible = !inside;
  if (c3.planeOuterNose) c3.planeOuterNose.visible = !inside;
  if (c3.planeOuterCockpit) c3.planeOuterCockpit.visible = !inside;
  updatePlaneCabinBarUI();
}

function updatePlaneCabinBarUI() {
  let bar = document.getElementById('parisPlaneCabinBar');
  if (!bar) {
    bar = document.createElement('div');
    bar.id = 'parisPlaneCabinBar';
    bar.style.cssText = 'display:none;pointer-events:auto;position:fixed;bottom:24px;left:50%;transform:translateX(-50%);z-index:99996;background:rgba(9,13,22,0.92);backdrop-filter:blur(8px);border:2px solid #38bdf8;border-radius:20px;padding:10px 16px;gap:10px;align-items:center;flex-wrap:wrap;justify-content:center;box-shadow:0 16px 40px rgba(0,0,0,0.8);font-family:system-ui,sans-serif;';
    document.body.appendChild(bar);
  }
  if (!c3.inPlaneCabin && !c3.flightActive) {
    bar.style.display = 'none';
    return;
  }
  bar.style.display = 'flex';
  const bp = c3.boardingPass;
  const viewLbl = c3.planeCabinView ? '✈️ View: Outside Plane' : '🪟 View: Inside Cabin';
  if (c3.flightActive) {
    bar.innerHTML = `<button id="btnTogglePlaneCam" type="button" style="padding:9px 16px;border-radius:12px;border:none;background:#38bdf8;color:#090d16;font-weight:900;font-size:12px;cursor:pointer;">${viewLbl}</button>`;
  } else {
    bar.innerHTML = `
      <span id="planePilotHudTxt" style="font-size:11px;font-weight:900;color:#7dd3fc;">✈️ Hold W = Fly/Takeoff • A/D = Turn • Space/E = Up • Q = Down</span>
      ${bp
        ? `<button id="btnPlaneTakeOffNow" type="button" style="padding:8px 14px;border-radius:12px;border:none;background:linear-gradient(135deg,#10b981,#059669);color:#052e16;font-weight:900;font-size:12px;cursor:pointer;">🛫 Auto-Fly: ${bp.flightNo} → ${bp.flag} ${bp.name}</button>`
        : `<button id="btnPlanePickFlight" type="button" style="padding:8px 14px;border-radius:12px;border:none;background:linear-gradient(135deg,#f59e0b,#d97706);color:#090d16;font-weight:900;font-size:12px;cursor:pointer;">🎫 Fly to Country</button>`
      }
      <button id="btnTogglePlaneCam" type="button" style="padding:8px 12px;border-radius:12px;border:1px solid rgba(255,255,255,0.2);background:#1e293b;color:#fff;font-weight:900;font-size:12px;cursor:pointer;">${viewLbl}</button>
      <button id="btnExitPlaneCabin" type="button" style="padding:8px 12px;border-radius:12px;border:none;background:#dc2626;color:#fff;font-weight:900;font-size:12px;cursor:pointer;">🚪 Exit Plane</button>
    `;
  }
  const tBtn = document.getElementById('btnTogglePlaneCam');
  if (tBtn) tBtn.onclick = () => setAirplaneCabinView(!c3.planeCabinView);
  const goBtn = document.getElementById('btnPlaneTakeOffNow');
  if (goBtn && bp) goBtn.onclick = () => startAirplaneFlightTo(bp.code);
  const pkBtn = document.getElementById('btnPlanePickFlight');
  if (pkBtn) pkBtn.onclick = () => openAirportFlightModal();
  const exBtn = document.getElementById('btnExitPlaneCabin');
  if (exBtn) exBtn.onclick = () => exitAirplaneCabin();
}

function enterAirplaneCabin(autoTakeOff) {
  c3.inPlaneCabin = true;
  c3.planeLookYaw = 0;
  c3.planeSpeed = 0;
  c3.planeYaw = 0;
  c3.planePitch = 0;
  c3.planeRoll = 0;
  c3.kmh = 0;
  setAirplaneCabinView(true);
  if (typeof playSFX === 'function') playSFX('eat');
  if (typeof addFH6Skill === 'function') addFH6Skill('✈️ IN AIRPLANE! HOLD W TO FLY OR PICK COUNTRY!', 0);
  if (autoTakeOff && c3.boardingPass) {
    setTimeout(() => {
      if (c3.inPlaneCabin && !c3.flightActive && c3.boardingPass) {
        startAirplaneFlightTo(c3.boardingPass.code);
      }
    }, 900);
  }
}

function exitAirplaneCabin() {
  c3.inPlaneCabin = false;
  c3.planeSpeed = 0;
  c3.planeYaw = 0;
  c3.planePitch = 0;
  c3.planeRoll = 0;
  if (c3.airportPlane) {
    c3.airportPlane.position.set(12, 0, 12);
    c3.airportPlane.rotation.set(0, 0, 0);
  }
  setAirplaneCabinView(false);
  if (c3.airportPos) {
    c3.onFoot = true;
    c3.wx = c3.airportPos.stairsX || (c3.airportPos.x + 5.4);
    c3.wz = c3.airportPos.stairsZ || (c3.airportPos.z + 6.2);
    c3.wy = 0;
  }
  updatePlaneCabinBarUI();
  if (typeof playSFX === 'function') playSFX('eat');
}

function startAirplaneFlightTo(targetCode) {
  if (c3.flightActive) return;
  const ticketCost = carCoins >= FLIGHT_TICKET_PRICE ? FLIGHT_TICKET_PRICE : 0;
  if (ticketCost > 0) {
    carCoins -= ticketCost;
    try { localStorage.setItem('snakeHubCarCoins_v1', String(carCoins)); } catch (e) {}
    if (typeof updateMiniGameHUD === 'function') updateMiniGameHUD();
  }
  const dest = getSimCountryDef(targetCode);
  c3.inPlaneCabin = true;
  c3.flightActive = true;
  c3.flightTimer = 0;
  c3.flightDest = targetCode;
  c3.kmh = 0;
  setAirplaneCabinView(true);
  if (typeof playSFX === 'function') playSFX('powerup');

  let ban = document.getElementById('parisFlightBanner');
  if (!ban) {
    ban = document.createElement('div');
    ban.id = 'parisFlightBanner';
    ban.style.cssText = 'pointer-events:none;position:fixed;top:24px;left:50%;transform:translateX(-50%);z-index:99998;background:rgba(9,13,22,0.92);color:#fff;border:2px solid #38bdf8;border-radius:20px;padding:12px 24px;text-align:center;box-shadow:0 16px 40px rgba(0,0,0,0.8);font-family:system-ui,sans-serif;';
    document.body.appendChild(ban);
  }
  ban.style.display = 'block';
  ban.innerHTML = `<div style="font-size:15px;font-weight:900;color:#38bdf8;">✈️ Flight ${dest.flightNo} → ${dest.flag} ${dest.name} (${dest.city})</div><div style="font-size:12px;font-weight:900;color:#fde047;margin-top:3px;">Speed: 0 KM/H &nbsp;•&nbsp; Altitude: 0 ft</div>`;
}

function stepAirportAndFlight() {
  if (!c3.airportPos) return;
  const ax = c3.airportPos.x, az = c3.airportPos.z;
  if (c3.airportPadMesh) c3.airportPadMesh.material.opacity = 0.45 + Math.sin(c3.frame * 0.08) * 0.3;

  if (c3.inPlaneCabin && c3.airportPlane) {
    if (c3HeldKeys['KeyA'] || c3HeldKeys['ArrowLeft']) c3.planeLookYaw = Math.min(1.4, (c3.planeLookYaw || 0) + 0.04);
    if (c3HeldKeys['KeyD'] || c3HeldKeys['ArrowRight']) c3.planeLookYaw = Math.max(-1.4, (c3.planeLookYaw || 0) - 0.04);
  }

  // Live 3D Airplane Takeoff & Flight Sequence (220 frames of smooth runway acceleration + climb through 3D clouds!)
  if (c3.flightActive && c3.airportPlane) {
    c3.flightTimer++;
    const t = c3.flightTimer;
    const pl = c3.airportPlane;
    const dest = getSimCountryDef(c3.flightDest || 'FR');
    if (t <= 220) {
      const prog = t / 220;
      pl.position.z = 12 - prog * prog * 185;
      let altFt = 0;
      if (prog > 0.28) {
        const lift = (prog - 0.28) / 0.72;
        pl.position.y = lift * lift * 62;
        pl.rotation.x = Math.min(0.28, lift * 0.32);
        altFt = Math.round(pl.position.y * 220);
      } else {
        pl.position.y = 0;
        pl.rotation.x = 0;
      }
      const airKmh = Math.round(Math.min(820, prog * 920));
      const ban = document.getElementById('parisFlightBanner');
      if (ban && t % 4 === 0) {
        ban.innerHTML = `<div style="font-size:15px;font-weight:900;color:#38bdf8;">✈️ Flight ${dest.flightNo} → ${dest.flag} ${dest.name} (${dest.city})</div><div style="font-size:12px;font-weight:900;color:#fde047;margin-top:3px;">Speed: ${airKmh} KM/H &nbsp;•&nbsp; Altitude: ${altFt.toLocaleString()} ft</div>`;
      }
      pl.updateMatrixWorld(true);
      if (c3.camera) {
        if (c3.planeCabinView && c3.planeCamAnchor) {
          const pos = new THREE.Vector3();
          c3.planeCamAnchor.getWorldPosition(pos);
          const yaw = c3.planeLookYaw || 0;
          const lookDist = 18;
          const localLook = new THREE.Vector3(-Math.sin(yaw) * lookDist, 2.75, 3.6 - Math.cos(yaw) * lookDist);
          pl.localToWorld(localLook);
          c3.camera.position.copy(pos);
          c3.camera.lookAt(localLook);
        } else {
          c3.camera.position.set(ax + pl.position.x + 24, 6 + pl.position.y * 0.92, az + pl.position.z + 24);
          c3.camera.lookAt(ax + pl.position.x, pl.position.y + 3, az + pl.position.z);
        }
      }
    } else {
      c3.flightActive = false;
      c3.inPlaneCabin = false;
      c3.boardingPass = null;
      setAirplaneCabinView(false);
      pl.position.set(12, 0, 12);
      pl.rotation.set(0, 0, 0);
      currentCountry = c3.flightDest || 'FR';
      saveOwnedSimsState();
      // Place your walking avatar outside the new country's Airport facing the Welcome Arch!
      // Your personal car stays parked in whichever country you left it in (carParkedCountry)!
      c3.wx = -114; c3.wz = -78; c3.wy = 0; c3.wyaw = Math.PI;
      // Your car is ALWAYS waiting for you at the airport in every country, and you land sitting inside it!
      c3.rentedCarCountry = currentCountry;
      carParkedCountry = currentCountry;
      c3.px = -114; c3.pz = -74; c3.heading = Math.PI; c3.kmh = 0; c3.steerAng = 0;
      c3.onFoot = false;
      if (c3.walkerGrp) c3.walkerGrp.visible = false;
      applyCurrentCountryAtmosphere();
      const ban = document.getElementById('parisFlightBanner');
      if (ban) ban.style.display = 'none';
      const hasLocalSim = hasWorkingSimInCurrentCountry();
      if (typeof playSFX === 'function') playSFX('eat');
      if (typeof addFH6Skill === 'function') {
        addFH6Skill('🛬 LANDED IN ' + dest.flag + ' ' + dest.name.toUpperCase() + (hasLocalSim ? '!' : ' — NEED LOCAL SIM!'), 100);
      }
      if (!hasLocalSim && parisHasIphone) {
        toggleParisPhone(true);
      }
    }
    return;
  }

  // FREE-FLY PILOT MODE inside the Airplane! Hold W/Gas to accelerate & take off, A/D to turn, Space/E to climb, Q to descend!
  if (c3.inPlaneCabin && c3.airportPlane && c3.camera) {
    const pl = c3.airportPlane;
    const ps5 = (typeof c3PS5Live !== 'undefined') ? c3PS5Live : { gas: 0, brake: 0, steer: 0 };
    const pGas = !!(c3HeldKeys['KeyW'] || c3HeldKeys['ArrowUp'] || (ps5.gas > 0.15));
    const pBrake = !!(c3HeldKeys['KeyS'] || c3HeldKeys['ArrowDown'] || (ps5.brake > 0.15));
    const pLeft = !!(c3HeldKeys['KeyA'] || c3HeldKeys['ArrowLeft'] || (ps5.steer < -0.15));
    const pRight = !!(c3HeldKeys['KeyD'] || c3HeldKeys['ArrowRight'] || (ps5.steer > 0.15));
    const pUp = !!(c3HeldKeys['Space'] || c3HeldKeys['KeyE']);
    const pDown = !!(c3HeldKeys['KeyQ'] || c3HeldKeys['ShiftLeft'] || c3HeldKeys['ShiftRight']);

    c3.planeSpeed = c3.planeSpeed || 0;
    c3.planeYaw = c3.planeYaw || 0;
    c3.planePitch = c3.planePitch || 0;
    c3.planeRoll = c3.planeRoll || 0;

    if (pGas) c3.planeSpeed = Math.min(2.6, c3.planeSpeed + 0.032);
    else if (pBrake) c3.planeSpeed = Math.max(0, c3.planeSpeed - 0.045);
    else c3.planeSpeed *= 0.992;

    const turnRate = c3.planeSpeed > 0.12 ? 0.024 : 0;
    const steerDir = (pLeft ? 1 : 0) - (pRight ? 1 : 0);
    c3.planeYaw += steerDir * turnRate;
    const targetRoll = (pl.position.y > 1.5) ? steerDir * 0.35 : 0;
    c3.planeRoll += (targetRoll - c3.planeRoll) * 0.12;

    // Auto-lift once moving fast on the runway, plus manual Space/E climb & Q descend!
    let targetPitch = 0;
    if (pUp && c3.planeSpeed > 0.45) targetPitch = 0.28;
    else if (pDown && pl.position.y > 0.2) targetPitch = -0.24;
    else if (pGas && c3.planeSpeed > 1.15 && pl.position.y < 26) targetPitch = 0.14;
    c3.planePitch += (targetPitch - c3.planePitch) * 0.10;

    // Move airplane forward in 3D space!
    pl.position.x -= Math.sin(c3.planeYaw) * c3.planeSpeed;
    pl.position.z -= Math.cos(c3.planeYaw) * c3.planeSpeed;
    pl.position.y = Math.max(0, Math.min(95, pl.position.y + Math.sin(c3.planePitch) * c3.planeSpeed * 1.1));
    if (pl.position.y <= 0.05 && c3.planePitch < 0) c3.planePitch = 0;

    // Keep airplane inside the huge Paris airspace (-260..+260)
    pl.position.x = Math.max(-240, Math.min(260, pl.position.x));
    pl.position.z = Math.max(-240, Math.min(260, pl.position.z));

    pl.rotation.order = 'YXZ';
    pl.rotation.y = c3.planeYaw;
    pl.rotation.x = c3.planePitch;
    pl.rotation.z = c3.planeRoll;
    pl.updateMatrixWorld(true);

    // Update speed & altitude readout in the cabin bar!
    const hudTxt = document.getElementById('planePilotHudTxt');
    if (hudTxt && c3.frame % 4 === 0) {
      const kmhNow = Math.round(c3.planeSpeed * 310);
      const altNow = Math.round(pl.position.y * 120);
      hudTxt.textContent = kmhNow > 5
        ? ('✈️ ' + kmhNow + ' KM/H • ALT ' + altNow + ' ft (W=Gas • A/D=Turn • Space/E=Up • Q=Down)')
        : '✈️ Hold W = Fly/Takeoff • A/D = Turn • Space/E = Up • Q = Down';
    }

    if (c3.planeCabinView && c3.planeCamAnchor) {
      const pos = new THREE.Vector3();
      c3.planeCamAnchor.getWorldPosition(pos);
      const localLook = new THREE.Vector3(0, 2.75, -14);
      pl.localToWorld(localLook);
      c3.camera.position.copy(pos);
      c3.camera.lookAt(localLook);
    } else {
      // Smooth chase camera behind the flying jumbo jet!
      const behind = new THREE.Vector3(0, 8.5, 24);
      pl.localToWorld(behind);
      const ahead = new THREE.Vector3(0, 2.8, -6);
      pl.localToWorld(ahead);
      c3.camera.position.copy(behind);
      c3.camera.lookAt(ahead);
    }
    const ab = document.getElementById('btnParisAirportBoard');
    if (ab) ab.style.display = 'none';
    return;
  }

  // Airport Check-In Desk & Airplane Boarding Stairs Proximity Prompts!
  let airBtn = document.getElementById('btnParisAirportBoard');
  if (!airBtn) {
    const host = document.getElementById('car3DHudOverlay') || document.body;
    airBtn = document.createElement('button');
    airBtn.id = 'btnParisAirportBoard';
    airBtn.type = 'button';
    airBtn.style.cssText = 'display:none;pointer-events:auto;position:absolute;bottom:140px;left:50%;transform:translateX(-50%);z-index:46;background:linear-gradient(135deg,#0284c7,#2563eb);color:#fff;border:2px solid #7dd3fc;border-radius:16px;padding:11px 22px;font-weight:900;font-size:13px;cursor:pointer;box-shadow:0 12px 30px rgba(0,0,0,0.65);';
    host.appendChild(airBtn);
  }
  const cx = c3.onFoot ? c3.wx : c3.px;
  const cz = c3.onFoot ? c3.wz : c3.pz;
  const dDesk = Math.hypot(cx - (c3.airportPos.deskX || (ax - 10)), cz - (c3.airportPos.deskZ || az));
  const dStairs = Math.hypot(cx - (c3.airportPos.stairsX || (ax + 5.4)), cz - (c3.airportPos.stairsZ || (az + 6.2)));
  const dPlane = Math.hypot(cx - (ax + 12), cz - (az + 12));

  if (c3.onFoot && dDesk < 3.6 && !c3.jobWorking) {
    airBtn.style.display = 'block';
    airBtn.textContent = '👩‍✈️ Check In — Tell Agent Your Flight Number!';
    airBtn.onclick = () => openAirportFlightModal();
  } else if (Math.min(dStairs, dPlane) < 16 && !c3.jobWorking) {
    airBtn.style.display = 'block';
    airBtn.textContent = '🪜 Go Inside the Airplane Cabin';
    airBtn.onclick = () => enterAirplaneCabin(false);
  } else if (Math.min(dDesk, dPlane) < 26 && !c3.onFoot && !c3.jobWorking) {
    airBtn.style.display = 'block';
    airBtn.textContent = '✈️ At Airport! Exit Car (X) to Walk Inside Terminal or Plane!';
    airBtn.onclick = () => openAirportFlightModal();
  } else {
    airBtn.style.display = 'none';
  }
}

// ============================================================================
// 🚗 PARIS CAR STORE (LUXURY DEALERSHIP SHOWROOM MODAL)
// ============================================================================
function openCarStoreModal(noticeMsg) {
  let modal = document.getElementById('parisCarStoreModal');
  if (!modal) {
    const host = document.getElementById('car3DHudOverlay') || document.body;
    modal = document.createElement('div');
    modal.id = 'parisCarStoreModal';
    modal.style.cssText = 'display:none;pointer-events:auto;position:absolute;inset:0;z-index:74;background:rgba(2,6,23,0.86);backdrop-filter:blur(8px);align-items:center;justify-content:center;padding:14px;font-family:system-ui,sans-serif;';
    host.appendChild(modal);
  }
  const owned = getOwnedCarsList();
  const cardsHtml = FH6_CARS.map((car, idx) => {
    const isOwned = owned.includes(car.name);
    const isActive = isOwned && playerHasAnyCar() && (c3.carIdx === idx);
    const canBuy = !isOwned && carCoins >= (car.price || 0);
    const borderCol = isActive ? '#34d399' : (isOwned ? '#38bdf8' : (canBuy ? '#facc15' : 'rgba(255,255,255,0.12)'));
    const bgCol = isActive ? 'rgba(16,185,129,0.18)' : (isOwned ? 'rgba(56,189,248,0.12)' : (canBuy ? 'rgba(250,204,21,0.12)' : 'rgba(15,23,42,0.85)'));
    const btnText = isActive ? '✅ Driving' : (isOwned ? '🔑 Drive Out' : (canBuy ? ('💵 Buy — $' + car.price) : ('🔒 $' + car.price)));
    const btnBg = isActive ? '#10b981' : (isOwned ? '#0284c7' : (canBuy ? '#f59e0b' : '#334155'));
    const pct = Math.min(100, Math.round((car.maxKmh / 420) * 100));
    return `
      <div data-car-idx="${idx}" class="carStoreCard" style="background:${bgCol};border:2px solid ${borderCol};border-radius:16px;padding:10px;display:flex;flex-direction:column;gap:6px;cursor:pointer;transition:transform 0.12s;">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;">
          <span style="width:20px;height:20px;border-radius:999px;background:${car.col};border:2px solid rgba(255,255,255,0.65);display:inline-block;flex-shrink:0;"></span>
          <span style="font-size:10px;font-weight:900;color:#fde68a;">${car.maxKmh} KM/H</span>
        </div>
        <div style="font-size:12px;font-weight:900;color:#fff;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${car.name}</div>
        <div style="width:100%;height:5px;border-radius:999px;background:rgba(255,255,255,0.14);overflow:hidden;">
          <div style="width:${pct}%;height:100%;background:linear-gradient(90deg,#ef4444,#facc15);"></div>
        </div>
        <div style="margin-top:2px;padding:5px 8px;border-radius:10px;background:${btnBg};color:#fff;font-size:11px;font-weight:900;text-align:center;">${btnText}</div>
      </div>`;
  }).join('');

  modal.innerHTML = `
    <div style="width:100%;max-width:680px;max-height:88vh;background:#0f172a;border:2px solid #ef4444;border-radius:24px;box-shadow:0 24px 64px rgba(0,0,0,0.9);overflow:hidden;color:#fff;display:flex;flex-direction:column;">
      <div style="padding:14px 18px;background:linear-gradient(90deg,#7f1d1d,#0f172a);border-bottom:1px solid rgba(255,255,255,0.12);display:flex;align-items:center;justify-content:space-between;gap:10px;">
        <div>
          <div style="font-size:18px;font-weight:900;color:#fef08a;">🚗 Paris Car Store — Showroom</div>
          <div style="font-size:11px;color:#e2e8f0;font-weight:700;">Your Cash: <span style="color:#4ade80;font-weight:900;">$${carCoins}</span> • Owned: ${owned.length} / ${FH6_CARS.length} cars • Buy a car to drive it straight off the lot!</div>
        </div>
        <button id="btnCloseCarStore" type="button" style="width:32px;height:32px;border-radius:999px;background:rgba(255,255,255,0.16);color:#fff;border:none;font-weight:900;cursor:pointer;font-size:15px;">✕</button>
      </div>
      ${noticeMsg ? `<div style="padding:8px 16px;background:#1e293b;border-bottom:1px solid rgba(255,255,255,0.1);font-size:12px;font-weight:900;color:#fde047;text-align:center;">${noticeMsg}</div>` : ''}
      <div style="padding:14px;display:grid;grid-template-columns:repeat(auto-fill,minmax(145px,1fr));gap:10px;overflow-y:auto;flex:1;">
        ${cardsHtml}
      </div>
    </div>
  `;
  modal.style.display = 'flex';
  document.getElementById('btnCloseCarStore').onclick = () => { modal.style.display = 'none'; };
  modal.querySelectorAll('.carStoreCard').forEach(el => {
    el.addEventListener('click', () => {
      const idx = parseInt(el.getAttribute('data-car-idx'), 10);
      const res = buyOrSelectParisCar(idx);
      if (res.ok) {
        modal.style.display = 'none';
      } else {
        openCarStoreModal(res.msg);
      }
    });
  });
}







