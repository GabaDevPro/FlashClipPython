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
        { titulo: "Magnata da Liga", texto: "1 caixa de Bis" },
        { titulo: "Sorteio final", texto: "1 caixa de Bis para quem a roleta escolher" },
        { titulo: "Sobrou Bis?", texto: "1 para cada pessoa presente" }
      ],
      roleta: true,
      interacao: "Ordem: Magnata da Liga (1 caixa), depois o sorteio na roleta (R) valendo 1 caixa, entre todos que acertaram alguma atividade. O que sobrar de Bis: 1 para cada pessoa presente. Foto do grupo."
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
        {
          nome: "Ouro",
          cor: "amarelo",
          marcas: [
            { nome: "Sublime Sports", instagram: "@sublime.to", logo: "assets/patrocinio/sublime.png" },
            { nome: "Marcora", instagram: "@somosmarcora", logo: "assets/patrocinio/marcora.png" },
            { nome: "Gabi Salgados", instagram: "@salgadosgabi", logo: "assets/patrocinio/gabi-salgados.png" }
          ]
        },
        {
          nome: "Prata",
          cor: "celeste",
          marcas: [
            { nome: "i3 Sistemas", instagram: "@i3sistemas", logo: "assets/patrocinio/i3-sistemas.png" },
            { nome: "Recanto da Noca", instagram: "@cantinarecantodanoca", logo: "assets/patrocinio/recanto-da-noca.png" },
            { nome: "Meu Econômico Supermercados", instagram: "@meueconomico.taquari", logo: "assets/patrocinio/meu-economico.png" },
            { nome: "Cuidare", instagram: "@clinicacuidarepalmas", logo: "assets/patrocinio/cuidare.png" },
            { nome: "Ordana", instagram: "@ordana.ia", logo: "assets/patrocinio/ordana.svg" }
          ]
        },
        {
          nome: "Bronze",
          cor: "laranja",
          marcas: [
            { nome: "Tia Renata Lanchonete", instagram: "@tiarenata_lanchonete", logo: "assets/patrocinio/tia-renata.png" },
            { nome: "Cacau Gourmet", instagram: "@cacaugourmetpalmas", logo: "assets/patrocinio/cacau-gourmet.png" },
            { nome: "Rubens Uchôa", instagram: "@rubensuchoa.oficial", logo: "assets/patrocinio/rubens-uchoa.png" },
            { nome: "Araujo & Cakes", instagram: "@arau.joscakes", logo: "assets/patrocinio/araujo-cakes.png" },
            { nome: "Alspider Club", instagram: "@alspiderclub", logo: "assets/patrocinio/alspider.png" },
            { nome: "Superpai Supermercado", instagram: "@superpai_supermercado", logo: "assets/patrocinio/superpai.png" },
            { nome: "Yara Fernandes Corretora", instagram: "@yarafernandescorretora" }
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
