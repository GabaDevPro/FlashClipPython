PI.secao({
  id: "08-lacos",
  titulo: "Laços for e while",
  bloco: 2,
  inicioMin: 0,
  fimMin: 23,
  slides: [
    {
      n: 44,
      layout: "atualizacao",
      titulo: "Atualização 5",
      texto: ["A partida tem várias rodadas. Ninguém quer escrever o mesmo código toda hora."]
    },
    {
      n: 45,
      layout: "conceito",
      titulo: "Do jeito cansativo",
      planoB: ["Sem laço, repetir cinco vezes é copiar e colar cinco linhas.", "Se fossem 100 rodadas, ficaria enorme e fácil de errar.", "O laço resolve isso: escreve uma vez e repete."],
      codigo: [
        {
          rotulo: "Exemplo",
          linguagem: "python",
          texto: `print("Rodada 1")
print("Rodada 2")
print("Rodada 3")
print("Rodada 4")
print("Rodada 5")`,
          saida: `Rodada 1
Rodada 2
Rodada 3
Rodada 4
Rodada 5`,
          testes: [{}]
        }
      ],
      fala: `"E se a partida durar 50 rodadas?"`
    },
    {
      n: 46,
      layout: "conceito",
      titulo: "for: dando voltas no tabuleiro",
      planoB: ["for repete o bloco recuado, uma volta de cada vez.", "range(1, 4) gera 1, 2 e 3: o último número não entra.", "A variável volta muda a cada passada: 1, depois 2, depois 3."],
      codigo: [
        {
          rotulo: "Exemplo",
          linguagem: "python",
          texto: `for volta in range(1, 4):
    print("Volta", volta)`,
          saida: `Volta 1
Volta 2
Volta 3`,
          testes: [{}]
        }
      ],
      fala: "O for repete o bloco para cada número. range(1, 4) gera 1, 2 e 3: o último número não entra."
    },
    {
      n: 47,
      layout: "enunciado",
      titulo: "Atividade 5a: enunciado",
      texto: ["Use um for para imprimir as 5 rodadas da partida."],
      codigo: [
        {
          rotulo: "Saída esperada",
          linguagem: "text",
          texto: `Rodada 1
Rodada 2
Rodada 3
Rodada 4
Rodada 5`
        }
      ],
      atividade: "5a"
    },
    {
      n: 48,
      layout: "resposta",
      titulo: "Atividade 5a: resposta e ranking",
      planoB: ["range(1, 6) gera 1, 2, 3, 4 e 5: o 6 não entra.", "A variável rodada vale um número diferente a cada volta.", "O print recuado repete junto com o for."],
      codigo: [
        {
          rotulo: "Gabarito",
          linguagem: "python",
          texto: `for rodada in range(1, 6):
    print("Rodada", rodada)`,
          saida: `Rodada 1
Rodada 2
Rodada 3
Rodada 4
Rodada 5`,
          testes: [{}]
        }
      ],
      atividade: "5a"
    },
    {
      n: 49,
      layout: "conceito",
      titulo: "while: enquanto tiver dinheiro",
      planoB: ["while repete enquanto a condição for verdadeira.", "A cada volta o saldo perde 100: 300, 200, 100.", "Quando saldo chega a 0, a condição saldo > 0 vira falsa e o laço para."],
      codigo: [
        {
          rotulo: "Exemplo",
          linguagem: "python",
          texto: `saldo = 300
while saldo > 0:
    print(saldo)
    saldo = saldo - 100`,
          saida: `300
200
100`,
          testes: [{}]
        }
      ],
      fala: "O while repete enquanto a condição for verdadeira. Se esquecer de atualizar a variável, o laço nunca acaba: mostre ao vivo e pare com Ctrl+C."
    },
    {
      n: 50,
      layout: "enunciado",
      titulo: "Atividade 5b: enunciado",
      texto: [
        "O jogador foi para a prisão por 3 turnos.",
        `Use um while para contar os turnos de 1 até 3 e depois imprimir "Você está livre!".`
      ],
      codigo: [
        {
          rotulo: "Saída esperada",
          linguagem: "text",
          texto: `Turno na prisão: 1
Turno na prisão: 2
Turno na prisão: 3
Você está livre!`
        }
      ],
      atividade: "5b"
    },
    {
      n: 51,
      layout: "resposta",
      titulo: "Atividade 5b: resposta e ranking",
      planoB: ["while turno <= 3 repete enquanto o turno for 3 ou menos.", "turno = turno + 1 aumenta o contador a cada volta.", "Sem essa linha, o turno nunca muda e o laço nunca acaba."],
      codigo: [
        {
          rotulo: "Gabarito",
          linguagem: "python",
          texto: `turno = 1
while turno <= 3:
    print("Turno na prisão:", turno)
    turno = turno + 1
print("Você está livre!")`,
          saida: `Turno na prisão: 1
Turno na prisão: 2
Turno na prisão: 3
Você está livre!`,
          testes: [{}]
        }
      ],
      atividade: "5b"
    }
  ]
});
