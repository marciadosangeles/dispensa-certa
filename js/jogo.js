/*
 * Dispensa Certa — gamificação: pontos, níveis e medalhas.
 * Tudo fica salvo só no aparelho (localStorage "dc-jogo").
 *
 * Regras:
 *  - +10 por acerto; +5 a cada 3 acertos seguidos (errar zera a sequência);
 *  - +20 ao concluir um módulo e +20 se for sem erro;
 *  - de cada módulo vale só a melhor tentativa;
 *  - extras: +10 ao abrir o estudo, +5 ao abrir a legislação, +5 por pausa feita (até 6 pausas).
 */
(function () {
  var CHAVE = "dc-jogo";
  var NIVEIS = [
    [0, "Estagiário(a) curioso(a)"],
    [100, "Atendente atento(a)"],
    [250, "Farmacêutico(a) conferente"],
    [450, "Responsável técnico(a)"],
    [620, "Mestre do SNCR"]
  ];
  var MEDALHAS = [
    { id: "primeira", nome: "Primeira dispensa", como: "Acerte a primeira resposta." },
    { id: "estudo", nome: "Bem preparado(a)", como: "Abra a seção de estudo." },
    { id: "norma", nome: "Leitor(a) da norma", como: "Abra a página de legislação." },
    { id: "triagem", nome: "Triagem impecável", como: "Conclua a triagem sem erros." },
    { id: "lince", nome: "Olho de lince", como: "Acerte os 8 casos de balcão." },
    { id: "sequencia", nome: "Sequência de ouro", como: "Acerte 6 respostas seguidas." },
    { id: "pausa", nome: "Pausa consciente", como: "Faça 3 pausas para se movimentar." },
    { id: "mestre", nome: "Mestre do SNCR", como: "Conclua os 6 módulos." }
  ];

  function ler() {
    try { return JSON.parse(localStorage.getItem(CHAVE)) || {}; } catch (e) { return {}; }
  }
  var st = ler();
  st.mod = st.mod || {}; st.ext = st.ext || {}; st.med = st.med || {};
  function salvar() { try { localStorage.setItem(CHAVE, JSON.stringify(st)); } catch (e) {} }

  var ouvintes = [];
  function avisar(tipo, dados) { ouvintes.forEach(function (f) { f(tipo, dados); }); }

  function extras() {
    return (st.ext.estudo ? 10 : 0) + (st.ext.legislacao ? 5 : 0) + Math.min(st.ext.pausas || 0, 6) * 5;
  }
  function total() {
    var s = extras();
    Object.keys(st.mod).forEach(function (k) { s += st.mod[k].melhor || 0; });
    return s;
  }
  function nivel(pts) {
    pts = pts === undefined ? total() : pts;
    var i = 0;
    for (var n = 0; n < NIVEIS.length; n++) if (pts >= NIVEIS[n][0]) i = n;
    var prox = NIVEIS[i + 1];
    return {
      indice: i, nome: NIVEIS[i][1], min: NIVEIS[i][0],
      proximo: prox ? prox[1] : null, falta: prox ? prox[0] - pts : 0,
      progresso: prox ? (pts - NIVEIS[i][0]) / (prox[0] - NIVEIS[i][0]) : 1
    };
  }

  var nivelAntes = nivel().indice;
  function conferirNivel() {
    var n = nivel();
    if (n.indice > nivelAntes) { nivelAntes = n.indice; avisar("nivel", n); }
    else nivelAntes = n.indice;
  }
  function medalha(id) {
    if (st.med[id]) return;
    st.med[id] = new Date().toISOString(); salvar();
    var m = MEDALHAS.filter(function (x) { return x.id === id; })[0];
    avisar("medalha", m);
  }

  /* Tentativa em andamento */
  var rodada = null;
  function inicio(modulo) { rodada = { modulo: modulo, pts: 0, seq: 0, erros: 0, acertos: 0 }; avisar("rodada", rodada); }
  function resposta(acertou) {
    if (!rodada) return 0;
    var ganho = 0;
    if (acertou) {
      rodada.acertos++; rodada.seq++; ganho = 10;
      if (rodada.seq % 3 === 0) ganho += 5;
      medalha("primeira");
      if (rodada.seq >= 6) medalha("sequencia");
    } else { rodada.seq = 0; rodada.erros++; }
    rodada.pts += ganho;
    avisar("ponto", { ganho: ganho, bonus: acertou && rodada.seq % 3 === 0, rodada: rodada });
    return ganho;
  }
  function fim(modulo, totalQuestoes) {
    if (!rodada || rodada.modulo !== modulo) return null;
    var r = rodada; rodada = null;
    var bonus = 20 + (r.erros === 0 ? 20 : 0);
    r.pts += bonus;
    var antes = (st.mod[modulo] && st.mod[modulo].melhor) || 0;
    var recorde = r.pts > antes;
    st.mod[modulo] = { melhor: Math.max(antes, r.pts), tentativas: ((st.mod[modulo] && st.mod[modulo].tentativas) || 0) + 1 };
    salvar();
    if (modulo === "triagem" && r.erros === 0) medalha("triagem");
    if (modulo === "casos" && r.acertos === totalQuestoes && totalQuestoes === 8) medalha("lince");
    conferirNivel();
    avisar("total", total());
    return { pts: r.pts, bonus: bonus, perfeito: r.erros === 0, recorde: recorde && antes > 0, melhor: st.mod[modulo].melhor, primeira: antes === 0 };
  }
  function extra(tipo) {
    if (tipo === "estudo" && !st.ext.estudo) { st.ext.estudo = true; medalha("estudo"); }
    else if (tipo === "legislacao" && !st.ext.legislacao) { st.ext.legislacao = true; medalha("norma"); }
    else if (tipo === "pausa") { st.ext.pausas = (st.ext.pausas || 0) + 1; if (st.ext.pausas >= 3) medalha("pausa"); }
    else return;
    salvar(); conferirNivel(); avisar("total", total());
  }
  function concluiuTudo() { medalha("mestre"); conferirNivel(); }

  window.DCJogo = {
    NIVEIS: NIVEIS, MEDALHAS: MEDALHAS,
    total: total, nivel: nivel, extras: extras,
    inicio: inicio, resposta: resposta, fim: fim, extra: extra, concluiuTudo: concluiuTudo,
    rodada: function () { return rodada; },
    modulo: function (id) { return st.mod[id] || null; },
    medalhas: function () { return st.med; },
    ouvir: function (f) { ouvintes.push(f); }
  };
})();
