/* Liga os slides de resposta e de ranking ao placar. */
(function (raiz) {
  'use strict';

  var PI = raiz.PI;
  var P = PI.pecas;
  var TOP_PARCIAL = 5;
  // Nome completo de inscrito passa disso e quebraria em 3 linhas no cartão do top 3.
  var NOME_LONGO = 22;
  // Carta do Magnata (slide 57): nome comprido ou empate diminuem a letra para caber na carta.
  var MAGNATA_LONGO = 18;
  var MAGNATA_MUITO_LONGO = 40;

  function dinheiro(valor) {
    return 'R$ ' + Number(valor).toLocaleString('pt-BR');
  }

  function preencherTop3(no, estado, config) {
    var lista = no.querySelector('[data-top3]');
    if (!lista) { return; }
    var top = PI.placar.top3(estado, lista.getAttribute('data-top3'), config.atividades);
    var cartas = lista.querySelectorAll('.top3__carta');
    for (var i = 0; i < cartas.length; i++) {
      var item = top[i];
      var nome = cartas[i].querySelector('.top3__nome');
      nome.textContent = item ? item.nome : 'aguardando';
      nome.classList.toggle('top3__nome--longo', !!item && item.nome.length > NOME_LONGO);
      cartas[i].classList.toggle('top3__carta--vazia', !item);
    }
  }

  function linha(r) {
    var valor = P.txt('span', 'ranking__valor', dinheiro(r.total));
    valor.setAttribute('data-valor', r.total);
    valor.setAttribute('data-id', r.id);
    return P.el('li', 'ranking__linha', [P.txt('span', 'ranking__posicao', r.posicao), P.txt('span', 'ranking__nome', r.nome), valor]);
  }

  function preencherRanking(no, estado, config) {
    var lista = no.querySelector('[data-ranking]');
    if (!lista) { return; }
    // Com os inscritos já no placar, quem ainda não ganhou nada não aparece no telão.
    var ranking = PI.placar.ranking(estado, config.atividades).filter(function (r) { return r.total > 0; });
    if (!ranking.length) { return; }
    var final = lista.getAttribute('data-ranking') === 'final';
    var corpo = no.querySelector('[data-magnata] .carta__corpo');
    // Empate no 1º lugar: a carta do Magnata mostra todos os empatados, para o grupo desempatar na hora.
    var lideres = ranking.filter(function (r) { return r.posicao === 1; });
    var textoLider = (lideres.length > 1 ? 'Empate: ' : '') + lideres.map(function (r) { return r.nome; }).join(' e ');
    if (final && corpo) {
      var tamanho = textoLider.length > MAGNATA_MUITO_LONGO ? ' magnata__texto--muito-longo' : (textoLider.length > MAGNATA_LONGO ? ' magnata__texto--longo' : '');
      var paragrafo = P.txt('p', 'carta__texto' + tamanho, textoLider + '\n' + dinheiro(ranking[0].total));
      // Marca que há líder: efeitos.js compara este texto com o desenho anterior para animar só quando mudar.
      paragrafo.setAttribute('data-lider', '');
      corpo.replaceChildren(paragrafo);
    }
    var mostrar = final ? ranking.slice(lideres.length, lideres.length + TOP_PARCIAL) : ranking.slice(0, TOP_PARCIAL);
    lista.replaceChildren.apply(lista, mostrar.map(linha));
  }

  function nomeDe(estado, id) {
    var j = estado.jogadores.filter(function (x) { return x.id === id; })[0];
    return j ? j.nome : '';
  }

  function preencherExtras(no, estado) {
    var resultado = no.querySelector('.roleta__resultado');
    if (resultado && estado.roleta.ultimo) { resultado.textContent = nomeDe(estado, estado.roleta.ultimo.id); }
    var mj = no.querySelector('[data-melhor-jogada] .melhor-jogada__nome');
    if (mj && estado.melhorJogada) { mj.textContent = nomeDe(estado, estado.melhorJogada); }
  }

  function preencher(no, estado, config) {
    preencherTop3(no, estado, config);
    preencherRanking(no, estado, config);
    preencherExtras(no, estado);
  }

  PI.preencher = preencher;
  PI.dinheiro = dinheiro;
})(window);
