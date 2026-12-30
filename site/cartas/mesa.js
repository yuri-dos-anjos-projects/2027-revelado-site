// 2027 Revelado · a mesa das 12 cartas: rasgar o pacote, virar cada carta com o dedo, abrir o mês.
import { criaGL, giro, aplica } from "./gl.js";
import * as MAT from "./materiais.js";
import { som } from "./som.js";
import { preparaAno, montaAno, fichaArea, AREA_DE, curto } from "./ano.js";
import { criaMetas } from "./metas.js";

const $ = (s) => document.querySelector(s), Q = new URLSearchParams(location.search), PI = Math.PI;
const CALMO = matchMedia("(prefers-reduced-motion: reduce)").matches, TOQUE = matchMedia("(hover: none)").matches, GRAVAR = Q.has("gravar");
const body = document.body, palco = $("#palco"), tela = $("#cena"), fala = $("#fala"), acoes = $("#acoes"), trilho = $("#trilho"), folha = $("#folha");
const lim = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), mix = (a, b, k) => a + (b - a) * k, dois = (n) => String(n).padStart(2, "0"), r01 = (a, b) => a + Math.random() * (b - a);
const vibra = (p) => { try { TOQUE && navigator.vibrate?.(p); } catch {} };
if (GRAVAR) body.dataset.gravar = "";

/* ---------- relógio, tempos e molas ---------- */
let agora = performance.now() / 1000; const tempos = new Set();
const sai = (k) => 1 - Math.pow(1 - k, 3), entra = (k) => k * k * k, meio = (k) => (k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2);
const leva = (o, para, dur, curva = sai, atraso = 0) => new Promise((ok) => { const t = { o, para, de: null, ini: agora + atraso, dur: CALMO ? Math.min(dur, 0.15) : dur, curva, ok }; tempos.forEach((x) => { if (x.o === o) for (const k in para) if (k in x.para) delete x.para[k]; }); tempos.add(t); });
const espera = (s) => leva({}, {}, CALMO ? Math.min(s, 0.1) : s);
function andaTempos() { for (const t of tempos) { if (agora < t.ini) continue; t.de ||= Object.fromEntries(Object.keys(t.para).map((k) => [k, t.o[k]])); const k = t.dur ? lim((agora - t.ini) / t.dur) : 1, e = t.curva(k); for (const p in t.para) t.o[p] = mix(t.de[p], t.para[p], e); if (k >= 1) { tempos.delete(t); t.ok(); } } }
function mola(o, k, alvo, w, dt, z = 1) { const v = "v_" + k; let n = Math.max(1, Math.ceil(dt * 240)), h = dt / n, x = o[k], u = o[v] || 0; while (n--) { u += (w * w * (alvo - x) - 2 * z * w * u) * h; x += u * h; } o[k] = x; o[v] = u; }

/* ---------- dados ---------- */
const D = await (await fetch("dados.json")).json(), M = D.meses, A = preparaAno(D);
const OURO = [1, 0.62, 0.17], TOM = { a: [0.06, 0.70, 0.28], s: [0.80, 0.03, 0.04], t: OURO }, MELHOR_NOTA = Math.max(...M.map((m) => m.nota)), ESPECIAL = M.findIndex((m) => m.nota === MELHOR_NOTA), tomDe = (i) => (M[i].nota >= 7 ? "a" : M[i].nota >= 4 ? "t" : "s"), nvDe = (i) => (i === ESPECIAL && MELHOR_NOTA >= 7 ? 3 : "sta".indexOf(tomDe(i))), MES_DE = (i) => (nvDe(i) === 3 ? "O melhor mês do ano" : { a: "Mês de oportunidade", t: "Mês de atenção", s: "Mês difícil" }[tomDe(i)]), metas = criaMetas({ D, A, data: curto, som, GRAVAR, abre: (h, img) => { est.volta = "ano"; return poeFicha(h, img); }, fecha: () => history.back() });

const G = criaGL(tela);
if (!G) { body.dataset.fase = "semgl"; $("#ano").hidden = false; montaAno(D, A, { abreMes: (i) => abreFicha("mes", i), abreFicha, voltar: () => {}, GRAVAR, metas }).chega(); $("#carga").remove(); throw new Error("sem WebGL 2: só a leitura"); }
const { g, cor } = G, pFundo = G.programa(...MAT.fundo), pMancha = G.programa(...MAT.mancha), pCarta = G.programa(...MAT.carta), pBorda = G.programa(...MAT.borda), pPacote = G.programa(...MAT.pacote), pPo = G.programa(...MAT.po);
const quad = G.malha(1, 1), folhaM = G.malha(22, 14), almofada = G.malha(44, 66);

/* ---------- estado ---------- */
const est = { fase: "carga", pos: 0, alvo: 0, v_pos: 0, abertas: 0, viu: { virar: 0, abrir: 0 }, mes: null, cta: false };
const cartas = M.map((m, i) => ({ i, x: 0, y: 0, z: 0, rx: 0, ry: 0, rz: 0, s: 1, a: PI, alvoA: PI, wA: 15, db: 0, dt: 0, som: 0, halo: 0, flash: 0, virada: false, solta: 0, tx: null, nome: null }));
const P = { x: 0, y: 0, rx: 0, ry: 0, rz: 0, s: 1, ponta: 0, lado: 1, brilho: 0, cheio: 1, dica: 0, some: 0, vivo: true, entra: 0 }, T = { x: 0, y: 0, z: 0, rx: 0, rz: 0, vivo: false };
const B = { x: 0, y: 0, s: 0.5, z: 0, frente: false }, amb = { tom: [0.5, 0.06, 0.05], forca: 0, raio: 0, anel: 0, giro: 0, gx: 0, luzx: 0 }, rato = { x: 0, y: 0, dentro: false };
let W = 1, H = 1, L = {}, dpr = 1, SAFARI = "GestureEvent" in window, dprMax = Math.min(devicePixelRatio || 1, "GestureEvent" in window ? 2.5 : 3), pe = true;

function mede() {
  W = palco.clientWidth; H = palco.clientHeight; pe = W / H < 0.85; dpr = Math.min(dprMax, Math.max(1, Math.sqrt(5.2e6 / (W * H))));
  const bw = Math.round(W * dpr), bh = Math.round(H * dpr); // a barra do Safari muda um pouco a altura: a tela só é recriada em mudança grande, porque recriar pode piscar
  if (Math.abs(bw / tela.width - 1) > 0.04 || Math.abs(bh / tela.height - 1) > 0.22) { tela.width = bw; tela.height = bh; } G.Tela.w = W; G.Tela.h = H; G.Tela.d = H / 2 / Math.tan(PI / 12);
  const topo = pe ? 58 : 64, base = pe ? Math.max(150, $("#baixo").offsetHeight) : Math.max(170, $("#baixo").offsetHeight), area = H - topo - base;
  const ch = Math.min(W * (pe ? 0.83 : 0.3) * 1.5, area * (pe ? 0.985 : 0.97)), cw = ch / 1.5;
  L = { topo, base, cw, ch, cy: H / 2 - topo - area / 2, passo: pe ? Math.min(cw * 0.985, W * 0.86) : cw * 1.0, anel: pe ? ch * 0.5 + 21 : ch * 0.5 + 34 };
  L.ph = Math.min(H * 0.65, W * 0.82 * 1.577); L.pw = L.ph / 1.577; L.py = H * 0.034;
}

/* ---------- onde cada carta mora em cada momento ---------- */
function onde(c) {
  const f = c.solta > agora ? c.antes : est.fase, d = c.i - est.pos, ad = Math.abs(d), sg = Math.sign(d);
  if (f === "baralho" || f === "pacote" || f === "carga") return { x: B.x + (c.i - 5.5) * 0.35, y: B.y - (c.i - 5.5) * 0.45, z: B.z, rz: (((c.i * 7) % 5) - 2) * 0.004, s: B.s, som: B.frente ? 0 : 0.15, w: 40 };
  if (f === "leque") { const t = (c.i - 5.5) * (pe ? 0.092 : 0.108), R = pe ? W * 0.76 : L.ch * 1.2, s = pe ? Math.min(0.46, (W * 0.4) / L.cw) : 0.62; return { x: Math.sin(t) * R, y: L.cy + (Math.cos(t) - 0.94) * R, z: 30 + c.i * 2, rz: -t, s, som: 0, w: 11 }; }
  if (f === "mesa") { const m = L.mesa, col = c.i % m.col, lin = Math.floor(c.i / m.col); return { x: m.x0 + col * m.px, y: m.y0 - lin * m.py, z: 0, rz: 0, s: m.s, som: 0, w: 12 }; }
  if (f === "mes") {
    if (c.i === est.mes) return pe ? { x: 0, y: H / 2 - L.fundoH * 0.5 + folha.scrollTop * 0.32, z: 0, rz: 0, s: (W * 1.14) / L.cw, som: 0, w: 12 } : { x: -W * 0.235, y: 0, z: 0, rz: 0, s: Math.min((H * 0.86) / L.ch, (W * 0.36) / L.cw), som: 0, w: 12 };
    return { x: sg * W * (1.1 + ad * 0.2) + (pe ? 0 : -W * 0.1), y: L.cy, z: -60, rz: 0, s: 0.8, som: 0.6, w: 10 };
  }
  // mão: a carta da vez no meio, as vizinhas espiando
  const x = sg * (Math.min(ad, 1) * L.passo + Math.max(0, ad - 1) * L.cw * (pe ? 0.9 : 0.72)), k = Math.min(ad, 1);
  return { x, y: L.cy - Math.min(ad, 3) * (pe ? 10 : 12) * k, z: -k * 40 - Math.max(0, ad - 1) * 50, rz: -lim(d, -3, 3) * (pe ? 0.03 : 0.035), s: 1 - k * 0.06, som: k * (pe ? 0.42 : 0.36) + Math.min(0.3, Math.max(0, ad - 1) * 0.18), w: 16 };
}
function medeMesa() {
  const cta = est.cta, col = pe ? (cta ? 4 : 3) : 6, lin = 12 / col, gx = pe ? 9 : 14, topo = cta && pe ? Math.max(L.topo + 6, H * 0.10) : L.topo + 4, base = cta && pe ? H * 0.40 : pe ? 96 : cta ? H * 0.24 : 96;
  const w = Math.min((W - (pe ? 28 : 80) - (col - 1) * gx) / col, ((H - topo - base - (lin - 1) * gx) / lin) / 1.5), px = w + gx, py = w * 1.5 + gx, my = H / 2 - topo - (H - topo - base) / 2;
  L.mesa = { col, px, py, w, s: w / L.cw, x0: (-(col - 1) * px) / 2, y0: my + ((lin - 1) * py) / 2 };
}

/* ---------- pó dourado ---------- */
const po = (() => {
  const N = 900, st = 13, a = new Float32Array(N * st), vao = g.createVertexArray(), buf = g.createBuffer(); let i = 0, sujo = true; for (let k = 0; k < N; k++) a[k * st + 6] = -99;
  g.bindVertexArray(vao); g.bindBuffer(g.ARRAY_BUFFER, buf); g.bufferData(g.ARRAY_BUFFER, a, g.DYNAMIC_DRAW); [[0, 3, 0], [1, 3, 3], [2, 4, 6], [3, 3, 10]].forEach(([l, n, o]) => { g.enableVertexAttribArray(l); g.vertexAttribPointer(l, n, g.FLOAT, false, st * 4, o * 4); }); g.bindVertexArray(null);
  const poe = (x, y, z, vx, vy, vz, vida, tam, gr, c) => { a.set([x, y, z, vx, vy, vz, agora, vida, tam, gr, ...c], i * st); i = (i + 1) % N; sujo = true; };
  return { poe,
    borda(cx, cy, w, h, n, f, c) { for (let k = 0; k < n; k++) { const l = Math.random() * (w + h), t = l < w, u = Math.random() < 0.5 ? -1 : 1, x = t ? l - w / 2 : (u * w) / 2, y = t ? (u * h) / 2 : l - w - h / 2, v = r01(0.25, 1) * f; poe(cx + x, cy + y, 20, (t ? x / w : u) * v + r01(-20, 20), (t ? u : y / h) * v + r01(-20, 30), r01(-40, 120), r01(0.7, 1.9), r01(1.6, 5.2), -26, Math.random() < 0.7 ? c : [1, 0.92, 0.72]); } },
    desenha() { g.bindVertexArray(vao); if (sujo) { g.bindBuffer(g.ARRAY_BUFFER, buf); g.bufferSubData(g.ARRAY_BUFFER, 0, a); sujo = false; } pPo({ uAg: agora, uD: dpr }); g.drawArrays(g.POINTS, 0, N); } };
})();

/* ---------- desenho ---------- */
const luz = [0, 0, 0], ID = giro(0, 0, 0), escuro = [0, 0, 0, 0];
function sombra(x, y, z, w, h, rz, f, e = 1) { const k = (z * 0.12 + 10) * e; pMancha({ uPos: [x + (x - luz[0]) * 0.03, y - k * 0.9, -2], uTam: [w + (46 + z * 0.5) * e, h + (46 + z * 0.5) * e], uR: giro(0, 0, rz), uTipo: 0, uMole: lim(0.22 + z * 0.0012, 0.12, 0.8), uCor: [0, 0, 0, f] }); quad(); }
function desenhaCarta(c) {
  const w = L.cw * c.s, h = L.ch * c.s, a = c.a + c.ry, R = giro(c.rx, a, c.rz), ca = Math.cos(a), sa = Math.sin(a);
  if (Math.abs(c.x) - Math.hypot(w, h) / 2 > (W / 2) * 1.35 || c.y - h > H || c.y + h < -H) return;
  const zz = c.z + (c.sobe || 0); const maco = est.fase === "pacote" || est.fase === "baralho"; if (!maco || c.i === (B.frente ? 11 : 0)) sombra(c.x, c.y, Math.max(0, zz + 40), w * Math.max(0.12, Math.abs(ca)), h, c.rz, (est.fase === "leque" ? 0.26 : est.fase === "mesa" ? 0.46 : 0.62) * (1 - c.som * 0.6), est.fase === "mesa" ? Math.max(0.35, c.s) : 1);
  if (c.halo > 0.01) { const t = TOM[tomDe(c.i)]; pMancha({ uPos: [c.x, c.y, zz - 4], uTam: [w * Math.max(0.3, Math.abs(ca)) + 150 * c.s, h + 130 * c.s], uR: giro(0, 0, c.rz), uTipo: 2, uMole: 0.6, uCor: [...t, c.halo * lim(Math.abs(ca) * 1.7 - 0.1)] }); quad(); }
  const pos = [c.x, c.y, zz], esp = Math.max(1.6, 3.1 * c.s), lado = sa * ca > 0 ? 1 : -1; // só a borda que olha pra câmera
  const bd = () => { if (Math.abs(sa) < 0.02) return; pBorda({ uPos: pos, uTam: [esp, h], uR: R, uLado: (lado * w) / 2, uZ: c.db * 0.67 * w, uTor: lado * c.dt * w, uSombra: c.som }); quad(); };
  const curva = Math.abs(sa) > 0.12; if (curva) { g.enable(g.DEPTH_TEST); g.clear(g.DEPTH_BUFFER_BIT); } // de quina, a frente e o verso da mesma carta se cruzam
  bd(); pCarta({ uPos: pos, uTam: [w, h], uR: R, uDobra: [c.db, c.dt], uLuz: luz, uCor: TOM[tomDe(c.i)], uA: c.tx || vazio, uNv: c.tx ? nvDe(c.i) : -1, uM: tMold["stax"[nvDe(c.i)]], uN: c.nome || vazio, uV: tVerso, uFlash: c.flash, uSombra: c.som, uBanda: a * 0.62 + c.rx * 0.8 + c.i * 0.09 + 0.18, uLod: -0.35 }); folhaM(); if (curva) g.disable(g.DEPTH_TEST);
}
function desenhaPacote(parte) {
  const R = giro(P.rx, P.ry, P.rz), pos = [P.x, P.y, 0]; if (parte) { if (!T.vivo && P.ponta >= 1) return; pos[0] += T.x; pos[1] += T.y; pos[2] += T.z; }
  pPacote({ uPos: pos, uTam: [L.pw * P.s, L.ph * P.s], uR: parte && T.vivo ? giro(P.rx + T.rx, P.ry, P.rz + T.rz) : R, uParte: parte, uPonta: P.ponta * 1.02 - 0.01, uLado: P.lado, uCheio: P.cheio, uLuz: luz, uT: tPac, uBrilho: P.brilho, uBanda: P.ry * 0.9 + P.rx * 0.5 + 0.36 + P.entra, uTempo: agora, uDica: P.dica, uSombra: 0 }); almofada();
}

/* ---------- quadro a quadro ---------- */
let ant = agora, lentos = 0, quadros = 0, ultPo = 0; const vivo = { v: true };
function quadro() {
  requestAnimationFrame(quadro); const t = performance.now() / 1000, dt = Math.min(0.05, Math.max(0.0001, t - ant)); ant = t; agora = t;
  andaTempos(); if (!vivo.v || est.fase === "carga") return;
  if (quadros < 240 && quadros++ > 40) { if (dt > 0.021) lentos++; if (lentos > 70 && dprMax > 1.6 && !SAFARI) { dprMax = Math.max(1.5, dprMax * 0.75); lentos = 0; quadros = 0; mede(); medeMesa(); } } // aparelho fraco: menos pontos, mesma cena
  if (!arr.pan) mola(est, "pos", est.alvo, 15, dt);
  const ida = est.fase === "mes" || est.fase === "mesa" ? 0 : 1, rx = rato.dentro ? rato.x : Math.sin(t * 0.6) * 0.35, ry = rato.dentro ? rato.y : Math.cos(t * 0.47) * 0.3;
  luz[0] = mix(luz[0], rx * W * 0.22, 1 - Math.exp(-dt * 4)); luz[1] = H * 0.36; luz[2] = Math.max(W, H) * 0.62;
  const cen = Math.round(lim(est.pos, 0, 11));
  for (const c of cartas) {
    const o = onde(c), m = c.solta > agora ? 40 : o.w; mola(c, "x", o.x + (c.dx || 0), arr.vira === c ? 40 : m, dt); mola(c, "y", o.y, m, dt); mola(c, "z", o.z, m, dt); mola(c, "rz", o.rz, m, dt); mola(c, "s", o.s, m, dt); mola(c, "som", o.som, 10, dt);
    const vez = est.fase === "mao" && c.i === cen, inc = vez || (est.fase === "mes" && c.i === est.mes && !pe) ? 1 : est.fase === "mesa" ? 0.25 : 0; mola(c, "ry", rx * 0.16 * inc * Math.sign(Math.cos(c.a) || 1), 7, dt); mola(c, "rx", -ry * 0.10 * inc, 7, dt);
    if (arr.vira !== c) { const antA = c.a; mola(c, "a", c.alvoA, c.wA, dt, 0.8); c.vel = (c.a - antA) / dt; } passaMeio(c);
    const sn = Math.sin(c.a), gx = Math.abs(sn); mola(c, "db", lim(-(c.vel || 0) * 0.011, -0.065, 0.065) * (0.35 + gx) + (arr.vira === c ? -arr.dir * gx * 0.035 : 0), 20, dt, 0.55); mola(c, "dt", arr.vira === c ? arr.pega * arr.dir * gx * 0.08 : 0, 16, dt, 0.5);
    c.sobe = gx * (est.fase === "mesa" ? 60 : 110); if (c.virada) { const h = vez ? 0.13 + 0.03 * Math.sin(t * 1.7) : est.fase === "mesa" ? 0.05 : 0; if (!tempos.size || c.halo < 0.2) mola(c, "halo", h, 5, dt); }
  }
  const eM = est.fase === "mao" && cartas[cen].virada ? cen : est.fase === "mes" ? est.mes : -1, alvoT = eM >= 0 ? TOM[tomDe(eM)] : [0.55, 0.07, 0.05]; for (let k = 0; k < 3; k++) amb.tom[k] = mix(amb.tom[k], alvoT[k], 1 - Math.exp(-dt * 3)); mola(amb, "gx", eM >= 0 ? 0.62 : 0.3, 4, dt);
  mola(amb, "raioF", eM === ESPECIAL && est.fase === "mao" ? 0.34 : 0, 2.4, dt); mola(amb, "giro", -est.pos * (PI / 6), 14, dt);
  if (T.vivo) { T.vy -= 1500 * dt; T.x += T.vx * dt; T.y += T.vy * dt; T.z += 340 * dt; T.rx += 3.2 * dt; T.rz += T.vr * dt; if (T.y < -H * 1.4) T.vivo = false; }
  if (est.fase === "pacote") { mola(P, "ry", rx * 0.30 + (arr.rasga ? arr.dx / W * 0.5 : 0), 8, dt); mola(P, "rx", -ry * 0.16 + Math.sin(t * 1.1) * 0.02, 8, dt); mola(P, "x", arr.rasga ? arr.dx * 0.05 : 0, 14, dt); P.y = mix(L.py + Math.sin(t * 1.3) * 4, -H, P.some); mola(P, "dica", arr.rasga || P.ponta > 0.02 ? 0 : 1, 5, dt); mola(P, "brilho", P.ponta > 0.01 ? 0.8 : 0, 8, dt); }
  if (t - ultPo > 0.16 && !CALMO) { ultPo = t; po.poe(r01(-W, W) * 0.55, r01(-H, H) * 0.45, r01(0, 160), r01(-8, 8), r01(6, 20), 0, r01(3.5, 6), r01(1.2, 3), 0, [0.62, 0.36, 0.13]); }

  g.viewport(0, 0, tela.width, tela.height);
  const noPac = est.fase === "pacote" || est.fase === "baralho", aR = est.fase === "mesa" ? Math.min(W, H) * 0.46 : noPac || est.fase === "leque" ? (pe ? Math.max(W * 0.47, L.ph * 0.5 + 34) : L.ph * 0.56) : L.anel; mola(amb, "anelR", aR, 7, dt); mola(amb, "anel", est.fase === "mes" || est.fase === "mesa" ? 0 : 1, 5, dt); mola(amb, "cy", noPac ? L.py : est.fase === "mesa" ? 0 : L.cy, 7, dt);
  pFundo({ uTom: amb.tom, uLuz: [luz[0] * 0.5, noPac ? H * 0.04 : amb.cy + H * 0.05, 0], uC: [0, amb.cy], uR: amb.anelR, uGiro: amb.giro, uAnel: amb.anel, uT: t % 1000, uForca: amb.gx + amb.forca, uRaio: amb.raio + amb.raioF, uDpr: dpr, uEsc: pe ? 1 : 1.35 }); quad();
  const ord = [...cartas].sort((a, b) => ordem(a, cen) - ordem(b, cen));
  if (est.fase === "pacote" || est.fase === "baralho") {
    if (P.vivo) sombra(P.x, P.y, 60, L.pw * P.s, L.ph * P.s, P.rz, 0.66 * (1 - P.some));
    if (!B.frente && P.ponta > 0.5) ord.forEach(desenhaCarta);
    if (P.brilho > 0.02) { pMancha({ uPos: [P.x, P.y + L.ph * 0.41, 4], uTam: [L.pw * 1.5, L.ph * 0.42 * (1 + amb.forca)], uR: ID, uTipo: 1, uMole: 1, uCor: [1, 0.62, 0.22, P.brilho * (0.35 + 0.65 * P.ponta)] }); quad(); }
    if (P.vivo) { desenhaPacote(0); desenhaPacote(1); } if (B.frente) ord.forEach(desenhaCarta);
  } else ord.forEach(desenhaCarta);
  po.desenha();
}
const ordem = (c, cen) => (arr.vira === c || Math.abs(Math.sin(c.a)) > 0.08 ? 100 : 0) + (est.fase === "mes" ? (c.i === est.mes ? 50 : 0) : est.fase === "mao" ? 40 - Math.abs(c.i - est.pos) : est.fase === "leque" ? c.i : 12 - c.i);

/* ---------- a virada ---------- */
function passaMeio(c) { // a frente aparece: é agora que a carta se revela
  const fr = Math.cos(c.a) > 0; if (fr === !!c.frente) return; c.frente = fr; if (!fr || c.virada) return;
  c.virada = true; est.abertas++; if (est.abertas === 12) $("#b-doze").classList.add("cheio"); const t = tomDe(c.i), esp = c.i === ESPECIAL, junto = est.fase === "mesa"; miniatura(c.i);
  c.flash = junto ? 0.35 : esp ? 0.8 : 0.5; leva(c, { flash: 0 }, 0.7); c.halo = esp ? 1.5 : junto ? 0.5 : 0.95; leva(c, { halo: 0.13 }, esp ? 1.6 : 0.9); amb.forca = junto ? 0.3 : esp ? 1.7 : 0.9; leva(amb, { forca: 0 }, esp ? 1.8 : 1);
  if (esp && !junto) { amb.raio = 1.1; leva(amb, { raio: 0 }, 2.4); }
  if (!CALMO) po.borda(c.x, c.y, L.cw * c.s, L.ch * c.s, junto ? 14 : esp ? 170 : 64, esp ? 420 : 260, TOM[t]);
  junto && !esp ? som.nota(c.i, t) : som.nivel(esp ? "x" : t, esp ? (junto ? 0.55 : 0.95) : 0.75); vibra(esp ? [14, 40, 30] : 14); mostraFala();
}
function vira(c, dir = -1, w = 7.6) { if (c.virada || c.alvoA !== PI) return; c.wA = w; c.alvoA = dir < 0 ? 0 : 2 * PI; est.viu.virar++; som.vira(0.9, c.x / W); vibra(8); }
function vai(i, solto) { i = lim(i, 0, 11); if (est.alvo === i) return; est.alvo = i; if (!solto) som.carta(3, lim((i - est.pos) * 0.2, -0.5, 0.5)); marca(); mostraFala(); }

/* ---------- dedo e mouse ---------- */
const arr = { id: null, dx: 0, dy: 0, dir: 0, pega: 0, vira: null, pan: false, rasga: false };
const pXY = (e) => { const r = palco.getBoundingClientRect(); return [e.clientX - r.left - W / 2, H / 2 - (e.clientY - r.top)]; };
const naCarta = (c, x, y) => Math.abs(x - c.x) < (L.cw * c.s) / 2 + 6 && Math.abs(y - c.y) < (L.ch * c.s) / 2 + 6;
tela.addEventListener("pointerdown", (e) => {
  if (arr.id !== null || e.button > 0) return; som.liga(); const [x, y] = pXY(e); Object.assign(arr, { id: e.pointerId, x0: x, y0: y, x, y, dx: 0, dy: 0, dir: 0, eixo: "", t0: agora, vx: 0, tv: agora, pos0: est.pos, ponta0: P.ponta });
  if (est.fase !== "mesa") tela.setPointerCapture(e.pointerId);
  if (est.fase === "pacote" && P.ponta < 1 && Math.abs(x - P.x) < L.pw * 0.62 && Math.abs(y - P.y) < L.ph * 0.6) { arr.rasga = true; arr.passo = P.ponta; if (P.ponta < 0.02) P.lado = x > 0.12 * L.pw ? -1 : 1; som.pega(); body.dataset.pega = ""; }
  if (est.fase === "mao") { const c = cartas[est.alvo]; arr.alvo = naCarta(c, x, y) ? c : cartas.find((o) => o !== c && Math.abs(o.i - est.pos) < 2.4 && naCarta(o, x, y)) || null; arr.pega = lim((y - L.cy) / (L.ch / 2), -1, 1); if (arr.alvo) body.dataset.pega = ""; }
});
addEventListener("pointermove", (e) => {
  const [x, y] = pXY(e); if (e.pointerType === "mouse") { rato.x = lim(x / (W / 2), -1, 1); rato.y = lim(y / (H / 2), -1, 1); rato.dentro = true; }
  if (e.pointerId !== arr.id) { if (e.pointerType === "mouse") aponta(x, y); return; }
  const dtv = Math.max(0.004, agora - arr.tv); arr.vx = mix(arr.vx, (x - arr.x) / dtv, 0.4); arr.tv = agora; arr.x = x; arr.y = y; arr.dx = x - arr.x0; arr.dy = y - arr.y0;
  if (arr.rasga) { const p = lim(arr.ponta0 + (arr.dx * P.lado) / (L.pw * 0.86)); if (p > P.ponta) { P.ponta = p; if (p - arr.passo > 0.045) { arr.passo = p; som.fio(); vibra(4); const s = (P.lado * (p - 0.5)) * L.pw; if (!CALMO) po.borda(P.x + s, P.y + L.ph * 0.41, 10, 6, 5, 150, OURO); } if (p >= 0.97) { solta(e, true); abrePacote(); } } return; }
  if (est.fase !== "mao") return;
  if (!arr.eixo) { if (Math.hypot(arr.dx, arr.dy) < 7) return; arr.eixo = Math.abs(arr.dx) > Math.abs(arr.dy) * 0.8 ? "x" : "y"; const c = arr.alvo; if (arr.eixo === "x" && c && c.i === est.alvo && !c.virada && c.alvoA === PI && Math.abs(est.pos - est.alvo) < 0.3) { arr.vira = c; som.vira(0.55, 0); } else if (arr.eixo === "x") { arr.pan = true; } arr.x0 = x; arr.y0 = y; arr.dx = arr.dy = 0; }
  if (arr.vira) { const c = arr.vira, k = lim(Math.abs(arr.dx) / (L.cw * 0.98)); arr.dir = Math.sign(arr.dx) || -1; const a = PI + arr.dir * PI * (k < 0.5 ? k : 0.5 + (k - 0.5) * 0.96), da = a - c.a; c.a += da * 0.55; c.vel = (da * 0.55) / dtv; c.v_a = lim(c.vel, -14, 14); c.dx = arr.dx * 0.10; }
  if (arr.pan) { let p = arr.pos0 - arr.dx / L.passo; if (p < 0) p *= 0.3; if (p > 11) p = 11 + (p - 11) * 0.3; est.pos = p; est.v_pos = 0; }
});
function solta(e, forca) {
  if (e.pointerId !== arr.id) return; const { vira: c, pan, rasga, eixo, alvo } = arr, toque = !eixo && Math.hypot(arr.dx, arr.dy) < 8 && agora - arr.t0 < 0.6, parado = agora - arr.tv > 0.09 ? 0 : arr.vx; arr.id = null; arr.vira = null; arr.pan = arr.rasga = false; delete body.dataset.pega;
  if (rasga) { if (forca) return; if (P.ponta > 0.55 || (toque && P.ponta < 0.05) || Math.abs(parado) > 700) return abrePacote(); som.solta(); return; }
  if (c) { c.dx = 0; const k = Math.abs(arr.dx) / (L.cw * 0.98); if (k > 0.3 || parado * arr.dir > 380) { c.wA = 11; c.alvoA = PI + arr.dir * PI; est.viu.virar++; if (!c.virada) vibra(6); } else { c.wA = 13; c.alvoA = PI; if (c.virada) c.alvoA = PI + arr.dir * PI; } return; }
  if (pan) { const p = Math.abs(parado) > 260 ? Math.round(arr.pos0) - Math.sign(parado) : Math.round(est.pos); est.v_pos = -parado / L.passo; const n = lim(p, 0, 11); if (n !== est.alvo) { est.alvo = n; som.carta(3, 0); marca(); mostraFala(); } return; }
  if (est.fase === "mao") { const at = cartas[est.alvo]; if (toque && alvo) alvo !== at ? vai(alvo.i) : at.virada ? abreMes(at.i) : vira(at, arr.x0 < 0 ? 1 : -1); else if (eixo === "y" && arr.dy > 46 && alvo === at && at.virada) abreMes(at.i); }
}
addEventListener("pointerup", (e) => solta(e)); addEventListener("pointercancel", (e) => solta(e)); document.addEventListener("pointerleave", () => (rato.dentro = false));
tela.addEventListener("touchend", (e) => { if (est.fase !== "mesa" && e.cancelable) e.preventDefault(); }, { passive: false }); // sem isto, o clique que sobra do toque cai na folha recém-aberta e fecha
tela.addEventListener("click", (e) => { if (est.fase !== "mesa" || est.cta) return; const [x, y] = pXY(e), c = cartas.find((o) => naCarta(o, x, y)); if (!c) return; est.pos = est.alvo = c.i; fase("mao"); marca(); if (!c.virada) espera(0.35).then(() => vira(c)); });
function aponta(x, y) { const f = est.fase, sobre = f === "pacote" ? Math.abs(x) < L.pw / 2 && Math.abs(y - P.y) < L.ph / 2 : f === "mao" ? cartas.some((c) => Math.abs(c.i - est.pos) < 2.4 && naCarta(c, x, y)) : f === "mesa" && !est.cta && cartas.some((c) => naCarta(c, x, y)); const c = cartas[est.alvo]; tela.style.cursor = !sobre ? "" : f === "mao" && c.virada && naCarta(c, x, y) ? "pointer" : f === "mesa" ? "pointer" : "grab"; }
let roda = 0; tela.addEventListener("wheel", (e) => { if (est.fase !== "mao" || agora - roda < 0.28 || Math.abs(e.deltaY) + Math.abs(e.deltaX) < 8) return; roda = agora; vai(est.alvo + Math.sign(Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY)); }, { passive: true });
addEventListener("keydown", (e) => {
  if (e.key === "Escape") { if (!folha.hidden) return history.back(); if (est.fase === "mesa") return fase("mao"); }
  if (!folha.hidden || body.hasAttribute("data-ano")) return; const no = e.target.closest?.("button,a");
  if (est.fase === "pacote" && (e.key === "Enter" || e.key === " ") && !no) return e.preventDefault(), abrePacote();
  if (est.fase !== "mao") return; const c = cartas[est.alvo];
  if (e.key === "ArrowRight" || e.key === "ArrowLeft") { vai(est.alvo + (e.key === "ArrowRight" ? 1 : -1)); e.preventDefault(); } else if ((e.key === "Enter" || e.key === " ") && !no) { e.preventDefault(); c.virada ? abreMes(c.i) : vira(c); }
});
function podeCheia() { return TOQUE && document.fullscreenEnabled && !document.fullscreenElement && !matchMedia("(display-mode: standalone)").matches && !Q.has("robo"); } // no iPhone não existe: lá é "Adicionar à Tela de Início"
document.addEventListener("fullscreenchange", () => { falaAt = ""; mostraFala(); });

/* ---------- o pacote ---------- */
let abrindo = false;
async function abrePacote() {
  if (abrindo || est.fase !== "pacote") return; abrindo = true; arr.rasga = false; delete body.dataset.pega; falaLimpa();
  if (P.ponta < 0.9) som.rasga(); await leva(P, { ponta: 1 }, (1 - P.ponta) * 0.55, (k) => k); if (tMold.s === vazio) await pronto;
  Object.assign(T, { x: 0, y: 0, z: 0, rx: 0, rz: 0, vivo: true, vx: P.lado * Math.min(W, 700) * 1.05, vy: H * 0.66, vr: -P.lado * 4.2 }); som.abriu(); vibra([10, 30, 18]);
  est.fase = body.dataset.fase = "baralho"; amb.forca = 1.2; leva(amb, { forca: 0.25 }, 1.1); P.brilho = 1.25; leva(P, { rx: 0, ry: 0, rz: 0, x: 0 }, 0.3); if (!CALMO) po.borda(0, P.y + L.ph * 0.41, L.pw * 0.8, 8, 90, 380, OURO);
  Object.assign(B, { x: 0, y: P.y, s: (L.pw * 0.86) / L.cw, z: 0, frente: false }); cartas.forEach((c) => { const o = onde(c); Object.assign(c, { x: o.x, y: o.y, z: 0, s: o.s, rz: o.rz, a: PI }); });
  await espera(0.12); som.carta(6, 0); leva(P, { y: P.y - L.ph * 0.3 }, 0.72, meio); await leva(B, { y: P.y + L.ph * 0.45 }, 0.72, meio); B.frente = true; som.baque();
  leva(P, { some: 1, brilho: 0, rx: -0.5 }, 0.55, entra); const y0 = P.y, q = { k: 0 }; const cai = () => { P.y = mix(y0, -H * 1.05, q.k); if (q.k < 1) requestAnimationFrame(cai); else P.vivo = false; }; leva(q, { k: 1 }, 0.6, entra); cai();
  await leva(B, { y: L.cy * 0.4, s: pe ? 0.62 : 0.7, z: 60 }, 0.5, meio); est.fase = body.dataset.fase = "leque"; for (let k = 0; k < 6; k++) espera(k * 0.05).then(() => som.carta(k, (k - 2.5) * 0.12));
  leva(amb, { forca: 0 }, 1.4); await espera(1.02); fase("mao"); cartas.forEach((c) => { c.solta = agora + Math.abs(c.i) * 0.035; c.antes = "leque"; }); som.carta(5, 0); body.dataset.aberto = "";
}

/* ---------- fases, falas e botões ---------- */
function fase(f) {
  if (est.fase === f) return; est.fase = body.dataset.fase = f; if (f === "mesa") { medeMesa(); som.mesa(); }
  $("#b-doze").setAttribute("aria-pressed", f === "mesa"); $("#cta").hidden = !(f === "mesa" && est.cta); marca(); mostraFala();
}
function falaLimpa() { fala.className = ""; fala.innerHTML = ""; acoes.innerHTML = ""; }
let falaAt = "";
function mostraFala() {
  const c = cartas[est.alvo], m = M[est.alvo], f = est.fase; let h = "", b = "";
  if (f === "pacote") { h = `<p class="dica">${TOQUE ? "Passe o dedo na borda para rasgar" : "Arraste pela borda para rasgar"}</p>`; b = !GRAVAR ? `<button type="button" class="leve" data-faz="abrir">Abrir</button>` : podeCheia() ? `<button type="button" class="leve" data-faz="cheia">Tela cheia</button>` : ""; }
  else if (f === "mao") {
    h = c.virada ? `<p class="frase"><b class="nota ${tomDe(c.i)}">${MES_DE(c.i)}</b> ${m.frase}</p>${est.abertas === 12 ? `<p class="dica">Toque em “As 12” para ver todas juntas</p>` : est.viu.abrir ? "" : `<p class="dica">${TOQUE ? "Toque" : "Clique"} na carta para abrir ${m.nome.toLowerCase()}</p>`}` : `<p class="nome">${m.nome}</p>${est.viu.virar < 2 ? `<p class="dica">${TOQUE ? "Vire a carta com o dedo" : "Arraste a carta para virar"}</p>` : ""}`;
  } else if (f === "mesa" && !est.cta) b = (est.abertas < 12 ? `<button type="button" class="leve" data-faz="todas">Abrir todas</button>` : "") + `<button type="button" class="ouro" data-faz="ano">Ver o ano inteiro</button>`;
  if (h + "|" + b === falaAt) return; falaAt = h + "|" + b; fala.innerHTML = h; acoes.innerHTML = b; fala.classList.remove("chega"); void fala.offsetWidth; fala.classList.add("chega");
}
trilho.innerHTML = M.map((m, i) => `<button type="button" data-i="${i}" aria-label="${m.nome}, carta fechada"><span><img class="v" src="img/verso-p.webp" alt="" width="200" height="300"><img class="c" src="img/carta-${dois(i + 1)}-p.webp" alt="" width="200" height="300"></span><small>${m.nome.slice(0, 3).toLowerCase()}</small></button>`).join("");
const minis = [...trilho.children]; function miniatura(i) { minis[i].classList.add("aberta", tomDe(i)); if (i === ESPECIAL) minis[i].classList.add("x"); minis[i].setAttribute("aria-label", `${M[i].nome}, nota ${M[i].nota}`); }
function marca() { minis.forEach((b, i) => (i === est.alvo && est.fase === "mao" ? b.setAttribute("aria-current", "true") : b.removeAttribute("aria-current"))); }
{ let corre = false; const em = (e) => { const r = trilho.getBoundingClientRect(); return lim(Math.floor(((e.clientX - r.left) / r.width) * 12), 0, 11); };
  trilho.addEventListener("pointerdown", (e) => { som.liga(); corre = true; try { trilho.setPointerCapture(e.pointerId); } catch {} vai(em(e)); }); trilho.addEventListener("pointermove", (e) => { if (corre) vai(em(e)); }); ["pointerup", "pointercancel"].forEach((n) => trilho.addEventListener(n, () => (corre = false)));
  trilho.addEventListener("click", (e) => { const b = e.target.closest("button"); if (b && e.detail === 0) vai(+b.dataset.i); }); }
acoes.addEventListener("click", (e) => { const f = e.target.closest("[data-faz]")?.dataset.faz; som.liga(); if (f === "cheia") document.documentElement.requestFullscreen({ navigationUI: "hide" }).catch(() => {}); if (f === "abrir") { P.lado = 1; abrePacote(); } if (f === "mesa") fase("mesa"); if (f === "todas") todas(); if (f === "ano") vaiAno(); });
function todas() { const f = cartas.filter((c) => !c.virada); f.forEach((c, k) => espera(k * 0.085).then(() => vira(c, -1, 9))); if (f.length > 2) espera(f.length * 0.085 + 0.42).then(som.doze); espera(1.5).then(mostraFala); }
$("#b-doze").onclick = () => { som.liga(); fase(est.fase === "mesa" ? "mao" : "mesa"); }; $("#b-ano").onclick = () => { som.liga(); vaiAno(); };
$("#b-som").onclick = (e) => { const l = som.alterna(); e.currentTarget.setAttribute("aria-pressed", l); e.currentTarget.setAttribute("aria-label", l ? "Som ligado" : "Som desligado"); };

/* ---------- o mês aberto e as fichas de leitura ---------- */
const VERBO = { a: "Oportunidade", t: "Atenção", s: "Difícil" }, SEM = ["dom", "seg", "ter", "qua", "qui", "sex", "sáb"], dias = (i) => new Date(Date.UTC(2027, i + 1, 0)).getUTCDate(), comeco = (i) => new Date(Date.UTC(2027, i, 1)).getUTCDay();
const dia = (t, i) => { const p = t.split("/"), m = +p[1] - 1; return p[2] || m > i ? dias(i) + 1 : m < i ? 0 : +p[0]; };
function calMes(i) { // o mês em casas: a cor é do período que vale no dia; "atenção" que divide os dias vira o fio amarelo no pé
  const n = dias(i), P = M[i].periodos.map((p) => ({ t: p[0], a: Math.max(1, dia(p[1], i)), z: Math.min(n, dia(p[2], i)) })); let h = SEM.map((s) => `<span>${s}</span>`).join("");
  for (let d = 1; d <= n; d++) { const v = [...new Set(P.filter((p) => d >= p.a && d <= p.z).map((p) => p.t))], f = v.filter((x) => x !== "t"), k = f.length > 1 ? "as" : f[0] || (v.length ? "t" : ""); h += `<b class="${k}${f.length && v.includes("t") ? " meia" : ""}" style="--k:${d}${d === 1 ? `;grid-column:${comeco(i) + 1}` : ""}">${d}</b>`; }
  return `<div class="cal" aria-hidden="true">${h}</div>`;
}
const fichaMes = (i) => { const m = M[i]; return `<header><h2 id="folha-t">${m.nome}</h2><p class="nota10 ${tomDe(i)}"><span>nota</span> <strong>${m.nota}</strong> <span>de 10</span></p></header><p class="grande">${m.frase}</p>${calMes(i)}<ul class="per">${m.periodos.map((p) => `<li class="${p[0]}"><b>${VERBO[p[0]]}</b> ${p[1]} a ${p[2]} <span>${p[3]}</span></li>`).join("")}</ul>
<h3>O que acontece</h3><p>${m.resumo.replace(m.frase, "").trim() || m.resumo}</p><section class="fz"><h3>O que fazer</h3><p>${m.fazer.replace(/^./, (x) => x.toUpperCase())}</p></section>${((l) => (l ? `<h3>As suas metas deste mês</h3><ul class="do-mes">${l}</ul>` : ""))(metas.doMes(i))}<h3>As áreas deste mês</h3><ul class="chips">${m.areas.split(" · ").map((a) => `<li><button type="button" data-abre="area-${AREA_DE[a] + 1}">${a}<svg class="seta" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h13m-5.5-6 6 6-6 6"/></svg></button></li>`).join("")}</ul><div class="corta"></div>${m.corpo}<div class="corta"></div><nav>${i < 11 ? `<button type="button" class="ouro" data-prox="${i + 1}">Virar para ${M[i + 1].nome.toLowerCase()}</button>` : `<button type="button" class="ouro" data-prox="fim">Ver as 12 juntas</button>`}</nav>`; };
function abreMes(i) {
  if (!cartas[i].virada) return; est.viu.abrir++; const doAno = body.hasAttribute("data-ano"); est.mes = i; est.volta = doAno ? "ano" : "mao"; if (!doAno) fase("mes"); poeFicha(fichaMes(i), doAno ? `img/carta-${dois(i + 1)}` : null);
}
function abreFicha(tipo, n) {
  if (tipo === "mes") { est.volta = "ano"; return poeFicha(fichaMes(n), `img/carta-${dois(n + 1)}`); }
  if (tipo === "area") return poeFicha(fichaArea(D, A, n), `img/area-${n + 1}`);
  const x = D.partes[n]; poeFicha(`<header><h2 id="folha-t">${x.titulo}</h2></header>${x.corpo}`, "img/ano-alto");
}
let abriu = 0; function poeFicha(h, img) { abriu = agora;
  const nova = folha.hidden, p = folha.querySelector(".papel"); som.abre(); L.fundoH = H * 0.92; p.innerHTML = h; folha.querySelector(".capa").innerHTML = img ? `<picture><source type="image/avif" srcset="${img}.avif"><img src="${img}.webp" alt=""></picture>` : ""; folha.classList.toggle("com-carta", !img);
  p.querySelectorAll("[data-roda]").forEach((r) => { r.loading = "lazy"; r.src = `ano/roda/${r.dataset.roda}.svg`; }); folha.hidden = false; $("#fecha").hidden = false; $("#fecha").classList.remove("some"); folha.scrollTop = 0; folha.classList.remove("sai", "entra"); void folha.offsetWidth; folha.classList.add("entra"); body.dataset.ficha = ""; folha.focus({ preventScroll: true });
  if (nova) history.pushState({ ficha: 1 }, ""); return p;
}
async function fechaFicha() { if (folha.hidden || folha.classList.contains("sai")) return; folha.classList.remove("entra"); folha.classList.add("sai"); $("#fecha").hidden = true; delete body.dataset.ficha; som.fecha(); metas.limpa(); if (est.fase === "mes") { fase("mao"); } await espera(0.34); folha.hidden = true; folha.classList.remove("sai"); if (est.volta !== "ano") tela.focus?.(); est.mes = null; }
addEventListener("popstate", () => { if (!folha.hidden) fechaFicha(); }); $("#fecha").onclick = () => history.back();
{ let y = 0; folha.addEventListener("scroll", () => { const n = folha.scrollTop; if (Math.abs(n - y) < 6 && n > 20) return; $("#fecha").classList.toggle("some", pe && !GRAVAR && n > y && n > 120 && n < folha.scrollHeight - folha.clientHeight - 40); y = n; }, { passive: true }); }
folha.addEventListener("click", (e) => {
  const a = e.target.closest("[data-abre]"); if (a) { e.preventDefault(); const [t, n] = a.dataset.abre.split("-"); if (est.fase === "mes") { est.fase = body.dataset.fase = "mao"; est.volta = "mao"; est.mes = null; } return abreFicha(t, +n - 1); }
  const k = e.target.closest("[data-meta]"); if (k) { if (est.fase === "mes") { est.fase = body.dataset.fase = "mao"; est.mes = null; } return metas.abre(k.dataset.meta); }
  const s = e.target.closest("[data-mes]"); if (s) return abreFicha("mes", +s.dataset.mes);
  const p = e.target.closest("[data-prox]"); if (p) { const n = p.dataset.prox; const doAno = est.volta === "ano"; if (n === "fim") { history.back(); return void espera(0.4).then(() => (doAno ? voltaMesa(false) : fase("mesa"))); } if (doAno) return abreFicha("mes", +n); history.back(); espera(0.36).then(() => { est.alvo = +n; marca(); mostraFala(); som.carta(3, 0); }); return; }
  if (!e.target.closest(".papel") && agora - abriu > 0.4) history.back();
});
{ let y0 = null, d = 0; const p = folha.querySelector(".papel"); // puxar pra baixo fecha
  folha.addEventListener("touchstart", (e) => { y0 = folha.scrollTop <= 0 ? e.touches[0].clientY : null; d = 0; }, { passive: true });
  folha.addEventListener("touchmove", (e) => { if (y0 === null) return; d = e.touches[0].clientY - y0; if (d > 0 && folha.scrollTop <= 0) { p.style.transform = `translateY(${d * 0.6}px)`; p.style.transition = "none"; } }, { passive: true });
  folha.addEventListener("touchend", () => { p.style.transition = ""; p.style.transform = ""; if (y0 !== null && d > 110) history.back(); y0 = null; }); }

/* ---------- o ano inteiro, embaixo da mesa ---------- */
const ano = montaAno(D, A, { abreMes: (i) => abreFicha("mes", i), abreFicha, voltar: () => voltaMesa(GRAVAR), GRAVAR, som, metas });
let rolando = false; function rola(ate, dur) { rolando = true; const de = scrollY, k = { v: 0 }; const an = () => { scrollTo(0, mix(de, ate, k.v)); if (k.v < 1) requestAnimationFrame(an); else rolando = false; }; const p = leva(k, { v: 1 }, dur, meio); an(); return p; }
async function vaiAno() { $("#ano").hidden = false; body.dataset.ano = ""; ano.chega(); await rola(H, 0.95); }
async function voltaMesa(cta) {
  est.cta = !!cta; medeMesa(); if (est.fase !== "mesa") { est.fase = "mao"; fase("mesa"); } else { $("#cta").hidden = !est.cta; mostraFala(); }
  await rola(0, 0.95); delete body.dataset.ano; if (est.abertas < 12) todas(); if (est.cta) { await espera(1.35); $("#cta").classList.add("chega"); }
}
addEventListener("scroll", () => { vivo.v = scrollY < H * 0.98; if (scrollY < 2 && !rolando) delete body.dataset.ano; }, { passive: true }); $("#cta").addEventListener("click", () => { if (GRAVAR) return location.reload(); /* outra tomada */ est.cta = false; $("#cta").classList.remove("chega"); $("#cta").hidden = true; medeMesa(); mostraFala(); });

/* ---------- carga ---------- */
const imagem = (n) => new Promise((ok, nao) => { const i = new Image(); let v = 0; i.onload = () => i.decode().catch(() => {}).then(() => ok(i)); i.onerror = () => (v++ ? nao(new Error(n)) : (i.src = `img/${n}.webp`)); i.src = `img/${n}.avif`; });
const vazio = (() => { const c = document.createElement("canvas"); c.width = c.height = 2; return G.textura(c); })(); let tPac = vazio, tVerso = vazio, tMold = { s: vazio, t: vazio, a: vazio, x: vazio };
let feitas = 0; const conta = (x) => { feitas++; $("#carga i").style.transform = `scaleX(${lim(feitas / 8)})`; return x; };
const pronto = (async () => {
  const [a, b, ...m] = await Promise.all([imagem("pacote").then(conta), imagem("verso").then(conta), ..."stax".split("").map((k) => imagem(`moldura-${k}`).then(conta)), document.fonts.load("900 40px Titulo").then(conta), document.fonts.load("500 16px Publica").then(conta)]); tPac = G.textura(a); tVerso = G.textura(b); "stax".split("").forEach((k, i) => (tMold[k] = G.textura(m[i])));
  mede(); medeMesa(); amb.anelR = L.ph * 0.56; amb.cy = L.py; amb.raioF = 0; luz[1] = H * 0.36; est.fase = body.dataset.fase = "pacote"; P.entra = -0.9; P.s = 0.92; leva(P, { entra: 0, s: 1 }, 1.3); mostraFala(); $("#carga").classList.add("foi"); requestAnimationFrame(quadro);
  const fila = [0, 1, 4, 11, 2, 3, 5, 6, 7, 8, 9, 10]; await Promise.all(fila.map(async (i, k) => { const [im, pl] = await Promise.all([imagem(`carta-${dois(i + 1)}`), imagem(`placa-${dois(i + 1)}`)]); await new Promise((ok) => requestAnimationFrame(() => { cartas[i].tx = G.textura(im); cartas[i].nome = G.textura(pl); ok(); })); }));
  som.prepara(); body.dataset.pronto = "";
  if (Q.has("mao") || Q.has("mesa")) { P.vivo = false; est.fase = "x"; cartas.forEach((c) => { if (Q.has("tudo")) Object.assign(c, { a: 0, alvoA: 0, virada: true, frente: true }), miniatura(c.i); }); if (Q.has("tudo")) est.abertas = 12; est.pos = est.alvo = +(Q.get("mao") || 1) - 1 || 0; fase(Q.has("mesa") ? "mesa" : "mao"); body.dataset.aberto = ""; }
})();
let tm; addEventListener("resize", () => { clearTimeout(tm); tm = setTimeout(() => { mede(); medeMesa(); L.fundoH = H * 0.92; }, 60); });
document.addEventListener("visibilitychange", () => { ant = performance.now() / 1000; });
window.MESA = { est, cartas, P, get L() { return L; }, vai, vira, abreMes, fase, todas };
