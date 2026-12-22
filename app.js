/* Missão Estudo — motor do site (tela da criança + área dos pais) */
(function () {
  'use strict';
  const C = window.CONTEUDO;
  const CHAVE = 'missao-estudo-v1';
  const MAT = {
    port: { nome: 'Português', ic: '📖' }, mat: { nome: 'Matemática', ic: '🔢' },
    ing: { nome: 'Inglês', ic: '🗣️' }, nat: { nome: 'Natureza e mundo', ic: '🌍' },
    diag: { nome: 'Teste de entrada', ic: '🧪' }
  };
  const SEMANA_PADRAO = { 1: ['port', 'mat'], 2: ['ing', 'nat'], 3: ['port', 'mat'], 4: ['ing', 'port'], 5: ['mat', 'nat'] };
  const DIAS = ['domingo', 'segunda', 'terça', 'quarta', 'quinta', 'sexta', 'sábado'];
  const VIAGEM = [
    { p: 'lua', n: 'Lua', e: 10 }, { p: 'marte', n: 'Marte', e: 40 }, { p: 'venus', n: 'Vênus', e: 80 },
    { p: 'mercurio', n: 'Mercúrio', e: 130 }, { p: 'jupiter', n: 'Júpiter', e: 190 }, { p: 'saturno', n: 'Saturno', e: 260 },
    { p: 'urano', n: 'Urano', e: 340 }, { p: 'netuno', n: 'Netuno', e: 420 }
  ];
  const ELOGIOS = ['Isso aí, {nome}!', 'Muito bem!', 'Uau, acertou!', 'Miau! Perfeito!', 'Você é um astronauta craque!', 'Mandou bem!', 'Show de bola!'];
  const QUASE = ['Quase! Tente de novo.', 'Hmm, não é essa. Tente outra!', 'Ops! Pense mais um pouquinho.'];

  /* ---------- datas ---------- */
  const iso = d => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  const agora = () => (window.__HOJE ? new Date(window.__HOJE + 'T12:00:00') : new Date());
  const hoje = () => iso(agora());
  const deIso = s => new Date(s + 'T12:00:00');
  const segundaDe = s => { const d = deIso(s); d.setDate(d.getDate() - ((d.getDay() + 6) % 7)); return iso(d); };
  const somaDias = (s, n) => { const d = deIso(s); d.setDate(d.getDate() + n); return iso(d); };
  const dataBR = s => s ? s.slice(8, 10) + '/' + s.slice(5, 7) : '';

  /* ---------- estado ---------- */
  const padrao = () => ({ v: 1, nome: '', gato: 'Miau', vozes: {}, pin: '', limiteMin: 30, velocidade: 0.9, inicio: '',
    semana: JSON.parse(JSON.stringify(SEMANA_PADRAO)), trocas: {}, aulas: {}, missoes: {}, tela: {}, extra: {}, estrelas: 0, diag: null,
    turbo: {}, desafioModo: 'auto', ditado: true });
  function carregar() {
    try { const x = JSON.parse(localStorage.getItem(CHAVE)); if (x && x.v) return Object.assign(padrao(), x); } catch (e) { }
    return padrao();
  }
  let S = carregar();
  const NV = window.Nuvem || { ativa: false, ligada: () => false, dosPais: () => false, agendar() { }, comecar() { } };
  function salvar(soTempo) {
    S.atualizado = Date.now();
    try { localStorage.setItem(CHAVE, JSON.stringify(S)); } catch (e) { }
    if (soTempo !== true) NV.agendar();   // o tempo de tela vai junto no envio de 30 em 30 s
  }
  window.__estado = () => S;
  window.__recarregar = () => { S = carregar(); inicio(); };

  /* ---------- utilidades ---------- */
  const app = document.getElementById('app');
  const N = t => String(t == null ? '' : t).replace(/\{nome\}/g, S.nome || 'astronauta').replace(/\{gato\}/g, S.gato);
  const mostra = t => N(t).replace(/\[en:([^\]]+)\]/g, '🔊');
  const RX_EMO = /[\p{Extended_Pictographic}\u{1F1E6}-\u{1F1FF}\u200d\ufe0f\u20e3]/gu;
  const limpa = t => String(t).replace(/<[^>]+>/g, ' ').replace(RX_EMO, '').replace(/\s+/g, ' ').trim();
  const soEmoji = t => !/</.test(t) && t.replace(/\s/g, '').length > 0 && t.replace(RX_EMO, '').replace(/\s/g, '') === '';
  const esc = t => String(t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const sorteia = a => a[Math.floor(Math.random() * a.length)];
  function embaralha(a, diferenteDe) {
    let b;
    for (let k = 0; k < 8; k++) {
      b = a.slice();
      for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; }
      if (!diferenteDe || b.length < 2 || b.some((x, i) => x !== diferenteDe[i])) break;
    }
    return b;
  }
  let geracao = 0;
  let telaAtual = '', mudo = false;
  function tela(html) { geracao++; telaAtual = ''; app.innerHTML = html; window.scrollTo(0, 0); }
  /* espera e só continua se a tela não mudou nesse meio tempo */
  function depois(ms, fn) { const g = geracao; setTimeout(() => { if (g === geracao) fn(); }, ms); }
  const on = (sel, fn) => app.querySelectorAll(sel).forEach(el => el.addEventListener('click', fn));

  /* ---------- voz ---------- */
  let vozes = [];
  const temVoz = 'speechSynthesis' in window;
  function carregaVozes() { if (temVoz) vozes = speechSynthesis.getVoices(); }
  if (temVoz) { carregaVozes(); speechSynthesis.onvoiceschanged = carregaVozes; }
  const vozesDe = l => vozes.filter(v => v.lang.replace('_', '-').toLowerCase().startsWith(l === 'en' ? 'en' : 'pt'));
  function voz(l) {
    if (!vozes.length) carregaVozes();
    const esc = S.vozes && S.vozes[l];
    if (esc) { const v = vozes.find(z => z.name === esc); if (v) return v; }
    const alvo = l === 'en' ? ['en-us', 'en-gb', 'en'] : ['pt-br', 'pt'];
    for (const a of alvo) {
      const lista = vozes.filter(v => v.lang.replace('_', '-').toLowerCase().startsWith(a));
      if (lista.length) return lista.find(v => /google|natural|online/i.test(v.name)) || lista[0];
    }
    return null;
  }
  function falar(t, cb) {
    if (mudo) return;
    if (!temVoz || !t) { if (cb) cb(); return; }
    const s = N(t), partes = [];
    s.replace(/\[en:([^\]]+)\]|([^\[]+)/g, (m, en, pt) => {
      if (en) partes.push({ l: 'en', t: en }); else if (pt && limpa(pt)) partes.push({ l: 'pt', t: limpa(pt) });
    });
    speechSynthesis.cancel();
    setTimeout(() => partes.forEach((p, i) => {
      const u = new SpeechSynthesisUtterance(p.t);
      u.lang = p.l === 'en' ? 'en-US' : 'pt-BR';
      const v = voz(p.l); if (v) u.voice = v;
      u.rate = p.l === 'en' ? Math.min(S.velocidade, 0.85) : S.velocidade;
      if (i === partes.length - 1 && cb) u.onend = cb;
      speechSynthesis.speak(u);
    }), 80);
  }
  document.addEventListener('visibilitychange', () => { if (document.hidden && temVoz) speechSynthesis.cancel(); });

  /* ---------- sons ---------- */
  let ac;
  function som(tipo) {
    try {
      ac = ac || new (window.AudioContext || window.webkitAudioContext)();
      const notas = tipo === 'certo' ? [660, 990] : tipo === 'errado' ? [260, 200] : [523, 659, 784, 1047];
      notas.forEach((f, i) => {
        const o = ac.createOscillator(), g = ac.createGain(), t0 = ac.currentTime + i * 0.12;
        o.type = tipo === 'errado' ? 'triangle' : 'sine'; o.frequency.value = f;
        g.gain.setValueAtTime(0.0001, t0); g.gain.exponentialRampToValueAtTime(0.22, t0 + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.28);
        o.connect(g).connect(ac.destination); o.start(t0); o.stop(t0 + 0.3);
      });
    } catch (e) { }
  }

  /* ---------- tempo de tela ---------- */
  let contando = false;
  setInterval(() => {
    if (contando && document.visibilityState === 'visible') {
      const d = hoje(); S.tela[d] = (S.tela[d] || 0) + 1;
      if (S.tela[d] % 15 === 0) salvar(true);
    }
  }, 1000);
  const limiteSeg = () => (S.limiteMin + (S.extra[hoje()] || 0)) * 60;
  const usadoSeg = () => S.tela[hoje()] || 0;
  const tempoAcabou = () => usadoSeg() >= limiteSeg();
  const mmss = s => Math.floor(s / 60) + ' min' + (s % 60 ? ' ' + (s % 60) + ' s' : '');

  /* ---------- plano do dia ---------- */
  const materiasDe = d => S.trocas[d] || S.semana[deIso(d).getDay()] || [];
  const proximaAula = m => (C.ordem[m] || []).find(id => !S.aulas[id]) || null;
  const feitasNoDia = d => Object.keys(S.aulas).filter(id => S.aulas[id].data === d && C.aulas[id] && C.aulas[id].m !== 'diag');
  const materiaFeitaHoje = m => feitasNoDia(hoje()).some(id => C.aulas[id].m === m && !S.aulas[id].extra);
  const semanaAtual = () => S.inicio ? Math.floor((deIso(segundaDe(hoje())) - deIso(S.inicio)) / (7 * 864e5)) + 1 : 1;
  const missoesPendentes = () => Object.keys(S.aulas).filter(id => C.aulas[id] && C.aulas[id].missao && !S.missoes[id]);
  /* desafio: automático = liga quando ele acerta tudo, desliga se ficar abaixo de 70% */
  const turboDe = m => S.desafioModo === 'sempre' ? true : S.desafioModo === 'nunca' ? false : S.turbo[m] !== false;
  function planetaAtual() { let r = null; VIAGEM.forEach(v => { if (S.estrelas >= v.e) r = v; }); return r; }
  const proximoPlaneta = () => VIAGEM.find(v => S.estrelas < v.e) || null;

  /* ---------- desenhos ---------- */
  function gato(cls = 'gato flutua') {
    return `<svg class="${cls}" viewBox="0 0 200 200" aria-hidden="true">
<circle cx="100" cy="94" r="80" fill="rgba(150,200,255,.18)"/>
<path d="M56 74 L64 30 L92 60 Z" fill="#f29a3a"/><path d="M144 74 L136 30 L108 60 Z" fill="#f29a3a"/>
<path d="M63 64 L68 42 L84 60Z" fill="#ffc9a8"/><path d="M137 64 L132 42 L116 60Z" fill="#ffc9a8"/>
<ellipse cx="100" cy="98" rx="54" ry="47" fill="#f29a3a"/>
<path d="M84 56 q16 10 32 0 M90 64 q10 6 20 0" stroke="#d97a1e" stroke-width="5" fill="none" stroke-linecap="round"/>
<ellipse cx="80" cy="95" rx="9" ry="12" fill="#1a2350"/><ellipse cx="120" cy="95" rx="9" ry="12" fill="#1a2350"/>
<circle cx="83" cy="90" r="3.6" fill="#fff"/><circle cx="123" cy="90" r="3.6" fill="#fff"/>
<path d="M94 110 h12 l-6 7z" fill="#ff6b8a"/>
<path d="M100 117 q-6 8 -14 4 M100 117 q6 8 14 4" stroke="#1a2350" stroke-width="3" fill="none" stroke-linecap="round"/>
<path d="M58 110 h-26 M58 118 l-24 6 M142 110 h26 M142 118 l24 6" stroke="#fff" stroke-width="2.5" stroke-linecap="round"/>
<path d="M42 166 q58 -32 116 0 v34 h-116z" fill="#f4f6ff"/><circle cx="100" cy="182" r="8" fill="#4cc9f0"/>
<circle cx="100" cy="94" r="80" fill="none" stroke="#e8eefc" stroke-width="7"/>
<path d="M38 62 a72 72 0 0 1 42 -42" stroke="#fff" stroke-width="7" fill="none" stroke-linecap="round" opacity=".75"/>
</svg>`;
  }
  const plan = (p, extra = '') => `<span class="pl pl-${p} ${extra}"></span>`;

  function ceu() {
    const c = document.getElementById('ceu'); if (!c) return;
    const w = c.width = innerWidth, h = c.height = innerHeight, x = c.getContext('2d');
    x.clearRect(0, 0, w, h);
    for (let i = 0; i < Math.round(w * h / 5000); i++) {
      x.globalAlpha = 0.25 + Math.random() * 0.7; x.fillStyle = '#fff';
      x.beginPath(); x.arc(Math.random() * w, Math.random() * h, Math.random() * 1.6 + 0.3, 0, 7); x.fill();
    }
  }
  addEventListener('resize', ceu);

  /* =================== TELAS DA CRIANÇA =================== */
  function inicio() {
    contando = false;
    if (!S.nome) return pedirNome();
    if (NV.dosPais()) return pedirPin(areaPais);   // celular dos pais: não gasta o tempo de tela dele
    if (!S.diag) return boasVindas();
    if (tempoAcabou()) return fimDoTempo();
    contando = true;
    const d = hoje(), dow = deIso(d).getDay(), mats = materiasDe(d);
    const usado = usadoSeg(), lim = limiteSeg(), comb = Math.max(0, 1 - usado / lim);
    const todasFeitas = mats.length && mats.every(materiaFeitaHoje);
    const atual = planetaAtual(), prox = proximoPlaneta();
    const sem = semanaAtual();
    let cards = mats.map(m => cardMateria(m, false)).join('');
    let msg;
    if (!mats.length) msg = `Hoje é ${DIAS[dow]}, dia de descanso! Se quiser, faça uma aula extra.`;
    else if (todasFeitas) msg = `Missão do dia completa, ${S.nome}! O foguete agradece! 🚀`;
    else msg = `Hoje é ${DIAS[dow]}. Vamos estudar ${mats.map(m => MAT[m].nome).join(' e ')}?`;
    const extras = (!mats.length || todasFeitas) ? Object.keys(C.ordem).filter(m => !mats.includes(m) || todasFeitas).filter(m => proximaAula(m)) : [];
    const pend = missoesPendentes().length;
    tela(`
      <div class="topo">
        <div class="tit"><h1>Oi, ${esc(S.nome)}!</h1><div class="sub">Semana ${sem} de ${C.semanasPeriodo} · Período ${C.periodo}</div></div>
        <span class="pill">⭐ ${S.estrelas}</span>
      </div>
      <div class="fala-gato">${gato()}<div class="balao" id="msg">${esc(msg)}</div></div>
      <div class="materias">${cards}</div>
      ${extras.length ? `<h2 style="margin:22px 0 4px;font-size:24px;color:var(--suave)">Aula extra (se quiser)</h2><div class="materias">${extras.map(m => cardMateria(m, true)).join('')}</div>` : ''}
      <div style="display:flex;gap:16px;align-items:center;justify-content:space-between;flex-wrap:wrap;margin-top:22px">
        <div class="combustivel">⛽ Combustível de hoje <span class="barra"><i style="width:${Math.round(comb * 100)}%"></i></span></div>
        ${pend ? `<button class="btn ouro peq" id="bt-missoes">🎯 Missões para fazer: ${pend}</button>` : ''}
      </div>
      <div class="viagem" title="Viagem pelo Sistema Solar">
        <span class="rk">🌍</span>
        ${VIAGEM.map(v => `<span class="plnome">${plan(v.p, S.estrelas >= v.e ? '' : 'nao')}</span>`).join('<span style="opacity:.4">·</span>')}
      </div>
      <div style="text-align:center;color:var(--suave);font-size:19px;margin-top:6px">
        ${atual ? `🚀 Você já chegou em ${atual.n}! ` : ''}${prox ? `Faltam ${prox.e - S.estrelas} ⭐ para chegar em ${prox.n}.` : 'Você visitou todos os planetas! 🏆'}
      </div>
      <button class="canto" id="bt-pais">👨‍👩‍👦 Pais</button>
    `);
    telaAtual = 'inicio';
    on('[data-aula]', ev => {
      const id = ev.currentTarget.dataset.aula, ex = ev.currentTarget.dataset.extra === '1';
      if (tempoAcabou()) return fimDoTempo();
      rodarAula(C.aulas[id], { extra: ex });
    });
    on('#bt-pais', () => pedirPin(areaPais));
    on('#bt-missoes', listaMissoes);
    on('#msg', () => falar(msg));
    falar(msg);
  }

  function cardMateria(m, extra) {
    const feito = !extra && materiaFeitaHoje(m), id = proximaAula(m), a = id && C.aulas[id];
    const sub = feito ? 'Feito hoje!' : a ? esc(a.titulo) : 'Aulas novas em breve 🛠️';
    const clic = !feito && a ? `data-aula="${id}" data-extra="${extra ? 1 : 0}"` : 'disabled';
    return `<button class="mcard c-${m} ${feito ? 'feito' : ''}" ${clic}><span class="ic">${MAT[m].ic}</span><span>${MAT[m].nome}<small>${sub}</small></span></button>`;
  }

  function pedirNome() {
    contando = false;
    tela(`<div class="centro">
      <div class="fala-gato">${gato()}<div class="balao">Olá, família! Antes de começar: como a criança se chama?</div></div>
      <form id="f-nome" style="display:flex;gap:12px;flex-wrap:wrap;justify-content:center">
        <input id="in-nome1" autocomplete="off" placeholder="Nome ou apelido" style="font:inherit;font-size:28px;padding:12px 18px;border-radius:18px;border:0;width:min(320px,80vw)">
        <button class="btn grande verde">Pronto ▶</button>
      </form>
      <div style="color:var(--suave);font-size:18px;max-width:560px">Dá para mudar o nome depois, na área dos pais.</div>
      ${NV.ativa && !NV.ligada() ? '<button class="btn claro peq" id="bt-entrar">Já usamos em outro aparelho: entrar</button>' : ''}
    </div>`);
    on('#bt-entrar', () => telaEntrar(inicio));
    app.querySelector('#f-nome').addEventListener('submit', ev => {
      ev.preventDefault();
      const n = app.querySelector('#in-nome1').value.trim(); if (!n) return;
      S.nome = n.charAt(0).toUpperCase() + n.slice(1); salvar(); inicio();
    });
  }

  function boasVindas() {
    contando = false;
    const msg = `Oi, ${S.nome}! Eu sou o ${S.gato}, o gato astronauta. Vamos viajar pelo espaço aprendendo? Primeiro, um teste rapidinho para eu saber tudo o que você já sabe!`;
    tela(`<div class="centro">
      <div class="fala-gato">${gato()}<div class="balao">${esc(msg)}</div></div>
      <button class="btn grande verde" id="bt-ir">Vamos lá! 🚀</button>
      </div><button class="canto" id="bt-pais">👨‍👩‍👦 Pais</button>`);
    on('#bt-ir', () => { som('festa'); rodarAula(C.diag, {}); });
    on('#bt-pais', () => pedirPin(areaPais));
    setTimeout(() => falar(msg), 300);
  }

  function fimDoTempo() {
    contando = false;
    const msg = `O combustível do foguete acabou por hoje, ${S.nome}! Amanhã a gente continua a viagem. Agora é hora de brincar longe da tela!`;
    tela(`<div class="centro">
      <div class="fala-gato">${gato('gato')}<div class="balao">😴 ${esc(msg)}</div></div>
      <div class="pill">⭐ ${S.estrelas} estrelas</div>
      ${missoesPendentes().length ? `<button class="btn ouro" id="bt-missoes">🎯 Ver missões fora da tela</button>` : ''}
      </div><button class="canto" id="bt-pais">👨‍👩‍👦 Pais</button>`);
    telaAtual = 'fim';
    on('#bt-pais', () => pedirPin(areaPais));
    on('#bt-missoes', listaMissoes);
    falar(msg);
  }

  /* ---------- aula ---------- */
  function rodarAula(a, op) {
    const comDesafio = a.desafio && a.desafio.length && (op.previa || turboDe(a.m));
    const exs = a.ex.concat(comDesafio ? a.desafio.map(x => Object.assign({}, x, { desafio: true })) : []);
    const run = { a, ex: exs, previa: !!op.previa, extra: !!op.extra, i: 0, acertos: 0, dAc: 0, dTot: comDesafio ? a.desafio.length : 0, res: [], erros: [], ganhas: 0, t0: Date.now() };
    contando = !run.previa;
    mostrarSlide(run, 0);
  }
  function topoAula(run, frac) {
    return `<div class="aula-topo">
      <button class="icone-btn" id="bt-casa" title="Voltar">🏠</button>
      <span class="pill">${MAT[run.a.m].ic} ${esc(run.a.titulo)}</span>
      ${run.previa ? '<span class="pill" style="background:#7a2a2a">PRÉVIA</span>' : ''}
      <span class="prog"><i style="width:${Math.round(frac * 100)}%"></i></span>
      <button class="icone-btn" id="bt-ouvir" title="Ouvir de novo">🔊</button>
    </div>`;
  }
  function sair(run) { if (temVoz) speechSynthesis.cancel(); run.previa ? areaPais('previa') : inicio(); }

  function mostrarSlide(run, k) {
    const sl = run.a.slides[k], ult = k === run.a.slides.length - 1;
    tela(`${topoAula(run, 0)}
      <div class="centro">
        ${sl.visual ? `<div class="visual ${sl.miudo ? 'miudo' : ''}">${N(sl.visual)}</div>` : ''}
        ${sl.texto ? `<div class="texto-ler ${sl.longo ? 'longo' : ''}">${N(sl.texto)}</div>` : ''}
        <div class="fala-gato">${gato('gato')}<div class="balao">${esc(mostra(sl.fala))}</div></div>
        <div style="display:flex;gap:16px">
          ${k > 0 ? '<button class="btn claro" id="bt-volta">◀</button>' : ''}
          <button class="btn grande verde" id="bt-prox">${ult ? 'Vamos praticar! ▶' : 'Próximo ▶'}</button>
        </div>
      </div>`);
    on('#bt-casa', () => sair(run));
    on('#bt-ouvir', () => falar(sl.fala));
    on('#bt-volta', () => mostrarSlide(run, k - 1));
    on('#bt-prox', () => ult ? mostrarEx(run) : mostrarSlide(run, k + 1));
    falar(sl.fala);
  }

  function mostrarEx(run) {
    if (run.i >= run.ex.length) return resultado(run);
    if (!run.previa && tempoAcabou() && run.i === 0) return fimDoTempo();
    const x = run.ex[run.i];
    if (x.desafio && !run.avisou) { run.avisou = true; return avisoDesafio(run); }
    window.__exAtual = x;
    (x.tipo === 's' ? exSeq : exEscolha)(run, x);
  }

  function avisoDesafio(run) {
    window.__exAtual = { tipo: 'aviso' };
    const perf = run.acertos === run.a.ex.length;
    const msg = (perf ? `Você acertou tudo, ${S.nome}! ` : `Muito bem, ${S.nome}! `) + 'Agora vem o desafio: perguntas mais difíceis. Cada acerto vale mais uma estrela!';
    tela(`${topoAula(run, run.i / run.ex.length)}
      <div class="centro">
        <div class="visual">🔥</div>
        <div class="fala-gato">${gato()}<div class="balao">${esc(msg)}</div></div>
        <button class="btn grande ouro" id="bt-desafio">Bora! 🔥</button>
      </div>`);
    on('#bt-casa', () => sair(run));
    on('#bt-ouvir', () => falar(msg));
    on('#bt-desafio', () => { som('festa'); window.__exAtual = run.ex[run.i]; (run.ex[run.i].tipo === 's' ? exSeq : exEscolha)(run, run.ex[run.i]); });
    falar(msg);
  }

  /* ditado: nas aulas de montar palavra, a palavra não aparece escrita, só falada */
  const ehDitado = (run, x) => S.ditado !== false && run.a.m === 'port' && x.tipo === 's' && x.itens !== 'NOME' && (x.ditado || /^Monte a palavra/.test(x.fala));
  const falaDe = (run, x) => ehDitado(run, x) ? x.fala.replace(/[A-ZÁÂÃÉÊÍÓÔÕÚÇ]{2,}/g, w => w.toLowerCase()) : x.fala;

  function cabecalhoEx(run, x) {
    const pergunta = ehDitado(run, x) ? (x.ditado ? '🔊 Ouça a frase e monte!' : '🔊 Ouça a palavra e monte!') : mostra(x.fala);
    return `${topoAula(run, run.i / run.ex.length)}
      <div class="centro">
        ${x.desafio ? '<span class="pill" style="background:#b5471b">🔥 Desafio</span>' : ''}
        <div class="pergunta">${esc(pergunta)}</div>
        ${x.visual ? `<div class="visual ${x.miudo ? 'miudo' : ''}">${N(x.visual)}</div>` : ''}
        ${x.texto ? `<div class="texto-ler ${x.longo ? 'longo' : ''}">${N(x.texto)}</div>` : ''}`;
  }

  function exEscolha(run, x) {
    const ops = embaralha(x.ops.map(t => ({ t: N(t.replace(/^\*/, '')), certo: t.startsWith('*') })));
    let tent = 0, fim = false;
    tela(`${cabecalhoEx(run, x)}
        <div class="opcoes">${ops.map((o, k) => `<button class="op ${soEmoji(o.t) ? 'emoji' : ''}" data-k="${k}">${o.t}</button>`).join('')}</div>
      </div>`);
    on('#bt-casa', () => sair(run));
    on('#bt-ouvir', () => falar(falaDe(run, x)));
    on('.op', ev => {
      if (fim) return;
      const b = ev.currentTarget, o = ops[+b.dataset.k];
      if (o.certo) {
        fim = true; b.classList.remove('dica'); b.classList.add('certo');
        acertou(run, tent === 0, b);
      } else {
        if (b.classList.contains('errado')) return;
        tent++; b.classList.add('errado'); som('errado');
        if (tent === 1) run.erros.push({ p: (x.desafio ? '🔥 ' : '') + limpa(mostra(x.fala)) + (x.texto ? ' — "' + limpa(N(x.texto)) + '"' : ''), r: limpa(o.t) || o.t });
        if (tent >= 2) {
          const k = ops.findIndex(z => z.certo), bc = app.querySelector(`.op[data-k="${k}"]`);
          bc.classList.add('dica');
          const nome = limpa(ops[k].t);
          falar(nome ? 'A resposta certa é: ' + nome + '. Toque nela!' : 'Olha a resposta certa brilhando. Toque nela!');
        } else falar(x.dica || sorteia(QUASE));
      }
    });
    falar(falaDe(run, x));
  }

  function exSeq(run, x) {
    const itens = x.itens === 'NOME' ? Array.from(S.nome.toUpperCase().replace(/\s+/g, '')) : x.itens.map(N);
    const base = itens.concat(x.extras || []).map((t, k) => ({ t, k }));
    const fichas = embaralha(base, base);
    let pos = 0, erros = 0;
    tela(`${cabecalhoEx(run, x)}
        <div class="slots">${itens.map((_, k) => `<span class="slot" data-s="${k}"></span>`).join('')}</div>
        <div class="opcoes">${fichas.map((f, k) => `<button class="op seq ${soEmoji(f.t) ? 'emoji' : ''}" data-k="${k}">${f.t}</button>`).join('')}</div>
      </div>`);
    on('#bt-casa', () => sair(run));
    on('#bt-ouvir', () => falar(falaDe(run, x)));
    on('.op', ev => {
      if (pos >= itens.length) return;
      const b = ev.currentTarget, f = fichas[+b.dataset.k];
      if (f.t === itens[pos]) {
        const s = app.querySelector(`.slot[data-s="${pos}"]`); s.innerHTML = f.t; s.classList.add('cheio');
        b.classList.add('usado'); b.classList.remove('dica'); pos++; som('certo');
        app.querySelectorAll('.op.dica').forEach(z => z.classList.remove('dica'));
        if (pos === itens.length) acertou(run, erros === 0, null);
      } else {
        erros++; b.classList.remove('errado'); void b.offsetWidth; b.classList.add('errado'); som('errado');
        setTimeout(() => b.classList.remove('errado'), 450);
        if (erros === 1) run.erros.push({ p: (x.desafio ? '🔥 ' : '') + limpa(mostra(x.fala)), r: 'errou a ordem (tocou ' + (limpa(f.t) || f.t) + ')' });
        if (erros >= 3) {
          const k = fichas.findIndex((z, i) => z.t === itens[pos] && !app.querySelector(`.op[data-k="${i}"]`).classList.contains('usado'));
          if (k >= 0) app.querySelector(`.op[data-k="${k}"]`).classList.add('dica');
          falar('Olha a próxima brilhando!');
        } else falar(sorteia(QUASE));
      }
    });
    falar(falaDe(run, x));
  }

  function acertou(run, primeira, el) {
    run.res.push(primeira);
    if (primeira) { if (run.ex[run.i].desafio) run.dAc++; else run.acertos++; run.ganhas++; voaEstrela(el); }
    som('certo');
    falar(primeira ? sorteia(ELOGIOS) : 'Isso! Agora você sabe!');
    depois(primeira ? 1500 : 1300, () => { run.i++; mostrarEx(run); });
  }
  function voaEstrela(el) {
    const r = el ? el.getBoundingClientRect() : { left: innerWidth / 2, top: innerHeight / 2, width: 0, height: 0 };
    const s = document.createElement('div'); s.className = 'estrela-voa'; s.textContent = '⭐';
    s.style.left = (r.left + r.width / 2 - 30) + 'px'; s.style.top = (r.top + r.height / 2 - 30) + 'px';
    s.style.setProperty('--dx', (innerWidth - 80 - r.left - r.width / 2) + 'px');
    s.style.setProperty('--dy', (20 - r.top - r.height / 2) + 'px');
    document.body.appendChild(s); setTimeout(() => s.remove(), 1100);
  }

  function resultado(run) {
    const a = run.a, total = a.ex.length;
    let chegou = null;
    if (!run.previa) {
      const antes = S.estrelas;
      S.estrelas += run.ganhas;
      chegou = VIAGEM.filter(v => antes < v.e && S.estrelas >= v.e).pop() || null;
      const reg = { data: hoje(), acertos: run.acertos, total, erros: run.erros, seg: Math.round((Date.now() - run.t0) / 1000) };
      if (run.extra) reg.extra = true;
      if (run.dTot) reg.desafio = { ac: run.dAc, t: run.dTot };
      if (a.m !== 'diag') {
        const pct = run.acertos / total;
        if (pct === 1) S.turbo[a.m] = true; else if (pct < 0.7) S.turbo[a.m] = false;
      }
      if (a.id === 'diag') {
        const area = n => { let ac = 0, t = 0; a.ex.forEach((x, i) => { if (x.area === n) { t++; if (run.res[i]) ac++; } }); return { ac, t }; };
        const det = a.ex.map((x, i) => ({ p: limpa(mostra(x.fala)), ok: !!run.res[i], area: x.area }));
        S.diag = { data: hoje(), leitura: area('leitura'), contas: area('contas'), det };
        if (!S.inicio) S.inicio = segundaDe(hoje());
      } else S.aulas[a.id] = reg;
      salvar();
    }
    contando = false;
    som('festa');
    const msg = a.id === 'diag'
      ? `Pronto, ${S.nome}! Agora eu sei tudo o que você já sabe. A viagem vai começar!`
      : (run.acertos === total ? `Uau! Acertou tudo de primeira! Você ganhou ${run.ganhas} estrelas!` : `Muito bem! Você ganhou ${run.ganhas} estrelas!`) +
        (run.dTot ? (run.dAc === run.dTot ? ' E venceu o desafio! 🔥' : ' O desafio era difícil mesmo, na próxima você consegue!') : '') +
        (chegou ? ` E o foguete chegou em ${chegou.n}!` : '');
    tela(`<div class="centro">
      <div class="estrelas-ganhas">${'⭐'.repeat(Math.min(run.ganhas, 10)) || '💪'}</div>
      ${chegou ? `<div class="plnome">${plan(chegou.p)}<small>Chegamos em ${chegou.n}! 🚀</small></div>` : ''}
      <div class="fala-gato">${gato()}<div class="balao">${esc(msg)}</div></div>
      <button class="btn grande verde" id="bt-seg">${a.missao ? 'Ver a missão 🎯' : 'Continuar ▶'}</button>
      </div>`);
    on('#bt-seg', () => a.missao ? telaMissao(a, run.previa) : (run.previa ? areaPais('previa') : inicio()));
    falar(msg);
  }

  /* ---------- missão fora da tela ---------- */
  function telaMissao(a, previa) {
    contando = false;
    const txt = N(a.missao.texto);
    tela(`<div class="centro">
      <div class="missao"><h2>🎯 Missão fora da tela</h2>${esc(txt)}</div>
      <div class="fala-gato">${gato('gato')}<div class="balao">Agora larga o tablet e vai cumprir a missão! Quando terminar, chama um adulto.</div></div>
      <div style="display:flex;gap:16px;flex-wrap:wrap;justify-content:center">
        <button class="btn grande ouro segurar" id="bt-fiz"><span class="enche"></span><span style="position:relative">✅ Missão feita!<br><small style="font-size:17px">Adulto: segure o botão</small></span></button>
        <button class="btn claro" id="bt-depois">Fazer depois</button>
      </div></div>`);
    falar('Missão fora da tela! ' + txt);
    let confirmada = false;
    segurar(app.querySelector('#bt-fiz'), () => {
      if (confirmada) return; confirmada = true;
      if (!previa) { S.missoes[a.id] = hoje(); S.estrelas += 2; salvar(); }
      som('festa'); falar('Missão cumprida! Mais duas estrelas para você!');
      depois(1800, () => previa ? areaPais('previa') : inicio());
    });
    on('#bt-depois', () => { if (temVoz) speechSynthesis.cancel(); previa ? areaPais('previa') : inicio(); });
  }
  function segurar(b, fn) {
    if (!b) return;
    let t = null; const enche = b.querySelector('.enche');
    const solta = () => { clearTimeout(t); t = null; if (enche) { enche.style.transition = 'none'; enche.style.width = '0'; } };
    b.addEventListener('pointerdown', ev => {
      ev.preventDefault();
      if (enche) { enche.style.transition = 'width 1.5s linear'; enche.style.width = '100%'; }
      t = setTimeout(() => { t = null; fn(); }, 1500);
    });
    ['pointerup', 'pointerleave', 'pointercancel'].forEach(e => b.addEventListener(e, solta));
    b.addEventListener('contextmenu', ev => ev.preventDefault());
  }
  function listaMissoes() {
    contando = false;
    const ids = missoesPendentes();
    tela(`<div class="topo"><button class="icone-btn" id="bt-casa">🏠</button><div class="tit"><h1>🎯 Missões para fazer</h1><div class="sub">Cada missão vale 2 ⭐. Um adulto segura o botão quando terminar.</div></div></div>
      <div style="display:flex;flex-direction:column;gap:16px">
      ${ids.map(id => `<div class="missao" style="max-width:none"><h2>${MAT[C.aulas[id].m].ic} ${esc(C.aulas[id].titulo)}</h2>${esc(N(C.aulas[id].missao.texto))}
        <div style="margin-top:12px"><button class="btn ouro segurar" data-m="${id}"><span class="enche"></span><span style="position:relative">✅ Feita! (segure)</span></button>
        <button class="btn claro peq" data-ouvir="${id}">🔊 Ouvir</button></div></div>`).join('') || '<div class="balao">Nenhuma missão pendente!</div>'}
      </div>`);
    on('#bt-casa', inicio);
    on('[data-ouvir]', ev => falar(C.aulas[ev.currentTarget.dataset.ouvir].missao.texto));
    app.querySelectorAll('[data-m]').forEach(b => segurar(b, () => {
      if (S.missoes[b.dataset.m]) return;
      S.missoes[b.dataset.m] = hoje(); S.estrelas += 2; salvar(); som('festa'); falar('Missão cumprida!'); depois(900, listaMissoes);
    }));
  }

  /* =================== ÁREA DOS PAIS =================== */
  function pedirPin(depois) {
    contando = false;
    let dig = '', primeiro = null;
    const criando = !S.pin;
    const desenha = (titulo, erro) => {
      tela(`<div class="centro">
        <h2 style="font-size:30px">${titulo}</h2>
        <div class="pinvis">${'●'.repeat(dig.length)}${'○'.repeat(4 - dig.length)}</div>
        ${erro ? `<div style="color:#ffb3c0;font-size:20px">${erro}</div>` : ''}
        <div class="teclado">${[1, 2, 3, 4, 5, 6, 7, 8, 9, '⌫', 0, '✖'].map(n => `<button data-n="${n}">${n}</button>`).join('')}</div>
      </div>`);
      on('[data-n]', ev => {
        const n = ev.currentTarget.dataset.n;
        if (n === '✖') return inicio();
        if (n === '⌫') { dig = dig.slice(0, -1); return desenha(titulo); }
        dig += n;
        if (dig.length < 4) return desenha(titulo);
        if (criando && primeiro === null) { primeiro = dig; dig = ''; return desenha('Repita a senha'); }
        if (criando) {
          if (dig === primeiro) { S.pin = dig; salvar(); return depois(); }
          primeiro = null; dig = ''; return desenha('Crie uma senha de 4 números', 'As senhas não bateram. Tente de novo.');
        }
        if (dig === S.pin) return depois();
        dig = ''; desenha(titulo, 'Senha errada.');
      });
    };
    desenha(criando ? 'Crie uma senha de 4 números para a área dos pais' : 'Senha dos pais');
  }

  /* ---------- progresso na internet ---------- */
  const temProgresso = () => !!S.diag || Object.keys(S.aulas).length > 0;
  function telaEntrar(voltar) {
    contando = false;
    tela(`<div class="pais"><div class="topo"><div class="tit"><h1 style="font-size:28px">☁️ Guardar na internet</h1><div class="sub">Entre com o login da família, uma vez em cada aparelho.</div></div></div>
      <form id="f-entrar" class="bloco">
        <div class="linha"><label>E-mail:<br><input id="in-email" type="email" autocomplete="username" required size="26"></label></div>
        <div class="linha"><label>Senha:<br><input id="in-senha" type="password" autocomplete="current-password" required size="26"></label></div>
        <div class="linha"><label>Quem usa este aparelho?<br><select id="in-papel"><option value="crianca">A criança (tablet de estudo)</option><option value="pais">Os pais (só acompanhar)</option></select></label></div>
        <div class="muted">No aparelho dos pais o app abre direto na área dos pais e não gasta o tempo de tela da criança. Não use o login das finanças.</div>
        <div class="linha"><button class="btn verde" id="bt-ok">Entrar</button><button type="button" class="btn" id="bt-cancela">Voltar</button></div>
        <div class="erro" id="msg-erro" role="alert"></div>
      </form></div>`);
    on('#bt-cancela', () => voltar());
    app.querySelector('#f-entrar').addEventListener('submit', async ev => {
      ev.preventDefault();
      const g = geracao, v = q => app.querySelector(q).value, papel = v('#in-papel');
      const bt = app.querySelector('#bt-ok'); bt.disabled = true; bt.textContent = 'Entrando...';
      try {
        const linha = await NV.entrar(v('#in-email').trim(), v('#in-senha'));
        if (g !== geracao) return;
        if (temProgresso() && !NV.temBase()) return telaJuntar(linha, papel);
        concluirEntrada(papel);
      } catch (e) {
        if (g !== geracao) return;
        bt.disabled = false; bt.textContent = 'Entrar';
        app.querySelector('#msg-erro').textContent = {
          senha: 'E-mail ou senha não conferem.', rede: 'Sem internet agora. Tente de novo.',
          financas: 'Este é o login das finanças. Por segurança, use o login da família criado para os estudos.'
        }[e.tipo] || 'Não consegui entrar agora. Tente de novo em alguns minutos.';
      }
    });
  }
  function telaJuntar(linha, papel) {
    const n = Object.keys(S.aulas).length, r = linha ? Object.keys(linha.dados.aulas || {}).length : 0;
    tela(`<div class="pais"><h1 style="font-size:28px">Este aparelho já tem progresso</h1>
      <div class="bloco">Neste aparelho: <b>${n}</b> aula(s) e <b>${S.estrelas}</b> ⭐.<br>${linha ? `Na internet: <b>${r}</b> aula(s) e <b>${linha.dados.estrelas || 0}</b> ⭐.` : 'Na internet ainda não há nada guardado.'}
        <div class="linha"><button class="btn verde" id="bt-junta">É da criança: ${linha ? 'juntar os dois' : 'enviar para a internet'}</button></div>
        <div class="linha"><button class="btn" id="bt-descarta">Era só teste nosso: não enviar</button></div>
        <div class="muted">Se escolher "era só teste", o progresso deste aparelho sai do app, mas uma cópia fica guardada nele.</div></div></div>`);
    on('#bt-junta', () => concluirEntrada(papel));
    on('#bt-descarta', () => {
      try { localStorage.setItem(CHAVE + '-antes-de-entrar', JSON.stringify(S)); } catch (e) { }
      const vz = S.vozes, nome = linha ? '' : S.nome, pin = linha ? '' : S.pin;
      S = padrao(); S.vozes = vz; S.nome = nome; S.pin = pin; salvar();
      concluirEntrada(papel);
    });
  }
  async function concluirEntrada(papel) {
    tela('<div class="centro"><div class="pergunta">☁️ Buscando o progresso...</div></div>');
    const g = geracao;
    await NV.ligar(papel);
    if (g === geracao) inicio();
  }
  function blocoNuvem() {
    if (!NV.ativa) return '<div class="muted">O progresso fica salvo só neste aparelho.</div>';
    if (!NV.ligada()) return '<div>⚠️ O progresso está salvo <b>só neste aparelho</b>.</div><div class="linha"><button class="btn verde" id="bt-entrar">Guardar na internet</button></div>';
    const s = NV.situacao(), q = s.salvoEm ? new Date(s.salvoEm) : null;
    const quando = q ? dataBR(iso(q)) + ' às ' + String(q.getHours()).padStart(2, '0') + ':' + String(q.getMinutes()).padStart(2, '0') : 'ainda não';
    const t = { ok: '✅ Guardado na internet.', rede: '📴 Sem internet. Está salvo no aparelho e será enviado quando a conexão voltar.', login: '⚠️ O login venceu. Entre de novo para voltar a enviar.' }[s.tipo] || '⚠️ O serviço não respondeu. Está salvo no aparelho e vou tentar de novo.';
    return `<div>${t}</div><div class="muted">Último envio: ${quando} · aparelho ${NV.dosPais() ? 'dos pais' : 'da criança'}</div>
      <div class="linha">${s.tipo === 'login' ? '<button class="btn verde" id="bt-entrar">Entrar de novo</button>' : '<button class="btn" id="bt-sync">Atualizar agora</button>'}<button class="btn" id="bt-desligar">Sair deste aparelho</button></div>`;
  }
  /* redesenha a tela atual sem falar de novo e sem perder a posição */
  function redesenhar() {
    const f = document.activeElement;
    if (telaAtual === 'pais' && f && /INPUT|SELECT/.test(f.tagName)) return;
    const y = window.scrollY; mudo = true;
    try { if (telaAtual === 'inicio' || telaAtual === 'fim') inicio(); else if (telaAtual === 'pais') areaPais(); } finally { mudo = false; }
    window.scrollTo(0, y);
  }

  let confirmaApagar = false;
  function areaPais(rolarPara) {
    contando = false;
    if (temVoz) speechSynthesis.cancel();
    const d = hoje(), seg = segundaDe(d);
    const dias = [0, 1, 2, 3, 4].map(i => somaDias(seg, i));
    const ult7 = [...Array(7)].map((_, i) => S.tela[somaDias(d, -i)] || 0);
    const diasUsou = ult7.filter(x => x > 0).length;
    const media = diasUsou ? Math.round(ult7.reduce((a, b) => a + b, 0) / diasUsou) : 0;
    const porMat = Object.keys(C.ordem).map(m => {
      const ids = C.ordem[m], feitas = ids.filter(id => S.aulas[id]);
      const ac = feitas.reduce((s, id) => s + S.aulas[id].acertos, 0), tot = feitas.reduce((s, id) => s + S.aulas[id].total, 0);
      const ult = feitas.map(id => S.aulas[id].data).sort().pop();
      const dac = feitas.reduce((s, id) => s + ((S.aulas[id].desafio || {}).ac || 0), 0), dt = feitas.reduce((s, id) => s + ((S.aulas[id].desafio || {}).t || 0), 0);
      return `<tr><td>${MAT[m].ic} ${m === 'nat' ? 'Natureza' : MAT[m].nome}</td><td>${feitas.length}/${ids.length}</td><td>${tot ? Math.round(ac / tot * 100) + '%' : '—'}</td><td>${dt ? dac + '/' + dt : '—'}</td><td>${turboDe(m) ? '🔥' : '—'}</td><td>${ult ? dataBR(ult) : '—'}</td></tr>`;
    }).join('');
    const erros = [];
    Object.keys(S.aulas).forEach(id => (S.aulas[id].erros || []).forEach(er => erros.push({ d: S.aulas[id].data, id, ...er })));
    erros.sort((a, b) => b.d.localeCompare(a.d));
    const pend = missoesPendentes();
    const dg = S.diag;
    const opMat = (sel) => Object.keys(C.ordem).map(m => `<option value="${m}" ${sel === m ? 'selected' : ''}>${MAT[m].nome}</option>`).join('');
    const hojeM = materiasDe(d);
    tela(`<div class="pais">
      <div class="topo"><div class="tit"><h1 style="font-size:28px">👨‍👩‍👦 Área dos pais</h1><div class="sub">${esc(S.nome)} · Período ${C.periodo}, semana ${semanaAtual()} de ${C.semanasPeriodo} · aulas prontas até a semana ${C.semanasProntas}</div></div>
        ${NV.dosPais() ? '' : `<button class="btn" id="bt-sair">Voltar para o ${esc(S.nome)} ▶</button>`}</div>

      <h2>☁️ Progresso na internet</h2>
      <div class="bloco">${blocoNuvem()}</div>

      <h2>Resumo</h2>
      <div class="bloco">⭐ <b>${S.estrelas}</b> estrelas · 🎯 missões feitas: <b>${Object.keys(S.missoes).length}</b> · pendentes: <b>${pend.length}</b><br>
        ⏱️ Tela hoje: <b>${mmss(usadoSeg())}</b> de ${S.limiteMin + (S.extra[d] || 0)} min · média nos dias que usou (últimos 7): <b>${mmss(media)}</b> em ${diasUsou} dia(s)</div>

      <h2>Esta semana</h2>
      <div class="bloco"><div class="dias">${dias.map(x => {
        const n = feitasNoDia(x).filter(id => !S.aulas[id].extra).length, p = materiasDe(x).length;
        return `<div class="dia ${n >= p && p ? 'ok' : n ? 'meio' : ''}"><b>${DIAS[deIso(x).getDay()].slice(0, 3)}</b><br>${dataBR(x)}<br>${n}/${p}</div>`;
      }).join('')}</div></div>

      <h2>Por matéria</h2>
      <div class="bloco"><div style="overflow-x:auto"><table><tr><th>Matéria</th><th>Feitas</th><th>Acerto</th><th>Desafio</th><th>Nível</th><th>Última</th></tr>${porMat}</table></div><div class="muted">Acerto = de primeira, sem contar o desafio. Nível 🔥 = a próxima aula vem com as perguntas de desafio (liga quando ele acerta tudo; desliga se ficar abaixo de 70%).</div></div>

      <h2>Onde ele errou (mais recentes)</h2>
      <div class="bloco">${erros.length ? `<table><tr><th>Dia</th><th>Pergunta</th><th>Ele respondeu</th></tr>${erros.slice(0, 15).map(er => `<tr><td>${dataBR(er.d)}</td><td>${esc(er.p)}</td><td class="erro">${esc(er.r)}</td></tr>`).join('')}</table>` : '<span class="muted">Nenhum erro ainda.</span>'}</div>

      <h2>Missões fora da tela pendentes</h2>
      <div class="bloco">${pend.length ? pend.map(id => `<div class="linha"><span style="flex:1">${MAT[C.aulas[id].m].ic} <b>${esc(C.aulas[id].titulo)}</b>: ${esc(N(C.aulas[id].missao.texto))}</span><button class="btn verde" data-missao="${id}">Feita</button></div>`).join('') : '<span class="muted">Nenhuma.</span>'}</div>

      <h2>Teste de entrada</h2>
      <div class="bloco">${dg ? `Feito em ${dataBR(dg.data)}. Leitura: <b>${dg.leitura.ac} de ${dg.leitura.t}</b> · Contas: <b>${dg.contas.ac} de ${dg.contas.t}</b> (acertos de primeira).<br>
        <span class="muted">${(dg.det || []).map(x => (x.ok ? '✅ ' : '❌ ') + esc(x.p)).join('<br>')}</span><br>${leituraDiag(dg)}
        ${NV.dosPais() ? '' : '<div class="linha"><button class="btn" id="bt-rediag">Refazer o teste de entrada</button></div>'}` : '<span class="muted">Ainda não feito (aparece na primeira vez que ele abre).</span>'}</div>

      <h2>Ajustes</h2>
      <div class="bloco">
        <div class="linha">Nome: <input id="in-nome" value="${esc(S.nome)}" size="12"> Gato astronauta: <input id="in-gato" value="${esc(S.gato)}" size="10"> <button class="btn" id="bt-nomes">Salvar</button></div>
        <div class="linha">Tela por dia: <select id="in-lim">${[15, 20, 25, 30, 35, 40, 45, 60].map(n => `<option ${n === S.limiteMin ? 'selected' : ''}>${n}</option>`).join('')}</select> min
          <button class="btn" id="bt-mais10">+10 min só hoje</button></div>
        <div class="linha">Matérias de hoje: <select id="in-m1">${opMat(hojeM[0])}</select> + <select id="in-m2">${opMat(hojeM[1])}</select>
          <button class="btn" id="bt-troca">Trocar hoje</button> ${S.trocas[d] ? '<button class="btn" id="bt-destroca">Voltar ao normal</button>' : ''}</div>
        <div class="muted">Semana normal: seg Português + Matemática · ter Inglês + Natureza · qua Português + Matemática · qui Inglês + Português · sex Matemática + Natureza.</div>
        <div class="linha">Voz: <select id="in-vel">${[[0.75, 'bem devagar'], [0.85, 'devagar'], [0.9, 'normal'], [1, 'rápida']].map(([v, n]) => `<option value="${v}" ${v == S.velocidade ? 'selected' : ''}>${n}</option>`).join('')}</select>
          <button class="btn" id="bt-vozpt">Testar português</button><button class="btn" id="bt-vozen">Testar inglês</button></div>
        <div class="linha">Voz em português: <select id="in-vozpt">${vozesDe('pt').map(v => `<option ${v === voz('pt') ? 'selected' : ''}>${esc(v.name)}</option>`).join('') || '<option>nenhuma encontrada</option>'}</select></div>
        <div class="linha">Voz em inglês: <select id="in-vozen">${vozesDe('en').map(v => `<option ${v === voz('en') ? 'selected' : ''}>${esc(v.name)}</option>`).join('') || '<option>nenhuma encontrada</option>'}</select></div>
        <div class="muted">Troque a voz e toque em "Testar" até achar a que soa melhor. Se a lista estiver vazia, saia e volte para a área dos pais.</div>
        <div class="linha">Perguntas de desafio 🔥: <select id="in-desafio">${[['auto', 'automático (liga quando ele acerta tudo)'], ['sempre', 'sempre'], ['nunca', 'nunca']].map(([v, n]) => `<option value="${v}" ${S.desafioModo === v ? 'selected' : ''}>${n}</option>`).join('')}</select></div>
        <div class="linha">Montar palavras: <select id="in-ditado"><option value="1" ${S.ditado !== false ? 'selected' : ''}>ditado (a palavra fica escondida, só falada)</option><option value="0" ${S.ditado === false ? 'selected' : ''}>mostrar a palavra escrita</option></select></div>
        <div class="linha"><button class="btn" id="bt-pin">Trocar a senha dos pais</button></div>
      </div>

      <h2 id="sec-previa">Prévia das aulas</h2>
      <div class="bloco"><div class="muted">Vejam as aulas antes dele. Na prévia nada é gravado. "Refazer" libera a aula de novo para ele.</div>
        ${Object.keys(C.ordem).map(m => `<div style="margin-top:10px"><b>${MAT[m].ic} ${MAT[m].nome}</b>${C.ordem[m].map(id => {
          const a = C.aulas[id], r = S.aulas[id];
          return `<div class="linha"><span style="flex:1">${a.ass} · ${esc(a.titulo)} ${r ? `<span class="muted">· feita ${dataBR(r.data)}, ${r.acertos}/${r.total}${r.desafio ? ', desafio ' + r.desafio.ac + '/' + r.desafio.t : ''}${S.missoes[id] ? ', missão ✅' : ''}</span>` : ''}</span>
            <button class="btn" data-previa="${id}">Ver</button>${r ? `<button class="btn" data-refazer="${id}">Refazer</button>` : ''}</div>`;
        }).join('')}</div>`).join('')}</div>

      <h2>Cópia de segurança</h2>
      <div class="bloco"><div class="muted">Baixe um arquivo com todo o progresso, por garantia.${NV.ligada() ? ' Atenção: "Apagar tudo" apaga em todos os aparelhos e na internet.' : ''}</div>
        <div class="linha"><button class="btn" id="bt-baixar">Baixar cópia</button>
        <label class="btn" style="display:inline-block">Carregar cópia<input type="file" id="in-arq" accept=".json" hidden></label>
        <button class="btn" id="bt-apagar" style="background:#7a2a2a">${confirmaApagar ? 'Tem certeza? Toque de novo' : 'Apagar tudo'}</button></div></div>
      <div style="height:40px"></div>
    </div>`);

    telaAtual = 'pais';
    on('#bt-entrar', () => telaEntrar(areaPais));
    on('#bt-sync', async () => { await NV.sync(); if (telaAtual === 'pais') redesenhar(); });
    on('#bt-desligar', async () => { await NV.sair(); areaPais(); });
    on('#bt-sair', () => { confirmaApagar = false; inicio(); });
    on('[data-missao]', ev => { S.missoes[ev.currentTarget.dataset.missao] = d; S.estrelas += 2; salvar(); areaPais(); });
    on('#bt-rediag', () => { rodarAula(C.diag, {}); });
    on('#bt-nomes', () => { S.nome = app.querySelector('#in-nome').value.trim() || S.nome; S.gato = app.querySelector('#in-gato').value.trim() || 'Miau'; salvar(); areaPais(); });
    app.querySelector('#in-lim').addEventListener('change', ev => { S.limiteMin = +ev.target.value; salvar(); areaPais(); });
    on('#bt-mais10', () => { S.extra[d] = (S.extra[d] || 0) + 10; salvar(); areaPais(); });
    on('#bt-troca', () => {
      const a = app.querySelector('#in-m1').value, b = app.querySelector('#in-m2').value;
      S.trocas[d] = a === b ? [a] : [a, b]; salvar(); areaPais();
    });
    on('#bt-destroca', () => { delete S.trocas[d]; salvar(); areaPais(); });
    app.querySelector('#in-vel').addEventListener('change', ev => { S.velocidade = +ev.target.value; salvar(); });
    app.querySelector('#in-desafio').addEventListener('change', ev => { S.desafioModo = ev.target.value; salvar(); areaPais(); });
    app.querySelector('#in-ditado').addEventListener('change', ev => { S.ditado = ev.target.value === '1'; salvar(); });
    ['pt', 'en'].forEach(l => app.querySelector('#in-voz' + l).addEventListener('change', ev => { S.vozes = S.vozes || {}; S.vozes[l] = ev.target.value; salvar(); falar(l === 'en' ? '[en:Hello! Good morning!]' : `Oi, ${S.nome}!`); }));
    on('#bt-vozpt', () => falar(`Oi, ${S.nome}! Eu sou o ${S.gato}, o gato astronauta.`));
    on('#bt-vozen', () => falar('[en:Hello! Good morning! Red, blue, yellow, green.]'));
    on('#bt-pin', () => { S.pin = ''; pedirPin(areaPais); });
    on('[data-previa]', ev => rodarAula(C.aulas[ev.currentTarget.dataset.previa], { previa: true }));
    on('[data-refazer]', ev => { const id = ev.currentTarget.dataset.refazer; delete S.aulas[id]; delete S.missoes[id]; salvar(); areaPais('previa'); });
    on('#bt-baixar', () => {
      const blob = new Blob([JSON.stringify(S, null, 1)], { type: 'application/json' });
      const l = document.createElement('a'); l.href = URL.createObjectURL(blob); l.download = 'missao-estudo-' + d + '.json'; l.click();
    });
    app.querySelector('#in-arq').addEventListener('change', ev => {
      const f = ev.target.files[0]; if (!f) return;
      f.text().then(t => { const x = JSON.parse(t); if (x && x.v) { S = Object.assign(padrao(), x); salvar(); areaPais(); } }).catch(() => { });
    });
    on('#bt-apagar', () => {
      if (!confirmaApagar) { confirmaApagar = true; return areaPais(); }
      confirmaApagar = false; const pin = S.pin; S = padrao(); S.pin = pin; salvar(); inicio();
    });
    if (rolarPara === 'previa') { const s = document.getElementById('sec-previa'); if (s) s.scrollIntoView(); }
  }

  function leituraDiag(dg) {
    const l = dg.leitura, c = dg.contas, det = dg.det || [];
    const out = [];
    if (l.ac === l.t) out.push('📖 Leu palavra, frase e texto curto sem errar: o Português pode ir um pouco mais rápido.');
    else if (l.ac >= l.t - 1) out.push('📖 Leitura boa; vale conferir a pergunta que ele errou.');
    else out.push('📖 Leitura ainda em construção: as aulas de frases (P4) vão ajudar. Leiam juntos.');
    const grupos = det.filter(x => x.area === 'contas').slice(-2);
    if (grupos.length === 2 && grupos.every(x => x.ok)) out.push('🔢 Acertou "grupos de" e "repartir": a multiplicação e a divisão do Período 2 devem fluir.');
    else out.push('🔢 "Grupos de" e "repartir" ainda são novidade: normal para a idade; entram no Período 2 com feijões e objetos.');
    return '<br>' + out.join('<br>');
  }

  /* ---------- começar ---------- */
  ceu();
  inicio();
  NV.comecar({
    obter: () => S,
    aplicar: m => {
      const vz = S.vozes; S = Object.assign(padrao(), m); S.vozes = vz;
      S.atualizado = Date.now();
      try { localStorage.setItem(CHAVE, JSON.stringify(S)); } catch (e) { }
      redesenhar();
    },
    mudou: () => { if (telaAtual === 'pais') redesenhar(); }
  });
})();
