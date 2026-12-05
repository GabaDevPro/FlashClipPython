PI.secao({
  id: "04-input",
  titulo: "input e operações",
  bloco: 1,
  inicioMin: 31,
  fimMin: 47,
  slides: [
    {
      n: 22,
      layout: "atualizacao",
      titulo: "Atualização 3",
      texto: ["Quero digitar o resultado dos dados durante a partida."]
    },
    {
      n: 23,
      layout: "conceito",
      titulo: "input: o banqueiro pergunta",
      planoB: ["input faz o banqueiro perguntar e esperar o jogador digitar.", "O texto entre aspas é a pergunta que aparece na tela.", "O que a pessoa digita fica guardado na variável dado."],
      codigo: [
        {
          rotulo: "Exemplo",
          linguagem: "python",
          texto: `dado = input("Quanto deu o dado? ")
print(dado)`,
          saida: `3`,
          testes: [{ entradas: ["3"], saida: `3` }]
        }
      ],
      fala: "O input faz o programa parar e esperar alguém digitar. O texto entre aspas é a pergunta que aparece na tela."
    },
    {
      n: 24,
      layout: "conceito",
      titulo: "A pegadinha",
      planoB: ["input sempre devolve texto, mesmo se você digitar um número.", "Com texto, o + cola: \"3\" + \"4\" vira \"34\", não 7.", "Por isso a soma dos dados deu errado."],
      codigo: [
        {
          rotulo: "Código ao vivo",
          linguagem: "python",
          texto: `a = input("Dado 1: ")
b = input("Dado 2: ")
print(a + b)`,
          saida: `34`,
          testes: [{ entradas: ["3", "4"], saida: `34` }]
        }
      ],
      interacao: `Ao vivo, digite 3 e 4. A tela mostra 34. Pergunte à plateia: "Por que deu 34 e não 7?"`,
      resposta: `O input sempre entrega texto. Texto mais texto junta, não soma. É o caso do saldo = "1500" de antes.`
    },
    {
      n: 25,
      layout: "conceito",
      titulo: "Concatenação: juntando textos",
      planoB: ["O + entre textos junta os pedaços, como colar etiquetas.", "Saldo é número: str(saldo) vira texto para poder ser colado.", "Espaço dentro das aspas conta: sem ele, as palavras ficam grudadas."],
      codigo: [
        {
          rotulo: "Exemplo",
          linguagem: "python",
          texto: `nome = input("Seu nome: ")
print("Bem-vindo, " + nome + "!")
saldo = 1500
print("Saldo: " + str(saldo))`,
          saida: `Bem-vindo, Ana!
Saldo: 1500`,
          testes: [{ entradas: ["Ana"], saida: `Bem-vindo, Ana!
Saldo: 1500` }]
        }
      ],
      fala: "Esse + entre textos tem nome: concatenação. Ele cola um texto no outro, sem espaço, por isso o espaço vai dentro das aspas. Número não cola direto em texto: o str() transforma o 1500 em texto. Sem ele, o Python dá TypeError."
    },
    {
      n: 26,
      layout: "conceito",
      titulo: "int(): o conversor",
      planoB: ["int(...) transforma o texto digitado em número inteiro.", "Agora o + soma de verdade: 3 + 4 vira 7.", "Leia de dentro para fora: o input pergunta, o int converte."],
      codigo: [
        {
          rotulo: "Exemplo",
          linguagem: "python",
          texto: `a = int(input("Dado 1: "))
b = int(input("Dado 2: "))
print(a + b)`,
          saida: `7`,
          testes: [{ entradas: ["3", "4"], saida: `7` }]
        }
      ],
      fala: "O int() transforma o texto em número inteiro. Agora 3 + 4 dá 7."
    },
    {
      n: 27,
      layout: "conceito",
      titulo: "Operadores: o caixa do banco",
      planoB: ["+ soma, - subtrai e * multiplica.", "/ divide e sempre devolve número com ponto, como 25.0.", "O resultado vai para a variável: saldo = 1500 + 200 deixa saldo valendo 1700."],
      codigo: [
        {
          rotulo: "Exemplo",
          linguagem: "python",
          texto: `saldo = 1500 + 200     # passou pela partida: 1700
saldo = 1500 - 300     # comprou um terreno: 1200
aluguel = 7 * 10       # aluguel da companhia: 70
parte = 100 / 4        # dividir entre 4: 25.0`,
          testes: [{ saida: "" }]
        }
      ],
      fala: "Destaque que a divisão com / sempre dá decimal."
    },
    {
      n: 28,
      layout: "enunciado",
      titulo: "Atividade 3: enunciado",
      texto: [
        "Peça o valor dos dois dados.",
        "Mostre o total e o aluguel da companhia, que é o total vezes 10.",
        `Dica: print("Total dos dados:", total) junta o texto e o número com um espaço.`
      ],
      codigo: [
        {
          rotulo: "Exemplo de execução (digitando 3 e 4)",
          linguagem: "text",
          texto: `Total dos dados: 7
Aluguel da companhia: 70`
        }
      ],
      atividade: "3"
    },
    {
      n: 29,
      layout: "resposta",
      titulo: "Atividade 3: resposta e ranking",
      planoB: ["input devolve texto, por isso int(input(...)) nos dados.", "total = dado1 + dado2 soma os dois dados; aluguel = total * 10.", "No print, a vírgula separa o texto do valor e põe um espaço entre eles."],
      codigo: [
        {
          rotulo: "Gabarito",
          linguagem: "python",
          texto: `dado1 = int(input("Dado 1: "))
dado2 = int(input("Dado 2: "))
total = dado1 + dado2
aluguel = total * 10
print("Total dos dados:", total)
print("Aluguel da companhia:", aluguel)`,
          saida: `Total dos dados: 7
Aluguel da companhia: 70`,
          testes: [{ entradas: ["3", "4"] }]
        }
      ],
      atividade: "3"
    }
  ]
});
