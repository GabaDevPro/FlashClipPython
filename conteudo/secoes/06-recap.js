PI.secao({
  id: "06-recap",
  titulo: "Recap e ranking parcial",
  bloco: 1,
  inicioMin: 75,
  fimMin: 80,
  slides: [
    {
      n: 41,
      layout: "recap",
      titulo: "O que o banqueiro já faz",
      itens: [
        { texto: "Boas-vindas" },
        { texto: "Ficha do jogador" },
        { texto: "Ler os dados" },
        { texto: "Calcular aluguel" },
        { texto: "Decidir a compra" }
      ],
      fala: `"Em 75 minutos vocês construíram um banqueiro que toma decisões."`
    },
    {
      n: 42,
      layout: "ranking",
      titulo: "Ranking parcial",
      ranking: "parcial",
      roleta: true,
      interacao: "Não sortear aqui: o sorteio é um só, no fim, e vale uma caixa inteira de Bis. A roleta deste slide fica de reserva."
    }
  ]
});
