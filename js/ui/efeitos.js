/* Animações da janela principal (F13): tabuleiro deslizando na troca de slide, cartas do top 3, dinheiro subindo no ranking
   e dados rolando ao iniciar o cronômetro. A roleta anima em roleta-ui.js. */
(function (raiz) {
  'use strict';

  var PI = raiz.PI;
  var DESLIZAR_MS = 450;
  var INTERVALO_CARTAS_MS = 700;
  var CONFETES_MAGNATA = 40;
  var CONFETE_DISTANCIA_MIN = 280;
  var CONFETE_DISTANCIA_MAX = 620;
  var ATRASO_CONFETE_MS = 450;
  var CONFETE_MS = 2000;
  var CORES_CONFETE = ['vermelho', 'amarelo', 'verde', 'azul', 'laranja', 'rosa', 'celeste'];
  var INTERVALO_LINHAS_MS = 70;
  var ATRASO_MAGNATA_MS = 300;
  var DINHEIRO_MS = 1200;
  var DADO_MS = 700;
  var FACE_MS = 90;
  // O slide é redesenhado a cada mudança de estado: compara com o desenho anterior e anima só o que mudou.
  var antes = { indice: null, rodando: null, nomes: [], magnata: '', valores: {} };
  // Atraso das animações de dentro do slide enquanto o tabuleiro desliza.
  var base = 0;

  function reduzir() {
    return !!(raiz.matchMedia && raiz.matchMedia('(prefers-reduced-motion: reduce)').matches);
  }

  function lista(no, seletor) { return Array.prototype.slice.call(no.querySelectorAll(seletor)); }

  function animar(el, classe, atrasoMs) {
    el.style.animationDelay = (base + atrasoMs) + 'ms';
    el.classList.add.apply(el.classList, classe.split(' '));
  }

  // Revela do 3º para o 1º. No mesmo slide, só a carta cujo nome mudou faz a revelação (virada com brilho dourado).
  // Ao abrir o slide com as cartas já preenchidas, todas revelam uma vez em sequência 3º, 2º, 1º.
  function revelarTop3(no, slideNovo) {
    var cartas = lista(no, '.top3__carta');
    var nomes = cartas.map(function (c) { return c.querySelector('.top3__nome').textContent; });
    var mudadas = [];
    cartas.forEach(function (c, i) {
      if (!c.classList.contains('top3__carta--vazia') && (slideNovo || nomes[i] !== antes.nomes[i])) { mudadas.push(i); }
    });
    mudadas.reverse().forEach(function (i, ordem) {
      animar(cartas[i], 'carta--revelando carta--revelando-' + (i + 1), ordem * INTERVALO_CARTAS_MS);
    });
    antes.nomes = nomes;
  }

  // Confete da carta do Magnata. A carta corta o que passa da borda, então a camada fica no slide, centrada na carta.
  function soltarConfeteMagnata(no, carta) {
    var nr = no.getBoundingClientRect();
    var cr = carta.getBoundingClientRect();
    var escala = no.offsetWidth ? nr.width / no.offsetWidth : 1;
    var camada = PI.pecas.el('div', 'revelacao__confete');
    camada.setAttribute('aria-hidden', 'true');
    camada.style.left = Math.round((cr.left - nr.left + cr.width / 2) / escala) + 'px';
    camada.style.top = Math.round((cr.top - nr.top + cr.height / 2) / escala) + 'px';
    for (var i = 0; i < CONFETES_MAGNATA; i++) {
      var direcao = Math.random() * 2 * Math.PI;
      var distancia = CONFETE_DISTANCIA_MIN + Math.random() * (CONFETE_DISTANCIA_MAX - CONFETE_DISTANCIA_MIN);
      var peca = PI.pecas.el('span', 'confete confete--' + CORES_CONFETE[i % CORES_CONFETE.length]);
      peca.style.setProperty('--dx', Math.round(Math.cos(direcao) * distancia) + 'px');
      peca.style.setProperty('--dy', Math.round(Math.sin(direcao) * distancia) + 'px');
      peca.style.setProperty('--giro', Math.round(Math.random() * 720 - 360) + 'deg');
      peca.style.setProperty('--atraso', (base + ATRASO_CONFETE_MS + Math.round(Math.random() * 200)) + 'ms');
      camada.appendChild(peca);
    }
    no.appendChild(camada);
    raiz.setTimeout(function () { camada.remove(); }, base + ATRASO_CONFETE_MS + CONFETE_MS);
  }

  // O Magnata aparece ou muda: a carta vira, dá um pulso dourado e solta confete. Sem líder ainda, só vira.
  function revelarMagnata(no, slideNovo) {
    var carta = no.querySelector('[data-magnata]');
    var lider = carta ? carta.querySelector('[data-lider]') : null;
    var texto = lider ? lider.textContent : '';
    if (carta && !texto && slideNovo) { animar(carta, 'carta--virando', ATRASO_MAGNATA_MS); }
    if (carta && texto && (slideNovo || texto !== antes.magnata)) {
      animar(carta, 'carta--magnata', ATRASO_MAGNATA_MS);
      if (!reduzir()) { soltarConfeteMagnata(no, carta); }
    }
    antes.magnata = texto;
  }

  function virarCartas(no, slideNovo) {
    revelarTop3(no, slideNovo);
    revelarMagnata(no, slideNovo);
  }

  function contar(el, de, ate) {
    var inicio = null;
    function passo(agora) {
      if (!el.isConnected) { return; }
      if (inicio === null) { inicio = agora; }
      var t = Math.min(1, (agora - inicio) / DINHEIRO_MS);
      el.textContent = PI.dinheiro(Math.round(de + (ate - de) * (1 - Math.pow(1 - t, 3))));
      if (t < 1) { raiz.requestAnimationFrame(passo); }
    }
    el.textContent = PI.dinheiro(de);
    raiz.setTimeout(function () { raiz.requestAnimationFrame(passo); }, base);
  }

  // Ao entrar, as linhas sobem e o dinheiro conta do zero; no mesmo slide, conta do valor anterior.
  function subirDinheiro(no, slideNovo) {
    var valores = {};
    lista(no, '.ranking__linha').forEach(function (linha, i) {
      var v = linha.querySelector('[data-valor]');
      var id = v.getAttribute('data-id');
      var ate = Number(v.getAttribute('data-valor'));
      var de = slideNovo || antes.valores[id] === undefined ? 0 : antes.valores[id];
      valores[id] = ate;
      if (slideNovo) { animar(linha, 'ranking__linha--subindo', i * INTERVALO_LINHAS_MS); }
      if (de !== ate && !reduzir()) { contar(v, de, ate); }
    });
    antes.valores = valores;
  }

  function face() { return 1 + Math.floor(Math.random() * 6); }

  function trocarFace(dado, n) { dado.replaceChildren.apply(dado, lista(PI.pecas.dado(n), 'span')); }

  function partida(no) {
    if (reduzir()) { return; }
    lista(no, '[data-cronometro]').forEach(function (c) { c.classList.add('cronometro--partida'); });
  }

  function rolarDados(no) {
    lista(no, '.enunciado__lado .dado').forEach(function (dado) {
      var final = face();
      if (reduzir()) { trocarFace(dado, final); return; }
      var fim = Date.now() + DADO_MS;
      dado.classList.add('dado--rolando');
      var relogio = raiz.setInterval(function () {
        var acabou = Date.now() >= fim;
        trocarFace(dado, acabou ? final : face());
        if (acabou) {
          raiz.clearInterval(relogio);
          dado.classList.remove('dado--rolando');
        }
      }, FACE_MS);
    });
  }

  // Avançar arrasta o tabuleiro para a esquerda: o antigo sai pela esquerda e o novo entra pela direita.
  // Voltar faz o contrário. O antigo volta ao palco só durante o movimento, escondido do leitor de tela.
  function deslizar(no, antigo, avancando) {
    var sentido = avancando ? 'avancar' : 'voltar';
    antigo.setAttribute('aria-hidden', 'true');
    antigo.classList.remove('slide--entrando-avancar', 'slide--entrando-voltar');
    antigo.classList.add('slide--saindo-' + sentido);
    no.parentNode.insertBefore(antigo, no);
    no.classList.add('slide--entrando-' + sentido);
    raiz.setTimeout(function () { antigo.remove(); }, DESLIZAR_MS);
  }

  // Chamado por app.js depois de pôr o slide novo no palco; antigo é o slide que estava antes.
  function aplicar(no, indice, estado, antigo) {
    var slideNovo = indice !== antes.indice;
    var rodando = estado.cronometro.rodando;
    var desliza = slideNovo && antes.indice !== null && !!antigo && !reduzir();
    base = desliza ? DESLIZAR_MS : 0;
    if (desliza) { deslizar(no, antigo, indice > antes.indice); }
    virarCartas(no, slideNovo);
    subirDinheiro(no, slideNovo);
    if (!slideNovo && rodando && antes.rodando === false) { partida(no); rolarDados(no); }
    antes.indice = indice;
    antes.rodando = rodando;
  }

  PI.efeitos = { aplicar: aplicar };
})(window);
