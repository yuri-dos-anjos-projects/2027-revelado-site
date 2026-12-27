/* 2027 Revelado · base das cenas: fila de montagem, motor de rolagem, dados do calendário e contas de tempo.
   Cada parte (partes/NN-nome.js) recebe R (este objeto) e só mexe no que é dela. */
var R27 = window.R27 = (function () {
  "use strict";
  var $ = function (s, r) { return (r || document).querySelector(s); }, $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var REV = window.REV || {}, raiz = document.documentElement;
  var CALMO = raiz.classList.contains("calmo") || !!REV.calmo || !Element.prototype.animate, VE = "IntersectionObserver" in window, TOQUE = matchMedia("(pointer: coarse)").matches;
  if (CALMO) raiz.classList.add("calmo");

  /* ---- primeiro a página aparece; o que se mexe é montado logo em seguida, um pedaço por vez ---- */
  var fila = [], pintou = false;
  function depois(f) { pintou ? f() : fila.push(f); }
  function solte() { if (pintou) return; pintou = true; (function um() { var f = fila.shift(); if (f) { try { f(); } catch (e) { console.error(e); } setTimeout(um, 0); } })(); }
  try { new PerformanceObserver(function (l, o) { o.disconnect(); setTimeout(solte, 0); }).observe({ type: "paint", buffered: true }); } catch (e) {}
  if (document.readyState === "complete") solte(); else addEventListener("load", solte);

  /* ---- contas ---- */
  function limita(x) { return x < 0 ? 0 : x > 1 ? 1 : x; }
  function faixa(p, a, b) { return limita((p - a) / (b - a)); }              // o trecho [a,b] da cena vira 0..1
  function mix(a, b, t) { return a + (b - a) * t; }
  var curva = {
    sai: function (t) { return 1 - Math.pow(1 - t, 3); },                    // chega e assenta
    vai: function (t) { return t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; },   // parte e chega
    entra: function (t) { return t * t * t; },                               // arranca
    passa: function (t) { t = t < .7 ? t / .7 : 1; return 1 + 2.2 * Math.pow(t - 1, 3) + 1.2 * Math.pow(t - 1, 2); }   // passa um pouco e volta
  };

  /* ---- motor de rolagem ----
     cena(trilho, fn, {palco, suave}) liga uma cena à rolagem da página.
       trilho  a caixa alta, no fluxo da página. A altura dela (em svh, no CSS) é a duração da cena.
       palco   o filho com position:sticky (padrão: o primeiro .palco dentro do trilho). Sem palco, p mede a passagem do trilho pela tela inteira.
       fn(p, v, t)
         p         0..1, quanto do pino já rolou
         v.entra   0..1, o trilho chegando: 0 com o topo na borda de baixo da tela, 1 quando o palco prende
         v.sai     0..1, o trilho indo embora depois que solta
         v.alto, v.largo   tamanho do palco em px   ·   v.dir   1 descendo, -1 subindo
       suave   0 = gruda na rolagem · senão, em quantos ms a cena alcança o grosso do que falta (padrão: 165 com mouse, 85 no toque)
     O relógio manda, não o quadro: num monitor de 144 Hz a cena anda igual a num de 60. E ela tem limite de velocidade: por mais que a roda corra,
     não passa de VELOZ pontos de rolagem por segundo. Só passa se ficar pra trás demais (a função atras): quem rola sem parar também precisa ver a cena chegar ao fim
     antes de ela soltar. O comprimento de cada pino está no CSS da parte, vezes --ritmo, mais --cauda: um trecho parado no fim, com a cena já pronta.
     fn só roda quando algo muda, uma vez por quadro. Dentro dela: só transform e opacity, em poucas camadas. Nada de ler medida ali; leia no "mede".
     Perto da tela, o trilho ganha a classe .perto (use pra ligar will-change e carregar imagem). */
  var trilhos = [], rodando = false, H = innerHeight, ultimo = scrollY, dir = 1, hora = 0, seguido = false, ATRASO = TOQUE ? 85 : 165, VELOZ = TOQUE ? 480 : 900;
  /* quantos pontos de rolagem a cena pode ficar pra trás. No dedo, bastante no meio dela e quase nada na saída */
  function atras(resta) { return TOQUE ? Math.min(420, 90 + resta * .4) : 300; }
  function medeTudo() {
    H = innerHeight; var y = scrollY;
    trilhos.forEach(function (t) {
      var r = t.el.getBoundingClientRect(); t.topo = r.top + y; t.alt = r.height;
      if (t.palco) { t.v.alto = t.palco.offsetHeight; t.v.largo = t.palco.offsetWidth; t.cima = parseFloat(getComputedStyle(t.palco).top) || 0; }
      else { t.v.alto = r.height; t.v.largo = r.width; t.cima = 0; }
      t.cauda = t.palco ? parseFloat(getComputedStyle(t.el).getPropertyValue("--cauda")) || 0 : 0;
      if (t.mede) t.mede(t.v); t.sujo = true;
    });
    pede();
  }
  /* a barra do navegador some e volta o tempo todo: só mede de novo se algum trilho mudou mesmo de tamanho */
  var medida = "", larga = innerWidth;
  function mudou() {
    var m = innerWidth + trilhos.map(function (t) { return "," + t.el.offsetHeight + "/" + (t.palco ? t.palco.offsetHeight : 0); }).join(""), y = scrollY, presa, q;
    if (m === medida) { H = innerHeight; pede(); return; }
    // com uma cena presa, a pessoa continua no mesmo ponto dela no tamanho novo; no celular, só quando ele gira: a barra do navegador some no meio da puxada
    if (!TOQUE || larga !== innerWidth) trilhos.forEach(function (t) { var i = t.topo - t.cima; if (t.palco && y > i && y < i + t.alt - t.v.alto) { presa = t; q = limita((y - i) / Math.max(1, t.alt - t.v.alto - t.cauda)); } });
    medida = m; larga = innerWidth; medeTudo(); if (presa) scrollTo({ top: ponto(presa, q), behavior: "instant" });
  }
  function pede() { if (!rodando) { rodando = true; requestAnimationFrame(quadro); } }
  function quadro(agora) {
    var y = scrollY, mais = false, dt = agora - hora, pulo = Math.abs(y - ultimo) > H * .9; hora = agora; rodando = false;
    // em aparelho lento o quadro demora: a cena anda o tempo que passou de verdade, senão ela vira câmera lenta
    dt = seguido ? Math.max(4, Math.min(250, dt)) : 16; if (y !== ultimo) { dir = y > ultimo ? 1 : -1; ultimo = y; }
    trilhos.forEach(function (t) {
      var ini = t.topo - t.cima, dur = t.alt - t.v.alto, corre = Math.max(1, dur - t.cauda), p, e, s;
      if (t.palco) { p = dur > 1 ? limita((y - ini) / corre) : y >= ini ? 1 : 0; e = limita((y + H - t.topo) / Math.max(1, H - t.cima)); s = limita((y - ini - dur) / Math.max(1, t.v.alto)); }
      else { p = limita((y + H - t.topo) / (H + t.alt)); e = limita((y + H - t.topo) / H); s = limita((y - t.topo) / Math.max(1, t.alt)); }
      if (!t.sujo && p === t.ap && e === t.v.entra && s === t.v.sai && t.p === p) return;
      t.ap = p; t.v.entra = e; t.v.sai = s; t.v.dir = dir;
      // salto de uma tela inteira (âncora, volta de página) e cena fora da vista: vai direto
      if (t.p === undefined || !t.suave || pulo || t.palco && (e <= 0 || s >= 1) || Math.abs(p - t.p) < .0008) t.p = p;
      else {
        var teto = VELOZ * dt / 1e3 / corre, anda = (p - t.p) * (1 - Math.exp(-dt / t.suave)), folga = atras((dir > 0 ? 1 - p : p) * corre) / corre;
        t.p = Math.max(p - folga, Math.min(p + folga, t.p + Math.max(-teto, Math.min(teto, anda)))); mais = true;
      }
      t.sujo = false; t.fn(t.p, t.v, t);
    });
    seguido = mais; if (mais) pede();
  }
  function cena(el, fn, o) {
    if (typeof el === "string") el = $(el); if (!el || CALMO) return null; o = o || {};
    var t = { el: el, fn: fn, palco: o.palco === false ? null : typeof o.palco === "string" ? $(o.palco, el) : o.palco || $(".palco", el), mede: o.mede, suave: o.suave !== undefined ? o.suave : ATRASO, v: { entra: 0, sai: 0, alto: 0, largo: 0, dir: 1 }, cima: 0 };
    trilhos.push(t);
    if (VE) new IntersectionObserver(function (es) { el.classList.toggle("perto", es[es.length - 1].isIntersecting); }, { rootMargin: "120% 0px" }).observe(el); else el.classList.add("perto");
    if (trilhos.length === 1) {
      addEventListener("scroll", pede, { passive: true }); addEventListener("resize", mudou);
      if ("ResizeObserver" in window) { var esp; new ResizeObserver(function () { cancelAnimationFrame(esp); esp = requestAnimationFrame(medeTudo); }).observe(document.body); }
      addEventListener("load", medeTudo);
    }
    medeTudo(); return t;
  }
  /* o ponto da página em que a cena está em p (0..1): serve pra botões que levam a um pedaço da cena */
  function ponto(t, p) { return t.topo - t.cima + p * (t.alt - t.v.alto - t.cauda); }

  /* uma vez só, quando o elemento aparece (parte = quanto dele precisa estar na tela) */
  function aoVer(el, fn, parte) {
    if (typeof el === "string") el = $(el); if (!el) return; if (!VE || CALMO) return fn(el, true);
    new IntersectionObserver(function (es, o) { var e = es[es.length - 1]; if (e.isIntersecting) { o.disconnect(); fn(el, false); } }, { threshold: parte || .35 }).observe(el);
  }

  /* ---- no computador, o pedido sobe pra barra quando nenhum outro botão está à vista ---- */
  depois(function () {
    var barra = $(".barra"), vistos = new Set(); if (!VE || !$(".barra-pede")) return;
    var olho = new IntersectionObserver(function (es) { es.forEach(function (e) { e.intersectionRatio >= .5 ? vistos.add(e.target) : vistos.delete(e.target); }); barra.classList.toggle("pede", !vistos.size); }, { rootMargin: "-" + barra.offsetHeight + "px 0px 0px", threshold: [0, .5] });
    $$("[data-pedir]").forEach(function (e) { if (!e.closest("[data-fixo],[data-barra]")) olho.observe(e); });
  });

  /* ---- o botão de pedir só pulsa enquanto está à vista ---- */
  depois(function () {
    if (!VE || CALMO) return;
    var o = new IntersectionObserver(function (es) { es.forEach(function (e) { e.target.classList.toggle("pulsa", e.isIntersecting); }); });
    $$("[data-pedir]").forEach(function (e) { o.observe(e); });
  });

  /* ---- meses da leitura-piloto, literais: nome, nota, áreas da carta, frase, o que fazer, períodos [a avançar | t atenção | s segurar, início, fim, áreas] ---- */
  var M = [
    ["Janeiro", 3, "Trabalho · Amizades · Conflitos · Saúde", "O mês é de defesa.", "defesa jurídica e política montada antes do dia 5; contar votos […]", [["s", "05/01", "01/02", "trabalho e conflitos"]]],
    ["Fevereiro", 7, "Amor · Amizades", "É o mês do casal e de aparecer junto.", "aparecer com a família; usar o fôlego para reorganizar a base antes de março.", [["a", "01/02", "28/02", "vida amorosa"]]],
    ["Março", 5, "Trabalho · Saúde · Conflitos", "No dia 28 começa o mês mais tenso do semestre.", "comunicação direta com o povo até o dia 27 […]", [["a", "28/02", "27/03", "trabalho"], ["s", "28/02", "27/03", "saúde"], ["s", "28/03", "23/04", "conflitos, trabalho e saúde"]]],
    ["Abril", 3, "Trabalho · Saúde · Conflitos", "Não abra frente nova.", "segurança pessoal reforçada; nenhuma frente nova até o dia 23; de 24 em diante, um porta-voz só.", [["s", "28/03", "23/04", "conflitos, trabalho e saúde"], ["s", "24/04", "21/05", "trabalho"]]],
    ["Maio", 5, "Trabalho · Saúde · Amizades", "No dia 22 abre a melhor janela de alianças do ano.", "de 22 de maio em diante, fechar acordos, pedir apoio […]; fazer antes do dia 22 os exames que você vem adiando.", [["s", "24/04", "21/05", "trabalho"], ["a", "22/05", "17/06", "amizades, dinheiro e trabalho"], ["t", "22/05", "17/06", "saúde"]]],
    ["Junho", 3, "Trabalho · Saúde · Amizades · Conflitos", "Até o dia 17, alianças e acordos.", "fechar o que for preciso até o dia 17; de 18 em diante, rever quem está perto de você […]; agenda menor.", [["a", "22/05", "17/06", "amizades, dinheiro e trabalho"], ["t", "22/05", "17/06", "saúde"], ["s", "18/06", "14/07", "trabalho, amizades e saúde"]]],
    ["Julho", 5, "Trabalho · Família · Saúde · Amizades", "Um acordo ou um dinheiro chega até você.", "aceitar o acordo que chegar; ritmo leve; família por perto.", [["s", "18/06", "14/07", "trabalho, amizades e saúde"], ["a", "01/07", "31/07", "dinheiro e amizades"], ["t", "15/07", "10/08", "família"]]],
    ["Agosto", 7, "Amor · Viagens", "Bom para descansar e para uma viagem que rende.", "anunciar, viajar, descansar. É o mês de recuperar terreno antes de setembro.", [["t", "15/07", "10/08", "família"], ["a", "11/08", "07/09", "trabalho, amor e viagens"]]],
    ["Setembro", 3, "Trabalho · Amizades · Conflitos", "Um aliado falha e outro socorre.", "pesar cada gesto feito por meio dos amigos; saber, antes do dia 8, quem é aliado de verdade.", [["a", "11/08", "07/09", "trabalho, amor e viagens"], ["s", "08/09", "04/10", "trabalho, amizades e conflitos"]]],
    ["Outubro", 3, "Trabalho · Saúde · Conflitos", "Responda pela Justiça, e não no grito.", "agenda menor; médico por perto; nenhuma resposta impulsiva ao adversário.", [["s", "08/09", "04/10", "trabalho, amizades e conflitos"], ["s", "05/10", "31/10", "trabalho, saúde e conflitos"]]],
    ["Novembro", 1, "Trabalho · Saúde · Amizades", "Agenda mínima e o apoio dos aliados por perto.", "reduzir a agenda ao essencial; deixar os aliados conduzirem o que puderem; nenhuma decisão grande antes do dia 29.", [["s", "01/11", "28/11", "saúde e trabalho"], ["a", "29/11", "25/12", "trabalho e amor"]]],
    ["Dezembro", 7, "Trabalho · Amor · Saúde", "O ano fecha a seu favor.", "aprovar e consolidar até o dia 25; o fim do ano com a família, e cuidado com o corpo de 26 em diante.", [["a", "29/11", "25/12", "trabalho e amor"], ["s", "26/12", "22/01/2028", "saúde e família"]]]
  ];
  /* o que cada carta mostra (texto alternativo) */
  var CENAS = ["uma mulher segura firme um guarda-chuva vermelho no temporal", "um casal dança no meio da rua, à noite", "um homem descalço atravessa um cabo entre dois prédios", "uma mulher de cabelo grisalho tranca a porta com uma chave dourada", "um aperto de mãos diante da janela aberta", "uma mulher cobre o copo com a mão, com a fogueira de São João atrás", "um homem sorri ao receber um envelope com lacre vermelho", "uma mulher sorri com o braço pra fora da janela do carro, com malas no teto, na estrada dos ipês", "do alto de um muro, um homem puxa uma mulher pelo pulso, ao lado de uma corda arrebentada", "uma mulher de braços cruzados atrás de uma balança que pesa uma carta e um megafone", "uma mulher descansa enquanto mãos amigas cuidam dela", "uma mulher chega em casa com a mala, no meio dos fogos"];
  var VERBO = { a: "Avançar", t: "Atenção", s: "Segurar" }, SEMANA = ["dom", "seg", "ter", "qua", "qui", "sex", "sáb"];
  var dias = function (i) { return new Date(Date.UTC(2027, i + 1, 0)).getUTCDate(); }, comeco = function (i) { return new Date(Date.UTC(2027, i, 1)).getUTCDay(); };

  /* "28/03" visto do mês i: 0 se ficou pra trás, um dia a mais que o mês se ainda vem */
  function dia(t, i) { var p = t.split("/"), m = +p[1] - 1; if (p[2] || m > i) return dias(i) + 1; return m < i ? 0 : +p[0]; }
  /* períodos do mês, com a via de cada um: quem divide os mesmos dias divide a altura (duas vias bastam) */
  function noMes(i) {
    var P = M[i][5].map(function (p) { return { t: p[0], a: Math.max(1, dia(p[1], i)), z: Math.min(dias(i), dia(p[2], i)) }; });
    P.forEach(function (p, x) {
      p.junto = P.filter(function (o, y) { return y !== x && o.a <= p.z && o.z >= p.a; }); var antes = p.junto.filter(function (o) { return P.indexOf(o) < x; });
      p.via = antes.length ? 1 - antes[antes.length - 1].via : 0;
    });
    return P;
  }
  /* a grade do mês i em HTML; limpa = true vem sem as marcas (o calendário em branco) */
  function grade(i, limpa) {
    var ini = comeco(i), n = dias(i), P = limpa ? [] : noMes(i), h = "", k = 0, linhas = Math.ceil((ini + n) / 7), cor = {}, vez = {};
    P.forEach(function (p) {
      for (var d = p.a; d <= p.z;) {
        var c = (d + ini - 1) % 7, l = Math.floor((d + ini - 1) / 7), e = Math.min(p.z, d + 6 - c);
        // dentro da semana, só divide a altura quem divide os mesmos dias: onde o outro período começa ou acaba, a faixa se parte
        p.junto.forEach(function (o) { if (o.a > d && o.a <= e) e = o.a - 1; if (o.z >= d && o.z < e) e = o.z; });
        var divide = p.junto.some(function (o) { return o.a <= e && o.z >= d; });
        for (var x = d; x <= e; x++) { cor[x] = (cor[x] || "") + p.t; if (p.t === "a") vez[x] = k; }
        h += '<i class="risco ' + p.t + '" style="--l:' + l + ";--c:" + c + ";--w:" + (e - d + 1) + ";--k:" + (k++) + (divide ? ";--h:.42;--y:" + (p.via ? .52 : .07) : "") + '"></i>'; d = e + 1;
      }
    });
    for (var d = 1; d <= n; d++) {
      var c1 = [(d + ini - 1) % 7 ? "" : "d", /a/.test(cor[d]) ? /s/.test(cor[d]) ? "duas" : "ouro" : ""].join(" ").trim(), c2 = (d === 1 && ini ? "grid-column:" + (ini + 1) + ";" : "") + (d in vez ? "--k:" + vez[d] : "");
      h += "<b" + (c1 ? ' class="' + c1 + '"' : "") + (c2 ? ' style="' + c2 + '"' : "") + "></b>";
    }
    return '<div class="grade" aria-hidden="true"><div class="sem">' + SEMANA.map(function (s) { return "<span>" + s + "</span>"; }).join("") + '</div><div class="dias" style="--r:' + linhas + '">' + h + "</div></div>";
  }
  var dois = function (n) { return (n < 10 ? "0" : "") + n; };

  return { $: $, $$: $$, REV: REV, CALMO: CALMO, VE: VE, TOQUE: TOQUE, depois: depois, cena: cena, ponto: ponto, aoVer: aoVer, remede: medeTudo, trilhos: trilhos, limita: limita, faixa: faixa, mix: mix, curva: curva,
    M: M, CENAS: CENAS, VERBO: VERBO, SEMANA: SEMANA, dias: dias, comeco: comeco, noMes: noMes, grade: grade, dois: dois };
})();

/* 01-abre */
try { (function (R) {
"use strict";
/* Tudo aqui é função de p (0..1): pular, voltar ou parar no meio dá sempre o quadro certo.
   A câmera entra numa das doze cartas em branco. Painel, cartas e lista ampliam em torno do mesmo ponto F,
   por isso a lista parece já escrita lá dentro. */
var $ = R.$, $$ = R.$$, faixa = R.faixa, mix = R.mix, limita = R.limita;

/* ---- marcador ----
   A linha do HTML é só o caminho da mão. Aqui ela vira tinta: ponta chanfrada (a largura muda com a direção), borda torta e falha seca na cauda.
   Devolve o desenho até um ponto qualquer do caminho, com a ponta de feltro na frente. */
function sorte(a) { return function () { a |= 0; a = a + 0x6D2B79F5 | 0; var t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
function onda(r, n) { var v = []; for (var i = 0; i < n + 2; i++) v.push(r() * 2 - 1); return function (t) { var x = t * n, k = Math.floor(x), f = x - k; f = f * f * (3 - 2 * f); return v[k] * (1 - f) + v[k + 1] * f; }; }
/* a linha (M, C e L) em pontos igualmente espaçados: a conta é feita aqui porque perguntar ao navegador, ponto a ponto, trava celular lento */
function passos(d) {
  var P = [], A = [0], Q = [], a, k, j = 0, n;
  d.replace(/([MCL])([^MCL]+)/g, function (_, tipo, v) {
    v = v.trim().split(/\s+/).map(Number); if (tipo === "M") { P.push(a = v); return; }
    for (var i = 1, z = tipo === "C" ? 20 : 4; i <= z; i++) { var t = i / z, u = 1 - t; P.push(tipo === "C" ? [0, 1].map(function (e) { return u * u * u * a[e] + 3 * u * u * t * v[e] + 3 * u * t * t * v[e + 2] + t * t * t * v[e + 4]; }) : [mix(a[0], v[0], t), mix(a[1], v[1], t)]); }
    a = P[P.length - 1];
  });
  for (k = 1; k < P.length; k++) A.push(A[k - 1] + Math.hypot(P[k][0] - P[k - 1][0], P[k][1] - P[k - 1][1]));
  n = Math.max(7, Math.round(A[A.length - 1] / 6));
  for (k = 0; k <= n; k++) { var s = A[A.length - 1] * k / n; while (j < P.length - 2 && A[j + 1] < s) j++; var f = (s - A[j]) / (A[j + 1] - A[j] || 1); Q.push([mix(P[j][0], P[j + 1][0], f), mix(P[j][1], P[j + 1][1], f)]); }
  return Q;
}
function tinta(d, larg, grao, secas) {
  var P = passos(d), n = P.length - 1, r = sorte(grao), grossa = onda(r, 4), be = onda(r, n), bd = onda(r, n), N = [], S = [], pontas = [[], []], i;
  for (i = 0; i <= n; i++) {
    var a = P[Math.max(0, i - 1)], b = P[Math.min(n, i + 1)], x = b[0] - a[0], y = b[1] - a[1], m = Math.hypot(x, y) || 1, t = i / n; x /= m; y /= m;
    var h = larg / 2 * (.8 + .32 * Math.abs(Math.sin(Math.atan2(y, x) + .7))) * (1 + .1 * grossa(t)) * (secas && t > .86 ? 1 - (t - .86) * 1.9 : 1);
    N.push([P[i][0], P[i][1], x, y, h, 1 + .06 * be(t), 1 + .06 * bd(t)]);            // centro, direção, meia largura, borda de cá e de lá
  }
  for (i = 0; i < 8; i++) pontas[i >> 2].push(1 + .13 * (r() * 2 - 1));
  while (secas--) { var de = .5 + r() * .3; S.push({ fora: r() * 1.5 - .75, de: Math.round(de * n), ate: Math.min(n, (de + .14 + r() * .3) * n), larg: .5 + r() * 1.2 }); }
  function no(u) { var i = Math.min(n - 1, Math.floor(u)), f = u - i; return N[i].map(function (v, k) { return v + (N[i + 1][k] - v) * f; }); }
  function lado(c, k) { return [c[0] + c[3] * c[4] * k, c[1] - c[2] * c[4] * k]; }
  function ponta(c, s) { return pontas[s > 0 ? 1 : 0].map(function (g, k) { var a = Math.PI * (k + 1) / 5, co = Math.cos(a) * s * c[4] * g, se = Math.sin(a) * .85 * s * c[4] * g; return [c[0] + c[3] * co + c[2] * se, c[1] - c[2] * co + c[3] * se]; }); }
  function xy(v) { return v[0].toFixed(1) + " " + v[1].toFixed(1); }
  return { secas: S, ate: function (k) {
    var u = k * n, m = Math.floor(u), c = no(u), V = [], i; for (i = 0; i <= m; i++) V.push(lado(N[i], N[i][5]));
    V.push(lado(c, c[5])); V = V.concat(ponta(c, 1)); V.push(lado(c, -c[6])); for (i = m; i >= 0; i--) V.push(lado(N[i], -N[i][6])); V = V.concat(ponta(N[0], -1));
    var meio = function (a, b) { return xy([(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]); }, z = V.length;
    return ["M" + meio(V[z - 1], V[0]) + V.map(function (v, j) { return "Q" + xy(v) + " " + meio(v, V[(j + 1) % z]); }).join("") + "Z"].concat(S.map(function (s) {
      var f = Math.min(s.ate, u), d = "", i; for (i = s.de; i <= f; i++) d += (d ? "L" : "M") + xy(lado(N[i], s.fora)); return d;
    }));
  } };
}
/* oito interrogações, cada uma em três gestos: a volta, a segunda passada e o ponto */
var LARG = [28, 21, 25], GESTO = [[0, .52], [.4, .86], [.88, 1]], marcas = [];
function engrossa() {
  $$(".v1-data svg").forEach(function (svg, i) {
    var T = $$("path", svg).map(function (l, j) { return tinta(l.getAttribute("d"), LARG[j], i * 9 + j * 3 + 4, j < 2 ? 5 - j : 0); });
    svg.innerHTML = T.map(function (t) { return "<g><path class=\"tinta\"/>" + t.secas.map(function (s) { return '<path class="seca" stroke-width="' + s.larg.toFixed(1) + '"/>'; }).join("") + "</g>"; }).join("");
    marcas.push($$("g", svg).map(function (g, j) { return { t: T[j], el: $$("path", g), d: [], k: -1 }; }));
  });
}
function risca(m, q) {
  m.forEach(function (o, j) {
    var k = faixa(q, GESTO[j][0], GESTO[j][1]); if (k === o.k) return; o.k = k;
    var d = k ? o.t.ate(k) : []; o.el.forEach(function (el, i) { var n = d[i] || ""; if (n !== o.d[i]) el.setAttribute("d", o.d[i] = n); });
  });
}
if (R.CALMO) { R.depois(function () { engrossa(); marcas.forEach(function (m) { risca(m, 1); }); }); return; }

R.depois(function () {
  engrossa();
  var sec = $(".v1"), trilho = $(".trilho", sec), palco = $(".palco", sec), abre = $(".abre", sec), lista = $(".v1-lista", sec), item = $("li", lista), doze = $(".v1-doze", sec), casas = $("path", doze), mes = $("g", doze), semana = $("path", mes), dias = $("path + path", mes);
  var parede = $(".v1-parede", sec), titulo = $("h1", abre), quadro = $(".quadro", abre), caixa = $(".folha-abre", abre), moldura = $(".moldura", abre), promessa = $(".promessa", abre), pedido = $(".pedido", abre), maio = $(".maio", abre), avisos = $(".linha-maio", abre);
  var marcado = $(".v1-marca mark", abre), vazado = $(".v1-marca .vazio", abre), grifos = $$("mark", promessa), riscos = $$(".risco", maio), ouro = $$(".ouro", maio);

  /* a frase do fim, palavra por palavra */
  var palavras = [];
  (function parte(no) {
    Array.prototype.slice.call(no.childNodes).forEach(function (n) {
      if (n.nodeType === 1) return parte(n);
      var f = document.createDocumentFragment();
      n.nodeValue.split(/(\s+)/).forEach(function (t) { if (!t.trim()) return f.append(t); var s = document.createElement("span"); s.textContent = t; f.append(s); palavras.push(s); });
      no.replaceChild(f, n);
    });
  })($(".v1-fala", lista));

  var largo, folha, muro, S, F, D, tela, papel, W, cx = {};
  function pos(el) { var x = 0, y = 0, e = el; while (e && e !== palco) { x += e.offsetLeft; y += e.offsetTop; e = e.offsetParent; } return { x: x, y: y, w: el.offsetWidth, h: el.offsetHeight }; }

  function mede() {
    var alto = abre.offsetHeight; sec.style.setProperty("--alto", alto + "px"); this.cima = parseFloat(getComputedStyle(palco).top) || 0;
    largo = getComputedStyle(caixa).display === "contents"; folha = largo ? quadro : caixa; (largo ? caixa : quadro).style.transform = "";
    lista.style.setProperty("--linha", item.offsetHeight + "px");
    W = palco.offsetWidth; var f = pos(folha), l = pos(lista), q = pos(moldura), H = palco.offsetHeight, jan = H - l.y, u = q.w / 1920;
    /* as doze casas, em cima das cartas da capa, e a casa em que a câmera entra */
    var d = "", col = largo ? 4 : 2, c0 = [q.x + (51 + 308 * col + 138.5) * u, q.y + (561 + 210) * u], c1 = [W / 2, l.y + jan / 2];
    for (var k = 0; k < 12; k++) d += "M" + (q.x + (51 + 308 * (k % 6)) * u).toFixed(1) + " " + (q.y + (98 + 463 * (k > 5)) * u).toFixed(1) + "h" + (277 * u).toFixed(1) + "v" + (420 * u).toFixed(1) + "h" + (-277 * u).toFixed(1) + "z";
    casas.setAttribute("d", d);
    /* embaixo delas, o mês sem nada escrito: a faixa da semana e as linhas dos dias. No computador ele cai em cima do maio, que vai sumindo */
    var a = largo ? pos($(".sem", maio)) : { x: q.x + 51 * u, y: q.y + 981 * u + 15, w: 1817 * u, h: 20 }, b = largo ? pos($(".dias", maio)) : { y: a.y + a.h, h: f.y + f.h - 15 - a.y - a.h }, n = largo ? 6 : 5, g = "";
    semana.setAttribute("d", "M" + a.x + " " + a.y + "h" + a.w + "v" + a.h + "h" + -a.w + "z");
    for (k = 0; k < 8; k++) g += "M" + (a.x + a.w * k / 7).toFixed(1) + " " + b.y + "v" + b.h; for (k = 1; k <= n; k++) g += "M" + a.x + " " + (b.y + b.h * k / n).toFixed(1) + "h" + a.w;
    dias.setAttribute("d", g);
    S = Math.max((W + 24) / (277 * u), (jan + 24) / (420 * u));
    F = [0, 1].map(function (i) { return (c1[i] - S * c0[i]) / (1 - S); }); D = [c1[0] - c0[0], c1[1] - c0[1]]; tela = [0, l.y, W, H]; papel = [f.x + 11, f.y + 11, f.x + f.w - 11, f.y + f.h - 11];   // a moldura de ouro fica fora da conta
    muro = [parede, titulo].concat(largo ? [promessa, pedido] : []);
    [folha, lista].concat(muro).forEach(function (el) { var q = pos(el); el.style.transformOrigin = (F[0] - q.x).toFixed(1) + "px " + (F[1] - q.y).toFixed(1) + "px"; });
    casas.style.transformOrigin = mes.style.transformOrigin = F[0].toFixed(1) + "px " + F[1].toFixed(1) + "px";
    folha.style.transform = ""; var zero = palco.getBoundingClientRect().left, exata = function (el) { var r = el.getBoundingClientRect(); return { x: r.left - zero, w: r.width }; };
    cx = { moldura: exata(moldura), promessa: exata(promessa), pedido: exata(pedido), avisos: exata(avisos), marca: pos(marcado), grifos: grifos.map(pos), riscos: riscos.map(pos), ouro: ouro.map(function (b) { var q = pos(b); return q.x + q.w / 2; }) };
    if (!largo) { promessa.style.transform = pedido.style.transform = ""; } else promessa.style.clipPath = pedido.style.clipPath = "";
  }

  /* a folha, ampliada s vezes, girada g em torno de F e empurrada z, já esconde a parede inteira? */
  function cobre(s, g, z) {
    var c = Math.cos(g), n = Math.sin(g);
    return [[0, 1], [2, 1], [0, 3], [2, 3]].every(function (k) { var x = tela[k[0]] - F[0] - z[0], y = tela[k[1]] - F[1] - z[1], u = F[0] + (x * c + y * n) / s, v = F[1] + (y * c - x * n) / s; return u > papel[0] && u < papel[2] && v > papel[1] && v < papel[3]; });
  }

  /* apagar a folha também cala o que estava tocando nela. Se a pessoa só escorregou o dedo e voltou, continua de onde parou */
  var gira = $("video[data-loop]", moldura), girava, calou;
  function cala(a, fundo) {
    var v = $(".vsl-aberta", moldura), mudo = a === 1;
    if (v && a > .5 && !v.paused) { v.pause(); calou = true; }
    if (fundo) calou = false; else if (v && calou && a < .2) { calou = false; toca(v); }
    if (gira && mudo && !gira.paused) { gira.pause(); girava = true; } else if (girava && !mudo) { girava = false; if (!gira.dataset.parado) toca(gira); }
  }
  function toca(v) { var q = v.play(); if (q && q.catch) q.catch(function () {}); }

  /* quanto do bloco ainda está à esquerda da borda que apaga. O corte cai sempre num ponto inteiro da tela: borda no meio do ponto obriga a placa a misturar cor, e a primeira mistura trava */
  function resta(q, x) { return limita((x - q.x) / q.w); }
  function corta(el, q, x) { var d = q.x + q.w - x; el.style.clipPath = d > 0 ? "inset(-9px " + Math.min(d, q.w + 9).toFixed(3) + "px -9px -9px)" : ""; }

  /* 1. uma borda atravessa a folha da direita pra esquerda: atrás dela, tudo volta a ficar em branco. No celular ela espera uns 60 pontos de rolagem: em tela baixa, é o que dá pra ler a linha da garantia */
  function apaga(p, a, x) {
    if (p > 0) sec.classList.add("v1-solta");
    corta(moldura, cx.moldura, x);
    if (largo) {
      corta(avisos, cx.avisos, x);
      riscos.forEach(function (r, i) { r.style.transform = "scaleX(" + resta(cx.riscos[i], x).toFixed(3) + ")"; });
      ouro.forEach(function (b, i) { var c = x < cx.ouro[i] ? "var(--papel)" : ""; if (b.c !== c) b.style.color = b.c = c; });      // sem o ouro atrás, o número volta a ser claro
      grifos.forEach(function (g, i) { var r = resta(cx.grifos[i], x); g.style.setProperty("--x", r.toFixed(3)); g.style.color = r < .5 ? "inherit" : ""; });
    } else { corta(promessa, cx.promessa, x); corta(pedido, cx.pedido, x); }
    var m = 1 - limita((x - cx.marca.x + cx.marca.w * .05) / (cx.marca.w * 1.1)); m = m * 110 - 5;
    marcado.style.clipPath = m > -5 ? "inset(-.2em " + m.toFixed(1) + "% -.2em -.3em)" : ""; vazado.style.clipPath = "inset(-.2em -.2em -.2em " + (100 - m).toFixed(1) + "%)";
    sec.classList.toggle("v1-apagada", a === 1); cala(a, p > .2);
  }

  function desenha(p, v, t0, ensaio) {
    var a = largo ? faixa(p, .02, .17) : faixa(p, .07, .21), x = Math.round(mix(W + 8, -8, a) * devicePixelRatio) / devicePixelRatio, i;
    if (!ensaio) apaga(p, a, x);

    /* 2. a câmera primeiro procura a casa, depois entra nela; a folha balança no prego e chega reta */
    var t = faixa(p, largo ? .18 : .21, .54), e = t * t * (3 - 2 * t), s = Math.pow(S, e), g = Math.sin(Math.PI * Math.pow(e, .8)) * (largo ? -2.6 : -4.2), k = 1 - Math.pow(1 - e, 1.8) - (s - 1) / (S - 1), z = [D[0] * k, D[1] * k];
    var anda = "translate(" + z[0].toFixed(1) + "px," + z[1].toFixed(1) + "px) scale(", giro = ") rotate(" + g.toFixed(3) + "deg)", cheia = cobre(s, g * Math.PI / 180, z);
    var some = faixa(s, 1.05, 1.9), w = "scale(" + Math.pow(s, .1).toFixed(4) + ")";
    if (!ensaio) {
      sec.classList.toggle("v1-cheia", cheia); maio.style.opacity = (1 - some).toFixed(3);
      if (!cheia) { folha.style.transform = anda + s.toFixed(4) + giro; muro.forEach(function (el) { el.style.transform = w; }); }
      else if (largo) pedido.style.transform = "translateY(-400vh)";   // sai da tela, e o botão da barra entra
    }
    doze.style.visibility = a > 0 ? "visible" : "hidden"; doze.style.clipPath = a < 1 ? "inset(0 0 0 " + Math.max(0, x).toFixed(3) + "px)" : "";
    mes.style.opacity = largo ? some.toFixed(3) : 1;
    casas.style.transform = mes.style.transform = anda + s.toFixed(4) + giro; casas.style.strokeWidth = ((largo ? 2.4 : 1.8) * Math.pow(s, .5)).toFixed(2);
    lista.style.transform = e < 1 ? anda + (s / S).toFixed(4) + giro : "none"; lista.style.opacity = faixa(s / S, Math.max(.11, 1.15 / S), .26).toFixed(3);   // em tela baixa S é menor: sem isto a lista já aparecia, fraquinha, em cima da capa parada

    /* 3. o marcador, casa por casa */
    for (i = 0; i < marcas.length; i++) risca(marcas[i], faixa(p, .56 + i * .03, .56 + (i + 1.15) * .03));

    /* 4. a frase acende */
    var n = palavras.length, f = faixa(p, .81, .97) * (n + 2);
    palavras.forEach(function (s, i) { s.style.opacity = (.15 + .85 * faixa(f, i, i + 2)).toFixed(2); });
  }
  var cena = R.cena(trilho, desenha, { mede: mede });

  /* ensaio: na primeira vez que desenha cada tipo de traço, a placa de vídeo trava até um quarto de segundo pra aprender. Aqui ela aprende com a página parada no alto,
     num papel a 0,4% de opacidade, que ninguém vê; quem rola depois já pega a cena solta */
  var ensaios = [.24, .35, .515, .67, 1];
  setTimeout(function ensaia() {
    var p = cena.p > 0 ? 0 : ensaios.shift(), l = lista.style; desenha(p || cena.p, 0, 0, !!p);
    if (!p) { l.willChange = l.clipPath = doze.style.opacity = ""; return; }
    l.willChange = "transform"; l.clipPath = "inset(0 33.3% 0 0)"; l.opacity = doze.style.opacity = .004;
    (largo ? [moldura, avisos] : [moldura, promessa, pedido]).forEach(function (el) { el.style.clipPath = "inset(-9px " + p * .4 / devicePixelRatio + "px -9px -9px)"; });   // menos de meio ponto da tela
    requestAnimationFrame(function () { requestAnimationFrame(ensaia); });
  }, 1100);

  if (document.fonts && document.fonts.status !== "loaded") document.fonts.ready.then(R.remede);   // a letra chegou depois: mede de novo

  /* #lista leva ao papel já cheio; quem volta com o teclado pra um botão da abertura vê a abertura */
  function vai(p) { scrollTo({ top: R.ponto(cena, p), behavior: "instant" }); }
  function ancora() { if (location.hash === "#lista") vai(.55); }
  addEventListener("hashchange", ancora); ancora();
  abre.addEventListener("focusin", function (e) { try { if (cena.p > .01 && e.target.matches(":focus-visible")) vai(0); } catch (x) {} });
});
})(R27); } catch (e) { console.error("01-abre", e); }

/* 03-virada */
try { (function (R) {
"use strict";
/* A virada: segurar até o dia 21, avançar do 22 em diante; ela puxa o céu embora e o ano se parte em doze cartas. */
var $ = R.$, $$ = R.$$, faixa = R.faixa, limita = R.limita, mix = R.mix, curva = R.curva, sec = $("#virada"); if (!sec) return;

/* tocar numa carta abre o calendário naquele mês; sem a parte 04, o link leva ao #exemplo */
sec.addEventListener("click", function (e) {
  var a = e.target.closest("a[data-mes]"); if (!a || !R.abreMes || e.ctrlKey || e.metaKey || e.shiftKey) return;
  e.preventDefault(); R.abreMes(+a.getAttribute("data-mes"));
});
if (R.CALMO) return;

R.depois(function () {
  var palco = $(".v3-palco", sec), cena = $(".v3-cena", sec), ano = $(".v3-ano", sec), foto = $("img", ano), grade = $(".v3-grade", sec), li = $$("li", grade), cartas = $$(".v3-vira", grade), titulo = $(".v3-titulo", sec);
  var letras = $$(".v3-letra", sec), falas = $$(".v3-fala", sec), fontes = $$(".v3-fonte", sec), estica = $(".v3-s .v3-estica", sec), dela = $(".v3-s .v3-figura", sec), tranco = $(".v3-s .v3-tranco", sec), solta = $(".v3-solta", sec);
  var ceu = $(".v3-a .v3-campo", sec), raia = $(".v3-raia", sec), halo = $(".v3-halo", sec), clarao = $(".v3-clarao", sec), ela = $(".v3-a .v3-figura", sec), corre = $(".v3-a .v3-tranco", sec), pano = $(".v3-pano", sec);
  var folhas = $$(".v3-s .v3-folha", sec).reverse().map(function (f) { return { el: f, foi: false }; });   // 18, 19, 20, 21
  var cabe = matchMedia("(min-height:480px)");   // celular deitado fica com o layout parado

  /* os pontos da cena, numa régua de 1,72; o comprimento de verdade do pino está no CSS */
  var PINO = 1.72, D = [.10, .20, .30, .44].map(em), CORRE = [.70, 1.08].map(em), PARTE = [1.12, 1.34].map(em), DOZE = em(1.36), PRONTA = em(1.47);
  function em(x) { return x / PINO; }

  /* ---- medidas: só quando o palco muda de tamanho ---- */
  var g = null, W = 0, H = 0;
  function mede(v) {
    if (!cabe.matches) return limpa(); W = v.largo; H = v.alto; var pc = innerWidth >= 1000, pe = pc ? 0 : parseFloat(getComputedStyle(document.documentElement).scrollPaddingBottom) || 66;   // a altura da barra fixa de baixo
    letras.forEach(function (l) {
      var t = $(".v3-tipo", l), z = (W + 4) / (t.offsetWidth / parseFloat(getComputedStyle(t).fontSize) - .04);
      l.parentNode.style.setProperty("--z", z.toFixed(2) + "px"); l.parentNode.style.setProperty("--k", (l.offsetHeight / (z * .75)).toFixed(4));   // .75: a caixa alta
    });
    var deitado = matchMedia("(orientation:landscape)").matches, c = deitado ? 6 : 3, r = 12 / c, w = Math.max(W, H * c / r / 1.5), pw = w / c, ph = pw * 1.5;
    // no meio: os doze pedaços com o vão aberto. no fim: 6 x 2 deitado, 4 x 3 em pé, na largura do título
    var vm = Math.max(8, pw * .05), sm = Math.min((w - (c - 1) * vm) / w, (ph * r - (r - 1) * vm) / (ph * r)), xm = (W - w * sm - (c - 1) * vm) / 2, ym = (H - ph * r * sm - (r - 1) * vm) / 2;
    ["top", "left", "right", "--l"].forEach(function (x) { titulo.style.removeProperty(x); });
    var cf = deitado ? 6 : 4, rf = 12 / cf, l = titulo.offsetWidth, vao = pc ? 16 : Math.max(5, W * .018), cima = titulo.offsetTop, folga = Math.max(8, H * .018), baixo = H - (pc ? Math.max(20, H * .03) : pe + 8), th, cw, larg, n = 0;
    // em tela baixa as cartas encolhem; o título encolhe junto, pra os dois terem a mesma largura
    for (;;) {
      th = titulo.offsetHeight; cw = Math.min((l - (cf - 1) * vao) / cf, (baixo - cima - th - folga - (rf - 1) * vao) / rf / 1.5); larg = cf * cw + (cf - 1) * vao;
      if (deitado || larg > l - 3 || ++n > 4) break;
      l -= (l - larg) * .84; titulo.style.setProperty("--l", l.toFixed(1) + "px"); titulo.style.left = titulo.style.right = ((W - l) / 2).toFixed(1) + "px";
    }
    // a altura que sobra se divide entre o alto, o meio e o pé
    var alto = rf * cw * 1.5 + (rf - 1) * vao, xf = (W - larg) / 2, sobra = Math.max(0, baixo - cima - th - folga - alto), yf = cima + th + folga + sobra * .6;
    titulo.style.top = (cima + sobra * .24).toFixed(1) + "px"; grade.style.setProperty("--pw", pw.toFixed(3) + "px");
    g = { topo: letras[0].offsetTop, alt: letras[0].offsetHeight, altA: letras[1].offsetHeight, fixo: pe, sm: sm, de: [], meio: [] };
    li.forEach(function (e, i) {
      var cx = i % c, cy = Math.floor(i / c), mx = xm + cx * (pw * sm + vm), my = ym + cy * (ph * sm + vm), fx = xf + i % cf * (cw + vao), fy = yf + Math.floor(i / cf) * (cw * 1.5 + vao);
      g.de.push([(W - w) / 2 + cx * pw, (H - ph * r) / 2 + cy * ph]); g.meio.push([mx, my]);
      e.firstElementChild.style.setProperty("--vai", "translate(" + ((fx - mx) / sm).toFixed(2) + "px," + ((fy - my) / sm).toFixed(2) + "px) scale(" + (cw / pw / sm).toFixed(4) + ")");
      $(".v3-peca", e).style.backgroundPosition = cx / (c - 1) * 100 + "% " + cy / (r - 1) * 100 + "%";
    });
    aberto = -1; if (golpe) { ensaia(); golpe.forEach(function (a) { toca(a, virou, 1, true); }); }
  }
  function usaFoto() { if (foto.currentSrc) grade.style.setProperty("--ano", 'url("' + foto.currentSrc + '")'); }
  foto.addEventListener("load", usaFoto); if (foto.complete) usaFoto();

  /* leva uma animação até o fim, ou de volta ao começo, de onde ela estiver. A volta é feita à mão, quadro a quadro:
     com a animação tocando ao contrário, o Chrome pintava a palavra errada por um instante quando a pessoa subia a página */
  function toca(a, vai, volta, ja) {
    var t = a.currentTime || 0, fim = a.effect.getComputedTiming().endTime, t0 = 0; cancelAnimationFrame(a.anda || 0);
    if (ja || (vai ? t >= fim : t <= 0)) { a.pause(); a.currentTime = vai ? fim : 0; return; }
    if (vai) { a.play(); return; }
    a.pause(); a.anda = requestAnimationFrame(function anda(n) {
      if (a.playState === "idle") return; t0 = t0 || n; var x = Math.max(0, t - (n - t0) * volta); a.currentTime = x;
      if (x > 0) a.anda = requestAnimationFrame(anda); else if (a.onfinish) a.onfinish();
    });
  }

  /* ---- o golpe do dia 22: a linha de cor sobe; em cima dela SEGURAR é espremida, embaixo dela AVANÇAR abre ---- */
  var golpe = null, virou = false, TEMPO = 740;
  function ensaia() {
    if (golpe) golpe.forEach(function (a) { a.cancel(); });
    var topo = g.topo, base = topo + g.altA, vao = Math.max(5, H * .008), N = 32, cheia = 0;
    function linha(t) { if (!t) return H; t = 1 - Math.pow(1 - Math.min(1, t / .64), 1.6); return (H - g.fixo) * (1 - t * t * (3 - 2 * t)); }
    function abre(t) { return limita((base - linha(t) - vao) / g.altA); }
    function filme(f) { for (var q = [], i = 0; i <= N; i++) q.push({ transform: f(i / N) }); return q; }
    while (cheia < 1 && abre(cheia) < 1) cheia += .01;
    golpe = [
      [ceu, filme(function (t) { return "translateY(" + linha(t).toFixed(1) + "px)"; })],
      [letras[0], filme(function (t) { return "scaleY(" + limita((linha(t) - vao - topo) / g.alt).toFixed(4) + ")"; })],
      [letras[1], filme(function (t) { return "scaleY(" + (abre(t) + (t > cheia ? 4 / g.altA * Math.sin(Math.PI * Math.pow((t - cheia) / (1 - cheia), .7)) : 0)).toFixed(4) + ")"; })],
      [raia, [{ opacity: 0 }, { opacity: 1, offset: .06 }, { opacity: 1, offset: .6 }, { opacity: 0, offset: .86 }, { opacity: 0 }]],
      [halo, [{ opacity: 0 }, { opacity: 0, offset: .3 }, { opacity: 1, offset: .62 }, { opacity: 1 }]],
      [dela, [{ opacity: 1 }, { opacity: 1, offset: .09 }, { opacity: .001, offset: .09 }, { opacity: .001 }]],
      [ela, [{ opacity: .001, transform: "translate(-31%,3%) rotate(-9deg)" }, { opacity: .001, transform: "translate(-31%,3%) rotate(-9deg)", offset: .09 }, { opacity: 1, transform: "translate(-31%,3%) rotate(-9deg)", offset: .09, easing: "cubic-bezier(.17,1.25,.34,1)" }, { opacity: 1, transform: "none" }]],
      [solta, [{ opacity: 0, transform: "none" }, { opacity: 0, transform: "none", offset: .09 }, { opacity: 1, transform: "none", offset: .09, easing: "cubic-bezier(.45,0,.9,.6)" }, { opacity: 1, transform: "translate(110%,-900%) rotate(-7deg)", offset: .62 }, { opacity: 0, transform: "translate(110%,-900%) rotate(-7deg)" }]],
      [falas[0], [{ opacity: 1 }, { opacity: 0, offset: .1 }, { opacity: 0 }]],
      [fontes[0], [{ opacity: 1 }, { opacity: 1, offset: .56 }, { opacity: 0, offset: .6 }, { opacity: 0 }]],   // a mesma linha: clara na tempestade, escura no céu de ouro
      [fontes[1], [{ opacity: 0 }, { opacity: 0, offset: .56 }, { opacity: 1, offset: .6 }, { opacity: 1 }]],
      [falas[1], [{ opacity: 0, transform: "translateY(18px)" }, { opacity: 0, transform: "translateY(18px)", offset: .15, easing: "cubic-bezier(.2,.9,.25,1)" }, { opacity: 1, transform: "none", offset: .6 }, { opacity: 1, transform: "none" }]]
    ].map(function (x) { var a = x[0].animate(x[1], { duration: TEMPO, fill: "both" }); a.pause(); a.currentTime = 0; return a; });
    golpe[0].onfinish = function () { if (!virou) { golpe.forEach(function (a) { a.cancel(); }); golpe = null; } };
  }
  function vira(sim) {
    if (sim === virou) return; virou = sim; if (!golpe) ensaia();
    // antes de soltar a corda ela ainda se joga pra trás
    if (sim) { var x = tranco.style.transform; tranco.animate([{ transform: x || "none" }, { transform: x + " translateX(-3%) rotate(-3deg)" }], { duration: 90, easing: "ease-out" }); }
    golpe.forEach(function (a) { toca(a, sim, 1.5); });
  }

  /* ---- a folhinha: cada dia arrancado voa, a corda puxa, a letra treme e a brasa acende nas nuvens ---- */
  var dia = 0;
  function arranca(n) {
    if (n === dia) return; var frente = n > dia, vx = W * 1.08, vy = -H * .62; dia = n;
    folhas.forEach(function (f, i) {
      var quer = n > i; if (quer === f.foi) return; f.foi = quer;
      if (!f.a) {
        f.el.style.zIndex = 9 - i;
        f.a = f.el.animate([{ transform: "perspective(600px) rotateX(0deg)" }, { transform: "perspective(600px) translateY(-5%) rotateX(30deg)", offset: .1 }, { transform: "perspective(600px) translate(" + vx * .42 + "px," + vy * .5 + "px) rotateX(20deg) rotate(" + (14 + i * 4) + "deg)", offset: .55 }, { transform: "perspective(600px) translate(" + vx + "px," + vy + "px) rotateX(-20deg) rotate(" + (52 + i * 9) + "deg)" }], { duration: 640, easing: "cubic-bezier(.22,.12,.5,1)", fill: "both" });
      }
      toca(f.a, quer, 1.7, frente ? i < n - 2 : i > n + 1);
    });
    tranco.style.transform = "translateX(" + (Math.min(n, 3) * Math.max(13, W * (innerWidth >= 1000 ? .037 : .026))).toFixed(1) + "px)";
    if (frente && n < 4) estica.animate([{ transform: "none" }, { transform: "translate(-6px,2px)" }, { transform: "translate(5px,-2px)" }, { transform: "translate(-3px,1px)" }, { transform: "none" }], { duration: 280 });
    if (frente && n < 4) clarao.animate([{ opacity: 0 }, { opacity: 1, offset: .1 }, { opacity: .3, offset: .26 }, { opacity: .75, offset: .4 }, { opacity: 0 }], { duration: 560 });   // a tempestade acende
    vira(n > 3);
  }

  /* ---- a cena ---- */
  var ve = {}, aberto = -1;
  function liga(nome, sim) { if (ve[nome] !== sim) { ve[nome] = sim; palco.classList.toggle("v3-" + nome, sim); } }
  function some(e, sim) { var q = sim ? "hidden" : ""; if (e.style.visibility !== q) e.style.visibility = q; }
  function pinta(p, v) {
    if (!cabe.matches || !g) return;
    // chegando: a palavra nasce achatada no alto e estica com o dedo, sempre inteira na parte que já aparece
    var s = Math.max(.05, Math.min(1, (v.entra * H - g.topo - g.fixo - 8) / g.alt)); estica.style.transform = s < 1 ? "scaleY(" + s.toFixed(4) + ")" : "";
    // entre um dia e outro ela se joga pra trás; no arranque do próximo, a corda ganha
    var n = D.filter(function (x) { return p >= x; }).length, u = n < 4 ? faixa(p, n ? D[n - 1] : 0, D[n]) : 0;
    dela.style.transform = u ? "translateX(" + (-u * W * .028).toFixed(1) + "px) rotate(" + (-u * 1.5).toFixed(2) + "deg)" : "";
    arranca(n);
    // ela corre e puxa o céu embora; quanto mais rápido, mais a beira dele fica pra trás
    var t = faixa(p, CORRE[0], CORRE[1]), x = t ? Math.pow(t, 1.35) * W * 1.3 : 0, passo = Math.sin(t * Math.PI * 2.6);
    cena.style.transform = x ? "translate3d(" + x.toFixed(1) + "px,0,0)" : ""; some(cena, t >= 1); pano.style.opacity = t ? Math.min(1, t * 7).toFixed(2) : ""; pano.style.transform = t ? "scaleX(" + mix(.62, 1.12, t).toFixed(3) + ")" : "";
    corre.style.transform = t ? "translateY(" + (-passo * H * .014).toFixed(1) + "px) rotate(" + (passo * -2.2).toFixed(2) + "deg)" : "";
    // o ano respira, racha em doze e, num golpe, cada pedaço voa pro lugar virando carta
    var k = curva.sai(faixa(p, PARTE[0], PARTE[1])); ano.style.transform = "scale(" + mix(1.08, 1, curva.sai(t)).toFixed(4) + ")"; some(ano, k > .02);
    // as cartas são preparadas uma por vez, ainda atrás do céu, pra nada pesar quando o ano aparece
    cartas.forEach(function (e, i) { var q = p > .3 + i * .0085 ? "visible" : ""; if (e.style.visibility !== q) e.style.visibility = q; });
    if (k !== aberto) { aberto = k; li.forEach(function (e, i) { var a = g.de[i], b = g.meio[i]; e.style.transform = "translate3d(" + mix(a[0], b[0], k).toFixed(2) + "px," + mix(a[1], b[1], k).toFixed(2) + "px,0) scale(" + mix(1, g.sm, k).toFixed(4) + ")"; }); }
    liga("viradas", p >= DOZE); liga("pronta", p >= PRONTA);
  }
  /* o celular deitou no meio da cena: tudo volta pro layout parado */
  function limpa() {
    if (!g) return; g = null; dia = 0; virou = false; ["viradas", "pronta"].forEach(function (x) { liga(x, false); });
    if (golpe) golpe.forEach(function (a) { a.cancel(); }); golpe = null; folhas.forEach(function (f) { if (f.a) f.a.cancel(); f.a = null; f.foi = false; });
    [cena, pano, estica, dela, tranco, corre, ano, titulo].concat(li, cartas).forEach(function (e) { ["transform", "visibility", "opacity", "top", "left", "right", "--l"].forEach(function (x) { e.style.removeProperty(x); }); });
    letras.forEach(function (l) { ["--z", "--k"].forEach(function (x) { l.parentNode.style.removeProperty(x); }); }); grade.style.removeProperty("--pw");
  }
  var trilho = R.cena($(".trilho", sec), pinta, { palco: palco, mede: mede });

  /* pelo teclado, a carta em foco precisa estar à vista */
  grade.addEventListener("focusin", function () { if (cabe.matches && !ve.pronta) scrollTo({ top: R.ponto(trilho, .95), behavior: "auto" }); });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(R.remede);
});
})(R27); } catch (e) { console.error("03-virada", e); }

/* 04-calendario */
try { (function (R) {
"use strict";
var $ = R.$, $$ = R.$$, REV = R.REV, CALMO = R.CALMO, VE = R.VE, depois = R.depois;
var M = R.M, CENA = R.CENAS, VERBO = R.VERBO, dias = R.dias, noMes = R.noMes;
/* a grade do mês, com "atenção" em linha: quando divide os dias com outro período, vira um fio de ouro no pé da casa, e o outro fica com a placa, atrás do número */
function grade(i) {
  var h = R.grade(i), re = /<i class="risco (\w)" style="--l:(\d+);--c:(\d+);--w:(\d+);--k:(\d+)(;--h[^"]*)?"><\/i>/g, t = [], m;
  while (m = re.exec(h)) if (m[1] === "t" && m[6]) t.push([+m[2], +m[3], +m[3] + +m[4]]);
  return h.replace(re, function (s, c, l, a, w, k, y) {
    if (!y) return s; if (c === "t") return s.replace(y, ";--h:.12;--y:.83");
    a = +a; var z = a + +w, o = t.filter(function (o) { return o[0] === +l && o[1] < z && o[2] > a; })[0]; if (!o) return s;
    var x = Math.max(a, o[1]), f = Math.min(z, o[2]);   // só os dias que dividem com "Atenção" mudam de altura; o resto da semana fica como estava
    function peca(de, ate, v) { return ate > de ? '<i class="risco ' + c + '" style="--l:' + l + ";--c:" + de + ";--w:" + (ate - de) + ";--k:" + k + v + '"></i>' : ""; }
    return peca(a, x, y) + peca(x, f, ";--h:.8;--y:.05") + peca(f, z, y);
  });
}
function folha(i) {
  var m = M[i], k = (i < 9 ? "0" : "") + (i + 1), c = "/2027-revelado/assets/arte/carta-" + k;
  return '<article class="mes"><div class="estampa"><div class="carta"><picture><source type="image/avif" srcset="' + c + "-360.avif 360w, " + c + "-640.avif 640w, " + c + '-960.avif 960w" sizes="(min-width:1000px) 26vw, 212px"><img src="' + c + '-640.webp" width="640" height="960" alt="Carta de ' + m[0].toLowerCase() + ": " + CENA[i] + '" loading="lazy"></picture><p class="nome" aria-hidden="true">' + m[0] + " <small>" + m[2].replace(/ ·/g, "&nbsp;·") + "</small></p></div>" +
    '<div class="leitura"><p class="nota"><span>nota</span> <strong>' + m[1] + '</strong><span class="dez"> de 10</span><i style="--n:' + m[1] + '" aria-hidden="true"></i></p><p class="frase">' + m[3] + '</p><p class="fazer"><b>O que fazer:</b> ' + m[4] + "</p></div></div>" +
    '<h3>' + m[0] + " <small>" + m[2].split(" · ").map(function (a, n) { return (n ? n === 2 ? "<br>" : " · " : "") + a; }).join("") + "</small></h3>" + grade(i) +
    '<ul class="periodos">' + m[5].map(function (p) { return '<li class="' + p[0] + '"><b>' + VERBO[p[0]] + "</b> <span>" + p[1] + " a " + p[2] + "</span> " + p[3] + "</li>"; }).join("") + "</ul>" +
    '<button class="virar" type="button" data-vai="' + (i + 1) % 13 + '">' + (i < 11 ? "Virar pra " + M[i + 1][0].toLowerCase() : CALMO ? "Voltar pra janeiro" : "Fechar o ano") + "</button></article>";
}

/* R.abreMes(i): leva até o calendário e vira até o mês i (0 = janeiro). Serve pra qualquer parte da página; antes de o calendário montar, o pedido fica guardado. */
var pedido = null, abre = null;
R.abreMes = function (i) {
  i = Math.max(0, Math.min(11, Math.round(+i || 0))); if (abre) return abre(i);
  pedido = i; var s = $("#exemplo"); if (s) s.scrollIntoView({ behavior: CALMO ? "auto" : "smooth" });
};

depois(function () {
var palco = $("#palco"); if (!palco) return; palco.addEventListener("dragstart", function (e) { e.preventDefault(); });
var abas = $("#abas"), capa = $("#capa"), dizer = $("#dizer"), atual = 4, girando = null, vistas = {};

/* ---- abas: o ano inteiro numa tira, cada mês com as cores dos seus dias ---- */
M.forEach(function (m, i) {
  var b = document.createElement("button"), n = dias(i);
  b.type = "button"; b.setAttribute("data-vai", i); b.innerHTML = "<span>" + m[0].slice(0, 3).toLowerCase() + '</span><i aria-hidden="true">' + noMes(i).map(function (p) {
    return '<u class="' + p.t + '" style="left:' + ((p.a - 1) / n * 100).toFixed(1) + "%;width:" + ((p.z - p.a + 1) / n * 100).toFixed(1) + "%" + (p.junto.length ? ";height:50%;top:" + p.via * 50 + "%" : "") + '"></u>';
  }).join("") + "</i>";
  b.setAttribute("aria-label", m[0].slice(0, 3).toLowerCase() + ": " + m[0] + ", nota " + m[1]); abas.appendChild(b);
});
function marcaAba() { $$("button", abas).forEach(function (b, i) { i === atual ? b.setAttribute("aria-current", "true") : b.removeAttribute("aria-current"); }); }
abas.hidden = false; marcaAba();

function pega(i) {
  if (vistas[i] || i < 0 || i > 11) return; vistas[i] = 1;
  var c = "/2027-revelado/assets/arte/carta-" + (i < 9 ? "0" : "") + (i + 1); document.createElement("picture").innerHTML = '<source type="image/avif" srcset="' + c + "-360.avif 360w, " + c + "-640.avif 640w, " + c + '-960.avif 960w" sizes="(min-width:1000px) 26vw, 212px"><img src="' + c + '-640.webp" alt="">';
}

/* ---- virar: a folha de cima sobe pela beirada de cima e a de baixo já está lá ---- */
var FIM = 81, curva = "cubic-bezier(.45,.055,.7,.525)", volta = "cubic-bezier(.22,.61,.24,1)";
function perfil() {      // o ângulo em que a folha fica de perfil pra quem olha: ali ela some, e o avesso nunca passa por cima do título
  var e = getComputedStyle(palco), y = e.perspectiveOrigin.split(" ")[1], o = getComputedStyle(palco.lastElementChild).transformOrigin.split(" ")[1];
  FIM = 90 - Math.atan((parseFloat(y) - parseFloat(o)) / parseFloat(e.perspective)) * 180 / Math.PI || 81;
}
perfil(); addEventListener("resize", perfil);
function novo(i) { var g = document.createElement("div"); g.className = "giro"; g.innerHTML = folha(i) + '<i class="penumbra"></i>'; g.i = i; return g; }
function risca(g) { if (CALMO) return; g.classList.remove("riscando"); void g.offsetWidth; g.classList.add("riscando"); }
function para(e) { if (e) e.getAnimations().forEach(function (a) { a.cancel(); }); }
function some(a) { return Math.min(1, Math.max(0, (FIM - a) / 4)); }      // apaga só nos últimos quatro graus
function sombra(a) { return a / FIM * .42; }
function gira(g, de, ate, ms, ease, fim) {
  if (de === ate) return fim();
  var meio = FIM - 4, corta = (de < meio) !== (ate < meio), c = corta ? meio : (de + ate) / 2, passo = function (a) { return { transform: "rotateX(" + a.toFixed(2) + "deg)", opacity: some(a) }; }, k = passo(c);
  k.offset = Math.abs(c - de) / Math.abs(ate - de);
  var a = g.animate([passo(de), k, passo(ate)], { duration: ms, easing: ease, fill: "forwards" });
  var s = $(".penumbra", g); if (s) s.animate([{ opacity: sombra(de) }, { opacity: sombra(ate) }], { duration: ms, easing: ease, fill: "forwards" });
  a.onfinish = fim; return a;
}
function solta() { if (!girando) return; var f = girando; girando = null; f(); }
function anuncia(i) { if (dizer) dizer.textContent = M[i][0] + ", nota " + M[i][1] + ". " + M[i][3]; pega(i + 1); pega(i - 1); }
function troca(i) { atual = i; marcaAba(); anuncia(i); }

/* folha de passagem, quando se pula mais de um mês: o nome dele de ponta a ponta, na cor que mais aparece nos dias */
function passagem(i) {
  var c = { a: 0, t: 0, s: 0 }, n = M[i][0].toUpperCase(), g = document.createElement("div"), svg = function (cls, v) { return '<svg' + cls + ' viewBox="' + v + '" preserveAspectRatio="none"><text x="2" textLength="597" lengthAdjust="spacingAndGlyphs">' + n + "</text></svg>"; };
  noMes(i).forEach(function (p) { c[p.t] += p.z - p.a + 1; });
  g.className = "giro sobe v4-cor " + Object.keys(c).sort(function (x, y) { return c[y] - c[x]; })[0]; g.setAttribute("aria-hidden", "true");
  g.innerHTML = '<div class="v4-folha"><div class="v4-letra">' + (n.indexOf("Ç") > 0 ? svg("", "0 -78 600 78") + svg(' class="ced"', "0 0 600 30") : svg("", "0 -78 600 " + (n[0] === "J" ? 99 : 81))) + '</div></div><i class="penumbra"></i>';
  return g;
}
function vai(i) {
  solta(); if (capa && !capa.hidden) pronto();
  if (i === 12) return fechaCapa();
  if (i === atual) return;
  var velha = palco.lastElementChild, foco = velha.contains(document.activeElement), frente = i > atual, salto = Math.min(3, Math.abs(i - atual) - 1), nova = novo(i), de = atual;
  troca(i);
  if (CALMO) { velha.replaceWith(nova); if (foco) $(".virar", nova).focus({ preventScroll: true }); return; }
  if (frente) {
    palco.insertBefore(nova, velha); velha.classList.add("sobe"); if (!$(".penumbra", velha)) velha.insertAdjacentHTML("beforeend", '<i class="penumbra"></i>');
    var extras = []; for (var x = 0; x < salto; x++) { var f = passagem(de + 1 + Math.round(x * (i - de - 1) / salto)); palco.insertBefore(f, velha); extras.unshift(f); }
    if (extras.length) extras.reverse().forEach(function (f, x) { f.style.zIndex = 5 - x; });
    velha.style.zIndex = 9;
    var limpa = function () { velha.remove(); extras.forEach(function (f) { f.remove(); }); };
    girando = limpa; risca(nova);
    extras.forEach(function (f, x) { setTimeout(function () { if (f.isConnected) gira(f, 0, FIM, 305, curva, function () { f.remove(); }); }, 110 * (x + 1)); });
    gira(velha, 0, FIM, 405, curva, function () { if (!extras.length) { if (girando === limpa) girando = null; limpa(); } else velha.remove(); });
    if (extras.length) setTimeout(function () { if (girando === limpa) { girando = null; limpa(); } }, 110 * extras.length + 345);
  } else {
    nova.classList.add("sobe"); nova.style.zIndex = 9; palco.appendChild(nova);
    var assenta = function () { velha.remove(); nova.classList.remove("sobe"); nova.style.zIndex = ""; para(nova); para($(".penumbra", nova)); };
    girando = assenta; gira(nova, FIM, 0, 460, volta, function () { if (girando === assenta) { girando = null; assenta(); } }); risca(nova);
  }
  if (foco) $(".virar", nova).focus({ preventScroll: true });
}
/* no celular, as abas e o "Virar pra…" ficam abaixo da carta: a folha sobe pra debaixo da barra e vira à vista */
var cal = $(".calendario"), barra = $(".barra"), largo = matchMedia("(min-width:1000px)"), marcada = 0;
function alto(e) { for (var y = 0; e; e = e.offsetParent) y += e.offsetTop; return y; }      // onde está na página, sem contar o balanço
function traz() {
  var d = alto(cal) - scrollY - barra.offsetHeight - 10; if (largo.matches || Math.abs(d) < 60) return 0;
  scrollBy({ top: d, behavior: CALMO ? "auto" : "smooth" }); return CALMO ? 0 : Math.min(420, 140 + Math.abs(d) * .4);
}
document.addEventListener("click", function (e) {
  var b = e.target.closest("[data-vai]"); if (!b) return; var i = +b.getAttribute("data-vai"), t = i < 12 ? traz() : 0;
  clearTimeout(marcada); t ? marcada = setTimeout(function () { vai(i); }, t) : vai(i);
});

/* ---- no toque, a folha acompanha o dedo; a rolagem da página continua livre ---- */
(function () {
  if (!window.PointerEvent) return;
  if (CALMO) {                 // movimento reduzido: a folha não gira, mas o dedo continua trocando de mês
    var sx = 0, sy = 0; palco.addEventListener("pointerdown", function (e) { sx = e.clientX; sy = e.clientY; });
    palco.addEventListener("pointerup", function (e) { var dx = e.clientX - sx, dy = e.clientY - sy, i = atual + (dx < 0 ? 1 : -1); if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.3 && i >= 0 && i < 12) vai(i); }); return;
  }
  var x0, y0, t0, g, modo, larg, ang, surdo = 0;
  palco.addEventListener("pointerdown", function (e) { if (!e.isPrimary || e.pointerType === "mouse" && e.button) return; x0 = e.clientX; y0 = e.clientY; t0 = Date.now(); modo = "espera"; larg = palco.offsetWidth; });
  palco.addEventListener("pointermove", function (e) {
    if (!modo) return; var dx = e.clientX - x0, dy = e.clientY - y0;
    if (modo === "espera") {
      if (Math.abs(dx) < 9 || Math.abs(dx) < Math.abs(dy) * 1.3) return;
      var i = atual + (dx < 0 ? 1 : -1); if (i < 0 || i > 11) { modo = null; return; }
      solta(); modo = dx < 0 ? "frente" : "tras"; try { palco.setPointerCapture(e.pointerId); } catch (x) {}
      var velha = palco.lastElementChild; g = novo(i); g.alvo = i; g.outra = velha;
      if (modo === "frente") { if (!$(".penumbra", velha)) velha.insertAdjacentHTML("beforeend", '<i class="penumbra"></i>'); palco.insertBefore(g, velha); velha.classList.add("sobe"); velha.style.zIndex = 9; g.move = velha; }
      else { g.classList.add("sobe"); g.style.zIndex = 9; palco.appendChild(g); g.move = g; }
    }
    var p = Math.min(1, Math.abs(dx) / (larg * .6)); if ((dx < 0) !== (modo === "frente")) p = 0;
    ang = modo === "frente" ? p * FIM : FIM - p * FIM; g.move.style.transform = "rotateX(" + ang.toFixed(2) + "deg)"; g.move.style.opacity = some(ang); $(".penumbra", g.move).style.opacity = sombra(ang); g.p = p; g.v = Math.abs(dx) / Math.max(1, Date.now() - t0);
  });
  function larga() {
    if (!modo || modo === "espera") { modo = null; return; }
    var n = g, frente = modo === "frente", mv = n.move, velha = n.outra, passou = n.p > .4 || n.p > .06 && n.v > .45; modo = null; surdo = Date.now() + 350;
    mv.style.transform = mv.style.opacity = ""; $(".penumbra", mv).style.opacity = "";
    var fim = function () { var fica = passou ? n : velha, sai = passou ? velha : n; sai.remove(); fica.classList.remove("sobe"); fica.style.zIndex = ""; para(fica); para($(".penumbra", fica)); };
    girando = fim; if (passou) { troca(n.alvo); risca(n); }
    var ate = frente === passou ? FIM : 0; gira(mv, ang, ate, 140 + 300 * Math.abs(ate - ang) / FIM, "cubic-bezier(.23,1,.32,1)", function () { if (girando === fim) { girando = null; fim(); } });
  }
  palco.addEventListener("pointerup", larga); palco.addEventListener("pointercancel", larga);
  palco.addEventListener("click", function (e) { if (Date.now() < surdo) { e.stopPropagation(); e.preventDefault(); } }, true);
})();

/* ---- a chegada: o calendário balança no fio de ouro uma vez e folheia sozinho, da capa até maio ----
   Cada folha é uma camada desde o começo (.sobe) e as de baixo ficam apagadas até o balanço: a placa de vídeo pinta uma de cada vez, e não as quatro no mesmo quadro. */
var pilha = capa ? $$(".giro", capa).reverse() : [], botao = capa && $(".abrir", capa), vez = null, devolve = false, balancou = 0, aceso = 0;
function acende(n) { aceso = Math.max(aceso, n); cal.classList.toggle("v4-so-capa", aceso < 1); cal.classList.toggle("v4-sem-mes", aceso < 2); }      // 0: só a capa; 1: mais segurar e avançar; 2: tudo. Só avança
function pronto() {            // acaba a apresentação, tenha ela rodado inteira ou não: fica o mês, reto e usável
  vez = null; if (!capa) return; var foco = devolve || capa.contains(document.activeElement); devolve = false;
  capa.hidden = true; capa.classList.remove("v4-fechado"); balanca(); acende(2);
  pilha.forEach(function (g) { para(g); para($(".penumbra", g)); g.style.visibility = ""; g.classList.remove("sobe"); });
  if (foco) $(".virar", palco.lastElementChild).focus({ preventScroll: true });
}
function folheia() {
  if (!capa || capa.hidden || vez) return; var esta = vez = {}, mes = palco.lastElementChild, n = pilha.length, calma = Math.max(0, balancou + 620 - performance.now());      // a capa fica o tempo de ler 2027
  devolve = capa.contains(document.activeElement); capa.classList.remove("v4-fechado");
  pilha.forEach(function (g, x) {
    g.classList.add("sobe");
    setTimeout(function () {
      if (vez !== esta) return; if (!x) acende(2); if (x === n - 1) risca(mes); if (x === 1) embala("rotate", .45, 2.6, 7.5, 1.4, Math.sin);      // a folha jogada pra cima dá um tranco no fio
      gira(g, 0, FIM, x ? 275 : 348, curva, function () { if (vez !== esta) return; g.style.visibility = "hidden"; if (x === n - 1) { pronto(); dica(mes); } });
    }, calma + (x ? 150 + 145 * x : 0));
  });
}
/* o balanço usa transform e o tranco usa rotate: somam sem composite "add", que tiraria a animação da placa de vídeo */
function embala(prop, a, freio, giro, T, onda) {
  for (var K = [], k = 0, n = 36; k <= n; k++) { var t = T * k / n, g = (k === n ? 0 : a * Math.exp(-freio * t) * onda(giro * t)).toFixed(3) + "deg", q = {}; q[prop] = prop === "rotate" ? g : "rotate(" + g + ")"; K.push(q); }
  return cal.animate(K, { duration: T * 1000 });
}
function balanca() {
  if (!cal.classList.contains("v4-torto")) return; cal.classList.remove("v4-torto"); balancou = performance.now();
  embala("transform", largo.matches ? -1.5 : -2.4, 1.9, 5.6, 2.4, Math.cos).onfinish = function () { cal.classList.remove("v4-vivo"); };
  setTimeout(acende, 120, 1); setTimeout(acende, 330, 2);
}
function dica(g) { setTimeout(function () { if (g.isConnected && g === palco.lastElementChild && !girando && capa.hidden) g.animate([{ transform: "rotateX(0deg)" }, { transform: "rotateX(9deg)", offset: .4 }, { transform: "rotateX(0deg)" }], { duration: 900, easing: "cubic-bezier(.4,0,.2,1)" }); }, 1300); }
function fechaCapa() {
  atual = 0; marcaAba(); anuncia(0); var v = palco.lastElementChild, n = novo(0); v.replaceWith(n);
  if (!capa || CALMO) return $(".virar", n).focus({ preventScroll: true });
  capa.hidden = false; capa.classList.add("v4-fechado"); botao.focus({ preventScroll: true });
  gira(pilha[0], FIM, 0, 500, volta, function () { if (vez) return; para(pilha[0]); para($(".penumbra", pilha[0])); });
}
if (capa && !CALMO) {
  capa.addEventListener("click", folheia); palco.addEventListener("focusin", function () { if (!capa.hidden) pronto(); });
  // quem já está olhando pro calendário (link direto, volta de outra página) encontra maio aberto, sem apresentação
  var c = cal.getBoundingClientRect();
  if (VE && pedido === null && location.hash !== "#exemplo" && !(c.top < innerHeight && c.bottom > 0)) {
    capa.hidden = false; cal.classList.add("v4-torto", "v4-vivo"); acende(0); pilha.forEach(function (g) { g.classList.add("sobe"); });
    R.aoVer(cal, balanca, .16); R.aoVer(cal, folheia, Math.min(.56, innerHeight / cal.offsetHeight * .8));      // em tela larga e baixa nunca cabem 56% dele: abre com o que couber
    addEventListener("hashchange", function () { if (location.hash === "#exemplo" && !capa.hidden && !vez && !capa.classList.contains("v4-fechado")) pronto(); });
  }
}
abre = function (i) {
  var y = Math.max(0, alto(cal) - barra.offsetHeight - (largo.matches ? 58 : 10)), t0 = performance.now(), nova = capa && !capa.hidden && !vez;
  if (nova && i !== atual) { solta(); palco.lastElementChild.replaceWith(novo(i)); troca(i); }   // ainda não chegou ninguém: a capa já abre no mês pedido
  scrollTo({ top: y, behavior: CALMO ? "auto" : "smooth" });
  (function chega() {
    if (!CALMO && Math.abs(scrollY - y) > 3 && performance.now() - t0 < 1600) return requestAnimationFrame(chega);
    if (i !== atual) vai(i); else if (nova && !capa.hidden && !vez) folheia();
    var b = $$("button", abas)[i]; if (b) b.focus({ preventScroll: true });
  })();
};
pega(3); pega(5); if (pedido !== null) abre(pedido);
});
})(R27); } catch (e) { console.error("04-calendario", e); }

/* 05-recebe */
try { (function (R) {
"use strict";
/* A cena tem cinco passos. Os golpes (céu, frase, carta, leque, aviso) são transições de CSS ligadas a data-passo: vão, voltam e aguentam rolagem rápida.
   O que anda com o dedo (a folha abrindo em tiras, o aparelho subindo, a carta entrando, o texto correndo) é transform aqui. */
R.depois(function () {
  var $ = R.$, $$ = R.$$, F = R.faixa, mix = R.mix, sec = $("#recebe"); if (!sec || R.CALMO) return;
  var trilho = $(".v5-trilho", sec), palco = $(".v5-palco", sec), pede = $(".v5-pede", sec), topo = $(".v5-topo", sec), folha = $(".v5-folha", sec), form = $(".v5-form", sec), pecas = $$(".v5-feita span", sec), resp = $(".v5-resp", sec);
  var sobe = $(".v5-sobe", sec), luz = $(".v5-luz", sec), corre = $(".v5-corre", sec), vidro = $(".v5-vidro", sec), carta = $(".v5-carta", sec), vaga = $(".v5-vaga .carta", sec), rotulo = $(".v5-maio .v5-piloto", sec), frases = $$(".v5-f", sec), marcas = $$(".v5-texto mark", sec), ano = $(".v5-ano", sec), mira = $(".v5-mira", sec), aviso = $(".v5-aviso", sec), areas = $$(".v5-linha", sec), meses = $$(".v5-meses span", sec);
  $(".v5-icone img", sec).loading = "eager";   // o ícone do aviso só baixa agora, com a página já pintada: na abertura ele disputava a rede com o estilo
  /* o pino tem 2 telas no celular e 3600 px no computador (36 passos da roda). Primeiro a pergunta fica parada, pra dar tempo de ler; a folha se abre devagar enquanto o aparelho sobe; cada frase fica com pelo menos .13 do pino */
  var B = [.07, .25], PASSOS = [.235, .44, .735, .868], MIRA = [.262, .4], DOCA = [.49, .585], TEXTO = [.585, .72], m = {}, passo = 0, passada = -1;
  var tiras = document.createElement("div"); tiras.className = "v5-tiras"; tiras.setAttribute("aria-hidden", "true"); folha.insertBefore(tiras, folha.firstChild); folha.classList.add("v5-cortada");

  function longe(e, ate) { for (var x = 0, y = 0; e && e !== ate; e = e.offsetParent) { x += e.offsetLeft; y += e.offsetTop; } return { x: x, y: y }; }   // sem contar transform
  /* a folha vira uma tira por linha da pergunta. O corte passa entre o pé de uma linha e a cabeça da seguinte */
  function corta(ys, alto, letra) {
    if (tiras.children.length !== ys.length) tiras.innerHTML = ys.map(function () { return "<i></i>"; }).join("");
    var c = ys.map(function (y, i) { return i ? Math.round(y + letra * .15) : 0; }).concat(alto);
    m.tiras = $$("i", tiras); m.tiras.forEach(function (e, i) { e.style.cssText = "top:" + c[i] + "px;height:" + (c[i + 1] - c[i]) + "px;--y:" + -c[i] + "px;--alt:" + alto + "px"; });
  }
  function mede() {
    var W = palco.offsetWidth, H = palco.offsetHeight, largo = W >= 1000, deitado = !largo && matchMedia("(min-width:600px) and (max-height:500px)").matches, fixo = largo ? 0 : parseFloat(getComputedStyle(document.documentElement).scrollPaddingBottom) || 66;
    sec.classList.toggle("v5-baixa", W < 600 && (H * .68 - fixo - 116) / 4.75 < W * .108);     // tela muito baixa: a pergunta cabe em quatro linhas em vez de cinco (a mesma conta do CSS)
    var s = longe(sobe, palco), v = longe(vidro, sobe), g = longe(vaga, sobe), fundo = pede.offsetTop + pede.offsetHeight, y = -99, ys = [];
    m.larg = W; m.largo = largo; m.deitado = deitado; m.topo = pede.offsetTop + topo.offsetHeight + 30;
    m.linha = pecas.map(function (e) { if (Math.abs(e.offsetTop - y) > 9) { y = e.offsetTop; ys.push(y); } return ys.length - 1; }); m.linhas = ys.length;      // em que linha cada pedaço da pergunta caiu
    corta(ys, folha.offsetHeight, parseFloat(getComputedStyle(pecas[0]).fontSize));
    m.desce = Math.max(0, Math.min(fundo + (W < 600 ? 16 : 24), H - fixo - (largo ? 78 : 26)) - s.y);       // quanto o aparelho espera embaixo
    m.resp = largo || deitado ? longe(resp, palco).y - (H - fixo - resp.offsetHeight) / 2 : m.desce;      // no computador e no celular deitado a resposta para na altura das frases
    var l1 = $("b span", frases[1]); if (!largo) palco.style.setProperty("--corte", Math.round(longe(l1, palco).y + l1.offsetHeight * 1.03) + "px");
    var ch = $(".carta", carta).offsetHeight, cw = carta.offsetWidth, pw = sobe.offsetWidth, vis = Math.min(sobe.offsetHeight, H - fixo - s.y); m.k = vaga.offsetWidth / cw; m.cy = g.y;
    m.fy = Math.max((vis - ch) / 2, v.y + rotulo.offsetHeight + 4);                                       // a carta não cobre de quem é a leitura
    m.fx = cw < pw ? -Math.min(52, (pw - cw) / 2 + 9) : ch * .026;                                        // tela baixa: a carta não passa do aparelho na altura, então fura a lateral
    var visto = Math.min(vidro.offsetHeight, H - fixo - s.y - v.y), cab = meses[0].parentNode, topoAno = cab.offsetTop + cab.offsetHeight, util = visto - topoAno - (fixo ? 6 : 0), lin = (util - vidro.offsetWidth * .262) / 7, justa = (util - vidro.offsetWidth * .205) / 7, curta = lin < 33 && justa >= 24;
    ano.classList.toggle("v5-curta", curta);                                                             // tela baixa: a faixa da resposta encolhe
    if (lin < 33) lin = curta ? justa : Math.max(30, util / 7);                                           // e, sem altura nem pra ela, as sete áreas ficam com tudo
    m.area = topoAno + lin * 6 > visto ? 3 : 5; ano.style.setProperty("--lin", lin.toFixed(1) + "px");
    ano.style.setProperty("--mt", cab.offsetTop + "px"); ano.style.setProperty("--mb", ano.offsetHeight - $(".v5-prox", ano).offsetTop + 2 + "px");
    aviso.style.top = Math.min(pw * .82 + (largo ? pw * .1 : 0), H - fixo - s.y - aviso.offsetHeight - (deitado ? 8 : 14)).toFixed(0) + "px";
    var janela = visto - corre.offsetTop; m.corre = Math.max(0, corre.offsetHeight - janela);
    m.marcas = marcas.map(function (k) { return Math.min(m.corre * .92, longe(k, corre).y - janela * .66); });
  }
  function poe(n) {
    if (n === passo) return; passo = n; palco.setAttribute("data-passo", n);
    frases.forEach(function (f, i) { f.classList.toggle("agora", i === n - 1); f.classList.toggle("foi", i < n - 1); });
    trilho.style.backgroundColor = n === 4 ? "var(--breu)" : n > 1 ? "#4E0A14" : "";      // a tira que aparece embaixo quando a barra do navegador some
  }
  function aponta(k) {                          // k vai de 0 a 9: um passo no mês, um passo no assunto, até maio e amizades (ou saúde, em tela muito baixa)
    if (k === passada) return; passada = k; var mes = Math.min(4, Math.ceil(k / 2)), area = Math.min(m.area, Math.floor(k / 2) + (k > 8 ? 1 : 0));
    mira.style.transform = "translateX(" + mes * 100 + "%)"; areas.forEach(function (a, i) { a.classList.toggle("on", i === area); }); meses.forEach(function (a, i) { a.classList.toggle("on", i === mes); });
  }
  function px(v) { var d = window.devicePixelRatio || 1; return Math.round(v * d) / d + "px"; }      // anda de pixel em pixel da tela: texto e foto ficam nítidos e a placa de vídeo não refaz a borda
  function fn(p) {
    var b = F(p, B[0], B[1]), r = F(b, .22, 1), e = r * (1.35 - .35 * r);
    topo.style.transform = "translate3d(0," + px(-m.topo * F(b, .04, .5)) + ",0)";
    var vai = m.tiras.map(function (t, n) {      // o aparelho abre a folha de baixo pra cima, tira por tira
      var q = F(b, (m.linhas - 1 - n) * .09, (m.linhas - 1 - n) * .09 + .27);
      return t.style.transform = "translate3d(" + px((m.deitado || !m.largo && n % 2 ? 1 : -1) * m.larg * 1.06 * Math.pow(q, 1.6)) + ",0,0)";
    });
    pecas.forEach(function (l, i) { l.style.transform = vai[m.linha[i]]; }); form.style.transform = vai[0];
    resp.style.transform = "translate3d(0," + px(-m.resp * e) + ",0)";
    luz.style.transform = sobe.style.transform = "translate3d(0," + px(m.desce * (1 - e)) + ",0) rotate(" + (-5 * (1 - e)).toFixed(2) + "deg)";
    var y = m.corre * F(p, TEXTO[0], TEXTO[1]), d = F(p, DOCA[0], DOCA[1]); d = d * d * (3 - 2 * d);
    corre.style.transform = "translate3d(0," + px(-y) + ",0)";
    carta.style.transform = "translate3d(" + (-m.fx * (1 - d)).toFixed(1) + "px," + mix(m.fy, m.cy, d).toFixed(1) + "px,0) scale(" + mix(1, m.k, d).toFixed(4) + ") rotate(" + (-3 * (1 - d)).toFixed(2) + "deg)";
    palco.classList.toggle("v5-dentro", d >= 1);
    marcas.forEach(function (k, i) { k.classList.toggle("on", y >= m.marcas[i] && p > TEXTO[0]); });
    aponta(Math.round(9 * F(p, MIRA[0], MIRA[1]))); ano.classList.toggle("v5-mirando", p > MIRA[0] - .015);
    for (var n = 0; n < 4 && p >= PASSOS[n]; ) n++; poe(n);
  }
  R.cena(trilho, fn, { palco: palco, mede: mede });
});
})(R27); } catch (e) { console.error("05-recebe", e); }

/* 06-areas */
try { (function (R) {
"use strict";
/* 06 · uma terça-feira: a rolagem empurra o dia de lado; o sol, o céu e o relógio seguem a hora. */
var sec = R.$("#areas"), tr = sec && R.$(".trilho", sec); if (!tr || R.CALMO) return;
var q = function (s) { return R.$(s, sec); }, palco = R.$(".palco", tr), fita = q(".v6-fita"), lis = R.$$(".v6-h", sec), sol = q(".v6-sol"), lua = q(".v6-lua"), tira = q(".v6-tira"), estrelas = q(".v6-estrelas"), brilho = q(".v6-brilho"), cidade = q(".v6-cidade"), escalas = R.$$(".v6-escala", sec), chao = q(".v6-chao"), relogio = q(".v6-relogio"), fala = q(".v6-fala"), frase = R.$("p", fala);
var txt = lis.map(function (l) { return R.$(".v6-txt", l); }), num = lis.map(function (l) { return R.$(".v6-hora", l); }), img = lis.map(function (l) { return R.$("img", l); });
var HORA = [6].concat(lis.map(function (l) { return +l.dataset.h; })), CABE = matchMedia("(min-height:480px)"), ALVO = [0, .17, .29, .47, .66, .78, .23, .32], GRAU = Math.PI / 180, GIRO = 74, n = lis.length;
var G = null, V = null, cena, marcos = [];
/* cada hora tem o losango dela na escala: 1 a 5 no arco do sol, 6 e 7 no da lua */
lis.forEach(function (l, j) { marcos.push(escalas[j < 5 ? 0 : 1].appendChild(document.createElement("i"))); });

function mede(v) {
  if (!CABE.matches) { G = null; [fita, sol, lua, tira, estrelas, brilho, cidade, frase, relogio].concat(escalas, txt, img).forEach(function (e) { e.style.cssText = ""; e._o = null; }); return; }
  var W = v.largo, H = v.alto, hz = chao.offsetTop - 4, PC = W >= 1000, g = { W: W, H: H, hz: hz, PC: PC, ds: sol.offsetWidth, dl: lua.offsetWidth, cid: cidade.offsetWidth, para: [0], A: [], B: [], X: 0 }, i, f, r, meio, ponta;
  if (G && G.PC !== PC) txt.concat(img, frase).forEach(function (e) { e.style.cssText = ""; });
  // o tempo: no celular a troca é curta (5% do trilho) e a parada é longa (8,5%), depois do quadro do título; no computador a fita quase para em cima de cada hora
  if (PC) for (i = 0; i < n; i++) { g.A.push(.045 + .84 * i / n); g.B.push(.045 + .84 * (i + 1) / n); }
  else for (i = 0; i < n; i++) { f = .131 + (.94 - .131) * i / (n - 1); g.A.push(f - .025); g.B.push(f + .025); }
  g.meio = lis.map(function (l) { return l.offsetLeft + l.offsetWidth / 2; }); g.largo = lis.map(function (l) { return l.offsetWidth; });
  if (PC) {
    // cada parada põe o número da hora embaixo do sol; se couber, a estação inteira fica na tela
    var m = W * .044, xs = [0];
    lis.forEach(function (l, j) {
      var c = l.offsetLeft + num[j].offsetLeft + num[j].offsetWidth / 2, a = l.offsetLeft - m, b = l.offsetLeft + l.offsetWidth + m - W, X = c - ALVO[j + 1] * W;
      if (j === n - 1) X = (a + b) / 2; else if (b <= a) X = Math.max(b, Math.min(a, X)); g.para.push(X); xs.push(c - X);
    });
    g.k = H * .2 / g.ds; r = H * .1; g.kl = 1; g.x0 = W * .81; g.y0 = hz - H * .08;
    meio = xs[3]; ponta = Math.max(meio - xs[1], xs[5] - meio); f = H * .175;      // o arco passa por cima de cada número
    var P = (ponta * ponta + f * f) / (2 * f), ang = function (x, c) { return Math.asin((x - c) / P) / GRAU; };
    g.dia = { cx: meio, cy: H * .125 + P, R: P - r - 8, r: r + 8, h: HORA.slice(1, 6), a: xs.slice(1, 6).map(function (x) { return ang(x, meio); }) };
    r = g.dl * .566; g.noite = { cx: xs[7], cy: H * .2 + P, R: P - r - 8, r: r + 8, h: HORA.slice(6), a: xs.slice(6).map(function (x) { return ang(x, xs[7]); }) };
  } else {
    g.meio.forEach(function (c) { g.para.push(c - W / 2); });
    var teto = R.$(".v6-img", lis[0]).offsetTop - 8, d = Math.min((teto - 21) / 1.17, W * .27), cai = d * .17, R0; r = d / 2; ponta = W / 2 - r - 5;
    R0 = 400; for (i = 0; i < 8; i++) R0 = (Math.pow(ponta * R0 / (R0 + r + 7), 2) + cai * cai) / (2 * cai);
    g.k = d / g.ds; g.kl = Math.min(1.2, (d + 5) / (g.dl * 1.133)); g.x0 = W * .5; g.y0 = hz - H * .05 - Math.max(0, Math.min(160, H - 640)) * .125; f = Math.asin(ponta / (R0 + r + 7)) / GRAU / 5.5;
    g.dia = { cx: W / 2, cy: 6 + d + 7 + R0, R: R0, r: r + 7, h: HORA.slice(1, 6), a: HORA.slice(1, 6).map(function (h) { return (h - 12.5) * f; }) };
    r = g.dl * g.kl * .566; g.noite = { cx: W / 2, cy: g.dia.cy, R: R0, r: r + 7, h: HORA.slice(6), a: [-3 * f, 0] };
    g.estica = hz / (tira.offsetHeight / 2.5);
  }
  G = g; [g.dia, g.noite].forEach(risca); acerta(); S = null;
}
/* o relógio cai inteiro em cima dos pontos da tela: o fio sai nítido e o corte das abas não pede recorte especial à placa de vídeo */
function acerta() {
  var D = window.devicePixelRatio || 1, px = function (x) { return Math.round(x * D) / D; }, e = relogio.style, casas = R.$$(".v6-aba", relogio), a, b;
  e.cssText = ""; casas.forEach(function (c) { c.style.width = ""; });
  a = casas[0].getBoundingClientRect().height; if (!a) return; b = 2 * Math.round(a * D / 2) / D;
  e.fontSize = "calc(var(--v6aba)*var(--fz,1)*" + (b / a).toFixed(5) + ")"; e.columnGap = px(parseFloat(getComputedStyle(relogio).columnGap) || 0) + "px";
  casas.forEach(function (c) { c.style.width = px(b * .73) + "px"; }); e.top = px(relogio.offsetTop) + "px";
  a = relogio.getBoundingClientRect().left; e.marginRight = (a - px(a)).toFixed(3) + "px";
}
/* a escala: a linha das horas, a graduação e um losango vazado em cada hora do dia */
function hora(E, h) { var i = 0; while (i < E.h.length - 2 && h > E.h[i + 1]) i++; return E.a[i] + (E.a[i + 1] - E.a[i]) * (h - E.h[i]) / (E.h[i + 1] - E.h[i]); }
function lugar(E, a, r) { a *= GRAU; return [E.cx + r * Math.sin(a), E.cy - r * Math.cos(a)]; }
function risca(E, j) {
  var el = escalas[j], p = R.$$("path", el), t = "", h, a, b, c, faixa = G.PC ? 12 : 8, u = G.PC ? 7 : 5, ini = E.h[0] - 7, fim = E.h[E.h.length - 1] + 7;
  a = lugar(E, hora(E, ini), E.R); b = lugar(E, hora(E, fim), E.R);
  p[0].setAttribute("d", "M" + a.map(uma) + "A" + uma(E.R) + " " + uma(E.R) + " 0 0 1 " + b.map(uma));
  for (h = ini; h <= fim; h += .5) { a = lugar(E, hora(E, h), E.R - 3); b = lugar(E, hora(E, h), E.R - (h % 1 ? faixa * .66 : faixa)); t += "M" + a.map(uma) + "L" + b.map(uma); }
  p[1].setAttribute("d", t);
  E.h.forEach(function (h, k) {
    c = lugar(E, E.a[k], E.R); var i = marcos[j * 5 + k]; i.style.left = uma(c[0]) + "px"; i.style.top = uma(c[1]) + "px";
    p[2 + k].setAttribute("d", "M" + uma(c[0]) + " " + uma(c[1] - u) + "l" + u + " " + u + " " + -u + " " + u + " " + -u + " " + -u + "z");
  });
  el.style.transformOrigin = uma(E.cx) + "px " + uma(E.cy) + "px";
}
function uma(x) { return Math.round(x * 10) / 10; }
function poe(e, x, y, k, r) { e.style.transform = "translate(" + x.toFixed(1) + "px," + y.toFixed(1) + "px)" + (r ? " rotate(" + r.toFixed(2) + "deg)" : "") + " scale(" + k.toFixed(4) + ")"; }
function some(e, o) { o = Math.round(o * 100) / 100; if (e._o !== o) { e._o = o; e.style.opacity = o; } }
function tem(e, c, on) { if (e["_" + c] !== on) { e["_" + c] = on; e.classList.toggle(c, on); } }

/* o tempo da cena: entre duas horas, uma troca; em cima da hora, parada */
function curva(t) { var s = t * t * (3 - 2 * t); return G.PC ? R.mix(t, s, .8) : s; }
function tempo(p) { for (var i = 0; i < n; i++) { if (p < G.A[i]) return i; if (p < G.B[i]) return i + curva((p - G.A[i]) / (G.B[i] - G.A[i])); } return n; }
function corrido(p) { var a = 0, x = 0, i, b; for (i = 0; i < n; i++) { b = (G.A[i] + G.B[i]) / 2; if (p < b) return x + (i + .5 - x) * (p - a) / (b - a); a = b; x = i + .5; } return x + .5 * (p - a) / (1 - a); }

/* no celular a cena assenta: anda atrás do dedo com um resto de inércia e, quando a rolagem para no meio de uma troca, termina a troca */
var S = null, L = 0, quer = 0, querL = 0, viva = false, espera = 0, antes = 0;
function pinta(p, v) {
  V = v; if (!G) return; quer = tempo(p); querL = corrido(p);
  if (G.PC || S === null || Math.abs(quer - S) > 2.4) { S = quer; L = querL; return desenha(); }
  clearTimeout(espera); espera = setTimeout(assenta, 150); acorda();
}
function acorda() { if (!viva) { viva = true; antes = performance.now() - 16; anda(antes + 16); } }
function anda(t) {
  if (!G || S === null) { viva = false; return; } var k = 1 - Math.exp(-Math.min(50, Math.max(4, t - antes)) / 52); antes = t;
  S += (quer - S) * k; L += (querL - L) * k;
  if (Math.abs(quer - S) < .002 && Math.abs(querL - L) < .004) { S = quer; L = querL; viva = false; } else requestAnimationFrame(anda);
  desenha();
}
function assenta() { var r = Math.round(quer); if (G && !G.PC && !(dedo && dedo.vai) && Math.abs(r - quer) > .002) { quer = r; acorda(); } }

function desenha() {
  var s = S, i = Math.min(n - 1, Math.floor(s)), e = s - i, X = R.mix(G.para[i], G.para[i + 1], e), h = R.mix(HORA[i], HORA[i + 1], e), vez = Math.max(1, Math.round(s)) - 1, D = G.dia, N = G.noite, P, a, r;
  if (!G.PC) X = Math.round(X * 2) / 2; G.X = X;
  fita.style.transform = "translate3d(" + -X + "px,0,0)";
  // o céu anda pra direita, com o sol; um pouco mesmo com a cena parada
  a = R.mix(s, L, .35); tira.style.transform = "translate3d(" + ((a - 7) * G.W).toFixed(1) + "px,0,0)" + (G.PC ? "" : " scale(1," + R.mix(G.estica, 1, R.faixa(s, .1, 1)).toFixed(4) + ")");
  cidade.style.transform = "translate3d(" + (-(G.cid - G.W) * R.mix(s, L, .5) / 7).toFixed(1) + "px,0,0)"; some(cidade, s < 1 ? R.mix(1, .88, s) : s < 4 ? R.mix(.88, .8, R.faixa(s, 1, 2)) : R.mix(.8, 1, R.faixa(s, 4, 5.6))); tem(cidade, "acesa", s < .6 || s > 4.55); tem(cidade, "meia", s < .2);
  some(estrelas, Math.max(R.faixa(s, 5.15, 6.1), (1 - R.faixa(s, .1, .7)) * .7));
  // a escala do dia vai embora girando, e a da noite entra girando atrás dela
  var gira = GIRO * R.curva.entra(R.faixa(s, 5, 6)) , volta = -GIRO * (1 - R.curva.sai(R.faixa(s, 5.2, 6)));
  escalas[0].style.transform = "rotate(" + gira.toFixed(2) + "deg)"; escalas[1].style.transform = "rotate(" + volta.toFixed(2) + "deg)";
  some(escalas[0], R.faixa(s, .45, .9) * (1 - R.faixa(s, 5.55, 5.95))); some(escalas[1], R.faixa(s, 5.3, 5.7));
  marcos.forEach(function (m, j) { tem(m, "foi", s > j + .72 && (j < 5 || s > 5)); tem(m, "agora", vez === j && s > .72); });
  // o sol nasce grande no horizonte, sobe pro arco e roda por cima dele, um raio por hora; depois das 18h desce com a escala
  var sobe = R.curva.sai(R.faixa(s, G.PC ? 0 : .12, 1)), nasce = (1 - R.curva.sai(R.faixa(V.entra, .5, 1))) * G.ds * .5;
  a = s < 1 ? D.a[0] : s < 5 ? hora(D, h) : D.a[4] + gira; P = lugar(D, a, D.R + D.r); r = a + 30 * (Math.max(7, h) - 12);
  var x = R.mix(G.x0, P[0], G.PC ? Math.min(1, s) : sobe), y = R.mix(G.y0 + nasce, P[1], sobe), k = R.mix(1, G.k, sobe); r = R.mix(D.a[0] - 270, r, sobe);
  poe(sol, x, y, k, r); poe(brilho, x, y, k * G.ds * 3.2 / 240, r); some(sol, s < 5.97 ? 1 : 0); some(brilho, 1 - R.faixa(s, 5.2, 5.8));
  a = R.mix(N.a[0], N.a[1], R.faixa(s, 6, 7)) + volta; P = lugar(N, a, N.R + N.r); poe(lua, P[0], P[1], G.kl, a * .8); some(lua, s > 5.1 ? 1 : 0);
  tem(fala, "foi", s > .2); tem(fala, "leu", s > .4);
  if (!G.PC && s < 1.2) frase.style.transform = "translate3d(" + X + "px,0,0)";
  lis.forEach(function (li, j) {
    var d = G.meio[j] - X - G.W / 2;
    // no computador o texto só acende quando a estação já chegou perto do lugar: antes disso ele passaria por baixo do relógio
    tem(li, "agora", G.PC ? s > j + .72 : s > .4 && j === vez); tem(li, "chegou", s > j + (G.PC ? .66 : .5));
    // no celular só a figura anda: o texto fica no lugar e troca junto com a hora
    if (!G.PC) { if (Math.abs(j - vez) < 2) txt[j].style.transform = "translate3d(" + (X - G.para[j + 1]) + "px,0,0)"; }
    else if (j < n - 1 && Math.abs(d) < G.W * .5 + G.largo[j] * .6) img[j].style.transform = "translate3d(" + (-d / G.W * 5.2).toFixed(2) + "%,0,0)";
  });
  tem(relogio, "on", s > (G.PC ? .62 : .4));
  marca(Math.max(7, Math.round(h)));
}

/* o relógio: cada aba cai no tempo dela; se a rolagem corre, pula direto pra hora certa */
var abas = R.$$(".v6-aba", sec).map(function (a) { var b = R.$$("b", a); return { cima: b[0], baixo: b[1], cai: b[2], sobe: b[3], n: b[0].dataset.n, roda: false, quer: b[0].dataset.n }; });
abas.forEach(function (a) { a.cai.style.visibility = a.sobe.style.visibility = "hidden"; });
function marca(h) { var t = R.dois(h); abas.forEach(function (a, i) { a.quer = t[i]; }); viraJuntas(); }
function viraJuntas() { if (!abas.some(function (a) { return a.roda; })) abas.forEach(vira); }   // uma de cada vez, das 19h pras 20h ele mostrava 29h
function vira(a) {
  if (a.quer === a.n) return; var de = a.n, pra = a.quer; a.roda = true; a.n = pra;
  a.cai.dataset.n = de; a.sobe.dataset.n = pra; a.cima.dataset.n = pra; a.cai.style.visibility = a.sobe.style.visibility = "";
  a.cai.animate([{ transform: "rotateX(0)" }, { transform: "rotateX(-90deg)" }], { duration: 110, easing: "cubic-bezier(.5,0,.9,.5)", fill: "forwards" });
  a.sobe.animate([{ transform: "rotateX(90deg)" }, { transform: "rotateX(90deg)", offset: .44 }, { transform: "rotateX(0)" }], { duration: 250, easing: "linear", fill: "both" }).onfinish = function () {
    a.baixo.dataset.n = pra; a.cai.style.visibility = a.sobe.style.visibility = "hidden"; a.roda = false; viraJuntas();
  };
}

/* a próxima cena aparece na beirada, então o dedo tenta puxar de lado: o gesto vira rolagem e a fita acompanha */
var dedo = null, solta = 0;
function vaiPra(p) { scrollTo({ top: R.ponto(cena, p), behavior: "instant" }); }
function rola(X) {
  // em cima de uma hora parada não há o que rolar; nas duas pontas do dia o dedo não faz a página voltar nem pular
  var i = 0, a = 0, b = 1, m = 0, k = perto(X);
  if ((k === n ? X > G.para[n] - .5 : k ? Math.abs(X - G.para[k]) < .5 : X < .5) && cena.p >= (k ? G.B[k - 1] : 0) && cena.p <= (k < n ? G.A[k] : 1)) return;
  while (i < n - 1 && X > G.para[i + 1]) i++;
  X = R.faixa(X, G.para[i], G.para[i + 1]); for (k = 0; k < 14; k++) { m = (a + b) / 2; if (curva(m) < X) a = m; else b = m; }
  vaiPra(R.mix(G.A[i], G.B[i], m));
}
function perto(X) { var k = 0; G.para.forEach(function (x, j) { if (Math.abs(x - X) < Math.abs(G.para[k] - X)) k = j; }); return k; }
function pega(e) { cancelAnimationFrame(solta); var ini = R.ponto(cena, 0); dedo = G && e.isPrimary && scrollY > ini - 40 && scrollY < R.ponto(cena, 1) + 40 ? { x: e.clientX, y: e.clientY, X: G.X, v: 0, u: e.clientX, t: e.timeStamp } : null; }
function puxa(e) {
  if (!dedo || !e.isPrimary) return; var x = e.clientX, dt = e.timeStamp - dedo.t;
  if (!dedo.vai) { if (Math.abs(x - dedo.x) < 8 || Math.abs(x - dedo.x) < Math.abs(e.clientY - dedo.y)) return; dedo.vai = true; dedo.x = x; }
  if (dt > 8) { dedo.v = R.mix(dedo.v, (x - dedo.u) / dt, .6); dedo.u = x; dedo.t = e.timeStamp; } dedo.ate = x;
  rola(dedo.X - (x - dedo.x));
}
function larga() {
  var d = dedo, t0 = 0, de, ate; dedo = null; if (!d || !d.vai || !G) return; de = cena.p;
  // um peteleco ou uns 60 px de arrasto bastam pra trocar de hora
  var k = perto(d.X), alvo = perto(G.X - d.v * 180), foi = Math.abs(d.v) > .25 ? -d.v : Math.abs(d.ate - d.x) > G.W * .15 ? d.x - d.ate : 0;
  if (alvo === k && foi) alvo = Math.max(0, Math.min(n, k + (foi > 0 ? 1 : -1)));
  // para no meio da parada: sobra leitura dos dois lados
  ate = alvo === 0 ? Math.min(de, G.A[0]) : alvo === n ? Math.max(de, G.B[n - 1]) : (G.B[alvo - 1] + G.A[alvo]) / 2; if (Math.abs(ate - de) < .0005) return;
  (function vai(t) { t0 = t0 || t; var u = Math.min(1, (t - t0) / 420); if (!G) return; vaiPra(R.mix(de, ate, R.curva.sai(u))); if (u < 1) solta = requestAnimationFrame(vai); })(performance.now());
}

R.depois(function () {
  cena = R.cena(tr, pinta, { mede: mede, suave: R.TOQUE ? 0 : undefined });   // no toque ela já assenta sozinha, e o arrasto de lado precisa do ponto exato
  if (R.TOQUE) { palco.addEventListener("pointerdown", pega); palco.addEventListener("pointermove", puxa); palco.addEventListener("pointerup", larga); palco.addEventListener("pointercancel", larga); }
  // as sete artes chegam antes da pessoa: fora da tela, de lado, o navegador não as buscaria a tempo
  if (R.VE) new IntersectionObserver(function (es, o) { if (es[es.length - 1].isIntersecting) { o.disconnect(); img.forEach(function (m) { m.loading = "eager"; }); } }, { rootMargin: "150% 0px" }).observe(tr);
});
})(R27); } catch (e) { console.error("06-areas", e); }

/* 07-prova */
try { (function (R) {
"use strict";
/* 07 · os quatro recados batem na parede e marcam a palavra; depois, quem lê, os números, as duas histórias na mesma moldura e o convite. */
var sec = R.$("#prova"); if (!sec || R.CALMO || !R.VE) return;
var parede = R.$(".v7-parede", sec), mural = R.$(".v7-mural", sec), fotos = R.$$(".v7-foto", mural), antes = R.$(".v7-antes", sec), fim = R.$(".v7-fim", sec), orbita = R.$(".v7-orbita", fim), vivos = [], girando = [], trocou = null, chegou = false;

/* um golpe: roda quando o alvo aparece e se desfaz quando a pessoa volta e ele sai por baixo da tela (sair de lado, na fileira, não conta). A margem de cima faz contar também o que a pessoa pulou */
function golpe(alvo, parte, dono, cai) {
  new IntersectionObserver(function (es) {
    var e = es[es.length - 1], esperando = dono.classList.contains("espera");
    if (e.isIntersecting && e.intersectionRatio >= parte * .95) { if (esperando) { dono.classList.remove("espera"); if (cai) cai(); } }
    else if (!e.isIntersecting && e.boundingClientRect.top > innerHeight - 2 && !esperando) { if (cai) solta(); dono.classList.add("espera"); }
  }, { threshold: [0, parte], rootMargin: "99999px 0px 0px" }).observe(alvo);
}
function solta() { vivos.forEach(function (a) { a.cancel(); }); vivos = []; mural.classList.remove("caindo"); }

/* cada painel sobe inteiro, por baixo do título, e bate na parede: o título fica livre em todos os quadros. No celular os quatro batem no mesmo lugar, um em cima do outro, e só então se abrem na fileira, retos */
function bate() {
  solta(); var fila = mural.scrollWidth > mural.clientWidth + 4, x0 = fotos[0].offsetLeft, n = fotos.length,
    lido = fotos.map(function (f) { return fila ? [parseFloat(getComputedStyle(f).getPropertyValue("--q")) || 0, x0 - f.offsetLeft] : [0, 0]; });   // lê tudo antes de escrever
  if (fila) { mural.classList.add("caindo"); mural.scrollLeft = 0; }
  fotos.forEach(function (f, i) {
    var r = lido[i][0], dx = lido[i][1], t0 = (fila ? n - 1 - i : i) * (fila ? 130 : 150), abre = 760 + i * 30, T = fila ? 1300 : t0 + 330, perto = fila ? 1.16 : 1.22;
    var pose = function (y, g, k, d) { return "translate(" + d + "px," + y + "px) rotate(" + g + "deg) scale(" + k + ")"; }, longe = pose(fila ? 46 : 40, r + (i % 2 ? -9 : 9), perto, dx), k = [
      { offset: 0, opacity: 0, transform: longe }, { offset: t0 / T, opacity: 0, transform: longe, easing: "cubic-bezier(.5,0,.85,.45)" },
      { offset: (t0 + 1) / T, opacity: 1 }, { offset: (t0 + 230) / T, opacity: 1, transform: pose(0, r, .97, dx), easing: "ease-out" }, { offset: (t0 + 330) / T, transform: pose(0, r, 1, dx) }];
    if (fila) k.push({ offset: abre / T, transform: pose(0, r, 1, dx), easing: "cubic-bezier(.3,.85,.2,1)" }, { offset: (abre + 430) / T, transform: pose(0, 0, 1, 0) }, { offset: 1, transform: pose(0, 0, 1, 0) });
    k[k.length - 1].opacity = 1; vivos.push(f.animate(k, { duration: T, fill: "backwards" }));
  });
  if (fila) vivos[0].onfinish = function () { mural.classList.remove("caindo"); };
}

/* a órbita em volta de "A sua": o losango dá uma volta inteira na ponta do fio. Os pontos são tirados em passos iguais de caminho, pra ele não adiantar nem atrasar */
var volta = (function () {
  var A = 1.605, B = .545, ini = -50 * Math.PI / 180, n = 720, soma = [0], q = [], k, j = 0, em = function (g) { return [A * Math.cos(g), B * Math.sin(g)]; }, a = em(ini), p = a, c;
  for (k = 1; k <= n; k++) { c = em(ini + k / n * 2 * Math.PI); soma.push(soma[k - 1] + Math.sqrt(Math.pow(c[0] - p[0], 2) + Math.pow(c[1] - p[1], 2))); p = c; }
  for (k = 0; k <= 36; k++) { while (j < n && soma[j] < soma[n] * k / 36) j++; p = em(ini + j / n * 2 * Math.PI); q.push({ transform: "translate(" + (p[0] - a[0]).toFixed(3) + "em," + (p[1] - a[1]).toFixed(3) + "em)" }); }
  return q;
})();
function gira() {
  var t = { duration: 1150, delay: 180, easing: "cubic-bezier(.45,.05,.25,1)", fill: "backwards" }; girando.forEach(function (a) { a.cancel(); });
  girando = [R.$("path", orbita).animate([{ strokeDashoffset: 1 }, { strokeDashoffset: 0 }], t), R.$("i", orbita).animate(volta, t)];
}
/* o convite: no celular só entra depois que a agenda do presidente aparece, porque "a sua" é a sua agenda */
var divide = matchMedia("(max-width:599px)");
function convida() {
  var cedo = divide.matches && !trocou, pode = chegou && !cedo, esperando = fim.classList.contains("espera"); fim.classList.toggle("cedo", cedo);
  if (pode && esperando) { fim.classList.remove("espera"); gira(); } else if (!pode && !esperando) fim.classList.add("espera");
}

R.depois(function () {
  // no computador não há o que arrastar: a fileira sai da ordem do teclado
  var parada = matchMedia("(min-width:1000px)"), foco = function () { mural.tabIndex = parada.matches ? -1 : 0; }; foco(); if (parada.addEventListener) { parada.addEventListener("change", foco); divide.addEventListener("change", convida); }
  golpe(fotos[0], .4, parede, bate);
  golpe(R.$(".v7-quem h3", sec), .45, R.$(".v7-yuri", sec));
  golpe(R.$(".v7-numeros", sec), .4, R.$(".v7-numeros", sec));
  R.cena(antes, function (p) { var t = p > .5; if (t !== trocou) { trocou = t; antes.classList.toggle("troca", t); convida(); } }, { palco: false, suave: 0 });
  new IntersectionObserver(function (es) {
    var e = es[es.length - 1]; if (e.isIntersecting && e.intersectionRatio >= .47) chegou = true; else if (!e.isIntersecting && e.boundingClientRect.top > innerHeight - 2) chegou = false; else return; convida();
  }, { threshold: [0, .5], rootMargin: "99999px 0px 0px" }).observe(fim);
  // as fotos que estão fora da tela, de lado, chegam antes da pessoa
  new IntersectionObserver(function (es, o) { if (es[es.length - 1].isIntersecting) { o.disconnect(); R.$$("img", mural).forEach(function (m) { m.loading = "eager"; }); } }, { rootMargin: "150% 0px" }).observe(mural);
});
})(R27); } catch (e) { console.error("07-prova", e); }

/* 08-preco */
try { (function (R) {
"use strict";
var $ = R.$, REV = R.REV, CALMO = R.CALMO, depois = R.depois, faixa = R.faixa, mix = R.mix, curva = R.curva;
/* ---- o portão do preço: quanto falta até o dia 31 é o quanto ele ainda está aberto ---- */
depois(function () {
  var cena = $("#vao"), fecha = Date.parse(window.REVELADO && window.REVELADO.prazos.encerramento); if (!cena || !fecha) return;
  var falta = function () { var d = Math.max(0, fecha - (REV.agora ? REV.agora() : Date.now())) / 864e5; return d ? Math.min(66, 13 + 34 * Math.pow(d / 5, .7)) : 0; };
  var hoje = falta(), trilho = $(".v8-trilho"), t;
  if (CALMO) { var poe = function () { cena.style.setProperty("--v8-ang", falta().toFixed(1) + "deg"); }; poe(); setInterval(poe, 6e4); return; }

  var ABERTO = 84, e = $(".v8-e", cena), d = $(".v8-d", cena), se = $("i", e), sd = $("i", d), luz = $(".v8-luz", cena), clarao = $(".v8-clarao", cena), ano = $(".v8-ano", cena), portas = $(".v8-portas", cena), papel = $(".v8-papel"), aura = $(".v8-aura", papel), marca = $(".v8-marca", papel), verga = $(".v8-verga", trilho), de = 0;
  t = R.cena(trilho, function (p, v) {
    /* as folhas: começam a fechar quando o portão já ocupa meia tela e param no ângulo de hoje */
    var passo = (v.entra - 1) * .9 + p, f = curva.vai(faixa(passo, -.42, .56)), g = mix(ABERTO, hoje, f), s = (.16 + .62 * g / ABERTO).toFixed(3);
    e.style.transform = "rotateY(" + g.toFixed(2) + "deg)"; d.style.transform = "rotateY(" + (-g).toFixed(2) + "deg)"; se.style.opacity = sd.style.opacity = s;
    luz.style.opacity = f.toFixed(3); clarao.style.opacity = (f * .85).toFixed(3); ano.style.transform = "scale(" + (1.12 - .12 * f).toFixed(4) + ")";
    /* o painel: nasce no vão, do tamanho dele e já com o preço legível, e vem até a pessoa. Antes disso fica fora da tela, pra o botão fixo continuar à mão */
    var q = faixa(p, .12, .98), k = q < .5 ? 2 * q * q : 1 - Math.pow(2 - 2 * q, 2) / 2;
    if (!q) { papel.style.transform = "translate3d(0,220vh,0)"; return; }
    var esc = mix(.34, 1, k); papel.style.transform = "translate3d(0," + (de * (1 - k)).toFixed(1) + "px,0) scale(" + esc.toFixed(4) + ")";
    papel.style.opacity = faixa(q, 0, .03).toFixed(3); aura.style.opacity = mix(1, .6, k).toFixed(3);          // sai do clarão do sol já pronto, e o clarão assenta atrás dele
  }, { mede: function () {
    /* o painel nasce no meio do sol: quanto ele fica acima do lugar final. Em tela baixa ele desce o que falta pra marca não passar em cima do prazo */
    var sol = portas.offsetTop + portas.offsetHeight * .44 - papel.offsetHeight * .17, livre = verga.offsetHeight + 6 + (marca.offsetHeight ? marca.offsetHeight + 11 : 0) * .34;
    de = Math.max(sol, livre) - papel.offsetTop;
  } });
  if (!t) return;
  /* quem chega ao botão pelo teclado chega antes da rolagem: a página vai até onde o papel já está aberto */
  papel.addEventListener("focusin", function (ev) { if (ev.target.matches(":focus-visible")) requestAnimationFrame(function () { scrollTo({ top: R.ponto(t, 1), behavior: "instant" }); }); });
  setInterval(function () { hoje = falta(); t.sujo = true; R.remede(); }, 6e4);
  document.addEventListener("revelado:estado", function () { hoje = falta(); R.remede(); });
});
})(R27); } catch (e) { console.error("08-preco", e); }

/* 09-garantia */
try { (function (R) {
"use strict";
var $ = R.$, $$ = R.$$, CALMO = R.CALMO, depois = R.depois, faixa = R.faixa, curva = R.curva;
/* ---- onze meses: as folhas sobem com a rolagem, a mão circula o dia 1º, o selo bate ---- */
depois(function () {
  var trilho = $(".v9-trilho"), bloco = $("#v9-bloco"); if (!trilho || CALMO) return;
  var sec = $(".v9"), fica = $(".v9-fica", bloco), volta = $(".v9-volta", fica), risco = $("path", volta), mao = $(".v9-mao"), selo = $("#selo"), sombra = $("#v9-sombra"), data = $("#v9-data"), valor = $("#v9-valor"), h = "", VEUS = '<i class="v9-pen"></i><i class="v9-luz"></i>';
  for (var i = 0; i < 11; i++) h += '<div class="v9-folha" style="z-index:' + (13 - i) + '"><p class="v9-mes">' + R.M[i][0] + " <small>2027</small></p>" + R.grade(i, true) + VEUS + "</div>";
  $(".v9-folhas", bloco).insertAdjacentHTML("beforeend", h); fica.insertAdjacentHTML("beforeend", VEUS);
  var folhas = $$(".v9-folha", bloco).filter(function (f) { return f !== fica; }).concat(fica), pen = folhas.map(function (f) { return $(".v9-pen", f); }), luz = folhas.map(function (f) { return $(".v9-luz", f); }), N = 11, L = risco.getTotalLength(), antes = [], g = {}, bateu = true;
  risco.style.strokeDasharray = L + " " + (L + 12); sec.classList.add("v9-vivo");
  function bate(sim) {
    if (sim === bateu) return; bateu = sim; selo.getAnimations().forEach(function (a) { a.cancel(); }); valor.classList.toggle("v9-foi", sim); sombra.classList.toggle("v9-longe", !sim);
    if (sim) {
      selo.style.opacity = ""; selo.animate([{ opacity: 0, transform: "rotate(-5deg) scale(1.75)" }, { opacity: 1, offset: .26 }, { transform: "rotate(7deg) scale(.965)", offset: .72, easing: "ease-out" }, { opacity: 1, transform: "rotate(7deg) scale(1)" }], { duration: 440, easing: "cubic-bezier(.6,0,.9,.5)" });
      bloco.animate([{ transform: "none" }, { transform: "translateY(5px) rotate(.35deg)" }, { transform: "none" }], { duration: 260, delay: 300, easing: "cubic-bezier(.23,1,.32,1)" });
    } else { selo.style.opacity = 0; selo.animate([{ opacity: 1, transform: "rotate(7deg) scale(1)" }, { opacity: 0, transform: "rotate(3deg) scale(1.2)" }], { duration: 160, easing: "ease-out" }); }
  }
  R.cena(trilho, function (p) {
    var x = faixa(p, .02, .48) * (N + .55), k, cobre = 0;            // quantas folhas já subiram; cobre: quanto a folha de cima ainda faz de sombra nesta
    for (k = 0; k <= N; k++) {
      // 0 deitada, à espera · 1 subindo · 2 já foi · 3 longe da vez, apagada debaixo das outras
      var t = k < N ? R.limita((x - k) / 1.55) : 0, e = t < 1 ? t * t * (1.6 - .6 * t) : 1, s = t === 1 ? 2 : t ? 1 : k - x < 2 || k === N ? 0 : 3, f = folhas[k], muda = antes[k] !== s;
      if (muda) { f.style.visibility = s > 1 ? "hidden" : ""; f.classList.toggle("v9-viva", s < 2); if (s !== 1) { f.style.transform = ""; luz[k].style.opacity = 0; } }
      if (s === 1) { f.style.transform = "rotateX(" + (e * 92).toFixed(2) + "deg)"; luz[k].style.opacity = (Math.sqrt(e) * .3).toFixed(3); }
      if (s < 2) pen[k].style.opacity = (cobre * .62).toFixed(3);
      antes[k] = s; cobre = 1 - e;
    }
    var vem = faixa(p, .41, .53), q = faixa(p, .53, .76), vai = faixa(p, .76, .89);
    risco.style.strokeDashoffset = (L * (1 - q)).toFixed(1); risco.style.visibility = q ? "" : "hidden"; data.classList.toggle("v9-foi", q > .97);
    if (!vem || vai === 1) mao.style.visibility = "hidden";
    else {
      var pt = risco.getPointAtLength(L * q), fora = q === 0 ? 1 - curva.sai(vem) : curva.entra(vai) * 1.15;
      mao.style.visibility = "visible"; mao.style.transform = "translate3d(" + (g.x + pt.x / 100 * g.w + fora * g.lx).toFixed(1) + "px," + (g.y + pt.y / 80 * g.h + fora * g.ly).toFixed(1) + "px,0) rotate(" + (fora * 14 + Math.sin(q * 6.28) * 3).toFixed(2) + "deg)";
    }
    bate(p > .87);
  }, { mede: function () {
    var b = $(".v9-parede").getBoundingClientRect(), s = volta.getBoundingClientRect(); g = { x: s.left - b.left, y: s.top - b.top, w: s.width, h: s.height, lx: innerWidth * .6, ly: innerHeight * .55 };
  } });
});
})(R27); } catch (e) { console.error("09-garantia", e); }

/* 10-fim */
try { (function (R) {
"use strict";
var $ = R.$, $$ = R.$$, CALMO = R.CALMO, depois = R.depois, faixa = R.faixa, mix = R.mix, curva = R.curva;
/* ---- o portão do fim: as folhas abrem pra dentro com a rolagem, o sol de metal se parte e o sol da praia aparece no lugar dele ---- */
depois(function () {
  var trilho = $(".v10-trilho"), portao = $(".v10-portao"); if (!trilho || CALMO) return;
  var e = $(".v10-e"), d = $(".v10-d"), se = $("i", e), sd = $("i", d), clarao = $(".v10-clarao"), praia = $(".v10-praia"), fala = $(".v10-fala"), linhas = $$(".v10-linha>span", fala), resto = [$(".v10-frase", fala)].concat($$(".botao,.fechado", fala));
  var PE = 1, ALTO = 0, ESTREITO = false, dito = null, SOLTA = "cubic-bezier(.23,1,.32,1)";
  portao.classList.add("v10-vivo");
  /* o texto entra num golpe só: cada linha do título sobe de dentro dela, depois a frase e o botão. Parado em qualquer ponto, ou está inteiro ou não está.
     Antes disso o bloco fica fora da tela, e o botão fixo continua à mão */
  function some() { fala.style.transform = "translate3d(0,220vh,0)"; }
  function diz(sim) {
    if (sim === dito) return; var primeira = dito === null; dito = sim; linhas.concat(resto, fala).forEach(function (l) { l.getAnimations().forEach(function (a) { a.onfinish = null; a.cancel(); }); });
    if (sim) {
      fala.style.transform = "";
      linhas.forEach(function (l, i) { l.animate([{ transform: "translate3d(0,112%,0)" }, { transform: "none" }], { duration: 620, delay: i * 90, easing: SOLTA, fill: "backwards" }); });
      resto.forEach(function (l, i) { l.animate([{ opacity: 0, transform: "translate3d(0,22px,0)" }, { opacity: 1, transform: "none" }], { duration: 380, delay: 260 + Math.min(i, 1) * 80, easing: SOLTA, fill: "backwards" }); });
    } else if (primeira) some(); else fala.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 140, easing: "ease-out" }).onfinish = some;
  }
  var t = R.cena(trilho, function (p0) {
    var p = Math.min(1, p0 * PE), a = curva.vai(faixa(p, .04, .8)), g = (a * 96).toFixed(2), s = (a * .55).toFixed(3), z = mix(1, 1.6, Math.pow(faixa(p, .1, .8), 2.2)), x = ((z - 1) * 100).toFixed(2); z = z.toFixed(4);
    /* a câmera atravessa o portão: as dobradiças vão embora com as folhas, e nada fica na frente do título */
    e.style.transform = "translate3d(-" + x + "%,0,0) scale(" + z + ") rotateY(" + g + "deg)"; d.style.transform = "translate3d(" + x + "%,0,0) scale(" + z + ") rotateY(-" + g + "deg)"; se.style.opacity = sd.style.opacity = s;
    e.style.visibility = d.style.visibility = p < .8 ? "" : "hidden"; portao.style.visibility = p < .92 ? "" : "hidden";
    clarao.style.opacity = (faixa(p, .02, .18) * (1 - faixa(p, .2, .36))).toFixed(3);
    var pe = PE > 1.001 ? faixa(p0 * PE, 1, PE) : 0, recua = ESTREITO ? .05 * pe : 0;   // o rodapé cobre o pé da pintura: no celular alto ela recua 5%, presa pelo alto; no baixo não, senão a cabeça encosta no botão
    praia.style.transform = "translate3d(0," + (-recua * ALTO / 2).toFixed(1) + "px,0) scale(" + (mix(1.16, 1, curva.sai(faixa(p, .3, 1))) - recua).toFixed(4) + ")";
    diz(p >= .72);
  }, { mede: function (v) {
    var H = v.alto; ALTO = praia.offsetHeight; ESTREITO = innerWidth < 600 && innerHeight >= 740;
    var dur = trilho.offsetHeight - H, pe = parseFloat(getComputedStyle($(".v10")).getPropertyValue("--v10-pe")) || 0; PE = dur / Math.max(1, dur - pe);   // o rodapé sobe com a cena já pronta
  } });
  /* quem chega ao botão pelo teclado chega antes da rolagem: a página vai até a cena pronta */
  fala.addEventListener("focusin", function (ev) { if (ev.target.matches(":focus-visible")) requestAnimationFrame(function () { scrollTo({ top: R.ponto(t, 1 / PE), behavior: "instant" }); }); });
});
})(R27); } catch (e) { console.error("10-fim", e); }
