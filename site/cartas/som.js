// Os sons da mesa: o conjunto Aventura, escolhido por Gustavo em 30/12 e feito em ferramentas/conjuntos.py. Sem música: quem grava escolhe a trilha.
// Nas cartas, harpa, trompa e tímpano. Na análise ("O ano"), a pessoa está lendo: só os sons "leve-", bem baixos.
const serie = (n, k) => Array.from({ length: k }, (_, i) => n + (i + 1)), NOMES = ["pega", "solta", "mesa", "abre", "fecha", "toque", "abriu", "doze", "rasgao", "nivel-x", ...["toque", "dente", "abre", "fecha", "aviso", "nota", "feita"].map((n) => "leve-" + n), ...serie("baque", 3), ...serie("carta", 6), ...serie("vira", 3), ...serie("rasgo", 6), ...serie("nota", 12), ...["s", "t", "a"].flatMap((n) => serie("nivel-" + n, 2))];
let c, saida, ligado = true; const B = {}, vez = {}, ult = {};
function prepara() {
  if (c) return; const A = window.AudioContext || window.webkitAudioContext; if (!A) return;
  c = new A({ latencyHint: "interactive" }); saida = c.createGain(); saida.gain.value = 0.95; const l = c.createDynamicsCompressor(); l.threshold.value = -7; l.ratio.value = 8; l.attack.value = 0.003; l.release.value = 0.16; saida.connect(l); l.connect(c.destination);
  NOMES.forEach(async (n) => { try { const b = await c.decodeAudioData(await (await fetch(`audio/${n}.mp3`)).arrayBuffer()), x = b.getChannelData(0); let i = 0; while (i < x.length && Math.abs(x[i]) < 0.002) i++; B[n] = { b, ini: i / b.sampleRate }; } catch {} });
}
function toca(n, g = 1, vel = 1, pan = 0) {
  window.__som?.push([performance.now(), n, g, vel, pan]); // o gravador da tela usa esta lista para montar o áudio
  const s = B[n]; if (!c || !ligado || !s || c.state !== "running") return;
  const f = c.createBufferSource(), a = c.createGain(); f.buffer = s.b; f.playbackRate.value = vel; a.gain.value = g; f.connect(a);
  if (c.createStereoPanner && pan) { const p = c.createStereoPanner(); p.pan.value = Math.max(-0.7, Math.min(0.7, pan)); a.connect(p); p.connect(saida); } else a.connect(saida); f.start(0, s.ini);
}
const roda = (n, k) => n + ((vez[n] = ((vez[n] || 0) + 1 + (Math.random() < 0.4 ? 1 : 0)) % k) + 1), solta = (v) => 1 + (Math.random() - 0.5) * 2 * v, espaca = (n, ms) => { const t = performance.now(); if (t - (ult[n] || 0) < ms) return false; ult[n] = t; return true; };
const lendo = () => scrollY > innerHeight * 0.5;
export const som = {
  prepara, liga() { prepara(); if (c && c.state !== "running") c.resume(); },
  alterna() { ligado = !ligado; som.liga(); return ligado; },
  pega: () => toca("pega", 0.9, solta(0.05)), solta: () => toca("solta", 0.8, solta(0.05)),
  fio: () => toca(roda("rasgo", 6), 0.75, solta(0.12)), rasga: () => toca("rasgao", 0.85, solta(0.04)), abriu: () => toca("abriu", 0.8), baque: () => toca(roda("baque", 3), 0.75, solta(0.05)), mesa: () => toca("mesa", 0.85, solta(0.04)),
  carta: (i, pan) => toca(roda("carta", 6), 0.72 + i * 0.03, solta(0.07), pan), vira: (g = 0.9, pan) => toca(roda("vira", 3), g, solta(0.05), pan),
  nivel: (n, g = 0.7) => lendo() ? toca("leve-feita", 0.45) : toca(n === "x" ? "nivel-x" : "nivel-" + n + ((vez["nivel-" + n] = (vez["nivel-" + n] || 0) + 1) % 2 ? 1 : 2), g), // duas versões, uma de cada vez
  nota: (k, t) => lendo() ? toca("leve-nota", 0.4, 2 ** ([0, 2, 4, 7, 9][k % 5] / 12)) : toca("nota" + (Math.max(0, Math.min(11, k)) + 1), t === "s" ? 0.6 : 0.85), doze: () => toca("doze", 0.85), // as 12 abrindo sobem a escala e fecham num acorde
  abre: () => lendo() ? toca("leve-abre", 0.36, solta(0.05)) : toca("abre", 0.7, solta(0.03)), fecha: () => lendo() ? toca("leve-fecha", 0.32, solta(0.05)) : toca("fecha", 0.65, solta(0.03)),
  toque: () => lendo() ? toca("leve-toque", 0.34, solta(0.05)) : toca("toque", 0.8, solta(0.03)), dente: () => espaca("dente", 90) && toca("leve-dente", 0.24, solta(0.06)), aviso: () => espaca("aviso", 250) && toca("leve-aviso", 0.42),
};
