PI.secao({
  id: "02-print",
  titulo: "print e comentários",
  bloco: 1,
  inicioMin: 7,
  fimMin: 17,
  slides: [
    {
      n: 9,
      layout: "atualizacao",
      titulo: "Atualização 1",
      texto: ["Preciso que o banqueiro dê boas-vindas aos jogadores."],
      fala: "Apresenta a história: a cada atividade, o dono do jogo pede uma atualização."
    },
    {
      n: 10,
      layout: "conceito",
      ilustracao: "fantasmas",
      titulo: "print: a maldição do Hello World",
      planoB: ["print mostra na tela o que está entre aspas.", "Os parênteses guardam o que o print vai mostrar.", "Sem as aspas, o Python acha que Hello é nome de variável e dá erro."],
      codigo: [
        {
          rotulo: "Exemplo",
          linguagem: "python",
          texto: `print("Hello, World!")`,
          saida: `Hello, World!`,
          testes: [{ saida: `Hello, World!` }]
        }
      ],
      fala: "Reza a lenda que quem começa uma linguagem sem imprimir Hello, World! fica amaldiçoado. Para quebrar a maldição, o banqueiro fala em voz alta: o print mostra na tela o que está dentro dos parênteses e entre aspas."
    },
    {
      n: 11,
      layout: "conceito",
      titulo: "Comentários: o caderninho do banqueiro",
      planoB: ["O # começa um comentário: o Python ignora a linha toda.", "Comentário é anotação para gente, como o caderninho do banqueiro.", "Não aparece na tela e não muda o resultado do programa."],
      codigo: [
        {
          rotulo: "Exemplo",
          linguagem: "python",
          texto: `# Isto é um comentário. O Python não executa.`,
          testes: [{ saida: "" }]
        }
      ],
      fala: "O Python ignora tudo depois do #. Serve para anotar coisas para humanos, como o banqueiro rabiscando no caderninho."
    },
    {
      n: 12,
      layout: "erro",
      titulo: "Achou o erro?",
      planoB: ["Print com P maiúsculo não existe: o Python diferencia maiúscula de minúscula.", "Texto sem aspas, como Compre!, o Python acha que é variável e dá NameError.", "Erro não é bronca: a mensagem diz a linha e o que ele não entendeu."],
      codigo: [
        {
          rotulo: "Código com erro",
          linguagem: "python",
          texto: `Print("Compre!")
print(Compre!)`,
          testes: [{ erro: ["NameError", "SyntaxError"], porLinha: true }]
        }
      ],
      interacao: "Ao vivo, o ministrante roda cada linha e mostra a mensagem de erro. A plateia diz o que está errado (sem pontos).",
      resposta: "A primeira tem P maiúsculo. A segunda está sem aspas."
    },
    {
      n: 13,
      layout: "enunciado",
      titulo: "Atividade 1: enunciado",
      texto: ["Escreva um programa que imprima exatamente estas duas linhas e tenha um comentário no topo."],
      codigo: [
        {
          rotulo: "Saída esperada",
          linguagem: "text",
          texto: `Bem-vindos ao tabuleiro Flash Clip
Que comecem os negócios!`
        }
      ],
      atividade: "1",
      interacao: "Alunos fazem no compilador e enviam no sistema."
    },
    {
      n: 14,
      layout: "resposta",
      titulo: "Atividade 1: resposta e ranking",
      planoB: ["Cada print mostra uma linha na tela, na ordem em que foram escritas.", "Texto sempre entre aspas; a linha com # é só comentário.", "Se der erro, confira aspas fechadas e print em minúsculo."],
      codigo: [
        {
          rotulo: "Gabarito",
          linguagem: "python",
          texto: `# Banqueiro digital da Liga Flash Clip
print("Bem-vindos ao tabuleiro Flash Clip")
print("Que comecem os negócios!")`,
          saida: `Bem-vindos ao tabuleiro Flash Clip
Que comecem os negócios!`,
          testes: [{}]
        }
      ],
      atividade: "1"
    }
  ]
});
