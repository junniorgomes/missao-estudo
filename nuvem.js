/* Missão Estudo — guarda o progresso na internet (Supabase).
   O aparelho continua sendo o principal: sem internet tudo funciona e é enviado depois.
   Cada envio junta 3 versões: a última combinada (base), a deste aparelho e a da internet. */
(function () {
  'use strict';
  const CFG = window.CONFIG || {};
  const ATIVA = !!(CFG.supabaseUrl && CFG.supabaseKey);
  /* chave própria: o app de finanças fica no mesmo endereço (github.io) e não pode ser afetado */
  const CHAVE = 'missao-estudo-nuvem-v1';
  const TABELA = 'estudos_progresso';
  const GRUPOS = ['semana', 'trocas', 'aulas', 'missoes', 'tela', 'extra', 'turbo'];
  const SO_LOCAL = ['vozes', 'atualizado'];   // vozes mudam de aparelho para aparelho

  /* ---------- juntar versões ---------- */
  const ordenado = x => Array.isArray(x) ? x.map(ordenado)
    : x && typeof x === 'object' ? Object.keys(x).sort().reduce((o, k) => { if (x[k] !== undefined) o[k] = ordenado(x[k]); return o; }, {}) : x;
  const txt = x => x === undefined ? 'undefined' : JSON.stringify(ordenado(x));
  const igual = (a, b) => txt(a) === txt(b);
  const copia = x => x === undefined ? undefined : JSON.parse(JSON.stringify(x));
  const limpo = s => { const c = copia(s); SO_LOCAL.forEach(k => delete c[k]); return c; };
  const chaves = (...os) => [...new Set(os.flatMap(o => Object.keys(o || {})))];

  function valor3(b, l, r, soma) {
    if (igual(l, r)) return l;
    if (igual(l, b)) return r;
    if (igual(r, b)) return l;
    if (soma && typeof l === 'number' && typeof r === 'number') return Math.max(0, l + r - (b || 0));
    return l === undefined ? r : l;
  }
  function juntar3(base, local, remoto) {
    const s = {};
    chaves(base, local, remoto).forEach(k => {
      const b = base[k], l = local[k], r = remoto[k];
      let v;
      if (GRUPOS.includes(k)) {
        v = {};
        chaves(b, l, r).forEach(i => {
          const x = valor3((b || {})[i], (l || {})[i], (r || {})[i], k === 'tela' || k === 'extra');
          if (x !== undefined) v[i] = x;
        });
      } else v = valor3(b, l, r, k === 'estrelas');
      if (v !== undefined) s[k] = v;
    });
    return copia(s);
  }
  /* primeira vez que o aparelho entra: não existe versão combinada ainda */
  function juntarPrimeira(local, remoto) {
    const s = Object.assign({}, local, remoto);
    GRUPOS.forEach(g => { s[g] = Object.assign({}, local[g], remoto[g]); });
    ['nome', 'pin', 'diag', 'inicio'].forEach(k => { s[k] = remoto[k] || local[k]; });
    if (local.inicio && remoto.inicio) s.inicio = local.inicio < remoto.inicio ? local.inicio : remoto.inicio;
    const conta = Object.values(s.aulas).reduce((t, a) => t + (a.acertos || 0) + ((a.desafio || {}).ac || 0), 0)
      + Object.keys(s.missoes).length * 2 + (((s.diag || {}).det) || []).filter(x => x.ok).length;
    s.estrelas = Math.max(local.estrelas || 0, remoto.estrelas || 0, conta);
    return copia(s);
  }

  /* ---------- memória deste aparelho ---------- */
  let M = { sessao: null, uid: null, base: null, papel: 'crianca', pend: null, salvoEm: 0, ligado: false };
  try { M = Object.assign(M, JSON.parse(localStorage.getItem(CHAVE)) || {}); } catch (e) { }
  const gravar = () => { try { localStorage.setItem(CHAVE, JSON.stringify(M)); } catch (e) { } };
  let ganchos = null, rodando = false, denovo = false, timer = null, situacao = 'ok';

  /* ---------- conversa com o Supabase ---------- */
  const erro = (tipo, msg) => Object.assign(new Error(msg || tipo), { tipo });
  async function pedir(caminho, op = {}, token) {
    const ctl = new AbortController(), t = setTimeout(() => ctl.abort(), 15000);
    try {
      const r = await fetch(CFG.supabaseUrl + caminho, {
        method: op.method || 'GET', cache: 'no-store', signal: ctl.signal,
        headers: Object.assign({ apikey: CFG.supabaseKey, Authorization: 'Bearer ' + (token || CFG.supabaseKey), 'Content-Type': 'application/json' }, op.headers),
        body: op.body ? JSON.stringify(op.body) : undefined
      });
      const corpo = await r.text();
      let j = null; try { j = corpo ? JSON.parse(corpo) : null; } catch (e) { }
      return { ok: r.ok, status: r.status, j };
    } catch (e) { throw erro('rede'); } finally { clearTimeout(t); }
  }
  const guardaSessao = j => ({ a: j.access_token, r: j.refresh_token, exp: Date.now() + (j.expires_in || 3600) * 1000 });
  async function token(forcar) {
    if (!M.sessao) throw erro('login');
    if (!forcar && M.sessao.exp - Date.now() > 60000) return M.sessao.a;
    const r = await pedir('/auth/v1/token?grant_type=refresh_token', { method: 'POST', body: { refresh_token: M.sessao.r } });
    if (r.ok && r.j) { M.sessao = guardaSessao(r.j); gravar(); return M.sessao.a; }
    if (r.status === 400 || r.status === 401 || r.status === 403) { M.sessao = null; gravar(); throw erro('login'); }
    throw erro('servidor');
  }
  async function banco(caminho, op) {
    let r = await pedir('/rest/v1/' + caminho, op, await token());
    if (r.status === 401) r = await pedir('/rest/v1/' + caminho, op, await token(true));
    if (r.ok || r.status === 409) return r;
    throw erro('servidor', 'servidor ' + r.status);
  }
  async function ler() {
    const r = await banco(`${TABELA}?select=dados,versao,envio&user_id=eq.${M.uid}`);
    return (r.j || [])[0] || null;
  }
  /* devolve true se gravou; false se outro aparelho gravou antes */
  async function escrever(dados, linha) {
    const envio = Date.now().toString(36) + Math.random().toString(36).slice(2);
    M.pend = { envio, dados }; gravar();
    const corpo = { dados, envio, versao: linha ? linha.versao + 1 : 1, atualizado_em: new Date().toISOString() };
    const pref = { Prefer: 'return=representation' };
    const r = linha
      ? await banco(`${TABELA}?user_id=eq.${M.uid}&versao=eq.${linha.versao}&select=versao`, { method: 'PATCH', headers: pref, body: corpo })
      : await banco(`${TABELA}?select=versao`, { method: 'POST', headers: pref, body: Object.assign({ user_id: M.uid }, corpo) });
    const foi = r.ok && (r.j || []).length === 1;
    if (foi) M.base = dados;
    M.pend = null; gravar();
    return foi;
  }

  async function sync() {
    if (!ATIVA || !M.ligado || !ganchos) return;
    if (rodando) { denovo = true; return; }
    rodando = true; clearTimeout(timer); timer = null;
    const antes = situacao;
    try {
      let foi = false;
      for (let k = 0; k < 4 && !foi; k++) {
        const linha = await ler();
        if (!M.ligado) return;
        /* o envio anterior chegou, mas a resposta se perdeu no caminho */
        if (linha && M.pend && linha.envio === M.pend.envio) M.base = M.pend.dados;
        M.pend = null;
        const local = limpo(ganchos.obter());
        const m = !linha ? local : M.base ? juntar3(M.base, local, linha.dados) : juntarPrimeira(local, linha.dados);
        if (linha) M.base = linha.dados;
        gravar();
        if (!igual(m, local)) ganchos.aplicar(m);
        foi = linha && igual(m, linha.dados) ? true : await escrever(m, linha);
      }
      if (!foi) throw erro('servidor');
      situacao = 'ok'; M.salvoEm = Date.now(); gravar();
    } catch (e) { situacao = e.tipo || 'servidor'; if (!e.tipo) console.error(e); }
    finally {
      rodando = false;
      if (antes !== situacao && ganchos.mudou) ganchos.mudou();
      if (denovo) { denovo = false; agendar(); }
    }
  }
  function agendar() { if (ATIVA && M.ligado && !timer) timer = setTimeout(() => { timer = null; sync(); }, 2500); }

  /* ---------- entrar e sair ---------- */
  async function entrar(email, senha) {
    const r = await pedir('/auth/v1/token?grant_type=password', { method: 'POST', body: { email, password: senha } });
    if (!r.ok || !r.j || !r.j.user) throw erro(r.status === 400 || r.status === 401 ? 'senha' : 'servidor');
    const uid = r.j.user.id, tk = r.j.access_token;
    /* o login das finanças não pode ficar guardado no tablet da criança */
    const f = await pedir('/rest/v1/registros?select=id&limit=1', {}, tk);
    if (f.ok && (f.j || []).length) { await pedir('/auth/v1/logout?scope=local', { method: 'POST' }, tk).catch(() => { }); throw erro('financas'); }
    if (M.uid !== uid) { M.base = null; M.pend = null; }
    M.sessao = guardaSessao(r.j); M.uid = uid; gravar();
    return ler();
  }
  function ligar(papel) { M.papel = papel; M.ligado = true; situacao = 'ok'; gravar(); return sync(); }
  async function sair() {
    const t = M.sessao && M.sessao.a;
    M.sessao = null; M.ligado = false; M.papel = 'crianca'; gravar();
    if (t) await pedir('/auth/v1/logout?scope=local', { method: 'POST' }, t).catch(() => { });
  }

  window.Nuvem = {
    ativa: ATIVA, juntar3, juntarPrimeira, igual, limpo, entrar, ligar, sair, sync, agendar,
    ligada: () => ATIVA && M.ligado,
    temBase: () => !!M.base,
    dosPais: () => ATIVA && M.ligado && M.papel === 'pais',
    situacao: () => ({ tipo: M.sessao ? situacao : 'login', salvoEm: M.salvoEm }),
    comecar(g) {
      ganchos = g;
      if (!ATIVA) return;
      sync();
      setInterval(() => { if (document.visibilityState === 'visible') sync(); }, 30000);
      addEventListener('online', sync);
      document.addEventListener('visibilitychange', sync);
    }
  };
})();
