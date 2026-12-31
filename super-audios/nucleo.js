/* 2027 Revelado · núcleo: relógio, vagas, pedido no WhatsApp, Pixel, vídeos e estados. Sem dependências.
   O desenho fica em estilo.css e pagina.js; aqui só há comportamento ligado por atributos data-*.
   Teste: ?previa=1 desliga o Pixel. Só no computador local ela aceita &agora=<ISO>, &vendidas=<n>, &vsl=lugar e &pixel=1:
   na página publicada, nenhum endereço muda data, vagas ou preço. */
(function () {
  "use strict";
  var C = window.REVELADO, raiz = document.documentElement;
  if (!C) return;
  raiz.classList.add("js", "vivo");
  var todos = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var Q = new URLSearchParams(location.search), PREVIA = Q.get("previa") === "1";
  var LOCAL = location.protocol === "file:" || /^(localhost|127\.0\.0\.1|192\.168\.[\d.]+|\[::1\])$/.test(location.hostname), SIMULA = PREVIA && LOCAL;
  var CALMO = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var rede = navigator.connection || {}, ECONOMIA = !!rede.saveData || /2g/.test(rede.effectiveType || "");

  /* ---- o navegador do Instagram no Android aplica o tamanho de letra do aparelho em tudo: --z diz quanto, e o estilo devolve título e preço ao tamanho que cabe ---- */
  if (window.IntersectionObserver && document.body) {
    var regua = document.createElement("i"); regua.setAttribute("aria-hidden", "true"); regua.textContent = "0"; regua.style.cssText = "position:fixed;top:0;left:0;opacity:0;pointer-events:none;font-size:100px;line-height:1;contain:content"; document.body.appendChild(regua);
    // medir pelo observador não força o desenho da página; tirar a régua já na hora travava a abertura por 0,4 s
    new IntersectionObserver(function (es, o) { o.disconnect(); var z = es[0].boundingClientRect.height / 100; if (Math.abs(z - 1) > .02 && z > .5 && z < 4) { raiz.style.setProperty("--z", z.toFixed(3)); raiz.style.setProperty("--fz", (1 / z).toFixed(4)); } setTimeout(function () { regua.remove(); }, 5000); }).observe(regua);
  }

  /* ---- tempo ---- */
  var desvio = SIMULA && Date.parse(Q.get("agora")) ? Date.parse(Q.get("agora")) - Date.now() : 0;
  var agora = function () { return Date.now() + desvio; };
  var FIM = Date.parse(C.prazos.encerramento), VIRADA = Date.parse(C.prazos.virada);

  /* ---- vagas ---- */
  var total = C.vagas.total, vendidas = SIMULA && /^\d+$/.test(Q.get("vendidas") || "") ? +Q.get("vendidas") : C.vagas.vendidas;
  var restam = Math.max(0, total - vendidas);
  todos("[data-vagas-restam]").forEach(function (e) { e.textContent = restam; });
  if (restam === 1) { todos("[data-vagas-verbo]").forEach(function (e) { e.textContent = "Resta"; }); todos("[data-vagas-nome]").forEach(function (e) { e.textContent = "vaga"; }); }
  todos("[data-vagas-total]").forEach(function (e) { e.textContent = total; });
  todos("[data-vagas-vendidas]").forEach(function (e) { e.textContent = total - restam; });
  todos("[data-vagas-barra]").forEach(function (e) { e.style.setProperty("--vendidas", (total - restam) / total); e.style.setProperty("--restam", restam / total); });

  /* ---- estados: aberto, encerrado (prazo) ou esgotado (vagas) ---- */
  var estado = "";
  function atualizaEstado() {
    var novo = agora() >= FIM ? "encerrado" : restam < 1 ? "esgotado" : "aberto";
    if (novo === estado) return;
    estado = novo;
    ["aberto", "encerrado", "esgotado"].forEach(function (n) {
      raiz.classList.toggle(n, n === novo);
      todos("[data-" + n + "]").forEach(function (e) { e.hidden = n !== novo; });
    });
    todos("[data-pedir]").forEach(function (a) {
      if (novo === "encerrado") { a.setAttribute("aria-disabled", "true"); a.removeAttribute("href"); }
      else a.setAttribute("href", whats(novo === "esgotado" ? C.pedido.listaDeEspera + "\n\n" + origem() : mensagem()));
    });
    document.dispatchEvent(new CustomEvent("revelado:estado", { detail: novo }));
  }

  /* ---- o convite atravessa a meia-noite de 31/12: o que só vale antes dela dá lugar ao que vale depois ---- */
  var virou = null;
  function atualizaVirada() {
    var v = agora() >= VIRADA; if (v === virou) return; virou = v;
    todos("[data-ate-virada]").forEach(function (e) { e.hidden = v; }); todos("[data-desde-virada]").forEach(function (e) { e.hidden = !v; });
  }

  /* ---- relógio ---- */
  var dois = function (n) { return (n < 10 ? "0" : "") + n; };
  function bate() {
    var s = Math.max(0, Math.floor((FIM - agora()) / 1000)), d = Math.floor(s / 86400), h = Math.floor(s / 3600) % 24, m = Math.floor(s / 60) % 60;
    var v = { "data-dias": dois(d), "data-horas": dois(h), "data-min": dois(m), "data-seg": dois(s % 60), "data-horas-total": dois(Math.floor(s / 3600)) };
    Object.keys(v).forEach(function (k) { todos("[" + k + "]").forEach(function (e) { if (e.textContent !== v[k]) e.textContent = v[k]; }); });
    raiz.classList.toggle("ultimo-dia", s > 0 && s < 86400);
    if (s % 60 === 0 || !bate.leu) { bate.leu = 1; todos("[data-relogio]").forEach(function (e) { e.setAttribute("aria-label", (d === 1 || (!d && h === 1) ? "Falta " : "Faltam ") + (d ? d + (d > 1 ? " dias, " : " dia, ") : "") + h + (h === 1 ? " hora e " : " horas e ") + m + (m === 1 ? " minuto" : " minutos") + " para o fim dos pedidos"); }); }
    atualizaVirada(); atualizaEstado();
  }

  /* ---- origem da visita (UTM) ---- */
  var UTM = {};
  C.utm.forEach(function (k) { var v = (Q.get(k) || "").trim(); if (/^[\w.\-+ %|]{1,100}$/.test(v)) UTM[k] = v; });
  try {
    if (Object.keys(UTM).length) sessionStorage.setItem(C.guarda + "utms", JSON.stringify(UTM));
    else UTM = JSON.parse(sessionStorage.getItem(C.guarda + "utms") || "{}") || {};
  } catch (e) {}

  /* ---- Pixel: adiado para não disputar a primeira tela; desligado no computador local ---- */
  var mede = function () {};
  (function () {
    if (!/^\d{8,20}$/.test(C.pixel.id) || LOCAL && !(SIMULA && Q.get("pixel") === "1") || PREVIA && !LOCAL) return;
    var n = window.fbq = window.fbq || function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments); };
    if (!window._fbq) window._fbq = n;
    n.push = n; n.loaded = true; n.version = "2.0"; n.queue = n.queue || [];
    var poe = function () { var t = document.createElement("script"); t.async = true; t.src = "https://connect.facebook.net/en_US/fbevents.js"; document.head.appendChild(t); };
    if (document.readyState === "complete") setTimeout(poe, 300); else addEventListener("load", function () { setTimeout(poe, 300); });
    fbq("set", "autoConfig", false, C.pixel.id); fbq("init", C.pixel.id); fbq("track", "PageView", Object.assign({ campanha: C.campanha }, UTM));
    mede = function (nome, dados, propria) { try { fbq(propria ? "trackCustom" : "track", nome, Object.assign({ campanha: C.campanha }, UTM, dados || {})); } catch (e) {} };
  })();

  /* ---- pedido: o toque abre o WhatsApp com tudo escrito ---- */
  function codigo() {
    try { var g = sessionStorage.getItem(C.guarda + "codigo"); if (g) return g; } catch (e) {}
    var a = "ABCDEFGHJKMNPQRSTUVWXYZ23456789", s = C.pedido.prefixo, r = crypto.getRandomValues(new Uint32Array(4));
    for (var i = 0; i < 4; i++) s += a[r[i] % a.length];
    try { sessionStorage.setItem(C.guarda + "codigo", s); } catch (e) {}
    return s;
  }
  var hora = new Intl.DateTimeFormat("pt-BR", { timeZone: "America/Sao_Paulo", day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit" });
  function origem() { return "Origem: " + C.campanha + " · " + C.pedido.marca; }
  function mensagem() {
    var p = {}; hora.formatToParts(agora()).forEach(function (x) { p[x.type] = x.value; });
    // O código base fica na sessão. A origem acompanha o anúncio atual, sem expor as UTMs no pedido.
    var ad = /^AD\d{2,3}$/i.test(UTM.utm_content || "") ? "-" + UTM.utm_content.toUpperCase() : "";
    var l = [C.pedido.mensagem, "", "Pedido " + codigo() + ad + " · " + p.day + "/" + p.month + " às " + p.hour + ":" + p.minute];
    var u = Object.keys(UTM); if (!ad && u.length) l.push("Ref.: " + u.map(function (k) { return UTM[k]; }).join(" / "));
    l.push(origem()); // a marca da página fecha a mensagem
    return l.join("\n");
  }
  function whats(t) { return "https://wa.me/" + C.whatsapp.numero + (t ? "?text=" + encodeURIComponent(t) : ""); }
  var MOUSE = matchMedia("(hover: hover) and (pointer: fine)").matches;
  todos("[data-pedir]").forEach(function (a) {
    if (MOUSE) { a.target = "_blank"; a.rel = "noopener"; }
    a.addEventListener("click", function (ev) {
      atualizaEstado();
      if (estado === "encerrado") { ev.preventDefault(); return; }
      if (estado === "aberto") a.setAttribute("href", whats(mensagem()));
      if (Date.now() - (a.toque || 0) < 4000) return; // internet ruim: a pessoa toca de novo, e é um pedido só
      a.toque = Date.now();
      if (estado === "aberto") {
        mede("InitiateCheckout", { content_name: C.pedido.produto, content_ids: ["leitura"], value: C.preco.valor, currency: "BRL", origem: a.getAttribute("data-pedir") || "botao" });
      } else mede("Contact", { origem: "lista de espera" });
    });
  });
  var LINKS = { atendimento: whats(""), termos: C.links.termos, privacidade: C.links.privacidade, demonstracao: C.links.demonstracao };
  todos("[data-link]").forEach(function (a) {
    var k = a.getAttribute("data-link"); if (LINKS[k]) a.setAttribute("href", LINKS[k]);
    if (k === "atendimento") a.addEventListener("click", function () { mede("Contact", { origem: a.textContent.trim().slice(0, 40) }); });
  });

  /* ---- vídeos ---- */
  function toca(v) { var p = v.play(); if (p && p.catch) p.catch(function () {}); }
  function paraOutros(menos) { todos("video").forEach(function (v) { if (v !== menos && !v.muted) v.pause(); }); }
  // Depoimento: só baixa quando a pessoa toca. <button data-video="arquivo.mp4" data-legenda="arquivo.vtt">
  todos("[data-video]").forEach(function (b) {
    b.addEventListener("click", function () {
      var v = document.createElement("video");
      v.src = b.getAttribute("data-video"); v.controls = true; v.playsInline = true; v.setAttribute("playsinline", "");
      var i = b.querySelector("img"); if (i) { v.poster = i.currentSrc || i.src; v.style.background = "url('" + v.poster + "') 50%/cover no-repeat"; }
      v.className = b.getAttribute("data-video-classe") || "video-aberto"; v.setAttribute("aria-label", b.getAttribute("aria-label") || "Depoimento em vídeo");
      b.replaceWith(v); v.addEventListener("play", function () { paraOutros(v); });
      v.addEventListener("error", function () { v.replaceWith(b); });   // a rede caiu: a foto com o botão volta, e dá pra tentar de novo
      if ("IntersectionObserver" in window) new IntersectionObserver(function (es) { if (!es[es.length - 1].isIntersecting && !document.fullscreenElement) v.pause(); }).observe(v);   // saiu da tela, para de falar
      v.focus({ preventScroll: true }); toca(v);
      mede("Depoimento", { video: v.src.split("/").pop() }, true);
    });
  });
  // Gravação do produto, muda e em volta. <video data-loop muted loop playsinline preload="none" poster="…"><source data-src="…" type="…"></video>
  var loops = todos("video[data-loop]");
  function ligaLoops() {
    if (CALMO || ECONOMIA || !("IntersectionObserver" in window)) { raiz.classList.add("sem-loop"); return; }
    var ob = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        var v = e.target;
        if (!e.isIntersecting) { v.pause(); return; }
        if (!v.dataset.pronto) {
          v.dataset.pronto = 1;
          todos("source[data-src]", v).forEach(function (s) { if (!s.media || matchMedia(s.media).matches) s.src = s.dataset.src; else s.remove(); });
          v.addEventListener("playing", function () { v.classList.add("rodando"); }, { once: true });
          v.load();
        }
        if (!v.dataset.parado) toca(v);
      });
    }, { rootMargin: "120px 0px" });
    loops.forEach(function (v) { ob.observe(v); });
  }
  if (loops.length) { if (document.readyState === "complete") setTimeout(ligaLoops, 200); else addEventListener("load", function () { setTimeout(ligaLoops, 200); }); }
  // O vídeo começa sem os controles do navegador, que cobrem a legenda nos primeiros segundos.
  // Enquanto carrega, parou, travou ou a pessoa mexeu (toque, mouse ou teclado), eles voltam e ficam.
  function controlesDepois(v) {
    v.addEventListener("playing", function () {
      var t0 = performance.now(), gestos = ["click", "pointermove", "keydown", "pause", "waiting", "ended", "error"];
      function volta(e) {
        if (e.type === "pointermove" && performance.now() - t0 < 1500) return; // é a mão que acabou de clicar
        v.controls = true; gestos.forEach(function (g) { v.removeEventListener(g, volta); });
        if (e.type === "keydown" && e.key === " ") { e.preventDefault(); v.pause(); }
      }
      v.tabIndex = 0; v.controls = false; gestos.forEach(function (g) { v.addEventListener(g, volta); });
    }, { once: true });
  }
  // Vídeo de vendas. <div data-vsl hidden><button data-vsl-tocar>…</button></div> dentro da moldura do topo.
  var fonteVsl = (C.vsl.mp4Celular && matchMedia("(max-width:700px)").matches && C.vsl.mp4Celular) || C.vsl.mp4 || "";
  // Enquanto o vídeo não existe, a moldura mostra o lugar dele. Só no computador local, com ?previa=1&vsl=lugar.
  if (!fonteVsl && SIMULA && Q.get("vsl") === "lugar") {
    raiz.classList.add("com-vsl");
    loops.forEach(function (l) { if (l.closest("[data-vsl-moldura]")) l.dataset.parado = 1; });
    todos("[data-vsl-tocar]").forEach(function (b) { b.innerHTML = b.innerHTML.replace("Assistir com som", "O vídeo entra aqui"); });
    todos("[data-vsl]").forEach(function (e) { e.hidden = false; });
  }
  if (fonteVsl) {
    raiz.classList.add("com-vsl");
    todos("[data-vsl]").forEach(function (e) { e.hidden = false; });
    todos("[data-vsl-tocar]").forEach(function (b) {
      b.addEventListener("click", function () {
        var caixa = b.closest("[data-vsl-moldura]") || b.parentNode, v = document.createElement("video"), marcos = [25, 50, 75, 95];
        v.src = fonteVsl; v.controls = true; v.playsInline = true; v.setAttribute("playsinline", ""); v.className = "vsl-aberta"; v.setAttribute("aria-label", "Vídeo de apresentação do 2027 Revelado");
        var capa = C.vsl.capa || (caixa.querySelector("img") || {}).currentSrc; if (capa) { v.poster = capa; v.style.background = "url('" + capa + "') 50%/cover no-repeat"; }
        if (C.vsl.legenda) { var t = document.createElement("track"); t.kind = "captions"; t.srclang = "pt-BR"; t.label = "Português"; t.src = C.vsl.legenda; v.appendChild(t); }
        loops.forEach(function (l) { if (caixa.contains(l)) { l.dataset.parado = 1; l.pause(); } });
        todos("[data-vsl]", caixa).forEach(function (e) { e.hidden = true; });
        caixa.appendChild(v); caixa.classList.add("vsl-tocando"); v.addEventListener("play", function () { paraOutros(v); }); controlesDepois(v); v.focus({ preventScroll: true }); toca(v);
        mede("VSL", { ponto: "play" }, true);
        v.addEventListener("timeupdate", function () { while (marcos.length && v.duration && v.currentTime / v.duration * 100 >= marcos[0]) mede("VSL", { ponto: marcos.shift() + "%" }, true); });
      });
    });
  }

  /* ---- botão fixo do celular: some quando já há um botão de pedido na tela. Só conta o botão com mais da metade à vista: em tela baixa, uma lasca dele escondia o fixo e ninguém tinha onde tocar ---- */
  var fixo = todos("[data-fixo]");
  if (fixo.length && "IntersectionObserver" in window) {
    var naTela = new Set(), oc = new IntersectionObserver(function (es) {
      es.forEach(function (e) { (e.target.hasAttribute("data-pedir") ? e.intersectionRatio >= .6 : e.isIntersecting) ? naTela.add(e.target) : naTela.delete(e.target); });
      fixo.forEach(function (f) { f.classList.toggle("visivel", !naTela.size && estado === "aberto"); });
    }, { threshold: [0, .6] });
    todos("[data-pedir],[data-fixo-esconde]").forEach(function (e) { if (!e.closest("[data-fixo],[data-barra]")) oc.observe(e); });
  }

  /* ---- anúncios antigos apontam para âncoras que podem ter mudado de nome ---- */
  if (/^#(consulta|pedir|plano)$/.test(location.hash) && !document.getElementById(location.hash.slice(1))) { var alvo = document.getElementById("planos"); if (alvo) alvo.scrollIntoView(); }

  window.REV = { agora: agora, estado: function () { return estado; }, restam: restam, total: total, calmo: CALMO, economia: ECONOMIA, mede: mede };
  bate();
  setTimeout(function pulsa() { bate(); setTimeout(pulsa, 1000 - (agora() % 1000) + 5); }, 1000 - (agora() % 1000) + 5);
})();
