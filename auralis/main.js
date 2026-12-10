import * as THREE from 'three';

// =====================================================================
// AURALIS — A Arena dos Escolhidos
// Jogo 3D em terceira pessoa feito apenas com geometrias do Three.js
// =====================================================================

// ----------------------------- DADOS DAS CLASSES -----------------------------
// Exatamente 5 classes jogáveis.
const CLASSES = [
  {
    key: 'mago', name: 'Mago', weapon: 'Cajado arcano',
    desc: 'Dano mágico devastador e magias de fogo, gelo e raio. Vida frágil, poder imenso.',
    ultName: 'Tempestade Arcana', ultDesc: 'Tempestade de fogo, gelo e raio em área.',
    stats: { atk: 9, def: 2, mag: 10, spd: 6, hp: 4 },
    startsWithMagic: true,
    spells: [
      { icon: '🔥', name: 'Bola de Fogo', mana: 12, kind: 'fire' },
      { icon: '❄', name: 'Estalactite de Gelo', mana: 12, kind: 'ice' },
      { icon: '⚡', name: 'Raio Arcano', mana: 15, kind: 'bolt' },
    ],
    color: 0x7b4fd0,
  },
  {
    key: 'paladino', name: 'Paladino', weapon: 'Espada + Escudo de Luz',
    desc: 'Tanque sagrado que começa com magia: cura, proteção e luz que pune as trevas.',
    ultName: 'Julgamento do Alvorecer', ultDesc: 'Cura e protege aliados, pune inimigos na área.',
    stats: { atk: 6, def: 8, mag: 7, spd: 5, hp: 9 },
    startsWithMagic: true,
    spells: [
      { icon: '✨', name: 'Luz Sagrada', mana: 12, kind: 'light' },
      { icon: '💚', name: 'Cura', mana: 15, kind: 'heal' },
      { icon: '🛡', name: 'Escudo de Luz', mana: 10, kind: 'shield' },
    ],
    color: 0xd4af37,
  },
  {
    key: 'cavaleiro', name: 'Cavaleiro', weapon: 'Espada + Escudo',
    desc: 'Tanque e líder: defesa e vida altíssimas. Aprende magia de Luz/Proteção na Academia.',
    ultName: 'Muralha do Alvorecer', ultDesc: 'Escudo gigante que protege a todos por 8s e devolve dano.',
    stats: { atk: 7, def: 10, mag: 2, spd: 4, hp: 10 },
    startsWithMagic: false,
    academySpells: [
      { icon: '✨', name: 'Golpe de Luz', mana: 10, kind: 'light' },
      { icon: '🛡', name: 'Proteção', mana: 10, kind: 'shield' },
      { icon: '⚔', name: 'Corte Real', mana: 8, kind: 'strike' },
    ],
    color: 0x8a8a92,
  },
  {
    key: 'arqueiro', name: 'Arqueiro', weapon: 'Arco élfico',
    desc: 'Dano à distância com precisão, armadilhas e furtividade. Flechas de fogo, gelo e luz.',
    ultName: 'Chuva de Mil Flechas', ultDesc: 'Saraivada de flechas em área.',
    stats: { atk: 8, def: 4, mag: 3, spd: 9, hp: 5 },
    startsWithMagic: false,
    academySpells: [
      { icon: '🔥', name: 'Flecha de Fogo', mana: 10, kind: 'firearrow' },
      { icon: '🎯', name: 'Precisão', mana: 8, kind: 'aim' },
      { icon: '🌿', name: 'Armadilha Natural', mana: 10, kind: 'trap' },
    ],
    color: 0x4f9f5f,
  },
  {
    key: 'barbaro', name: 'Bárbaro', weapon: 'Machado de duas mãos',
    desc: 'Fúria bruta em corpo a corpo. A Fúria aumenta o dano quando a vida cai.',
    ultName: 'Fúria Ancestral', ultDesc: 'Fica imparável: dano x2 por 10s.',
    stats: { atk: 10, def: 6, mag: 2, spd: 5, hp: 10 },
    startsWithMagic: false,
    academySpells: [
      { icon: '🔥', name: 'Golpe Flamejante', mana: 10, kind: 'fire' },
      { icon: '😡', name: 'Fúria', mana: 8, kind: 'rage' },
      { icon: '⚔', name: 'Corte Giratório', mana: 8, kind: 'strike' },
    ],
    color: 0xb03a2e,
  },
];

const STAT_LABELS = [
  ['atk', 'Ataque'], ['def', 'Defesa'], ['mag', 'Magia'],
  ['spd', 'Velocidade'], ['hp', 'Vida'],
];

// ----------------------------- SAVE -----------------------------
const SAVE_KEY = 'auralis_save_v1';
function loadSave() {
  try { return JSON.parse(localStorage.getItem(SAVE_KEY)); } catch { return null; }
}
function writeSave() {
  if (!state.player) return;
  localStorage.setItem(SAVE_KEY, JSON.stringify({
    name: state.player.name,
    classKey: state.player.classKey,
    x: +state.player.pos.x.toFixed(2),
    z: +state.player.pos.z.toFixed(2),
    hasMagic: state.player.hasMagic,
  }));
}

// ----------------------------- ESTADO GLOBAL -----------------------------
const state = {
  started: false,
  player: null,
  selectedClass: null,
  yaw: 0,
  pitch: 0.42,
  keys: {},
  moveTouch: { x: 0, y: 0 },
  enemies: [],
  projectiles: [],
  particles: [],
  colliders: [],
  interactables: [],
  candles: [],
  buffs: { rage: 0, shield: 0, wall: 0, aim: 0, furyUlt: 0 },
  ultCooldown: 0,
  atkCooldown: 0,
  spellCooldown: 0,
  time: 0,
};

// =====================================================================
// UI — TELA INICIAL
// =====================================================================
const $ = (id) => document.getElementById(id);
const classGrid = $('class-grid');

function buildClassCards() {
  classGrid.innerHTML = '';
  for (const c of CLASSES) {
    const card = document.createElement('div');
    card.className = 'class-card';
    card.dataset.key = c.key;
    let statsHtml = '';
    for (const [k, label] of STAT_LABELS) {
      const cls = k === 'hp' ? 'stat-fill hp' : 'stat-fill';
      statsHtml += `<div class="stat-row"><label>${label}</label>
        <div class="stat-track"><div class="${cls}" style="width:${c.stats[k] * 10}%"></div></div></div>`;
    }
    card.innerHTML = `
      <h3>${c.name}</h3>
      <div class="weapon">${c.weapon}</div>
      <div class="desc">${c.desc}</div>
      <div class="ult">Ultimate: <b>${c.ultName}</b> — ${c.ultDesc}</div>
      ${statsHtml}`;
    card.addEventListener('click', () => {
      state.selectedClass = c;
      document.querySelectorAll('.class-card').forEach((el) => el.classList.remove('selected'));
      card.classList.add('selected');
      updateStartBtn();
    });
    classGrid.appendChild(card);
  }
}

function updateStartBtn() {
  $('btn-start').disabled = !(state.selectedClass && $('player-name').value.trim().length > 0);
}

$('player-name').addEventListener('input', updateStartBtn);

// =====================================================================
// THREE.JS — CENA BASE
// =====================================================================
const canvas = $('game');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.setSize(window.innerWidth, window.innerHeight);

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x171226);
scene.fog = new THREE.Fog(0x1c1533, 45, 150); // esconde o horizonte

const camera = new THREE.PerspectiveCamera(62, window.innerWidth / window.innerHeight, 0.1, 400);

// Luzes: crepúsculo medieval roxo/azul + dourado quente
scene.add(new THREE.HemisphereLight(0x8f7fd8, 0x2a2438, 0.85));
const moon = new THREE.DirectionalLight(0x6f8fd8, 0.7);
moon.position.set(-40, 60, -20);
scene.add(moon);
const warm = new THREE.PointLight(0xd4af37, 30, 40);
warm.position.set(0, 8, 10);
scene.add(warm);

// Estrelas
{
  const starGeo = new THREE.BufferGeometry();
  const pts = [];
  for (let i = 0; i < 400; i++) {
    const a = Math.random() * Math.PI * 2;
    const r = 180 + Math.random() * 120;
    const y = 40 + Math.random() * 120;
    pts.push(Math.cos(a) * r, y, Math.sin(a) * r);
  }
  starGeo.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3));
  scene.add(new THREE.Points(starGeo, new THREE.PointsMaterial({ color: 0xcfd8ff, size: 0.7, fog: false })));
}

// ----------------------------- MATERIAIS -----------------------------
const MAT = {
  stone: new THREE.MeshStandardMaterial({ color: 0x8a8a92, roughness: 0.9 }),
  stoneDark: new THREE.MeshStandardMaterial({ color: 0x5c5c66, roughness: 0.95 }),
  gold: new THREE.MeshStandardMaterial({ color: 0xd4af37, metalness: 0.7, roughness: 0.3, emissive: 0x332200 }),
  dirt: new THREE.MeshStandardMaterial({ color: 0x6b5636, roughness: 1 }),
  grass: new THREE.MeshStandardMaterial({ color: 0x3d6b3a, roughness: 1 }),
  wood: new THREE.MeshStandardMaterial({ color: 0x6e4a26, roughness: 0.9 }),
  roof: new THREE.MeshStandardMaterial({ color: 0x4a3572, roughness: 0.8 }),
  flame: new THREE.MeshStandardMaterial({ color: 0xffc966, emissive: 0xff9a2a, emissiveIntensity: 2.2 }),
  crystal: new THREE.MeshStandardMaterial({ color: 0x9a6bff, emissive: 0x7b4fd0, emissiveIntensity: 1.6 }),
};

// =====================================================================
// CONSTRUÇÃO DO MUNDO — Academia Auralis + Vila de Pedrafria
// =====================================================================
function addCollider(x, z, r) { state.colliders.push({ x, z, r }); }

function buildWorld() {
  // Chão geral
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(320, 320), MAT.grass);
  ground.rotation.x = -Math.PI / 2;
  scene.add(ground);

  // Pátio da academia (pedra clara)
  const patio = new THREE.Mesh(new THREE.CircleGeometry(20, 32), MAT.stone);
  patio.rotation.x = -Math.PI / 2;
  patio.position.set(0, 0.02, 0);
  scene.add(patio);

  // Estrada de terra até a vila
  const road = new THREE.Mesh(new THREE.PlaneGeometry(7, 100), MAT.dirt);
  road.rotation.x = -Math.PI / 2;
  road.position.set(0, 0.03, 65);
  scene.add(road);

  // ---------- ACADEMIA AURALIS (castelo de pedra com torres) ----------
  const castle = new THREE.Group();
  // Keep central
  const keep = new THREE.Mesh(new THREE.CylinderGeometry(6, 7, 14, 8), MAT.stone);
  keep.position.set(0, 7, -14);
  castle.add(keep);
  const keepRoof = new THREE.Mesh(new THREE.ConeGeometry(6.6, 6, 8), MAT.roof);
  keepRoof.position.set(0, 17, -14);
  castle.add(keepRoof);
  // ameias do keep
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    const ameia = new THREE.Mesh(new THREE.BoxGeometry(1.2, 1.4, 1.2), MAT.stoneDark);
    ameia.position.set(Math.cos(a) * 6.4, 14.6, -14 + Math.sin(a) * 6.4);
    castle.add(ameia);
  }
  addCollider(0, -14, 7.5);

  // 4 torres
  const towerPos = [[-14, -14], [14, -14], [-14, 8], [14, 8]];
  for (const [tx, tz] of towerPos) {
    const tower = new THREE.Mesh(new THREE.CylinderGeometry(3, 3.6, 18, 10), MAT.stone);
    tower.position.set(tx, 9, tz);
    castle.add(tower);
    const tRoof = new THREE.Mesh(new THREE.ConeGeometry(3.4, 5, 10), MAT.roof);
    tRoof.position.set(tx, 20.5, tz);
    castle.add(tRoof);
    const flag = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 1.4),
      new THREE.MeshStandardMaterial({ color: 0xd4af37, side: THREE.DoubleSide, emissive: 0x332200 }));
    flag.position.set(tx + 1.2, 22.5, tz);
    castle.add(flag);
    // janela dourada
    const win = new THREE.Mesh(new THREE.PlaneGeometry(1.2, 2),
      new THREE.MeshStandardMaterial({ color: 0xffd873, emissive: 0xffb830, emissiveIntensity: 1.8 }));
    win.position.set(tx, 12, tz + (tz > 0 ? 3.05 : -3.05));
    win.rotation.y = tz > 0 ? 0 : Math.PI;
    castle.add(win);
    addCollider(tx, tz, 4);
  }

  // Muralhas baixas (visuais) — portão virado para a vila (+z)
  const wallMat = MAT.stoneDark;
  const mkWall = (w, x, z, ry = 0) => {
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, 4, 1.4), wallMat);
    m.position.set(x, 2, z);
    m.rotation.y = ry;
    castle.add(m);
    return m;
  };
  mkWall(26, -13, 14); mkWall(26, 13, 14);        // parede frontal com portão no meio
  mkWall(26, -14, -2, Math.PI / 2); mkWall(26, 14, -2, Math.PI / 2); // laterais
  mkWall(28, 0, -22);                             // fundo
  // portão dourado
  const gate = new THREE.Mesh(new THREE.BoxGeometry(5, 6, 0.8), MAT.gold);
  gate.position.set(0, 3, 14);
  castle.add(gate);

  scene.add(castle);

  // ---------- Velas flutuantes ----------
  const candleGeo = new THREE.CylinderGeometry(0.09, 0.12, 0.7, 6);
  const flameGeo = new THREE.SphereGeometry(0.16, 8, 8);
  for (let i = 0; i < 14; i++) {
    const a = (i / 14) * Math.PI * 2;
    const r = 6 + (i % 3) * 3;
    const g = new THREE.Group();
    const body = new THREE.Mesh(candleGeo, new THREE.MeshStandardMaterial({ color: 0xf0e6c8, emissive: 0x554422 }));
    const flame = new THREE.Mesh(flameGeo, MAT.flame);
    flame.position.y = 0.5;
    g.add(body, flame);
    g.position.set(Math.cos(a) * r, 2.2 + (i % 4) * 0.5, Math.sin(a) * r);
    scene.add(g);
    state.candles.push({ g, baseY: g.position.y, phase: Math.random() * Math.PI * 2 });
  }
  const cLight1 = new THREE.PointLight(0xffb050, 18, 26);
  cLight1.position.set(0, 5, 0);
  scene.add(cLight1);
  const cLight2 = new THREE.PointLight(0x7b4fd0, 14, 24);
  cLight2.position.set(0, 6, -14);
  scene.add(cLight2);

  // ---------- Jardim ----------
  const garden = new THREE.Mesh(new THREE.CircleGeometry(8, 24), new THREE.MeshStandardMaterial({ color: 0x2f5c33, roughness: 1 }));
  garden.rotation.x = -Math.PI / 2;
  garden.position.set(-26, 0.04, 8);
  scene.add(garden);
  const flowerColors = [0xd4af37, 0x7b4fd0, 0xd86f9f, 0x6fa8ff];
  for (let i = 0; i < 24; i++) {
    const a = Math.random() * Math.PI * 2;
    const r = Math.random() * 6.5;
    const f = new THREE.Mesh(new THREE.SphereGeometry(0.22, 6, 6),
      new THREE.MeshStandardMaterial({ color: flowerColors[i % 4], emissive: flowerColors[i % 4], emissiveIntensity: 0.5 }));
    f.position.set(-26 + Math.cos(a) * r, 0.25, 8 + Math.sin(a) * r);
    scene.add(f);
  }
  for (let i = 0; i < 3; i++) {
    const tree = new THREE.Group();
    const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.45, 2.4, 6), MAT.wood);
    trunk.position.y = 1.2;
    const leaves = new THREE.Mesh(new THREE.ConeGeometry(1.8, 3.4, 8), new THREE.MeshStandardMaterial({ color: 0x2f5c33 }));
    leaves.position.y = 3.6;
    tree.add(trunk, leaves);
    tree.position.set(-30 + i * 4, 0, 2 + i * 5);
    scene.add(tree);
    addCollider(tree.position.x, tree.position.z, 1);
  }

  // ---------- ARENA DOS ESCOLHIDOS (círculo de pedra defronte ao castelo) ----------
  const arena = new THREE.Mesh(new THREE.RingGeometry(9, 13, 40), MAT.stoneDark);
  arena.rotation.x = -Math.PI / 2;
  arena.position.set(0, 0.05, 34);
  scene.add(arena);
  const arenaInner = new THREE.Mesh(new THREE.CircleGeometry(9, 40),
    new THREE.MeshStandardMaterial({ color: 0x4a4258, roughness: 1 }));
  arenaInner.rotation.x = -Math.PI / 2;
  arenaInner.position.set(0, 0.045, 34);
  scene.add(arenaInner);
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    const pillar = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.7, 4, 6), MAT.stone);
    pillar.position.set(Math.cos(a) * 12.5, 2, 34 + Math.sin(a) * 12.5);
    scene.add(pillar);
    addCollider(pillar.position.x, pillar.position.z, 0.9);
  }

  // ---------- VILA DE PEDRAFria ----------
  const VZ = 112;
  // praca de pedra
  const plaza = new THREE.Mesh(new THREE.CircleGeometry(22, 28), MAT.stone);
  plaza.rotation.x = -Math.PI / 2;
  plaza.position.set(0, 0.03, VZ);
  scene.add(plaza);

  const mkHouse = (x, z, w = 7, d = 6, h = 4.5, ry = 0) => {
    const g = new THREE.Group();
    const body = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), MAT.stone);
    body.position.y = h / 2;
    const roof = new THREE.Mesh(new THREE.ConeGeometry(Math.max(w, d) * 0.78, 2.6, 4), MAT.roof);
    roof.position.y = h + 1.3;
    roof.rotation.y = Math.PI / 4;
    const door = new THREE.Mesh(new THREE.PlaneGeometry(1.4, 2.4), MAT.wood);
    door.position.set(0, 1.2, d / 2 + 0.01);
    g.add(body, roof, door);
    g.position.set(x, 0, z);
    g.rotation.y = ry;
    scene.add(g);
    addCollider(x, z, Math.max(w, d) * 0.62);
    return g;
  };
  mkHouse(-18, VZ + 2, 7, 6, 4.5, Math.PI / 2);
  mkHouse(18, VZ + 2, 7, 6, 4.5, -Math.PI / 2);
  mkHouse(-20, VZ - 10, 6, 5, 4, Math.PI);
  mkHouse(20, VZ - 10, 6, 5, 4, Math.PI);

  // Mercado — barracas com toldos listrados
  const mkStall = (x, z, ry = 0) => {
    const g = new THREE.Group();
    const base = new THREE.Mesh(new THREE.BoxGeometry(4, 2, 3), MAT.wood);
    base.position.y = 1;
    const roof = new THREE.Mesh(new THREE.ConeGeometry(3.1, 1.8, 4), MAT.roof);
    roof.position.y = 2.9;
    roof.rotation.y = Math.PI / 4;
    g.add(base, roof);
    g.position.set(x, 0, z);
    g.rotation.y = ry;
    scene.add(g);
    addCollider(x, z, 2.4);
  };
  mkStall(-7, VZ - 4, 0.3);
  mkStall(7, VZ - 4, -0.3);
  mkStall(-7, VZ + 2, 0);
  mkStall(7, VZ + 2, 0);

  // Ferreiro — casa com chaminé e forja dourada
  const smith = mkHouse(-13, VZ + 10, 8, 7, 5, Math.PI / 2);
  const chimney = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.6, 4, 8), MAT.stoneDark);
  chimney.position.set(-13, 7.5, VZ + 10);
  scene.add(chimney);
  const forge = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 1.6),
    new THREE.MeshStandardMaterial({ color: 0xff9a2a, emissive: 0xff6a00, emissiveIntensity: 2 }));
  forge.position.set(-9.6, 1.4, VZ + 10);
  forge.rotation.y = -Math.PI / 2;
  scene.add(forge);
  const forgeLight = new THREE.PointLight(0xff7a20, 16, 18);
  forgeLight.position.set(-9, 3, VZ + 10);
  scene.add(forgeLight);

  // Loja de poções — frascos coloridos brilhantes
  const shop = mkHouse(13, VZ + 10, 8, 7, 5, -Math.PI / 2);
  const potionColors = [0xff5f8f, 0x6fa8ff, 0x7be08a, 0xd4af37];
  for (let i = 0; i < 4; i++) {
    const p = new THREE.Mesh(new THREE.SphereGeometry(0.35, 8, 8),
      new THREE.MeshStandardMaterial({ color: potionColors[i], emissive: potionColors[i], emissiveIntensity: 1.4 }));
    p.position.set(9.4 + (i % 2) * 1.2, 0.5 + Math.floor(i / 2) * 1.2, VZ + 8 + i * 0.4);
    scene.add(p);
  }
  const shopLight = new THREE.PointLight(0xd86fff, 14, 16);
  shopLight.position.set(10, 3.5, VZ + 10);
  scene.add(shopLight);

  // ---------- Interativos ----------
  state.interactables = [
    { x: 0, z: -10, r: 3.2, label: '📖 Tomo da Academia', action: learnMagic },
    { x: 0, z: VZ - 4, r: 4.5, label: '🛒 Mercado de Pedrafria', action: () => toast('Mercado: frutas, pães e equipamentos de viagem. Bom para o caminho!') },
    { x: -11, z: VZ + 10, r: 4.5, label: '⚒ Ferreiro', action: () => toast('Ferreiro: "Sua arma está afiada, Escolhido. O aço de Pedrafria é o melhor!"') },
    { x: 11, z: VZ + 10, r: 4.5, label: '🧪 Loja de Poções', action: () => { healPlayer(30); toast('Poções: você bebe um gole e recupera 30 de vida!') } },
  ];
}

// =====================================================================
// JOGADOR
// =====================================================================
function buildPlayerMesh(cls) {
  const g = new THREE.Group();
  const cloth = new THREE.MeshStandardMaterial({ color: cls.color, roughness: 0.7 });
  const skin = new THREE.MeshStandardMaterial({ color: 0xd8b090, roughness: 0.8 });

  const body = new THREE.Mesh(new THREE.CapsuleGeometry(0.42, 0.7, 4, 10), cloth);
  body.position.y = 1.05;
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.3, 12, 10), skin);
  head.position.y = 1.85;
  const helm = new THREE.Mesh(new THREE.ConeGeometry(0.32, 0.35, 10), MAT.gold);
  helm.position.y = 2.08;
  g.add(body, head, helm);

  // arma por classe
  const arm = new THREE.Group();
  arm.position.set(0.5, 1.3, 0.1);
  if (cls.key === 'mago') {
    const staff = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.07, 2.2, 6), MAT.wood);
    staff.position.y = 0.4;
    const orb = new THREE.Mesh(new THREE.SphereGeometry(0.18, 10, 8), MAT.crystal);
    orb.position.y = 1.55;
    arm.add(staff, orb);
  } else if (cls.key === 'arqueiro') {
    const bow = new THREE.Mesh(new THREE.TorusGeometry(0.55, 0.05, 8, 16, Math.PI), MAT.wood);
    bow.position.y = 0.3;
    arm.add(bow);
  } else if (cls.key === 'barbaro') {
    const axe = new THREE.Mesh(new THREE.BoxGeometry(0.12, 1.8, 0.12), MAT.wood);
    axe.position.y = 0.3;
    const blade = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.5, 0.08), MAT.stoneDark);
    blade.position.set(0.3, 1.2, 0);
    arm.add(axe, blade);
  } else {
    const sword = new THREE.Mesh(new THREE.BoxGeometry(0.09, 1.1, 0.05), new THREE.MeshStandardMaterial({ color: 0xc8ccd8, metalness: 0.8, roughness: 0.25 }));
    sword.position.y = 0.7;
    arm.add(sword);
    if (cls.key !== 'cavaleiro') { /* paladino usa espada + escudo também */ }
    const shield = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, 0.08, 12),
      cls.key === 'paladino' ? MAT.gold : MAT.stoneDark);
    shield.rotation.z = Math.PI / 2;
    shield.position.set(-0.55, 0.2, 0);
    arm.add(shield);
  }
  g.add(arm);
  g.userData.arm = arm;
  return g;
}

function startGame(clsKey, name, savedPos, savedMagic) {
  const cls = CLASSES.find((c) => c.key === clsKey);
  const s = cls.stats;
  state.player = {
    cls,
    name,
    classKey: cls.key,
    pos: new THREE.Vector3(savedPos ? savedPos.x : 0, 0, savedPos ? savedPos.z : 18),
    hp: 80 + s.hp * 14,
    maxHp: 80 + s.hp * 14,
    mana: cls.startsWithMagic || savedMagic ? 40 + s.mag * 10 : 0,
    maxMana: 40 + s.mag * 10,
    hasMagic: cls.startsWithMagic || !!savedMagic,
    atk: 8 + s.atk * 3,
    def: s.def,
    speed: 4.5 + s.spd * 0.45,
    mesh: buildPlayerMesh(cls),
  };
  scene.add(state.player.mesh);

  $('hud-name').textContent = name;
  $('hud-class').textContent = cls.name + ' • ' + cls.weapon;
  updateSpellBar();

  $('title-screen').classList.add('hidden');
  $('hud').classList.remove('hidden');
  state.started = true;

  if ('ontouchstart' in window) $('touch-ui').classList.remove('hidden');

  canvas.requestPointerLock?.();
  toast(cls.startsWithMagic || savedMagic
    ? `${name}, o ${cls.name}, desperta com magia! Ultimate: ${cls.ultName} (tecla Q).`
    : `${name}, o ${cls.name}, ainda não domina magia. Visite o Tomo da Academia no castelo!`);
}

function learnMagic() {
  const p = state.player;
  if (p.hasMagic) { toast('Você já domina a magia arcana.'); return; }
  p.hasMagic = true;
  p.mana = p.maxMana;
  p.cls.spells = p.cls.academySpells;
  updateSpellBar();
  toast(`✨ A Academia revela seus segredos: ${p.name} agora domina magia! (teclas 1/2/3)`);
}

function updateSpellBar() {
  const p = state.player;
  const slots = ['slot-1', 'slot-2', 'slot-3'];
  slots.forEach((id, i) => {
    const el = $(id);
    const sp = p.cls.spells[i];
    el.classList.toggle('locked', !p.hasMagic);
    $('slot-1-label').textContent = p.hasMagic ? p.cls.spells[0].icon : '🔒';
    $('slot-2-label').textContent = p.hasMagic ? p.cls.spells[1].icon : '🔒';
    $('slot-3-label').textContent = p.hasMagic ? p.cls.spells[2].icon : '🔒';
  });
  $('slot-q-label').textContent = '🌟';
  const showTouch = 'ontouchstart' in window;
  if (showTouch) {
    $('btn-magic').classList.toggle('hidden', !p.hasMagic);
    $('btn-ult').classList.toggle('hidden', false);
  }
}

// =====================================================================
// INIMIGOS — Lâminas Sombrias na arena
// =====================================================================
function spawnEnemies() {
  const geo = new THREE.CapsuleGeometry(0.45, 0.9, 4, 8);
  const mat = new THREE.MeshStandardMaterial({ color: 0x241a3f, emissive: 0x7b4fd0, emissiveIntensity: 0.9, roughness: 0.6 });
  for (let i = 0; i < 5; i++) {
    const m = new THREE.Mesh(geo, mat);
    const a = (i / 5) * Math.PI * 2;
    m.position.set(Math.cos(a) * 7, 0.9, 34 + Math.sin(a) * 7);
    scene.add(m);
    const hpBg = new THREE.Sprite(new THREE.SpriteMaterial({ color: 0x331111, depthTest: false }));
    hpBg.scale.set(1.4, 0.18, 1);
    hpBg.position.y = 2.2;
    const hpFg = new THREE.Sprite(new THREE.SpriteMaterial({ color: 0xd43a3a, depthTest: false }));
    hpFg.scale.set(1.4, 0.14, 1);
    hpFg.position.y = 2.2;
    m.add(hpBg, hpFg);
    state.enemies.push({
      mesh: m, hp: 60, maxHp: 60, hpFg,
      speed: 2.2 + Math.random() * 0.8,
      atkCd: 0, wanderA: Math.random() * Math.PI * 2,
    });
  }
}

// =====================================================================
// COMBATE
// =====================================================================
function dmgMultiplier() {
  let m = 1;
  if (state.buffs.furyUlt > 0) m *= 2;
  if (state.buffs.rage > 0) m *= 1.3;
  const p = state.player;
  if (p.hp / p.maxHp < 0.35 && p.cls.key === 'barbaro') m *= 1.35; // Fúria do Bárbaro
  return m;
}

function damageEnemy(e, dmg) {
  e.hp -= dmg;
  e.hpFg.scale.x = Math.max(0, (e.hp / e.maxHp) * 1.4);
  e.hpFg.position.x = -((1 - e.hp / e.maxHp) * 0.7);
  spawnHitParticles(e.mesh.position, 0xff5555);
  if (e.hp <= 0) {
    spawnHitParticles(e.mesh.position, 0x9a6bff, 14);
    scene.remove(e.mesh);
    state.enemies.splice(state.enemies.indexOf(e), 1);
  }
}

function healPlayer(amount) {
  const p = state.player;
  p.hp = Math.min(p.maxHp, p.hp + amount);
}

function playerAttack() {
  if (state.atkCooldown > 0 || !state.player) return;
  state.atkCooldown = 0.45;
  const p = state.player;
  const arm = p.mesh.userData.arm;
  arm.rotation.x = -1.2;
  setTimeout(() => { if (arm) arm.rotation.x = 0; }, 150);

  if (p.cls.key === 'arqueiro') {
    shootProjectile('arrow', p.atk * dmgMultiplier(), 0xc8ccd8);
    return;
  }
  // corpo a corpo: acerta inimigos em arco frontal
  const px = p.pos.x, pz = p.pos.z;
  const facing = p.mesh.rotation.y;
  for (const e of [...state.enemies]) {
    const dx = e.mesh.position.x - px, dz = e.mesh.position.z - pz;
    const dist = Math.hypot(dx, dz);
    if (dist < 3.0) {
      const ang = Math.atan2(dx, dz);
      let diff = Math.abs(((ang - facing + Math.PI * 3) % (Math.PI * 2)) - Math.PI);
      if (diff < 1.1) damageEnemy(e, p.atk * dmgMultiplier());
    }
  }
}

function shootProjectile(kind, dmg, color) {
  const p = state.player;
  const geo = kind === 'arrow'
    ? new THREE.CylinderGeometry(0.03, 0.03, 0.9, 5)
    : new THREE.SphereGeometry(0.22, 8, 8);
  const mat = new THREE.MeshStandardMaterial({ color, emissive: color, emissiveIntensity: 1.6 });
  const m = new THREE.Mesh(geo, mat);
  const dir = new THREE.Vector3(Math.sin(p.mesh.rotation.y), 0.06, Math.cos(p.mesh.rotation.y));
  m.position.copy(p.pos).add(new THREE.Vector3(0, 1.5, 0)).addScaledVector(dir, 0.8);
  if (kind === 'arrow') { m.rotation.x = Math.PI / 2; m.rotateY(p.mesh.rotation.y); }
  scene.add(m);
  state.projectiles.push({ mesh: m, vel: dir.multiplyScalar(22), dmg, life: 2.5, kind });
}

function castSpell(i) {
  const p = state.player;
  if (!p.hasMagic || state.spellCooldown > 0) return;
  const sp = p.cls.spells[i];
  if (!sp || p.mana < sp.mana) { if (p.mana < (sp?.mana || 0)) toast('Mana insuficiente!'); return; }
  p.mana -= sp.mana;
  state.spellCooldown = 0.6;
  const dmg = (10 + p.cls.stats.mag * 4) * dmgMultiplier();
  switch (sp.kind) {
    case 'fire': shootProjectile('fire', dmg, 0xff6a2a); break;
    case 'ice': shootProjectile('ice', dmg * 0.9, 0x7fd4ff); break;
    case 'bolt': shootProjectile('bolt', dmg * 1.1, 0xfff06a); break;
    case 'light': shootProjectile('light', dmg, 0xffe9a0); break;
    case 'firearrow': shootProjectile('arrow', dmg, 0xff6a2a); break;
    case 'heal': healPlayer(35); toast('💚 Cura restaurada!'); spawnHitParticles(p.pos.clone().setY(1), 0x7be08a, 10); break;
    case 'shield': state.buffs.shield = 6; toast('🛡 Escudo de proteção ativo por 6s!'); break;
    case 'aim': state.buffs.aim = 8; toast('🎯 Precisão aumentada por 8s!'); break;
    case 'rage': state.buffs.rage = 8; toast('😡 Fúria ativada por 8s!'); break;
    case 'strike': {
      for (const e of [...state.enemies]) {
        const d = e.mesh.position.distanceTo(p.pos);
        if (d < 3.4) damageEnemy(e, dmg * 1.4);
      }
      break;
    }
    case 'trap': {
      for (const e of [...state.enemies]) {
        const d = e.mesh.position.distanceTo(p.pos);
        if (d < 5) damageEnemy(e, dmg * 0.8);
      }
      spawnHitParticles(p.pos.clone().setZ(p.pos.z + 2).setY(0.3), 0x4f9f5f, 12);
      break;
    }
  }
}

function ultimate() {
  const p = state.player;
  if (state.ultCooldown > 0 || !p) return;
  state.ultCooldown = 20;
  const dmg = (14 + p.cls.stats.mag * 5 + p.cls.stats.atk * 2) * dmgMultiplier();
  const R = 7;
  const hitAll = () => {
    for (const e of [...state.enemies]) {
      if (e.mesh.position.distanceTo(p.pos) < R) damageEnemy(e, dmg);
    }
  };
  switch (p.cls.key) {
    case 'mago': { // Tempestade Arcana: pilares de fogo, gelo e raio
      const colors = [0xff6a2a, 0x7fd4ff, 0xfff06a];
      for (let i = 0; i < 10; i++) {
        const a = Math.random() * Math.PI * 2, r = 2 + Math.random() * (R - 2);
        const pillar = new THREE.Mesh(new THREE.CylinderGeometry(0.4, 0.7, 8, 6),
          new THREE.MeshStandardMaterial({ color: colors[i % 3], emissive: colors[i % 3], emissiveIntensity: 2, transparent: true, opacity: 0.85 }));
        pillar.position.set(p.pos.x + Math.cos(a) * r, 4, p.pos.z + Math.sin(a) * r);
        scene.add(pillar);
        state.particles.push({ mesh: pillar, life: 1.6, vy: 0, grow: 0 });
      }
      setTimeout(hitAll, 500);
      toast('🌩 Tempestade Arcana!');
      break;
    }
    case 'paladino': { // Julgamento do Alvorecer: cura + dano em área
      healPlayer(40);
      state.buffs.shield = 8;
      const ring = new THREE.Mesh(new THREE.TorusGeometry(R, 0.4, 8, 32),
        new THREE.MeshStandardMaterial({ color: 0xffe9a0, emissive: 0xffc830, emissiveIntensity: 2 }));
      ring.rotation.x = Math.PI / 2;
      ring.position.set(p.pos.x, 0.6, p.pos.z);
      scene.add(ring);
      state.particles.push({ mesh: ring, life: 1.4, grow: 2 });
      hitAll();
      toast('🌅 Julgamento do Alvorecer! Aliados curados e inimigos punidos!');
      break;
    }
    case 'cavaleiro': { // Muralha do Alvorecer: escudo gigante 8s
      state.buffs.wall = 8;
      const dome = new THREE.Mesh(new THREE.SphereGeometry(5, 20, 12, 0, Math.PI * 2, 0, Math.PI / 2),
        new THREE.MeshStandardMaterial({ color: 0xbfd4ff, emissive: 0x4f7fd0, emissiveIntensity: 1.4, transparent: true, opacity: 0.4, side: THREE.DoubleSide }));
      dome.position.copy(p.pos);
      scene.add(dome);
      state.particles.push({ mesh: dome, life: 8, follow: true });
      toast('🛡 Muralha do Alvorecer erguida por 8s — dano devolvido!');
      break;
    }
    case 'arqueiro': { // Chuva de Mil Flechas
      for (let i = 0; i < 24; i++) {
        const a = Math.random() * Math.PI * 2, r = Math.random() * R;
        const arrow = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 1.4, 5), MAT.gold);
        arrow.position.set(p.pos.x + Math.cos(a) * r, 9 + Math.random() * 3, p.pos.z + Math.sin(a) * r);
        arrow.rotation.x = Math.PI / 2;
        scene.add(arrow);
        state.particles.push({ mesh: arrow, life: 0.9, vy: -14 });
      }
      setTimeout(hitAll, 700);
      toast('🏹 Chuva de Mil Flechas!');
      break;
    }
    case 'barbaro': { // Fúria Ancestral: dano x2 por 10s
      state.buffs.furyUlt = 10;
      const aura = new THREE.Mesh(new THREE.SphereGeometry(1.4, 14, 10),
        new THREE.MeshStandardMaterial({ color: 0xff3020, emissive: 0xb01000, emissiveIntensity: 2, transparent: true, opacity: 0.45 }));
      aura.position.copy(p.pos).setY(1);
      scene.add(aura);
      state.particles.push({ mesh: aura, life: 10, follow: true });
      toast('😡 FÚRIA ANCESTRAL! Dano x2 por 10s!');
      break;
    }
  }
}

// =====================================================================
// PARTÍCULAS
// =====================================================================
function spawnHitParticles(pos, color, n = 8) {
  for (let i = 0; i < n; i++) {
    const m = new THREE.Mesh(new THREE.SphereGeometry(0.09, 6, 5),
      new THREE.MeshStandardMaterial({ color, emissive: color, emissiveIntensity: 2 }));
    m.position.copy(pos).setY(pos.y + 1);
    scene.add(m);
    state.particles.push({
      mesh: m, life: 0.6,
      vel: new THREE.Vector3((Math.random() - 0.5) * 5, Math.random() * 4, (Math.random() - 0.5) * 5),
    });
  }
}

// =====================================================================
// CONTROLES — teclado/mouse + touch
// =====================================================================
document.addEventListener('keydown', (e) => {
  state.keys[e.code] = true;
  if (!state.started) return;
  if (e.code === 'KeyE') tryInteract();
  if (e.code === 'Digit1') castSpell(0);
  if (e.code === 'Digit2') castSpell(1);
  if (e.code === 'Digit3') castSpell(2);
  if (e.code === 'KeyQ') ultimate();
});
document.addEventListener('keyup', (e) => { state.keys[e.code] = false; });

document.addEventListener('mousemove', (e) => {
  if (document.pointerLockElement === canvas && state.started) {
    state.yaw -= e.movementX * 0.0024;
    state.pitch -= e.movementY * 0.0022;
    state.pitch = Math.max(0.08, Math.min(1.25, state.pitch));
  }
});
canvas.addEventListener('click', () => {
  if (!state.started) return;
  if (document.pointerLockElement !== canvas) { canvas.requestPointerLock?.(); return; }
  playerAttack();
});
document.addEventListener('pointerlockchange', () => {
  $('lock-msg').classList.toggle('hidden', document.pointerLockElement === canvas || !state.started || 'ontouchstart' in window);
});

// ---- Joystick virtual ----
const joy = $('joystick'), knob = $('joystick-knob');
let joyTouchId = null;
joy.addEventListener('touchstart', (e) => {
  e.preventDefault();
  const t = e.changedTouches[0];
  joyTouchId = t.identifier;
}, { passive: false });
document.addEventListener('touchmove', (e) => {
  for (const t of e.changedTouches) {
    if (t.identifier === joyTouchId) {
      const r = joy.getBoundingClientRect();
      let dx = (t.clientX - (r.left + r.width / 2)) / (r.width / 2);
      let dy = (t.clientY - (r.top + r.height / 2)) / (r.height / 2);
      const len = Math.hypot(dx, dy);
      if (len > 1) { dx /= len; dy /= len; }
      state.moveTouch.x = dx; state.moveTouch.y = dy;
      knob.style.transform = `translate(calc(-50% + ${dx * 34}px), calc(-50% + ${dy * 34}px))`;
    }
  }
}, { passive: true });
document.addEventListener('touchend', (e) => {
  for (const t of e.changedTouches) {
    if (t.identifier === joyTouchId) {
      joyTouchId = null;
      state.moveTouch.x = 0; state.moveTouch.y = 0;
      knob.style.transform = 'translate(-50%, -50%)';
    }
  }
});

$('btn-action').addEventListener('touchstart', (e) => {
  e.preventDefault();
  const near = nearestInteractable();
  if (near) near.action(); else playerAttack();
}, { passive: false });
$('btn-magic').addEventListener('touchstart', (e) => { e.preventDefault(); castSpell(0); }, { passive: false });
$('btn-ult').addEventListener('touchstart', (e) => { e.preventDefault(); ultimate(); }, { passive: false });

// =====================================================================
// INTERAÇÃO / TOAST
// =====================================================================
function nearestInteractable() {
  const p = state.player;
  if (!p) return null;
  let best = null, bestD = 1e9;
  for (const it of state.interactables) {
    const d = Math.hypot(it.x - p.pos.x, it.z - p.pos.z);
    if (d < it.r && d < bestD) { best = it; bestD = d; }
  }
  return best;
}
function tryInteract() {
  const near = nearestInteractable();
  if (near) near.action();
}
let toastTimer = null;
function toast(msg) {
  const el = $('toast');
  el.textContent = msg;
  el.classList.remove('hidden');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.add('hidden'), 3200);
}

// =====================================================================
// HUD + MINIMAPA
// =====================================================================
const mm = $('minimap').getContext('2d');
function updateHUD() {
  const p = state.player;
  if (!p) return;
  $('hp-fill').style.width = Math.max(0, (p.hp / p.maxHp) * 100) + '%';
  $('hp-text').textContent = `${Math.max(0, Math.ceil(p.hp))} / ${p.maxHp}`;
  $('mp-fill').style.width = Math.max(0, (p.mana / p.maxMana) * 100) + '%';
  $('mp-text').textContent = p.hasMagic ? `${Math.floor(p.mana)} / ${p.maxMana}` : 'Sem magia';
  $('slot-q').style.opacity = state.ultCooldown > 0 ? 0.4 : 1;

  const tip = nearestInteractable();
  const tipEl = $('interact-tip');
  if (tip) { tipEl.textContent = `E — ${tip.label}`; tipEl.classList.remove('hidden'); }
  else tipEl.classList.add('hidden');

  // minimapa: mundo 280x280 -> 150px
  const S = 150 / 280;
  const toX = (x) => 75 + x * S;
  const toY = (z) => 75 + z * S;
  mm.clearRect(0, 0, 150, 150);
  mm.fillStyle = '#241a3f';
  mm.fillRect(0, 0, 150, 150);
  mm.strokeStyle = '#6b5636'; mm.lineWidth = 4;
  mm.beginPath(); mm.moveTo(toX(0), toY(14)); mm.lineTo(toX(0), toY(112)); mm.stroke(); // estrada
  mm.fillStyle = '#5c5c66';
  mm.beginPath(); mm.arc(toX(0), toY(0), 16 * S + 6, 0, Math.PI * 2); mm.fill(); // academia
  mm.fillStyle = '#8a8a92';
  mm.beginPath(); mm.arc(toX(0), toY(112), 20 * S + 6, 0, Math.PI * 2); mm.fill(); // vila
  mm.fillStyle = '#d43a3a';
  for (const e of state.enemies) { mm.beginPath(); mm.arc(toX(e.mesh.position.x), toY(e.mesh.position.z), 2.5, 0, Math.PI * 2); mm.fill(); }
  mm.fillStyle = '#f0d878';
  mm.save();
  mm.translate(toX(p.pos.x), toY(p.pos.z));
  mm.rotate(-state.yaw + Math.PI);
  mm.beginPath(); mm.moveTo(0, -5); mm.lineTo(4, 4); mm.lineTo(-4, 4); mm.closePath(); mm.fill();
  mm.restore();
}

// =====================================================================
// LOOP PRINCIPAL
// =====================================================================
const clock = new THREE.Clock();
let saveTimer = 0;

function animate() {
  requestAnimationFrame(animate);
  const dt = Math.min(clock.getDelta(), 0.05);
  state.time += dt;

  if (state.started && state.player) {
    const p = state.player;

    // buffs / cooldowns
    for (const k of Object.keys(state.buffs)) state.buffs[k] = Math.max(0, state.buffs[k] - dt);
    state.ultCooldown = Math.max(0, state.ultCooldown - dt);
    state.atkCooldown = Math.max(0, state.atkCooldown - dt);
    state.spellCooldown = Math.max(0, state.spellCooldown - dt);
    if (p.hasMagic) p.mana = Math.min(p.maxMana, p.mana + dt * 3);

    // movimento
    let mx = 0, mz = 0;
    if (state.keys['KeyW'] || state.keys['ArrowUp']) mz += 1;
    if (state.keys['KeyS'] || state.keys['ArrowDown']) mz -= 1;
    if (state.keys['KeyA'] || state.keys['ArrowLeft']) mx -= 1;
    if (state.keys['KeyD'] || state.keys['ArrowRight']) mx += 1;
    mx += state.moveTouch.x; mz += state.moveTouch.y;
    const len = Math.hypot(mx, mz);
    if (len > 1) { mx /= len; mz /= len; }
    const run = state.keys['ShiftLeft'] || state.keys['ShiftRight'] ? 1.6 : 1;
    const fx = Math.sin(state.yaw), fz = Math.cos(state.yaw);
    const rx = fz, rz = -fx;
    p.pos.x += (fx * mz + rx * mx) * p.speed * run * dt;
    p.pos.z += (fz * mz + rz * mx) * p.speed * run * dt;

    // colisão com círculos + limites do mundo
    for (const c of state.colliders) {
      const dx = p.pos.x - c.x, dz = p.pos.z - c.z;
      const d = Math.hypot(dx, dz);
      if (d < c.r && d > 0.001) {
        p.pos.x = c.x + (dx / d) * c.r;
        p.pos.z = c.z + (dz / d) * c.r;
      }
    }
    p.pos.x = Math.max(-140, Math.min(140, p.pos.x));
    p.pos.z = Math.max(-140, Math.min(140, p.pos.z));

    if (len > 0.05) p.mesh.rotation.y = Math.atan2(fx * mz + rx * mx, fz * mz + rz * mx);
    p.mesh.position.copy(p.pos);
    p.mesh.position.y = Math.abs(Math.sin(state.time * 10)) * 0.06 * Math.min(1, len);

    // câmera em terceira pessoa
    const cd = 7.5, ch = 2.6;
    camera.position.set(
      p.pos.x - Math.sin(state.yaw) * Math.cos(state.pitch) * cd,
      p.pos.y + ch + Math.sin(state.pitch) * cd,
      p.pos.z - Math.cos(state.yaw) * Math.cos(state.pitch) * cd
    );
    camera.lookAt(p.pos.x, p.pos.y + 1.7, p.pos.z);

    // inimigos
    for (const e of [...state.enemies]) {
      e.atkCd = Math.max(0, e.atkCd - dt);
      const dx = p.pos.x - e.mesh.position.x, dz = p.pos.z - e.mesh.position.z;
      const d = Math.hypot(dx, dz);
      if (d < 16) {
        e.mesh.position.x += (dx / d) * e.speed * dt;
        e.mesh.position.z += (dz / d) * e.speed * dt;
        e.mesh.rotation.y = Math.atan2(dx, dz);
        if (d < 1.9 && e.atkCd <= 0) {
          e.atkCd = 1.2;
          let dmg = 10 - p.def * 0.8;
          if (state.buffs.shield > 0) dmg *= 0.4;
          if (state.buffs.wall > 0) { dmg = 0; damageEnemy(e, 6); } // devolve dano
          p.hp -= Math.max(1, dmg);
          if (p.hp <= 0) {
            p.hp = p.maxHp; p.pos.set(0, 0, 18);
            toast('💀 Você caiu... mas o Escolhido renasce na Academia!');
          }
        }
      } else {
        e.wanderA += (Math.random() - 0.5) * dt * 2;
        e.mesh.position.x += Math.cos(e.wanderA) * e.speed * 0.4 * dt;
        e.mesh.position.z += Math.sin(e.wanderA) * e.speed * 0.4 * dt;
        e.mesh.position.x = Math.max(-16, Math.min(16, e.mesh.position.x));
        e.mesh.position.z = Math.max(18, Math.min(50, e.mesh.position.z));
      }
      e.mesh.position.y = 0.9 + Math.abs(Math.sin(state.time * 3 + e.wanderA)) * 0.1;
    }

    // projéteis
    for (const pr of [...state.projectiles]) {
      pr.life -= dt;
      pr.mesh.position.addScaledVector(pr.vel, dt);
      let hit = pr.mesh.position.y < 0.05;
      for (const e of [...state.enemies]) {
        if (pr.mesh.position.distanceTo(e.mesh.position.clone().setY(1)) < 1.1) {
          damageEnemy(e, pr.dmg);
          hit = true;
          break;
        }
      }
      if (hit || pr.life <= 0) {
        if (pr.life > 0) spawnHitParticles(pr.mesh.position, 0xffffff, 4);
        scene.remove(pr.mesh);
        state.projectiles.splice(state.projectiles.indexOf(pr), 1);
      }
    }

    // partículas
    for (const pt of [...state.particles]) {
      pt.life -= dt;
      if (pt.follow) pt.mesh.position.copy(p.pos).setY(pt.mesh.position.y === 0 ? 1 : pt.mesh.position.y);
      if (pt.vel) pt.mesh.position.addScaledVector(pt.vel, dt);
      if (pt.vy) pt.mesh.position.y += pt.vy * dt;
      if (pt.grow) pt.mesh.scale.addScalar(pt.grow * dt);
      if (pt.life <= 0) { scene.remove(pt.mesh); state.particles.splice(state.particles.indexOf(pt), 1); }
    }

    // velas flutuantes
    for (const c of state.candles) {
      c.g.position.y = c.baseY + Math.sin(state.time * 1.5 + c.phase) * 0.35;
      c.g.rotation.y += dt * 0.5;
    }

    updateHUD();

    saveTimer += dt;
    if (saveTimer > 4) { saveTimer = 0; writeSave(); }
  }

  renderer.render(scene, camera);
}

// =====================================================================
// BOOT
// =====================================================================
buildClassCards();
buildWorld();
spawnEnemies();
animate();

const existingSave = loadSave();
if (existingSave && existingSave.name && CLASSES.some((c) => c.key === existingSave.classKey)) {
  $('btn-continue').classList.remove('hidden');
  $('btn-continue').addEventListener('click', () => {
    startGame(existingSave.classKey, existingSave.name, { x: existingSave.x, z: existingSave.z }, existingSave.hasMagic);
  });
}

$('btn-start').addEventListener('click', () => {
  const name = $('player-name').value.trim();
  if (!state.selectedClass || !name) return;
  localStorage.removeItem(SAVE_KEY);
  startGame(state.selectedClass.key, name, null, false);
});

window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});
window.addEventListener('beforeunload', writeSave);
