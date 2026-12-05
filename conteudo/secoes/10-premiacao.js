PI.secao({
  id: "10-premiacao",
  titulo: "Premiação final",
  bloco: 2,
  inicioMin: 46,
  fimMin: 55,
  slides: [
    {
      n: 57,
      layout: "ranking",
      titulo: "Ranking final",
      ranking: "final"
    },
    {
      n: 58,
      layout: "premios",
      titulo: "Prêmios",
      itens: [
        { titulo: "Magnata da Liga" },
        { titulo: "Melhor jogada" },
        { titulo: "Sorteio final", texto: "entre todos que acertaram alguma atividade" }
      ],
      roleta: true,
      interacao: "Chamar os vencedores para a frente. Foto do grupo."
    },
    {
      n: 59,
      layout: "proximos",
      titulo: "Próximos passos",
      itens: [
        { titulo: "Tutorial oficial do Python em português", texto: "docs.python.org/pt-br/3/tutorial" },
        { titulo: "Curso de Python do Curso em Vídeo", texto: "YouTube" },
        { titulo: "Praticar com desafios curtos" }
      ]
    },
    {
      n: 60,
      layout: "instrucoes",
      titulo: "Avaliação",
      texto: ["Avaliação e frequência"],
      link: "forms",
      qr: "forms",
      fala: "Dar os 10 minutos do Forms antes do coffee break."
    },
    {
      n: 61,
      layout: "patrocinadores",
      titulo: "Patrocinadores",
      cotas: [
        { nome: "Ouro", cor: "amarelo", marcas: [{ nome: "@sublime.to" }] },
        { nome: "Prata", cor: "celeste", marcas: [{ nome: "@i3sistemas" }, { nome: "@cantinarecantodanoca" }] },
        {
          nome: "Bronze",
          cor: "laranja",
          marcas: [
            { nome: "@arau.joscakes" },
            { nome: "@alspiderclub" },
            { nome: "@rubensuchoa.oficial" },
            { nome: "@meueconomico.taquari" },
            { nome: "@yarafernandescorretora" },
            { nome: "@superpai_supermercado" },
            { nome: "@ordana.ia", logo: "assets/patrocinio/ordana.svg" },
            { nome: "@clinicacuidarepalmas" },
            { nome: "@tiarenata_lanchonete" }
          ]
        }
      ],
      fala: "Agradecer aos patrocinadores do FlashClip 2026, que ajudaram a fazer o evento acontecer."
    },
    {
      n: 62,
      layout: "encerramento",
      titulo: "Obrigado"
    }
  ]
});
