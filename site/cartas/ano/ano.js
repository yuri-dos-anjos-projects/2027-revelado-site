// O ano inteiro, abaixo da mesa das cartas. Enche <section id="ano"> sozinho; não depende de main.js.
// Mostra a leitura completa (ano.json), com o texto aberto.
const casa = new URL("./", import.meta.url).href, el = document.getElementById("ano");
const CALMO = matchMedia("(prefers-reduced-motion: reduce)").matches;
const pega = async (n) => { const r = await fetch(casa + n, { cache: "no-cache" }); if (!r.ok) throw new Error(n + " " + r.status); return r; };

function vai(d) {
  if (d === "topo") { (document.scrollingElement || document.documentElement).scrollTo({ top: 0, behavior: CALMO ? "auto" : "smooth" }); return; }
  const a = document.getElementById(typeof d === "number" ? "mes-" + d : d); if (!a) return;
  // de longe, salta direto: rolar a página inteira cansa e as imagens do caminho mudam a altura
  const longe = Math.abs(a.getBoundingClientRect().top) > innerHeight * 3;
  a.scrollIntoView({ behavior: CALMO || longe ? "auto" : "smooth", block: "start" });
}
const $ = (s) => el.querySelector(s), $$ = (s) => [...el.querySelectorAll(s)];

const pronto = (async () => {
  const d = await (await pega("ano.json")).json();
  el.dataset.modo = "completa"; el.classList.add("claro"); el.innerHTML = d.html.replaceAll("{B}", casa);
  { // cada roda vira imagem só quando chega perto da tela
    const url = {}, faz = (n) => (url[n] ||= URL.createObjectURL(new Blob([d.rodas[n].replace("{E}", d.estilo)], { type: "image/svg+xml" })));
    const o = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { o.unobserve(e.target); e.target.src = faz(e.target.dataset.roda); } }), { rootMargin: "900px" });
    $$("[data-roda]").forEach((i) => o.observe(i));
  }
  $$("a[data-vai]").forEach((a) => { a.tabIndex = 0; a.setAttribute("role", "link"); });
  el.addEventListener("click", (e) => {
    const a = e.target.closest("[data-vai]"); if (a) { e.preventDefault(); return vai(a.dataset.vai); }
    const b = e.target.closest(".b[data-j]"); if (b) janela(b.dataset.j);
  });
  el.addEventListener("keydown", (e) => { if (e.key === "Enter" && e.target.matches("a[data-vai]")) { e.preventDefault(); e.stopPropagation(); vai(e.target.dataset.vai); } });
  const ver = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { ver.unobserve(e.target); e.target.classList.add("ve"); } }), { rootMargin: "0px 0px -7%" });
  $$(".rv").forEach((x) => ver.observe(x));
  const partes = ["ano-panorama", "ano-areas", "ano-meses", "ano-calendario"], onde = new IntersectionObserver((es) => es.forEach((e) => $(`.barra [data-vai="${e.target.id}"]`).classList.toggle("on", e.isIntersecting)), { rootMargin: "-45% 0px -54%" });
  partes.forEach((p) => onde.observe(document.getElementById(p)));
  janela(11);
  el.dispatchEvent(new CustomEvent("ano:pronto", { bubbles: true }));
})().catch((e) => console.error("O ano não abriu:", e));

function janela(j) {
  const c = [...$(`.cal tr[data-j="${j}"]`).children].map((x) => x.innerHTML), [, ini, fim, area, tipo, motivo, fazer] = c;
  $$(".grade .b").forEach((x) => x.classList.toggle("on", x.dataset.j == j));
  $(".det .q").innerHTML = `${ini} a ${fim}`; $(".det .a").innerHTML = area; $(".det .p").innerHTML = tipo; $(".det .f").innerHTML = fazer; $(".det .m").innerHTML = motivo;
}
window.ANO = { vai, pronto };
