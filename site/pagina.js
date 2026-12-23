/* =============================================================================
   2027 Revelado · página de vendas · comportamento
   Lê tudo de window.REVELADO (config.js). Sem dependências.

   Parâmetros de endereço:
     ?c=grupo                condição do grupo (padrão: pública)
     ?previa=1               modo prévia: Pixel desligado e simulações liberadas
       &agora=2026-12-24T23:58:00-03:00   simula o relógio (antes da virada do preço com consulta)
       &agora=2027-01-01T00:05:00-03:00   idem (oferta encerrada)
       &agenda=esgotada | conferir         simula o estado da agenda
       &pixel=1                            liga o Pixel mesmo na prévia
   ============================================================================= */
(function () {
  "use strict";

  var C = window.REVELADO;
  if (!C) return;
  var doc = document.documentElement;
  doc.classList.add("js");

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var Q = new URLSearchParams(location.search);
  var PREVIA = Q.get("previa") === "1";
  var REDUZIR = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;

  // ------------------------------------------------------------ relógio --
  var simBase = null, simReal = 0;
  if (PREVIA && Q.get("agora")) {
    var t0 = Date.parse(Q.get("agora"));
    if (!isNaN(t0)) { simBase = t0; simReal = Date.now(); }
  }
  function agora() { return simBase !== null ? simBase + (Date.now() - simReal) : Date.now(); }

  // ------------------------------------------------------------ condição --
  var pedida = (Q.get(C.parametroCondicao || "c") || "").toLowerCase().trim();
  var COND = (pedida && C.condicoes[pedida]) || C.condicoes[C.condicaoPadrao] || C.condicoes.publico;
  doc.setAttribute("data-condicao", COND.id);

  function brl(n) { return "R$" + Number(n).toLocaleString("pt-BR"); }
  var PRECO = {
    leitura: C.precos.leitura,
    consulta: COND.precoComConsulta, // aplicarPreco() troca conforme a data
    posterior: C.precos.consultaPosterior,
    leituraMaisPosterior: C.precos.leitura + C.precos.consultaPosterior
  };
  function preencher(modelo, extra) {
    var v = Object.assign({
      leitura: brl(PRECO.leitura),
      consulta: brl(PRECO.consulta),
      foraDoGrupo: brl(C.condicoes.publico.precoComConsulta),
      diferenca: brl(PRECO.consulta - PRECO.leitura),
      origem: COND.rotulo,
      prazo: texto("O2", "prazoEntrega")
    }, extra || {});
    return String(modelo).replace(/\{(\w+)\}/g, function (m, k) { return v[k] != null ? v[k] : m; });
  }

  // ------------------------------------------------------------ decisões --
  function decisao(cod) { return (C.decisoes && C.decisoes[cod]) || null; }
  function texto(cod, chave) {
    var d = decisao(cod);
    var t = d && d.textos && d.textos[chave];
    if (!t) return null;
    return (d.escolha === "alternativa" && t.alternativa) ? t.alternativa : t.recomendada;
  }
  var TEXTOS = {
    prazoPedidos: function () { return C.prazos.pedidosTexto; },
    prazoEntrega: function () { return texto("O2", "prazoEntrega"); },
    garantiaDataExtenso: function () { return texto("O4", "garantiaDataExtenso"); },
    garantiaDataCurta: function () { return texto("O4", "garantiaDataCurta"); },
    garantiaDevolucao: function () { return texto("O5", "garantiaDevolucao"); },
    faqPresente: function () { return texto("E1", "faqPresente"); }
  };
  $$("[data-txt]").forEach(function (el) {
    var f = TEXTOS[el.getAttribute("data-txt")];
    var v = f && f();
    if (v) el.textContent = v;
  });
  // Preço e textos da consulta por data: antes da virada vale COND.ateAVirada; depois, a condição normal.
  var VIRADA = Date.parse(C.prazos.viradaConsulta), fase;
  function aplicarPreco() {
    var antes = (agora() < VIRADA && COND.ateAVirada) || null;
    if (antes === fase) return false;
    fase = antes;
    var igual = antes && C.condicoes[antes.mesmoPrecoDe];
    PRECO.consulta = (igual || COND).precoComConsulta;
    $$("[data-preco]").forEach(function (el) {
      var v = PRECO[el.getAttribute("data-preco")];
      if (v != null) el.textContent = brl(v);
    });
    $$("[data-cond-texto]").forEach(function (el) {
      var k = el.getAttribute("data-cond-texto"), m = (antes && antes[k]) || COND[k];
      if (m) el.textContent = preencher(m);
    });
    return true;
  }
  aplicarPreco();
  $$("[data-selo]").forEach(function (el) {
    if (COND.selo) { el.textContent = COND.selo; el.hidden = false; } else el.hidden = true;
  });

  // ------------------------------------------------------------ UTMs --
  var UTMS = {};
  (C.utm && C.utm.chaves || []).forEach(function (k) {
    var v = (Q.get(k) || "").trim();
    if (v && /^[\w.\-+ %]{1,100}$/.test(v)) UTMS[k] = v;
  });
  try {
    if (Object.keys(UTMS).length) sessionStorage.setItem("rev-utms", JSON.stringify(UTMS));
    else UTMS = JSON.parse(sessionStorage.getItem("rev-utms") || "{}") || {};
  } catch (e) {}
  function comUtms(url) {
    if (!url || url.charAt(0) === "#" || !Object.keys(UTMS).length) return url;
    try {
      var u = new URL(url, location.href);
      Object.keys(UTMS).forEach(function (k) { if (!u.searchParams.has(k)) u.searchParams.set(k, UTMS[k]); });
      return u.toString();
    } catch (e) { return url; }
  }

  // ------------------------------------------------------------ Meta Pixel --
  // Desligado até C.pixel.id ser preenchido. Nunca envia Purchase.
  // Fica desligado também no computador local, para teste não virar visita.
  var medir = function () {};
  (function () {
    var id = String((C.pixel && C.pixel.id) || "").trim();
    var local = location.protocol === "file:" || /^(localhost|127\.0\.0\.1|\[::1\]|.*\.(localhost|test))$/.test(location.hostname);
    if (!/^\d{8,20}$/.test(id) || ((PREVIA || local) && Q.get("pixel") !== "1")) return;
    try {
      /* Código-base do Meta Pixel (carregamento adiado para não pesar na dobra) */
      !function (f, b, e, v, n, t, s) {
        if (f.fbq) return; n = f.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments); };
        if (!f._fbq) f._fbq = n; n.push = n; n.loaded = !0; n.version = "2.0"; n.queue = [];
        t = b.createElement(e); t.async = !0; t.src = v; s = b.getElementsByTagName(e)[0];
        setTimeout(function () { s.parentNode.insertBefore(t, s); }, 300);
      }(window, document, "script", "https://connect.facebook.net/en_US/fbevents.js");
      window.fbq("set", "autoConfig", false, id);
      window.fbq("init", id);
      window.fbq("track", "PageView", UTMS);
      medir = function (evento, dados) {
        try { window.fbq("track", evento, Object.assign({ condicao: COND.id }, UTMS, dados || {})); } catch (e) {}
      };
    } catch (e) {}
  })();

  // ------------------------------------------------------------ links --
  var NUMERO = String((C.whatsapp && C.whatsapp.numero) || "").replace(/\D/g, "");
  function linkWhats(msg) {
    if (!NUMERO) return "#PREENCHER-WHATSAPP-COMERCIAL";
    var u = "https://wa.me/" + NUMERO;
    var p = [];
    if (msg) p.push("text=" + encodeURIComponent(msg));
    if (C.utm && C.utm.noLinkDoWhatsApp) Object.keys(UTMS).forEach(function (k) { p.push(k + "=" + encodeURIComponent(UTMS[k])); });
    return p.length ? u + "?" + p.join("&") : u;
  }
  function pendenteLink(href) { return !href || href.indexOf("#PREENCHER") === 0; }

  var LINKS = {
    atendimento: function () { return linkWhats(C.whatsapp && C.whatsapp.mensagemAtendimento); },
    termos: function () { return C.links.termos; },
    privacidade: function () { return C.links.privacidade; }
  };
  if (C.entrega && C.entrega.nome) $$("[data-entrega]").forEach(function (el) { el.textContent = C.entrega.nome; });
  if (C.empresa && C.empresa.texto) $$("[data-empresa]").forEach(function (el) { el.textContent = C.empresa.texto; el.hidden = false; });
  $$("[data-link]").forEach(function (a) {
    var f = LINKS[a.getAttribute("data-link")];
    if (!f) return;
    var href = f();
    a.setAttribute("href", href);
    if (/^https?:/.test(href) && href.indexOf(location.host) < 0) {
      a.setAttribute("rel", "noopener");
    }
  });

  // Contact nos links de atendimento
  $$("[data-link='atendimento']").forEach(function (a) {
    a.addEventListener("click", function () { if (!pendenteLink(a.getAttribute("href"))) medir("Contact", { origem: a.textContent.trim() }); });
  });

  // ------------------------------------------------------------ agenda --
  var agenda = "aberta";
  if (C.consulta.esgotada) agenda = "esgotada";
  else if (C.consulta.agendaConferida === false) agenda = "conferir";
  if (PREVIA && /^(esgotada|conferir|aberta)$/.test(Q.get("agenda") || "")) agenda = Q.get("agenda");

  var cardConsulta = $("#plano-consulta");
  var btnConsulta = $("[data-pedido='consulta']");
  if (agenda === "esgotada") {
    cardConsulta.classList.add("plano--esgotado");
    $("[data-estado='esgotada']").hidden = false;
    btnConsulta.hidden = true;
  } else if (agenda === "conferir") {
    $("[data-estado='conferir']").hidden = false;
    btnConsulta.textContent = "Consultar agenda";
    btnConsulta.setAttribute("data-link", "atendimento");
    btnConsulta.removeAttribute("data-pedido");
    btnConsulta.classList.remove("btn--ouro"); btnConsulta.classList.add("btn--linha");
    var h = LINKS.atendimento();
    btnConsulta.setAttribute("href", h);
    btnConsulta.addEventListener("click", function () { if (!pendenteLink(h)) medir("Contact", { origem: "Consultar agenda" }); });
  }
  if (C.consulta.vagas != null && agenda === "aberta") {
    var vg = $("[data-vagas]");
    vg.textContent = String(C.consulta.textoVagas || "").replace("{n}", C.consulta.vagas);
    vg.hidden = false;
  }
  if (C.consulta.vagasLeitura != null) {
    var vl = $("[data-vagas-leitura]");
    vl.textContent = String(C.consulta.textoVagasLeitura || "").replace("{n}", C.consulta.vagasLeitura);
    vl.hidden = false;
  }

  // ------------------------------------------------------------ prazo dos pedidos --
  var FIM = Date.parse(C.prazos.encerramento);
  function encerrado() { return !isNaN(FIM) && agora() >= FIM; }
  function aplicarEncerramento() {
    if (!encerrado() || doc.classList.contains("pedidos-encerrados")) return;
    doc.classList.add("pedidos-encerrados");
    $(".faixa").textContent = "Pedidos encerrados em 31/12/2026, às 23h59";
    $$("[data-encerrado]").forEach(function (el) { el.hidden = false; });
    $$("[data-aberto]").forEach(function (el) { el.hidden = true; });
    $$("[data-pedido], [data-foco-plano]").forEach(function (b) {
      b.setAttribute("aria-disabled", "true");
      b.setAttribute("tabindex", "-1");
      b.classList.add("btn--off");
    });
    if (dlg && dlg.open) fecharPedido();
  }
  // "faltam 14 dias": conta os dias do calendário de Brasília até o encerramento; no último dia, as horas
  function contagem() {
    var el = $("[data-contagem]"), falta = FIM - agora();
    if (!el || isNaN(falta)) return;
    if (falta <= 0) return;
    var dias = Math.ceil(falta / 864e5);
    if (falta > 864e5) el.textContent = dias === 2 ? "termina amanhã" : "faltam " + (dias - 1) + " dias";
    else { var h = Math.floor(falta / 36e5), m = Math.floor(falta % 36e5 / 6e4); el.textContent = "termina hoje, em " + (h ? h + "h" + (m < 10 ? "0" : "") + m : m + " min"); }
    el.hidden = false;
  }
  setInterval(function () { aplicarEncerramento(); contagem(); if (aplicarPreco() && dlg.open && atual) montarPedido(atual.plano); }, 30000);

  // ------------------------------------------------------------ pedido --
  var dlg = $("#pedido");
  var AREAS = []; // aprofundamentos escolhidos nas cartas (até três)
  var atual = null; // { plano, codigo, mensagem }
  var fmtDia = new Intl.DateTimeFormat("pt-BR", { timeZone: "America/Sao_Paulo", day: "2-digit", month: "2-digit" });
  var fmtHora = new Intl.DateTimeFormat("pt-BR", { timeZone: "America/Sao_Paulo", hour: "2-digit", minute: "2-digit" });

  function novoCodigo() {
    var a = "ABCDEFGHJKMNPQRSTUVWXYZ23456789", s = "";
    var rnd = window.crypto && crypto.getRandomValues ? crypto.getRandomValues(new Uint32Array(4)) : null;
    for (var k = 0; k < 4; k++) s += a[(rnd ? rnd[k] : Math.floor(Math.random() * 1e9)) % a.length];
    return (C.pedido.prefixoCodigo || "REV-") + s;
  }
  function codigoDe(plano) {
    var chave = "rev-codigo-" + plano + "-" + COND.id;
    try {
      var c = sessionStorage.getItem(chave);
      if (!c) { c = novoCodigo(); sessionStorage.setItem(chave, c); }
      return c;
    } catch (e) { return novoCodigo(); }
  }
  function mensagem(plano, codigo) {
    var M = C.pedido.mensagens;
    var base = plano === "consulta" ? (M.consulta[COND.id] || M.consulta.publico) : M.leitura;
    var quando = new Date(agora());
    var l = [preencher(base), "", "Pedido " + codigo + " · " + COND.rotulo + " · " + fmtDia.format(quando) + " às " + fmtHora.format(quando)];
    if (AREAS.length) l.splice(1, 0, "", "Quero aprofundar: " + juntar(AREAS) + ".");
    var u = Object.keys(UTMS);
    if (C.utm && C.utm.naMensagem && u.length) l.push("Ref.: " + u.map(function (k) { return UTMS[k]; }).join(" / "));
    return l.join("\n");
  }
  function checkoutDe(plano) {
    var c = C.pedido.checkoutUrl || {};
    var url = plano === "consulta" ? (c.consulta && c.consulta[COND.id]) : c.leitura;
    return url ? comUtms(url) : "";
  }
  function valorDe(plano) { return plano === "consulta" ? PRECO.consulta : PRECO.leitura; }

  function juntar(l) { return l.length < 2 ? l.join("") : l.slice(0, -1).join("; ") + (l.some(function (x) { return x.indexOf(",") > 0; }) ? "; e " : " e ") + l[l.length - 1]; }

  var ultimoGatilho = null;
  function abrirPedido(plano, gatilho) {
    if (encerrado()) { aplicarEncerramento(); return; }
    ultimoGatilho = gatilho || null;
    montarPedido(plano);
    $("[data-falha]", dlg).hidden = true;
    $("[data-copiado]", dlg).textContent = "";
    medir("AddToCart", { content_name: C.pedido.nomes[plano], content_ids: [plano], value: valorDe(plano), currency: "BRL" });
    if (typeof dlg.showModal === "function") dlg.showModal();
    else { dlg.setAttribute("open", ""); dlg.classList.add("pedido--sem-modal"); }
    var titulo = $("#pedido-t"); titulo.setAttribute("tabindex", "-1"); titulo.focus();
  }
  // Resumo e mensagem com o preço da hora; refeito se a virada chegar com o resumo aberto.
  function montarPedido(plano) {
    aplicarPreco();
    var codigo = codigoDe(plano);
    var msg = mensagem(plano, codigo);
    atual = { plano: plano, codigo: codigo, mensagem: msg };
    $("[data-p='plano']", dlg).textContent = C.pedido.nomes[plano];
    $("[data-p='valor']", dlg).textContent = brl(valorDe(plano)) + (plano === "consulta" && COND.id === "grupo" ? " (grupo)" : "");
    $("[data-p='codigo']", dlg).textContent = codigo;
    $("[data-p-areas]", dlg).hidden = !AREAS.length;
    $("[data-p='areas']", dlg).textContent = juntar(AREAS);
    $("[data-p-consulta]", dlg).hidden = plano !== "consulta";
    $("[data-p-grupo]", dlg).hidden = !(plano === "consulta" && COND.id === "grupo");
    $("[data-enviar]", dlg).setAttribute("href", linkWhats(msg));
  }
  function fecharPedido() {
    if (typeof dlg.close === "function" && dlg.open) dlg.close(); else dlg.removeAttribute("open");
  }
  dlg.addEventListener("close", function () { if (ultimoGatilho && document.contains(ultimoGatilho)) ultimoGatilho.focus(); });
  dlg.addEventListener("click", function (ev) { if (ev.target === dlg) fecharPedido(); });

  $$("[data-pedido]").forEach(function (b) {
    b.addEventListener("click", function (ev) {
      ev.preventDefault();
      if (b.getAttribute("aria-disabled") === "true") return;
      var plano = b.getAttribute("data-pedido");
      var direto = checkoutDe(plano);
      if (direto) {
        medir("InitiateCheckout", { content_name: C.pedido.nomes[plano], content_ids: [plano], value: valorDe(plano), currency: "BRL" });
        location.href = direto;
        return;
      }
      abrirPedido(plano, b);
    });
  });

  $("[data-enviar]", dlg).addEventListener("click", function (ev) {
    if (encerrado()) { ev.preventDefault(); aplicarEncerramento(); return; }
    var href = this.getAttribute("href");
    if (pendenteLink(href)) {
      ev.preventDefault();
      $("[data-falha]", dlg).hidden = false;
      return;
    }
    medir("InitiateCheckout", { content_name: C.pedido.nomes[atual.plano], content_ids: [atual.plano], value: valorDe(atual.plano), currency: "BRL" });
    setTimeout(function () { $("[data-falha]", dlg).hidden = false; }, 1500);
  });
  $("[data-voltar]", dlg).addEventListener("click", function (ev) {
    ev.preventDefault();
    fecharPedido();
    var p = $("#planos");
    if (p) p.scrollIntoView({ behavior: REDUZIR ? "auto" : "smooth", block: "start" });
  });
  $("[data-copiar]", dlg).addEventListener("click", function () {
    if (!atual) return;
    var ok = function () { $("[data-copiado]", dlg).textContent = "Pedido copiado. Cole na conversa com a equipe."; };
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(atual.mensagem).then(ok, copiarAntigo);
    } else copiarAntigo();
    function copiarAntigo() {
      var t = document.createElement("textarea");
      t.value = atual.mensagem; t.setAttribute("readonly", ""); t.style.position = "fixed"; t.style.opacity = "0";
      dlg.appendChild(t); t.select();
      try { document.execCommand("copy"); ok(); } catch (e) {}
      dlg.removeChild(t);
    }
  });

  // "Escolher leitura com consulta" → planos com o 2º card em foco
  $$("[data-foco-plano]").forEach(function (a) {
    a.addEventListener("click", function (ev) {
      ev.preventDefault();
      if (a.getAttribute("aria-disabled") === "true") return;
      var card = $("#plano-" + a.getAttribute("data-foco-plano"));
      if (!card) return;
      card.scrollIntoView({ behavior: REDUZIR ? "auto" : "smooth", block: "center" });
      card.focus({ preventScroll: true });
      card.classList.remove("plano--foco"); void card.offsetWidth; card.classList.add("plano--foco");
    });
  });

  // ------------------------------------------------------------ conversas originais --
  var amp = $("#ampliar"), ampGatilho = null;
  // vídeo de depoimento: só baixa quando a pessoa toca, e para ao fechar
  $$("[data-video]").forEach(function (b) {
    b.addEventListener("click", function () {
      ampGatilho = b;
      var corpo = $("[data-ampliar-corpo]", amp), v = document.createElement("video"); corpo.textContent = "";
      v.controls = true; v.playsInline = true; v.poster = b.getAttribute("data-capa"); v.src = b.getAttribute("data-video"); v.setAttribute("aria-label", "Depoimento em vídeo");
      corpo.appendChild(v);
      if (typeof amp.showModal === "function") amp.showModal(); else amp.setAttribute("open", "");
      var p = v.play(); if (p && p.catch) p.catch(function () {});
    });
  });
  // poucos depoimentos de cara; o resto atrás do "Ver mais"
  $$("[data-falas]").forEach(function (g) {
    var itens = $$(".fala", g), cabem = matchMedia("(min-width:60rem)").matches ? 6 : 4, mais = $("[data-falas-mais]", g);
    if (itens.length <= cabem) return;
    itens.slice(cabem).forEach(function (f) { f.hidden = true; });
    mais.parentNode.hidden = false;
    mais.addEventListener("click", function () { itens.forEach(function (f) { f.hidden = false; }); mais.parentNode.hidden = true; $("button", itens[cabem]) && $("button", itens[cabem]).focus({ preventScroll: true }); });
  });
  $$("[data-ampliar]").forEach(function (b) {
    b.addEventListener("click", function () {
      ampGatilho = b;
      var corpo = $("[data-ampliar-corpo]", amp); corpo.textContent = "";
      b.getAttribute("data-ampliar").split(" ").forEach(function (src) {
        var i = new Image(); i.onload = function () { if (i.naturalWidth > 2.2 * i.naturalHeight) i.className = "largo"; }; i.src = src; i.alt = "Print da conversa com o cliente"; corpo.appendChild(i);
      });
      if (typeof amp.showModal === "function") amp.showModal(); else amp.setAttribute("open", "");
    });
  });
  amp.addEventListener("click", function (ev) { if (ev.target === amp) amp.close(); });
  amp.addEventListener("close", function () { $("[data-ampliar-corpo]", amp).textContent = ""; if (ampGatilho) ampGatilho.focus(); });

  // ------------------------------------------------------------ as sete cartas --
  var botoesArea = $$("[data-area]"), LIMITE = 3;
  function contaAreas() {
    var n = AREAS.length, c = $("[data-areas-conta]");
    c.textContent = !n ? "Toque nas cartas que você quer aprofundar."
      : n < LIMITE ? "Você escolheu " + juntar(AREAS) + ". Dá pra escolher mais " + (LIMITE - n) + "."
      : "Fechado: " + juntar(AREAS) + ". Suas escolhas vão junto no pedido.";
    $("[data-areas]").classList.toggle("mao--cheia", n >= LIMITE);
  }
  botoesArea.forEach(function (b) {
    b.addEventListener("click", function () {
      var nome = b.getAttribute("data-area"), k = AREAS.indexOf(nome);
      if (k >= 0) AREAS.splice(k, 1);
      else if (AREAS.length >= LIMITE) { $("[data-areas-conta]").textContent = "São até três. Toque numa das escolhidas para trocar."; return; }
      else AREAS.push(nome);
      b.setAttribute("aria-pressed", String(k < 0));
      contaAreas();
    });
  });

  // ------------------------------------------------------------ o mostrador dos 12 meses --
  // Exemplo real. Notas, datas, áreas e frases são literais da leitura-piloto:
  var A = "avancar", S = "segurar", V = "virada";
  var MESES = [
    ["Janeiro", 3, S, [[S, "05/01 a 01/02", "Trabalho e conflitos"]], "O cargo escapa, mas o mês é de defesa.", "defesa pronta"],
    ["Fevereiro", 7, A, [[A, "01/02 a 28/02", "Vida amorosa"]], "Um mês mais leve no cargo e bom em casa. É o mês do casal e de aparecer junto.", "aparecer com a família; usar o fôlego para reorganizar a base antes de março"],
    ["Março", 5, V, [[A, "28/02 a 27/03", "Trabalho"], [S, "28/03 a 23/04", "Conflitos, trabalho e saúde"]], "No dia 28 começa o mês mais tenso do semestre.", "falar direto com o povo"],
    ["Abril", 3, S, [[S, "28/03 a 23/04", "Conflitos, trabalho e saúde"], [S, "24/04 a 21/05", "Trabalho"]], "Não abra frente nova.", "nenhuma frente nova até o dia 23; de 24 em diante, um porta-voz só"],
    ["Maio", 5, V, [[S, "24/04 a 21/05", "Trabalho"], [A, "22/05 a 17/06", "Amizades, dinheiro e trabalho"]], "No dia 22 abre a melhor janela de alianças do ano.", "de 22 de maio em diante, fechar acordos, pedir apoio"],
    ["Junho", 3, V, [[A, "22/05 a 17/06", "Amizades, dinheiro e trabalho"], [S, "18/06 a 14/07", "Trabalho, amizades e saúde"]], "Até o dia 17, alianças e acordos. Depois do dia 18, o pico do ano.", "fechar o que for preciso até o dia 17; de 18 em diante, rever quem está perto de você"],
    ["Julho", 5, V, [[S, "18/06 a 14/07", "Trabalho, amizades e saúde"], [A, "01/07 a 31/07", "Dinheiro e amizades"]], "Um acordo ou um dinheiro chega até você.", "aceitar o acordo que chegar; ritmo leve; família por perto"],
    ["Agosto", 7, A, [[A, "11/08 a 07/09", "Trabalho, amor e viagens"]], "O respiro do ano. […] Bom para descansar e para uma viagem que rende.", "anunciar, viajar, descansar"],
    ["Setembro", 3, S, [[S, "08/09 a 04/10", "Trabalho, amizades e conflitos"]], "Um aliado falha e outro socorre.", "pesar cada gesto feito por meio dos amigos; saber, antes do dia 8, quem é aliado de verdade"],
    ["Outubro", 3, S, [[S, "05/10 a 31/10", "Trabalho, saúde e conflitos"]], "Responda pela Justiça, e não no grito.", "agenda menor"],
    ["Novembro", 1, S, [[S, "01/11 a 28/11", "Saúde e trabalho"]], "Agenda mínima e o apoio dos aliados por perto.", "deixar os aliados conduzirem o que puderem; nenhuma decisão grande antes do dia 29"],
    ["Dezembro", 7, A, [[A, "29/11 a 25/12", "Trabalho e amor"], [S, "26/12 a 22/01/2028", "Saúde e família"]], "O ano fecha a seu favor: o cargo bem posto e a casa em paz.", "aprovar e consolidar até o dia 25"]
  ];
  (function () {
    var mesa = $("[data-meses]"), caixa = $("[data-gemas]"), atualMes = 4, gemas = [];
    if (!mesa) return;
    MESES.forEach(function (m, i) {
      var b = document.createElement("button"), ang = i / 12 * 2 * Math.PI, raio = 30.6;
      b.type = "button"; b.className = "gema " + m[2];
      b.style.setProperty("--x", (raio * Math.sin(ang)).toFixed(2)); b.style.setProperty("--y", (-raio * Math.cos(ang)).toFixed(2));
      b.setAttribute("aria-label", m[0] + ", nota " + m[1]);
      b.addEventListener("click", function () { mostra(i); });
      caixa.appendChild(b); gemas.push(b);
    });
    function poe(nome, texto) { $$("[data-m='" + nome + "']", mesa).forEach(function (el) { el.textContent = texto; }); }
    function mostra(i) {
      atualMes = (i + 12) % 12; var m = MESES[atualMes];
      poe("mes", m[0]); poe("nota", m[1]); poe("frase", "“" + m[4] + "”"); poe("fazer", "“" + m[5] + "”.");
      $(".mostrador__miolo", mesa).className = "mostrador__miolo " + m[2];
      var ul = $("[data-m='janelas']", mesa); ul.textContent = "";
      m[3].forEach(function (j) {
        var li = document.createElement("li"), b = document.createElement("b"), d = document.createElement("span"), a = document.createElement("i");
        li.className = j[0]; b.textContent = j[0] === A ? "Avançar" : "Segurar"; d.textContent = j[1]; a.textContent = j[2];
        li.appendChild(b); li.appendChild(d); li.appendChild(a); ul.appendChild(li);
      });
      gemas.forEach(function (g, k) { g.setAttribute("aria-pressed", String(k === atualMes)); });
    }
    $$("[data-passo]", mesa).forEach(function (b) { b.addEventListener("click", function () { mostra(atualMes + Number(b.getAttribute("data-passo"))); }); });
    mostra(atualMes);
  })();

  // ------------------------------------------------------------ o portal do topo --
  // Abre uma vez e depois fica numa volta sem emenda. Sem vídeo (economia de dados, movimento reduzido ou bloqueio), fica a foto do portal aberto.
  (function () {
    var topo = $(".topo"), abre = $("[data-topo='abre']"), vive = $("[data-topo='vive']"), foto = $("[data-topo-foto]");
    if (!topo || !abre) return;
    var largo = window.matchMedia && matchMedia("(min-width:60rem)").matches, f = "/2027-revelado/assets/topo/" + (largo ? "largo" : "alto"), rede = navigator.connection || {};
    function letreiro() { topo.classList.add("topo--letreiro"); }
    function parado() {
      $$("source", foto.parentNode).forEach(function (s) { s.remove(); });
      foto.src = f + "-aberto.webp"; abre.remove(); vive.remove(); letreiro();
    }
    if (true || REDUZIR || rede.saveData || /2g/.test(rede.effectiveType || "")) { parado(); return; }
    var pronto = false, vigia = setTimeout(function () { if (!pronto) parado(); }, 6000);
    abre.addEventListener("playing", function () { pronto = true; clearTimeout(vigia); abre.classList.add("no-ar"); vive.preload = "auto"; vive.src = f + "-vive.mp4"; }, { once: true });
    abre.addEventListener("timeupdate", function () { if (abre.currentTime > 1.55) letreiro(); });
    abre.addEventListener("ended", function () {
      letreiro();
      vive.addEventListener("playing", function () { vive.classList.add("no-ar"); }, { once: true });
      var p = vive.play(); if (p && p.catch) p.catch(function () {});
      if ("IntersectionObserver" in window) new IntersectionObserver(function (e) { if (e[0].isIntersecting) { var q = vive.play(); if (q && q.catch) q.catch(function () {}); } else vive.pause(); }).observe(topo);
    });
    abre.addEventListener("error", function () { clearTimeout(vigia); parado(); }, { once: true });
    abre.preload = "auto"; abre.src = f + "-abre.mp4";
    var p = abre.play(); if (p && p.catch) p.catch(function () { if (!pronto) { clearTimeout(vigia); parado(); } });
  })();

  // ------------------------------------------------------------ CTA fixo --
  var fixo = $("[data-fixo]");
  if (fixo && "IntersectionObserver" in window) {
    var vis = { inicio: true, planos: false, pedir: false, rodape: false };
    var alvo = { inicio: $("#inicio"), planos: $("#planos"), pedir: $("#pedir"), rodape: $(".rodape") };
    var io = new IntersectionObserver(function (ents) {
      ents.forEach(function (e) { vis[e.target.getAttribute("data-fixo-alvo")] = e.isIntersecting; });
      var mostrar = !vis.inicio && !vis.planos && !vis.pedir && !vis.rodape && !doc.classList.contains("pedidos-encerrados");
      fixo.classList.toggle("fixo--on", mostrar);
      document.body.classList.toggle("com-fixo", mostrar);
    }, { rootMargin: "0px 0px -10% 0px" });
    Object.keys(alvo).forEach(function (k) { if (alvo[k]) { alvo[k].setAttribute("data-fixo-alvo", k); io.observe(alvo[k]); } });
  }

  // ------------------------------------------------------------ revelação suave --
  if (!REDUZIR && "IntersectionObserver" in window) {
    var rv = new IntersectionObserver(function (ents) {
      ents.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("visto"); rv.unobserve(e.target); } });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.05 });
    $$(".revelar").forEach(function (el) { rv.observe(el); });
    doc.classList.add("anima");
  }

  aplicarEncerramento();
  contagem();
})();
