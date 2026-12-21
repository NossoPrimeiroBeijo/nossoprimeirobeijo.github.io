(() => {
  'use strict';

  /* =========================================================
     As fotos da linha do tempo, na ordem.
     Para trocar uma legenda, é só editar o texto aqui.
     (w e h são a largura e a altura de cada foto, em pixels)
     musica: o código da música no Spotify, o que vem depois de
     /track/ no link de compartilhar (open.spotify.com/track/CÓDIGO).
     Foto sem musica fica em silêncio.
     ========================================================= */
  const FOTOS = [
    { src: 'fotos/01.jpg', w: 410, h: 642, legenda: 'Quase lá - A princesa e o Sapo', musica: '2FNK8gUPHA09txg6R9KNU6' },
    { src: 'fotos/02.jpg', w: 497, h: 721, legenda: '21/12/24 - Aliança', musica: '5lLKJdDPy7qbsta6d88lKE' },
    { src: 'fotos/03.jpg', w: 410, h: 731, legenda: '27/12 - Oq cê fez?', musica: '2739WNF0lAMaNQt78wIC7p' },
    { src: 'fotos/04.jpg', w: 912, h: 508, legenda: 'Faixa Amarela - 2ZDinizz', musica: '06DGGGGa4hFttj3K4GImor' },
    { src: 'fotos/05.jpg', w: 1280, h: 575, legenda: 'Homem-Aranha - Jorge Vercillo', musica: '2GunPntx3MFMQyUWvXIjE2' },
    { src: 'fotos/06.jpg', w: 795, h: 477, legenda: 'Até o Céu - Anitta, MC Cabelinho', musica: '0NRP5OIrTcgGvttJlSLO0n' },
    { src: 'fotos/07.jpg', w: 683, h: 911, legenda: 'Camisa P - Major RD', musica: '0DPjN6E1YtYIH42IPomCNM' },
    { src: 'fotos/08.jpg', w: 683, h: 911, legenda: 'Bandido não, malandro! - 2ZDinizz', musica: '6F2gzj57vsVcSULXEBqIg2' },
    { src: 'fotos/09.jpg', w: 911, h: 911, legenda: 'Poesia Acústica #6 - Era uma vez!', musica: '6ZnVSNNryDmF0w1j73Fndd' },
    { src: 'fotos/10.jpg', w: 683, h: 911, legenda: 'Oceano - Djavan', musica: '3iof6EclqePezHDibBiykI' },
  ];

  const MENSAGEM_FINAL = ['Te amo', 'minha princesa'];
  // música da mensagem final (o coração): Vejo Enfim a Luz Brilhar
  const MUSICA_FINAL = '3vit743HobxF9rQxrMZf1c';

  // Ao trocar fotos, aumente este número (e o ?v= no index.html)
  // para o navegador não mostrar as fotos antigas guardadas.
  const VERSAO = '8';
  const endereco = (f) => `${f.src}?v=${VERSAO}`;

  // inclinação de cada polaroid, para parecer foto de verdade
  const INCLINACOES = [-4, 3, -2.5, 3.5, -2, -3, 2.5, -3.5, 2, -2.5];

  const CORES = ['#c9363f', '#e06872', '#e98fa9', '#f3b6c8', '#d94f5c'];
  const PATH_CORACAO = 'M110 182 C 62 146, 14 112, 14 66 C 14 34, 38 14, 66 14 C 86 14, 102 26, 110 44 C 118 26, 134 14, 154 14 C 182 14, 206 34, 206 66 C 206 112, 158 146, 110 182 Z';
  const PATH_CORACAO_2 = 'M107 177 C 57 141, 18 107, 19 63 C 20 36, 42 18, 69 19 C 88 20, 101 32, 109 49 C 119 29, 136 18, 156 19 C 181 21, 202 39, 201 68 C 199 109, 161 141, 115 179';

  const poucoMovimento = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = (s) => document.querySelector(s);
  const limitar = (v, min, max) => Math.max(min, Math.min(max, v));
  const sorteio = (a, b) => a + Math.random() * (b - a);
  const corQualquer = () => CORES[(Math.random() * CORES.length) | 0];
  const svgCoracao = () => '<svg viewBox="0 0 24 24" aria-hidden="true"><use href="#coracao"/></svg>';

  // pré-carrega as fotos enquanto a capa aparece
  FOTOS.forEach((f) => { const img = new Image(); img.src = endereco(f); });

  /* ---------------- Coraçõezinhos subindo ---------------- */
  const ceu = $('#ceu');
  let flutuantes = 0;

  function coracaoFlutuante({ rapido = false, atraso = 0 } = {}) {
    if (flutuantes > (rapido ? 80 : 30)) return;
    const el = document.createElement('span');
    el.className = 'flutuante' + (Math.random() < 0.35 ? ' contorno' : '');
    const dur = rapido ? sorteio(4, 7) : sorteio(9, 16);
    el.style.setProperty('--x', sorteio(-2, 98).toFixed(2) + 'vw');
    el.style.setProperty('--tam', sorteio(10, rapido ? 34 : 30).toFixed(1) + 'px');
    el.style.setProperty('--dur', dur.toFixed(2) + 's');
    el.style.setProperty('--atraso', atraso.toFixed(2) + 's');
    el.style.setProperty('--balanco', sorteio(8, 30).toFixed(1) + 'px');
    el.style.setProperty('--cor', corQualquer());
    el.style.setProperty('--op', sorteio(0.35, 0.85).toFixed(2));
    el.style.setProperty('--giro', sorteio(-25, 25).toFixed(1) + 'deg');
    el.innerHTML = svgCoracao();
    flutuantes++;
    el.addEventListener('animationend', (e) => {
      if (e.target !== el) return;
      el.remove();
      flutuantes--;
    });
    ceu.appendChild(el);
  }

  // já começa com o céu cheio (atraso negativo = coração já no meio do caminho)
  // com "reduzir movimento" ligado, os corações continuam, só que mais calmos
  for (let i = 0; i < (poucoMovimento ? 12 : 16); i++) coracaoFlutuante({ atraso: -sorteio(0, 12) });
  setInterval(() => { if (!document.hidden) coracaoFlutuante(); }, poucoMovimento ? 1100 : 700);

  function chuvaDeCoracoes(qtd = 40) {
    if (poucoMovimento) qtd = 20;
    for (let i = 0; i < qtd; i++) {
      setTimeout(() => coracaoFlutuante({ rapido: true }), i * 55);
    }
  }

  function explodir(x, y, qtd = 18, alcance = 140) {
    if (poucoMovimento) qtd = Math.min(qtd, 12);
    for (let i = 0; i < qtd; i++) {
      const el = document.createElement('span');
      el.className = 'estouro';
      const ang = Math.random() * Math.PI * 2;
      const dist = alcance * sorteio(0.4, 1.1);
      el.style.left = x + 'px';
      el.style.top = y + 'px';
      el.style.setProperty('--dx', (Math.cos(ang) * dist).toFixed(1) + 'px');
      el.style.setProperty('--dy', (Math.sin(ang) * dist - alcance * 0.25).toFixed(1) + 'px');
      el.style.setProperty('--tam', sorteio(10, 26).toFixed(1) + 'px');
      el.style.setProperty('--cor', corQualquer());
      el.style.setProperty('--giro', sorteio(-90, 90).toFixed(0) + 'deg');
      el.style.setProperty('--dur', sorteio(0.9, 1.5).toFixed(2) + 's');
      el.innerHTML = svgCoracao();
      el.addEventListener('animationend', () => el.remove());
      document.body.appendChild(el);
    }
  }

  /* ---------------- Coração de giz (desenho do traço) ---------------- */
  function prepararTracos(raiz) {
    raiz.querySelectorAll('.traco').forEach((p) => {
      p.style.setProperty('--len', Math.ceil(p.getTotalLength() + 2));
    });
  }

  const capaCoracao = $('#inicio .coracao-com-texto');
  prepararTracos(capaCoracao);
  requestAnimationFrame(() => requestAnimationFrame(() => capaCoracao.classList.add('desenhado')));

  /* ---------------- Montagem dos cartões ---------------- */
  const palco = $('#palco');
  const marcosEl = $('#marcos');
  const progresso = $('#progresso');
  const anuncio = $('#anuncio');
  const dica = $('#dica');
  const cartoes = [];
  const imagens = [];
  const marcos = [];

  FOTOS.forEach((f, i) => {
    const cartao = document.createElement('div');
    cartao.className = 'cartao';

    const fig = document.createElement('figure');
    fig.className = 'polaroid';

    const img = document.createElement('img');
    img.src = endereco(f);
    img.alt = f.legenda ? 'Nós dois — ' + f.legenda : 'Nós dois';
    img.draggable = false;
    img.decoding = 'async';

    const leg = document.createElement('figcaption');
    leg.className = 'legenda';
    const texto = document.createElement('span');
    texto.textContent = f.legenda;
    const num = document.createElement('span');
    num.className = 'num';
    num.textContent = String(i + 1).padStart(2, '0');
    leg.append(texto, num);

    fig.append(img, leg);
    cartao.append(fig);
    palco.append(cartao);
    cartoes.push(cartao);
    imagens.push(img);
  });

  // último cartão: a mensagem
  const cartaoFinal = document.createElement('div');
  cartaoFinal.className = 'cartao cartao-final';
  cartaoFinal.innerHTML = `
    <div class="final">
      <div class="coracao-com-texto">
        <svg class="coracao-giz" viewBox="0 0 220 200" aria-hidden="true">
          <g filter="url(#giz)">
            <path class="preenchimento" d="${PATH_CORACAO}"/>
            <path class="traco" d="${PATH_CORACAO}"/>
            <path class="traco traco-2" d="${PATH_CORACAO_2}"/>
          </g>
        </svg>
        <p class="final-texto letreiro"></p>
      </div>
    </div>`;
  const textoFinal = cartaoFinal.querySelector('.final-texto');
  MENSAGEM_FINAL.forEach((linha, i) => {
    if (i) textoFinal.append(document.createElement('br'));
    textoFinal.append(linha);
  });
  palco.append(cartaoFinal);
  cartoes.push(cartaoFinal);
  const finalEl = cartaoFinal.querySelector('.final');
  prepararTracos(finalEl);

  const ULTIMO = cartoes.length - 1;

  // marcos (coraçõezinhos) no trilho
  cartoes.forEach((_, i) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'marco' + (i === ULTIMO ? ' marco-final' : '');
    const nomeFoto = FOTOS[i] && FOTOS[i].legenda ? `Foto ${i + 1}: ${FOTOS[i].legenda}` : `Foto ${i + 1}`;
    b.setAttribute('aria-label', i === ULTIMO ? 'Mensagem final' : nomeFoto);
    b.innerHTML = svgCoracao();
    b.addEventListener('click', () => { irPara(i); esconderDica(); });
    marcosEl.append(b);
    marcos.push(b);
  });

  /* ---------------- Medidas ---------------- */
  let espaco = 280;

  function medir() {
    const vw = window.innerWidth;
    const alturaPalco = palco.clientHeight || window.innerHeight * 0.6;
    const estreito = vw < 700;
    espaco = estreito ? vw * 0.62 : limitar(vw * 0.27, 300, 420);

    const espacoLegenda = 70;
    FOTOS.forEach((f, i) => {
      const deitada = f.w > f.h * 1.15;
      const maxL = deitada
        ? Math.min(vw * (estreito ? 0.84 : 0.46), 620)
        : Math.min(vw * (estreito ? 0.68 : 0.3), 420);
      const maxA = Math.max(160, Math.min(alturaPalco * 0.86 - espacoLegenda, 560));
      const k = Math.min(maxL / f.w, maxA / f.h);
      imagens[i].style.width = Math.round(f.w * k) + 'px';
      imagens[i].style.height = Math.round(f.h * k) + 'px';
    });
    desenhar();
  }

  /* ---------------- Posição e desenho do carrossel ---------------- */
  let pos = 0;          // posição atual (pode ser fracionada durante o movimento)
  let alvo = 0;         // para onde estamos indo
  let atual = -1;       // índice "da vez"

  function desenhar() {
    // quanto mais perto da mensagem final, mais as fotos se afastam e somem
    const pertoDoFim = limitar(1 - Math.abs(ULTIMO - pos), 0, 1);
    for (let i = 0; i < cartoes.length; i++) {
      const o = i - pos;
      const a = Math.abs(o);
      const lado = Math.sign(o);
      const ehFoto = i !== ULTIMO;
      const afastar = ehFoto ? pertoDoFim * espaco * 0.45 : 0;
      const x = lado * (Math.min(a, 1) * espaco + Math.max(a - 1, 0) * espaco * 0.5 + afastar);
      const z = -Math.min(a, 3) * 140;
      const giroY = limitar(o, -1, 1) * 32;
      const escala = 1 - Math.min(a, 3) * 0.05;
      const incl = ehFoto ? INCLINACOES[i % INCLINACOES.length] * (0.3 + 0.7 * Math.min(a, 1)) : 0;
      let opacidade = a < 2.3 ? 1 : Math.max(0, 1 - (a - 2.3) / 0.7);
      if (ehFoto) opacidade *= 1 - 0.9 * pertoDoFim;

      const c = cartoes[i];
      c.style.transform = `translate(-50%, -50%) translate3d(${x.toFixed(1)}px, 0, ${z.toFixed(1)}px) rotateY(${giroY.toFixed(2)}deg) rotateZ(${incl.toFixed(2)}deg) scale(${escala.toFixed(3)})`;
      c.style.opacity = opacidade.toFixed(3);
      // '' herda da tela: assim nada fica clicável enquanto a linha do tempo está escondida
      c.style.visibility = opacidade <= 0.01 ? 'hidden' : '';
      c.style.zIndex = String(1000 - Math.round(a * 100));
      c.style.setProperty('--veu', (Math.min(a, 1.5) * 0.3).toFixed(3));
    }

    const frac = limitar(pos / ULTIMO, 0, 1);
    progresso.style.width = (frac * 100).toFixed(2) + '%';

    const idx = limitar(Math.round(pos), 0, ULTIMO);
    if (idx !== atual) mudouDeFoto(idx);
  }

  let ultimaFesta = 0;
  function mudouDeFoto(idx) {
    atual = idx;
    marcos.forEach((m, i) => {
      m.classList.toggle('ativo', i === idx);
      m.classList.toggle('passado', i < idx);
      if (i === idx) m.setAttribute('aria-current', 'step'); else m.removeAttribute('aria-current');
    });
    $('#anterior').disabled = idx === 0;
    $('#proximo').disabled = idx === ULTIMO;
    anuncio.textContent = idx === ULTIMO ? MENSAGEM_FINAL.join(' ') : (FOTOS[idx].legenda || `Foto ${idx + 1}`);

    if (idx === ULTIMO) {
      finalEl.classList.add('revelado');
      const agora = performance.now();
      if (agora - ultimaFesta > 2500) {
        ultimaFesta = agora;
        setTimeout(() => {
          const r = finalEl.getBoundingClientRect();
          explodir(r.left + r.width / 2, r.top + r.height * 0.45, 30, Math.min(260, r.width * 0.55));
          chuvaDeCoracoes(45);
        }, 900);
      }
    } else {
      finalEl.classList.remove('revelado');
    }
    if (idx > 0) esconderDica();
    agendarMusica();
  }

  /* ---------------- Música de cada foto (player do Spotify) ----------------
     Quem está logado no Spotify no navegador ouve a música inteira;
     os outros ouvem a prévia do Spotify, que recomeça enquanto a foto fica na tela. */
  const musicaEl = $('#musica');
  const botaoSom = $('#som');
  let controle = null;      // o player do Spotify, quando estiver pronto
  let apiPedida = false;
  let somLigado = true;
  let uriCarregada = null;
  let iniciada = false;     // a música carregada já começou a tocar alguma vez?
  let tocando = false;
  let ignorarPausaAte = 0;  // pausas causadas por nós (ou pela troca de música) não contam como "pausei"
  let recomecoAte = 0;
  let carregando = true;    // o player está trocando de música (só dá play depois que ele avisar que carregou)
  let esperaMusica = 0;
  let esperaToque = 0;
  let esperaPronto = 0;

  const uriDe = (id) => (id ? 'spotify:track:' + id : null);

  function musicaDaVez() {
    if (atual < 0 || !telaLinha.classList.contains('ativa')) return null;
    if (atual === ULTIMO) return uriDe(MUSICA_FINAL);
    return uriDe(FOTOS[atual] && FOTOS[atual].musica);
  }

  function carregarSpotify() {
    if (apiPedida) return;
    apiPedida = true;
    const primeira = FOTOS.find((f) => f.musica);
    if (!primeira) return;
    window.onSpotifyIframeApiReady = (API) => {
      const lugar = document.createElement('div');
      $('#player').append(lugar);
      API.createController(lugar, { width: '100%', height: 80, uri: uriDe(primeira.musica) }, (c) => {
        controle = c;
        uriCarregada = uriDe(primeira.musica);
        c.addListener('playback_update', aoAtualizarPlayer);
        c.addListener('ready', playerPronto);
        aguardarPlayer();
        atualizarMusica();
      });
    };
    const s = document.createElement('script');
    s.src = 'https://open.spotify.com/embed/iframe-api/v1';
    s.async = true;
    s.onerror = () => document.body.classList.add('sem-musica');
    document.head.append(s);
  }

  function aoAtualizarPlayer(e) {
    const d = (e && e.data) || {};
    if (d.playingURI && d.playingURI !== uriCarregada) return;
    const agora = performance.now();
    if (!d.isPaused) {
      clearTimeout(esperaToque);
      musicaEl.classList.remove('precisa-toque');
      iniciada = true;
      tocando = true;
      // começou a tocar depois que a foto já tinha saído da tela
      if (musicaDaVez() !== uriCarregada) { pausar(); return; }
      if (!somLigado) {
        // apertou o play no próprio player com o som desligado: liga de novo
        if (agora > ignorarPausaAte) definirSom(true, false);
        else { pausar(); return; }
      }
      // a prévia acabou: recomeça enquanto a foto continua na tela
      if (d.duration > 0 && d.position >= d.duration - 60 && agora > recomecoAte) {
        recomecoAte = agora + 1500;
        ignorarPausaAte = agora + 1500;
        controle.restart();
      }
    } else {
      tocando = false;
      // pausou no próprio player: entende como "desligar o som"
      if (somLigado && performance.now() > ignorarPausaAte) definirSom(false, false);
    }
  }

  function tocar() {
    if (!controle) return;
    ignorarPausaAte = performance.now() + 2000;
    if (iniciada) controle.resume(); else controle.play();
    // se o navegador não deixar tocar sozinho (iPhone), pede um toque no play
    clearTimeout(esperaToque);
    esperaToque = setTimeout(() => {
      if (!tocando && somLigado && musicaDaVez()) musicaEl.classList.add('precisa-toque');
    }, 3500);
  }

  function pausar() {
    clearTimeout(esperaToque);
    musicaEl.classList.remove('precisa-toque');
    if (!controle || !tocando) return;
    ignorarPausaAte = performance.now() + 1500;
    controle.pause();
  }

  // depois de trocar de música, espera o aviso do player (com um limite, caso o aviso não venha)
  function aguardarPlayer() {
    carregando = true;
    clearTimeout(esperaPronto);
    esperaPronto = setTimeout(playerPronto, 4000);
  }

  function playerPronto() {
    clearTimeout(esperaPronto);
    if (!carregando) return;
    carregando = false;
    atualizarMusica();
  }

  function atualizarMusica() {
    const uri = musicaDaVez();
    musicaEl.classList.toggle('visivel', !!uri);
    if (!controle) return;
    if (!uri) { pausar(); return; }
    if (uri !== uriCarregada) {
      uriCarregada = uri;
      iniciada = false;
      tocando = false;
      clearTimeout(esperaToque);
      ignorarPausaAte = performance.now() + 2000;
      aguardarPlayer();
      controle.loadUri(uri);
      return; // o play vem quando o player avisar que carregou
    }
    if (carregando) return;
    if (somLigado) { if (!tocando) tocar(); } else pausar();
  }

  // só troca a música quando o carrossel para numa foto
  // (passando rápido por várias, não toca um pedacinho de cada)
  function agendarMusica() {
    clearTimeout(esperaMusica);
    esperaMusica = setTimeout(() => {
      if (arrastando || atual !== alvo) agendarMusica();
      else atualizarMusica();
    }, 400);
  }

  function definirSom(ligado, mandarProPlayer = true) {
    somLigado = ligado;
    botaoSom.setAttribute('aria-pressed', String(ligado));
    botaoSom.setAttribute('aria-label', ligado ? 'Desligar a música' : 'Ligar a música');
    if (mandarProPlayer) atualizarMusica();
    else if (!ligado) musicaEl.classList.remove('precisa-toque');
  }

  botaoSom.addEventListener('click', () => definirSom(!somLigado));

  /* ---------------- Animação (suave, com "mola") ---------------- */
  let rodando = false;
  let ultimoT = 0;
  let arrastando = false;

  function quadro(t) {
    if (arrastando) { rodando = false; return; }
    const dt = Math.min(0.05, Math.max(0.001, (t - ultimoT) / 1000));
    ultimoT = t;
    const d = alvo - pos;
    if (Math.abs(d) < 0.0008) {
      pos = alvo;
      desenhar();
      rodando = false;
      return;
    }
    pos += d * (1 - Math.exp(-dt * (poucoMovimento ? 20 : 7)));
    desenhar();
    requestAnimationFrame(quadro);
  }

  function animar() {
    if (rodando) return;
    rodando = true;
    ultimoT = performance.now();
    requestAnimationFrame(quadro);
  }

  function irPara(i) {
    alvo = limitar(Math.round(i), 0, ULTIMO);
    animar();
  }

  /* ---------------- Arrastar (dedo ou mouse) ---------------- */
  let ptr = null;
  let inicioX = 0;
  let inicioPos = 0;
  let moveu = false;
  let amostras = [];

  palco.addEventListener('pointerdown', (e) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    ptr = e.pointerId;
    palco.setPointerCapture(ptr);
    arrastando = true;
    moveu = false;
    inicioX = e.clientX;
    inicioPos = pos;
    amostras = [{ x: e.clientX, t: e.timeStamp }];
    palco.classList.add('arrastando');
  });

  palco.addEventListener('pointermove', (e) => {
    if (!arrastando || e.pointerId !== ptr) return;
    const dx = e.clientX - inicioX;
    if (!moveu && Math.abs(dx) > 6) { moveu = true; esconderDica(); }
    if (!moveu) return;
    let p = inicioPos - dx / espaco;
    if (p < 0) p *= 0.35;                          // resistência elástica nas pontas
    else if (p > ULTIMO) p = ULTIMO + (p - ULTIMO) * 0.35;
    pos = p;
    amostras.push({ x: e.clientX, t: e.timeStamp });
    if (amostras.length > 8) amostras.shift();
    desenhar();
  });

  function soltar(e) {
    if (!arrastando || e.pointerId !== ptr) return;
    arrastando = false;
    palco.classList.remove('arrastando');
    if (palco.hasPointerCapture(ptr)) palco.releasePointerCapture(ptr);
    ptr = null;

    if (!moveu) {
      // um toque: solta coraçõezinhos e, se tocou numa foto do lado, vai até ela
      explodir(e.clientX, e.clientY, 8, 70);
      const el = document.elementFromPoint(e.clientX, e.clientY);
      const c = el && el.closest('.cartao');
      const i = c ? cartoes.indexOf(c) : -1;
      if (i !== -1 && i !== atual) irPara(i); else animar();
      return;
    }

    // velocidade dos últimos ~120ms para um "peteleco" natural
    const recentes = amostras.filter((s) => e.timeStamp - s.t < 120);
    let v = 0;
    if (recentes.length > 1) {
      const a = recentes[0];
      const b = recentes[recentes.length - 1];
      v = (b.x - a.x) / Math.max(1, b.t - a.t); // px por ms
    }
    let destino = Math.round(pos - (v * 200) / espaco);
    const origem = Math.round(inicioPos);
    destino = limitar(destino, origem - 2, origem + 2);
    irPara(destino);
  }

  palco.addEventListener('pointerup', soltar);
  palco.addEventListener('pointercancel', soltar);

  // roda do mouse / touchpad
  let rodaAcum = 0;
  let rodaTrava = 0;
  palco.addEventListener('wheel', (e) => {
    e.preventDefault();
    const agora = performance.now();
    if (agora < rodaTrava) { rodaAcum = 0; return; }
    rodaAcum += Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
    if (Math.abs(rodaAcum) > 45) {
      irPara(alvo + Math.sign(rodaAcum));
      esconderDica();
      rodaAcum = 0;
      rodaTrava = agora + 450;
    }
  }, { passive: false });

  // teclado
  document.addEventListener('keydown', (e) => {
    if (!telaLinha.classList.contains('ativa')) return;
    if (e.key === 'ArrowRight') { irPara(alvo + 1); esconderDica(); }
    else if (e.key === 'ArrowLeft') { irPara(alvo - 1); esconderDica(); }
    else if (e.key === 'Home') irPara(0);
    else if (e.key === 'End') irPara(ULTIMO);
  });

  $('#anterior').addEventListener('click', () => { irPara(alvo - 1); esconderDica(); });
  $('#proximo').addEventListener('click', () => { irPara(alvo + 1); esconderDica(); });

  function esconderDica() { dica.classList.add('oculta'); }

  /* ---------------- Troca de telas ---------------- */
  const telaInicio = $('#inicio');
  const telaLinha = $('#linha');
  const botaoVer = $('#botaoVer');

  botaoVer.addEventListener('click', () => {
    carregarSpotify();
    const r = botaoVer.getBoundingClientRect();
    explodir(r.left + r.width / 2, r.top + r.height / 2, 28, 190);
    telaInicio.classList.add('saindo');
    setTimeout(() => {
      telaInicio.classList.remove('ativa');
      telaLinha.classList.add('ativa');
      // os cartões chegam deslizando da direita
      pos = -1.6;
      atual = -1;
      medir();
      irPara(0);
      palco.focus({ preventScroll: true });
    }, 650);
  });

  $('#voltar').addEventListener('click', () => {
    telaLinha.classList.remove('ativa');
    atualizarMusica(); // volta para a capa em silêncio
    telaInicio.classList.remove('saindo');
    telaInicio.classList.add('ativa');
    finalEl.classList.remove('revelado');
    dica.classList.remove('oculta');
    // redesenha o coração da capa
    capaCoracao.classList.remove('desenhado');
    void capaCoracao.offsetWidth;
    capaCoracao.classList.add('desenhado');
  });

  // toques na capa também soltam coraçõezinhos
  telaInicio.addEventListener('pointerdown', (e) => {
    if (e.target.closest('button')) return;
    explodir(e.clientX, e.clientY, 7, 70);
  });

  let esperaResize = 0;
  window.addEventListener('resize', () => {
    cancelAnimationFrame(esperaResize);
    esperaResize = requestAnimationFrame(medir);
  });

  medir();
})();
