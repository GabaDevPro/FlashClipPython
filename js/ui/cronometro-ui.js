/* Cronômetro na tela: atualiza os mostradores, troca de atividade e toca o aviso no fim. */
(function (raiz) {
  'use strict';

  var PI = raiz.PI;
  var TICK_MS = 200;
  var NOTAS = [0, 0.35, 0.7];
  var CHAVE_SOM_PEDIDO = 'pi:som:pedido';
  var CHAVE_SOM_RESPOSTA = 'pi:som:resposta';
  var audio = null;
  var ultimo = { chave: null, restante: 0 };
  var comSom = true;

  function prepararAudio() {
    var Contexto = raiz.AudioContext || raiz.webkitAudioContext;
    if (!Contexto) { return; }
    if (!audio) { audio = new Contexto(); }
    if (audio.state === 'suspended') {
      audio.resume().catch(function (erro) { console.error('Áudio não liberado:', erro.message); });
    }
  }

  function tocarAviso() {
    if (!audio) { return; }
    var t = audio.currentTime;
    NOTAS.forEach(function (d) {
      var osc = audio.createOscillator();
      var ganho = audio.createGain();
      osc.type = 'square';
      osc.frequency.value = 880;
      ganho.gain.setValueAtTime(0.0001, t + d);
      ganho.gain.exponentialRampToValueAtTime(0.3, t + d + 0.02);
      ganho.gain.exponentialRampToValueAtTime(0.0001, t + d + 0.28);
      osc.connect(ganho);
      ganho.connect(audio.destination);
      osc.start(t + d);
      osc.stop(t + d + 0.3);
    });
  }

  function alvoDoSlide(slide) {
    return slide.atividade || slide.cronometro || null;
  }

  function minutosDoAlvo(config, alvo) {
    if (config.atividades[alvo]) { return config.atividades[alvo].minutos; }
    return config.tempos[alvo] || 0;
  }

  // Ao entrar num slide de atividade, prepara o cronômetro dela se o atual estiver parado.
  function aoEntrar(estado, slide, config) {
    var alvo = alvoDoSlide(slide);
    var c = estado.cronometro;
    if (!alvo) { return estado; }
    var duracao = minutosDoAlvo(config, alvo) * PI.cronometro.MINUTO_MS;
    // Mesmo alvo: mantém (pode estar pausado no meio). Parado com a duração antiga do config
    // (o config mudou depois de um ensaio): refaz com o tempo novo.
    if (c.alvo === alvo && (c.rodando || c.duracaoMs === duracao)) { return estado; }
    // Voltar à resposta de outra atividade não derruba um cronômetro em andamento. Entrar numa atividade nova sim:
    // antes, o cronômetro da atividade anterior que ficou rodando (ou zerado) travava o da nova.
    if (c.rodando && PI.cronometro.restante(c, Date.now()) > 0 && slide.layout === 'resposta') { return estado; }
    return Object.assign({}, estado, { cronometro: PI.cronometro.criar(alvo, duracao) });
  }

  function atualizarMostradores(c, agora) {
    var restante = PI.cronometro.restante(c, agora);
    var fase = PI.cronometro.fase(c, agora);
    var texto = PI.cronometro.formatar(restante);
    var mostradores = document.querySelectorAll('[data-cronometro]');
    for (var i = 0; i < mostradores.length; i++) {
      var m = mostradores[i];
      if (m.getAttribute('data-alvo') !== c.alvo) { continue; }
      var tempo = m.querySelector('.cronometro__tempo');
      if (tempo.textContent !== texto) { tempo.textContent = texto; }
      m.classList.toggle('cronometro--longo', texto.length > 4);
      m.classList.toggle('cronometro--em-alerta', fase !== 'normal');
      m.classList.toggle('cronometro--fim', fase === 'fim');
      m.classList.toggle('cronometro--rodando', c.rodando);
    }
    return restante;
  }

  // O aviso só toca com o mostrador deste cronômetro no slide da janela principal.
  function mostradorNaTela(alvo) {
    var mostradores = document.querySelectorAll('[data-cronometro]');
    for (var i = 0; i < mostradores.length; i++) {
      if (mostradores[i].getAttribute('data-alvo') === alvo) { return true; }
    }
    return false;
  }

  function tick() {
    var estado = PI.loja.obter();
    var c = estado.cronometro;
    var restante = atualizarMostradores(c, Date.now());
    var chave = c.alvo + ':' + c.terminaEm;
    var acabouAgora = c.rodando && chave === ultimo.chave && ultimo.restante > 0 && restante === 0;
    if (comSom && acabouAgora && estado.som && mostradorNaTela(c.alvo)) { tocarAviso(); }
    ultimo = { chave: chave, restante: restante };
  }

  // ---------- teste de som pedido pelo painel ----------

  function audioLiberado() { return !!audio && audio.state === 'running'; }

  function gravarRespostaDeSom(resposta) {
    try {
      raiz.localStorage.setItem(CHAVE_SOM_RESPOSTA, JSON.stringify(resposta));
    } catch (erro) {
      console.error('Não deu para responder ao teste de som do painel:', erro.message);
    }
  }

  // O painel grava em pi:som:pedido o horário do pedido; a principal toca o aviso e responde se o áudio está liberado.
  function aoPedirTesteDeSom(e) {
    if (e.key !== CHAVE_SOM_PEDIDO || e.newValue === null) { return; }
    var pedido = Number(e.newValue);
    if (!isFinite(pedido)) {
      console.error('Pedido de teste de som fora do formato, ignorado:', e.newValue);
      return;
    }
    var ok = audioLiberado();
    if (ok) { tocarAviso(); }
    gravarRespostaDeSom({ pedido: pedido, ok: ok });
  }

  function iniciar(opcoes) {
    comSom = !(opcoes && opcoes.semSom);
    document.addEventListener('keydown', prepararAudio, true);
    document.addEventListener('pointerdown', prepararAudio, true);
    // Só a janela principal (a que toca) responde ao teste de som.
    if (comSom) { raiz.addEventListener('storage', aoPedirTesteDeSom); }
    raiz.setInterval(tick, TICK_MS);
    tick();
  }

  PI.cronometroUi = { iniciar: iniciar, aoEntrar: aoEntrar, alvoDoSlide: alvoDoSlide, tick: tick, audioLiberado: audioLiberado };
})(window);
