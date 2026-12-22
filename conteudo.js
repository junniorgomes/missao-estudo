/* Conteúdo das aulas — Período 1 (semanas 1 a 4; cada aula tem 2 perguntas de desafio)
   Como escrever:
   - fala: o que a voz do tablet lê. Use [en:texto] para falar em inglês.
   - texto: o que aparece escrito para ele LER (a voz não lê o texto).
   - ops: opções; a certa começa com *. A ordem é embaralhada na tela.
   - {nome} vira o nome da criança.
*/
(function () {
  const e = (fala, ops, o = {}) => Object.assign({ tipo: 'e', fala, ops }, o);
  const seq = (fala, itens, o = {}) => Object.assign({ tipo: 's', fala, itens }, o);
  const rep = (x, n) => Array(n).fill(x).join('');
  const contar = (emoji, n, o = {}) => e(o.fala || 'Conte e toque no número certo. Quantos tem?',
    ['*' + n, String(n - 1), String(n + 1)], Object.assign({ visual: rep(emoji, n), miudo: n > 8 }, o));
  const NOMES = { mercurio: 'Mercúrio', venus: 'Vênus', terra: 'Terra', marte: 'Marte', jupiter: 'Júpiter',
    saturno: 'Saturno', urano: 'Urano', netuno: 'Netuno', lua: 'Lua', sol: 'Sol' };
  const pl = (n, comNome = true) => `<span class="plnome"><span class="pl pl-${n}"></span>${comNome ? '<small>' + NOMES[n] + '</small>' : ''}</span>`;

  const aulas = [];
  const A = (a) => aulas.push(a);

  /* ===================== PORTUGUÊS ===================== */
  A({ id: 'p01', m: 'port', ass: 'P4', titulo: 'Lendo frases do espaço',
    slides: [
      { fala: 'Oi, {nome}! Hoje você vai ler frases. Frase é um pedacinho de história. Ela começa com letra grande e termina com um ponto.', texto: 'O gato voa.' },
      { fala: 'Leia devagar, uma palavra de cada vez. Se quiser, aponte com o dedo.', texto: 'O gato voa no foguete.' }
    ],
    ex: [
      e('Leia a frase e toque na figura certa.', ['*🐱🚀', '🐶🚗', '🐟🌊'], { texto: 'O gato voa no foguete.' }),
      e('Leia e toque na figura certa.', ['*🌙', '☀️', '🌈'], { texto: 'A lua brilha à noite.' }),
      e('Leia a frase. Depois responda: quem dorme?', ['*o gato', 'o sol', 'a lua'], { texto: 'O gato dorme na cama.' }),
      e('Leia a frase. Onde está a bola?', ['*na caixa', 'na lua', 'no mar'], { texto: 'A bola está na caixa.' }),
      e('Leia a frase. De que cor é o foguete?', ['*🔴 vermelho', '🔵 azul', '🟢 verde'], { texto: 'O foguete é vermelho.' }),
      e('Leia a frase. O que o gato come?', ['*🐟', '🍌', '🥕'], { texto: 'O gato come peixe.' })
    ],
    missao: { texto: 'Um adulto escreve 3 bilhetes com uma ordem, como "Pegue a almofada azul" ou "Faça carinho no gato". {nome} lê cada bilhete e faz o que ele pede.' }
  });

  A({ id: 'p02', m: 'port', ass: 'P5', titulo: 'Montando palavras do espaço',
    slides: [
      { fala: 'As palavras são feitas de letras. Hoje você vai montar palavras! Toque nas letras na ordem certa, da esquerda para a direita.', visual: '🔤' }
    ],
    ex: [
      seq('Monte a palavra SOL.', ['S', 'O', 'L'], { visual: '☀️', extras: ['A', 'M'] }),
      seq('Monte a palavra LUA.', ['L', 'U', 'A'], { visual: '🌙', extras: ['E', 'S'] }),
      seq('Monte a palavra MAR.', ['M', 'A', 'R'], { visual: '🌊', extras: ['O', 'T'] }),
      seq('Monte a palavra GATO.', ['G', 'A', 'T', 'O'], { visual: '🐱', extras: ['P', 'U'] }),
      seq('Monte a palavra TERRA.', ['T', 'E', 'R', 'R', 'A'], { visual: '🌍', extras: ['O'] }),
      seq('Agora o seu nome! Monte o seu nome.', 'NOME', { visual: '🧑‍🚀' })
    ],
    missao: { texto: 'Escreva com letras recortadas de revista (ou em papeizinhos) o nome de 3 gatos da casa. Depois leia os nomes em voz alta.' }
  });

  A({ id: 'p03', m: 'port', ass: 'P4', titulo: 'Quem? Onde? O quê?',
    slides: [
      { fala: 'Quando a gente lê, a gente entende a história. Hoje você vai ler e responder perguntas: quem, onde e o quê.', visual: '🔎' }
    ],
    ex: [
      e('Leia a frase. Como é a Terra?', ['*redonda', 'quadrada', 'pequena'], { texto: 'A Terra é redonda e azul.', visual: '🌍' }),
      e('Leia a frase. Qual planeta é vermelho?', ['*Marte', 'a Terra', 'a Lua'], { texto: 'Marte é o planeta vermelho.' }),
      e('Leia a frase. Onde o gato pulou?', ['*no sofá', 'na mesa', 'no chão'], { texto: 'O gato pulou no sofá.' }),
      e('Leia a frase. O que o {nome} vê da janela?', ['*a lua', 'o mar', 'um carro'], { texto: '{nome} vê a lua da janela.' }),
      e('Leia a frase. O que o Sol esquenta?', ['*a Terra', 'a geladeira', 'o gelo'], { texto: 'O Sol esquenta a Terra.' }),
      e('Leia a frase. Quando o céu tem estrelas?', ['*à noite', 'de manhã', 'no almoço'], { texto: 'À noite, o céu tem muitas estrelas.' })
    ],
    missao: { texto: 'Leia uma página de um livro junto com um adulto. Depois o adulto faz 3 perguntas: quem? onde? o quê?' }
  });

  A({ id: 'p04', m: 'port', ass: 'P10', titulo: 'Parlendas e rimas',
    slides: [
      { fala: 'Parlenda é um versinho de brincar. Escute: Um, dois, feijão com arroz. Três, quatro, feijão no prato. Cinco, seis, chegou minha vez. Sete, oito, comer biscoito. Nove, dez, comer pastéis.',
        texto: 'Um, dois, feijão com arroz.<br>Três, quatro, feijão no prato.<br>Cinco, seis, chegou minha vez.<br>Sete, oito, comer biscoito.<br>Nove, dez, comer pastéis.', longo: true },
      { fala: 'Rima é quando o final das palavras tem o mesmo som. Gato rima com pato. Lua rima com rua.', visual: '🐱 🦆' }
    ],
    ex: [
      e('Complete a parlenda. Um, dois, feijão com...', ['*arroz', 'pão', 'ovo'], { texto: 'Um, dois, feijão com ___' }),
      e('Complete a parlenda. Sete, oito, comer...', ['*biscoito', 'bolo', 'pipoca'], { texto: 'Sete, oito, comer ___' }),
      e('Qual palavra rima com GATO?', ['*PATO', 'BOLA', 'LUA'], { visual: '🐱' }),
      e('Qual palavra rima com LUA?', ['*RUA', 'SOL', 'MAR'], { visual: '🌙' }),
      e('Qual palavra rima com ESTRELA?', ['*JANELA', 'FOGUETE', 'PEIXE'], { visual: '⭐' }),
      e('Qual palavra rima com MÃO?', ['*PÃO', 'PÉ', 'CASA'], { visual: '✋' })
    ],
    missao: { texto: 'Aprenda a parlenda "Um, dois, feijão com arroz" e recite para a família no jantar, batendo palmas no ritmo.' }
  });

  A({ id: 'p05', m: 'port', ass: 'P5', titulo: 'Palavras de gato e de astronauta',
    slides: [
      { fala: 'Vamos montar mais palavras! Lembre: toque nas letras na ordem certa. Se errar, tudo bem, é só tentar outra.', visual: '🐱 🧑‍🚀' }
    ],
    ex: [
      seq('Monte a palavra MIAU.', ['M', 'I', 'A', 'U'], { visual: '🐱', extras: ['O'] }),
      seq('Monte a palavra LEITE.', ['L', 'E', 'I', 'T', 'E'], { visual: '🥛', extras: ['A'] }),
      seq('Monte a palavra PEIXE.', ['P', 'E', 'I', 'X', 'E'], { visual: '🐟', extras: ['O'] }),
      seq('Monte a palavra ESTRELA.', ['E', 'S', 'T', 'R', 'E', 'L', 'A'], { visual: '⭐' }),
      seq('Monte a palavra PLANETA.', ['P', 'L', 'A', 'N', 'E', 'T', 'A'], { visual: '🪐' }),
      e('Qual palavra está escrita certa?', ['*FOGUETE', 'FOGETE', 'FUGUETE'], { visual: '🚀' })
    ],
    missao: { texto: 'Coloque farinha (ou areia) numa bandeja e escreva com o dedo: GATO, LUA e SOL. Depois balance a bandeja para apagar e escreva de novo!' }
  });

  A({ id: 'p06', m: 'port', ass: 'P4', titulo: 'Pequenas histórias',
    slides: [
      { fala: 'Hoje você vai ler uma historinha com 3 frases. Leia com calma. Depois eu faço perguntas.', visual: '📖' }
    ],
    ex: [
      e('Leia a história. Quem é Mimi?', ['*uma gata', 'um cachorro', 'um peixe'], { texto: 'Mimi é uma gata. Ela mora com o {nome}. Mimi gosta de dormir no sol.', longo: true }),
      e('Leia de novo. Com quem a Mimi mora?', ['*com o {nome}', 'com o leão', 'sozinha'], { texto: 'Mimi é uma gata. Ela mora com o {nome}. Mimi gosta de dormir no sol.', longo: true }),
      e('Onde a Mimi gosta de dormir?', ['*no sol', 'na água', 'no carro'], { texto: 'Mimi é uma gata. Ela mora com o {nome}. Mimi gosta de dormir no sol.', longo: true }),
      e('Leia a nova história. Até onde o foguete foi?', ['*até a Lua', 'até o mar', 'até a escola'], { texto: 'O foguete subiu bem alto. Ele foi até a Lua. Lá não tem ar, por isso o astronauta usa capacete.', longo: true }),
      e('Por que o astronauta usa capacete?', ['*porque lá não tem ar', 'porque está chovendo', 'porque é bonito'], { texto: 'O foguete subiu bem alto. Ele foi até a Lua. Lá não tem ar, por isso o astronauta usa capacete.', longo: true }),
      seq('Coloque a história em ordem. O que aconteceu primeiro?', ['🥚', '🐣', '🐔'])
    ],
    missao: { texto: 'Desenhe a história da Mimi em 3 quadrinhos: começo, meio e fim. Depois conte a história para alguém olhando os desenhos.' }
  });

  /* ===================== MATEMÁTICA ===================== */
  A({ id: 'm01', m: 'mat', ass: 'M1', titulo: 'Contagem do foguete',
    slides: [
      { fala: 'Antes de o foguete subir, os astronautas fazem a contagem: cinco, quatro, três, dois, um... decolar!', visual: '🚀' }
    ],
    ex: [
      seq('Faça a contagem do foguete: do 5 até o 1!', ['5', '4', '3', '2', '1'], { visual: '🚀' }),
      contar('⭐', 8),
      contar('🐱', 6, { fala: 'Quantos gatinhos tem aqui?' }),
      e('Que número vem depois do 19?', ['*20', '18', '21']),
      e('Que número vem antes do 15?', ['*14', '16', '13']),
      seq('Toque nos números do menor para o maior.', ['4', '9', '13', '18']),
      e('Qual número é o maior?', ['*31', '13', '21'])
    ],
    missao: { texto: 'Conte quantos gatos tem em casa, quantas portas e quantas janelas. Diga os números para um adulto. Qual deu mais?' }
  });

  A({ id: 'm02', m: 'mat', ass: 'M4', titulo: 'Formas no espaço',
    slides: [
      { fala: 'O círculo é redondo, como o Sol.', visual: '🔴' },
      { fala: 'O quadrado tem 4 lados iguais.', visual: '🟦' },
      { fala: 'O triângulo tem 3 lados, como a ponta do foguete.', visual: '🔺' }
    ],
    ex: [
      e('Toque no círculo.', ['*🔴', '🟦', '🔺']),
      e('Toque no triângulo.', ['*🔺', '🟩', '🟠']),
      e('Toque no quadrado.', ['*🟨', '🔵', '🔻']),
      e('Quantos lados tem o triângulo?', ['*3', '4', '5'], { visual: '🔺' }),
      e('Quantos lados tem o quadrado?', ['*4', '3', '6'], { visual: '🟥' }),
      e('Os planetas são redondos como...', ['*⚽', '📦', '📐'], { visual: pl('jupiter', false) }),
      e('Qual destes é redondo?', ['*🍊', '📦', '📐'])
    ],
    missao: { texto: 'Caça às formas! Ache em casa 2 coisas redondas, 2 quadradas e 1 em forma de triângulo. Mostre para um adulto.' }
  });

  A({ id: 'm03', m: 'mat', ass: 'M2', titulo: 'Juntar e tirar',
    slides: [
      { fala: 'Juntar é somar. O sinal da soma é o mais.', texto: '3 + 2 = 5' },
      { fala: 'Tirar é subtrair. O sinal da subtração é o menos.', texto: '5 − 2 = 3' }
    ],
    ex: [
      e('O {nome} tem 3 gatos. Chegaram mais 2. Quantos gatos agora?', ['*5', '4', '6'], { visual: '🐱🐱🐱 ➕ 🐱🐱', miudo: true }),
      e('Tinha 6 estrelas no céu. 2 se esconderam atrás da nuvem. Quantas ficaram?', ['*4', '3', '8'], { visual: '⭐⭐⭐⭐⭐⭐', miudo: true }),
      e('O foguete levou 4 astronautas. Depois levou mais 4. Quantos ao todo?', ['*8', '7', '9'], { visual: '🧑‍🚀🧑‍🚀🧑‍🚀🧑‍🚀 ➕ 🧑‍🚀🧑‍🚀🧑‍🚀🧑‍🚀', miudo: true }),
      e('Tinha 9 peixes. Os gatos comeram 3. Quantos sobraram?', ['*6', '5', '7'], { visual: '🐟🐟🐟🐟🐟🐟🐟🐟🐟', miudo: true }),
      e('Quanto é 7 mais 5?', ['*12', '11', '13'], { texto: '7 + 5 = ?' }),
      e('Quanto é 10 menos 4?', ['*6', '5', '7'], { texto: '10 − 4 = ?' })
    ],
    missao: { texto: 'Pegue 10 feijões ou tampinhas. O adulto conta uma historinha ("tinha 5 gatos, chegou mais 1...") e {nome} faz com os feijões e responde. Façam 5 historinhas.' }
  });

  A({ id: 'm04', m: 'mat', ass: 'M1', titulo: 'Números até 100',
    slides: [
      { fala: 'Agora vamos contar de 10 em 10: dez, vinte, trinta, quarenta, cinquenta... até cem!', texto: '10, 20, 30, 40, 50, 60, 70, 80, 90, 100' }
    ],
    ex: [
      seq('Conte de 10 em 10. Toque em ordem.', ['10', '20', '30', '40', '50']),
      e('Que número vem depois do 39?', ['*40', '30', '38']),
      e('Ouça e toque no número: sessenta e cinco.', ['*65', '56', '605']),
      e('Ouça e toque no número: quarenta e oito.', ['*48', '84', '40']),
      e('Qual é o maior?', ['*90', '19', '59']),
      e('Que número vem depois do 99?', ['*100', '90', '98']),
      e('Ouça e toque no número: setenta e dois.', ['*72', '27', '70'])
    ],
    missao: { texto: 'Conte 30 feijões e separe em montinhos de 10. Quantos montinhos deu? E se fossem 50 feijões?' }
  });

  A({ id: 'm05', m: 'mat', ass: 'M4', titulo: 'Bolas, dados e latas',
    slides: [
      { fala: 'Algumas formas são cheinhas, dá para segurar na mão. A bola é uma esfera. Os planetas são esferas!', visual: '⚽ 🌍' },
      { fala: 'O dado é um cubo: tem 6 lados quadrados. A lata é um cilindro. A casquinha do sorvete é um cone.', visual: '🎲 🥫 🍦' }
    ],
    ex: [
      e('A Terra tem forma de...', ['*⚽ esfera', '🎲 cubo', '🍦 cone'], { visual: pl('terra', false) }),
      e('Qual destes é um cubo?', ['*🎲', '⚽', '🍦']),
      e('Qual destes é um cilindro, igual a uma lata?', ['*🥫', '🎲', '⚽']),
      e('Qual destes tem forma de cone?', ['*🍦', '🥫', '🎲']),
      e('Quantas pontas tem esta estrela?', ['*5', '4', '6'], { visual: '⭐' }),
      e('Qual planeta é uma esfera com anel?', ['*' + pl('saturno'), pl('marte'), pl('terra')])
    ],
    missao: { texto: 'Monte um foguete com sucata: um rolinho de papel (cilindro), uma caixinha (cubo) e um cone de papel na ponta. Diga o nome de cada forma.' }
  });

  A({ id: 'm06', m: 'mat', ass: 'M2', titulo: 'Contas da nave',
    slides: [
      { fala: 'Às vezes falta um número na conta. Por exemplo: três mais quanto dá cinco? Dá dois! Pense nos dedinhos.', texto: '3 + ? = 5' }
    ],
    ex: [
      e('Três mais quanto dá cinco?', ['*2', '3', '1'], { texto: '3 + ? = 5' }),
      e('Quanto é 8 mais 8?', ['*16', '15', '18'], { texto: '8 + 8 = ?' }),
      e('Quanto é 15 menos 5?', ['*10', '5', '20'], { texto: '15 − 5 = ?' }),
      e('Tinha 12 bolinhas de lã. O gato levou 4 para debaixo do sofá. Quantas ficaram?', ['*8', '7', '16'], { visual: '🧶' }),
      e('A nave tem 5 lugares. Já sentaram 3 astronautas. Quantos lugares estão vazios?', ['*2', '3', '8'], { visual: '💺💺💺💺💺', miudo: true }),
      e('Qual conta dá 10?', ['*6 + 4', '5 + 4', '7 + 2'])
    ],
    missao: { texto: 'Jogo dos dados: joguem 2 dados, somem os pontinhos e falem o resultado. Cada um anota os pontos. Quem chegar primeiro a 50 ganha!' }
  });

  /* ===================== INGLÊS ===================== */
  A({ id: 'i01', m: 'ing', ass: 'I1', titulo: 'Hello, astronaut!',
    slides: [
      { fala: '[en:Hello!] quer dizer olá.', visual: '👋', texto: 'Hello!' },
      { fala: '[en:Good morning!] quer dizer bom dia.', visual: '☀️', texto: 'Good morning!' },
      { fala: '[en:Good night!] quer dizer boa noite.', visual: '🌙', texto: 'Good night!' },
      { fala: '[en:Bye bye!] quer dizer tchau. E [en:Thank you!] quer dizer obrigado.', visual: '👋🙏', texto: 'Bye bye! · Thank you!' }
    ],
    ex: [
      e('Ouça: [en:Hello!] O que quer dizer?', ['*👋 Olá', '🚪 Tchau', '🙏 Obrigado']),
      e('Ouça: [en:Good night!] Quando a gente fala isso?', ['*🌙 de noite', '☀️ de manhã']),
      e('Ouça: [en:Bye bye!] O que quer dizer?', ['*👋 Tchau', '☀️ Bom dia', '🙏 Obrigado']),
      e('Ouça: [en:Thank you!] O que quer dizer?', ['*🙏 Obrigado', '👋 Olá', '🌙 Boa noite']),
      e('O astronauta acordou de manhã. O que ele fala: [en:Good morning] ou [en:Good night]?', ['*☀️ Good morning', '🌙 Good night']),
      e('Ouça: [en:Good morning!] O que quer dizer?', ['*☀️ Bom dia', '🌙 Boa noite', '👋 Tchau'])
    ],
    missao: { texto: 'Hoje, fale "Good morning!" para todo mundo de manhã e "Good night!" antes de dormir. Vale falar para os gatos também!' }
  });

  A({ id: 'i02', m: 'ing', ass: 'I2', titulo: 'Colors: as cores',
    slides: [
      { fala: '[en:Red.] Vermelho, como Marte!', visual: '🔴', texto: 'red' },
      { fala: '[en:Blue.] Azul, como o mar.', visual: '🔵', texto: 'blue' },
      { fala: '[en:Yellow.] Amarelo, como o Sol.', visual: '🟡', texto: 'yellow' },
      { fala: '[en:Green.] Verde, como as plantas.', visual: '🟢', texto: 'green' }
    ],
    ex: [
      e('Ouça e toque na cor: [en:blue]', ['*🔵', '🔴', '🟡']),
      e('Ouça e toque na cor: [en:red]', ['*🔴', '🟢', '🔵']),
      e('Ouça e toque na cor: [en:yellow]', ['*🟡', '🔵', '🟢']),
      e('Ouça e toque na cor: [en:green]', ['*🟢', '🟡', '🔴']),
      e('De que cor é o Sol: [en:yellow] ou [en:blue]?', ['*🟡 yellow', '🔵 blue'], { visual: '☀️' }),
      e('Marte é o planeta [en:red]. Toque em Marte.', ['*' + pl('marte', false), pl('netuno', false), pl('urano', false)])
    ],
    missao: { texto: '"Find something red!" O adulto fala uma cor em inglês e {nome} acha um objeto dessa cor em casa. Façam com red, blue, yellow e green.' }
  });

  A({ id: 'i03', m: 'ing', ass: 'I1', titulo: 'My name is...',
    slides: [
      { fala: 'Para perguntar o nome, a gente fala: [en:What is your name?] E responde: [en:My name is] {nome}.', visual: '🧑‍🚀', texto: 'My name is {nome}.' },
      { fala: 'Para perguntar se está tudo bem: [en:How are you?] E responde: [en:I am fine!]', visual: '😀', texto: 'I am fine!' }
    ],
    ex: [
      e('Ouça: [en:What is your name?] O que estão perguntando?', ['*Qual é o seu nome?', 'Quantos anos você tem?', 'Onde você mora?']),
      e('Qual é a resposta certa para [en:What is your name?]', ['*My name is {nome}.', 'Good night!', 'Bye bye!']),
      e('Ouça: [en:How are you?] O que quer dizer?', ['*Como você está?', 'Qual é o seu nome?', 'Tchau!']),
      e('Ouça: [en:I am fine!] O que quer dizer?', ['*😀 Estou bem!', '🍔 Estou com fome!', '😴 Estou com sono!']),
      e('Ouça: [en:Good morning, cat!] Com quem estão falando?', ['*🐱', '🐶', '🚀']),
      e('Ouça e toque: [en:Bye bye!]', ['*👋 tchau', '🙏 obrigado', '☀️ bom dia'])
    ],
    missao: { texto: 'Brincadeira do telefone: o adulto "liga" e pergunta "What is your name?" e "How are you?". {nome} responde em inglês. Depois trocam!' }
  });

  A({ id: 'i04', m: 'ing', ass: 'I2', titulo: 'Colors of space',
    slides: [
      { fala: '[en:Orange.] Laranja. [en:Purple.] Roxo.', visual: '🟠🟣', texto: 'orange · purple' },
      { fala: '[en:Black.] Preto, como o espaço. [en:White.] Branco, como as estrelas.', visual: '⚫⚪', texto: 'black · white' },
      { fala: '[en:The Earth is blue and green.] A Terra é azul e verde.', visual: pl('terra', false) }
    ],
    ex: [
      e('Ouça e toque na cor: [en:orange]', ['*🟠', '🟣', '⚫']),
      e('Ouça e toque na cor: [en:purple]', ['*🟣', '🟠', '⚪']),
      e('Ouça e toque na cor: [en:black]', ['*⚫', '⚪', '🟡']),
      e('Ouça e toque na cor: [en:white]', ['*⚪', '⚫', '🔴']),
      e('De que cor é o céu de noite: [en:black] ou [en:yellow]?', ['*⚫ black', '🟡 yellow']),
      e('Ouça: [en:blue and green]. Qual planeta é azul e verde?', ['*' + pl('terra', false), pl('marte', false), pl('jupiter', false)])
    ],
    missao: { texto: 'Pinte um desenho do Sistema Solar. Enquanto pinta, diga em inglês a cor de cada planeta.' }
  });

  /* ===================== NATUREZA E MUNDO ===================== */
  A({ id: 'n01', m: 'nat', ass: 'N5', titulo: 'O Sistema Solar',
    slides: [
      { fala: 'O Sol é uma estrela, bem grande e quente. Ele fica no meio do Sistema Solar.', visual: pl('sol', false) },
      { fala: 'Em volta do Sol giram 8 planetas: Mercúrio, Vênus, Terra, Marte, Júpiter, Saturno, Urano e Netuno.',
        visual: ['mercurio', 'venus', 'terra', 'marte', 'jupiter', 'saturno', 'urano', 'netuno'].map(x => pl(x, false)).join(' '), miudo: true },
      { fala: 'A Terra é a nossa casa. Júpiter é o maior planeta. Saturno tem anéis lindos. Marte é vermelho.', visual: pl('terra') + ' ' + pl('jupiter') + ' ' + pl('saturno') }
    ],
    ex: [
      e('O Sol é...', ['*uma estrela', 'um planeta', 'uma lua'], { visual: pl('sol', false) }),
      e('Em qual planeta a gente mora?', ['*' + pl('terra'), pl('marte'), pl('saturno')]),
      e('Qual planeta tem anéis bem grandes?', ['*' + pl('saturno', false), pl('terra', false), pl('marte', false)]),
      e('Qual é o maior planeta?', ['*' + pl('jupiter'), pl('mercurio'), pl('terra')]),
      e('Qual é o planeta vermelho?', ['*' + pl('marte', false), pl('netuno', false), pl('venus', false)]),
      e('Quantos planetas giram em volta do Sol?', ['*8', '3', '20']),
      seq('Coloque os 4 primeiros planetas em ordem, começando pelo mais perto do Sol: Mercúrio, Vênus, Terra e Marte.', [pl('mercurio'), pl('venus'), pl('terra'), pl('marte')])
    ],
    missao: { texto: 'Faça 8 bolinhas de massinha (ou use frutas e bolinhas) de tamanhos diferentes. Coloque em fila na ordem dos planetas, com uma bola amarela no começo para ser o Sol.' }
  });

  A({ id: 'n02', m: 'nat', ass: 'N10', titulo: 'O globo: terra e água',
    slides: [
      { fala: 'O globo é uma bola que mostra a Terra bem pequenininha.', visual: '🌎' },
      { fala: 'No globo, o azul é água: são os oceanos. As outras cores são terra: são os continentes.', visual: '🌊 🏔️' },
      { fala: 'A Terra tem muito mais água do que terra! Por isso, vista do espaço, ela parece azul.', visual: pl('terra', false) },
      { fala: 'O Brasil fica no continente chamado América do Sul. O mar das praias de Aracati é o Oceano Atlântico.', visual: '🇧🇷 🌊' }
    ],
    ex: [
      e('No globo, a cor azul é...', ['*🌊 água', '🏔️ terra', '🔥 fogo'], { visual: '🌎' }),
      e('Na Terra tem mais água ou mais terra?', ['*🌊 mais água', '🏜️ mais terra']),
      e('Os pedaços grandes de terra se chamam...', ['*continentes', 'oceanos', 'planetas']),
      e('As águas enormes e salgadas se chamam...', ['*oceanos', 'continentes', 'nuvens']),
      e('O Brasil fica em qual continente?', ['*América do Sul', 'Europa', 'Ásia'], { visual: '🇧🇷' }),
      e('Qual oceano tem nas praias de Aracati?', ['*Oceano Atlântico', 'Oceano Pacífico', 'Oceano Índico'], { visual: '🏖️' })
    ],
    missao: { texto: 'Pegue o globo e ache: o Brasil, o Oceano Atlântico e o lugar mais gelado (lá embaixo, o Polo Sul). Gire o globo e veja: tem mais azul ou mais terra?' }
  });

  A({ id: 'n03', m: 'nat', ass: 'N5', titulo: 'Dia, noite e Lua',
    slides: [
      { fala: 'A Terra gira como um pião. O lado virado para o Sol tem dia. O outro lado tem noite.', visual: '☀️ ' + pl('terra', false) + ' 🌙' },
      { fala: 'A Lua gira em volta da Terra. A Lua não tem luz própria: ela brilha porque o Sol ilumina ela.', visual: pl('terra', false) + ' ' + pl('lua', false) },
      { fala: 'E a Terra gira em volta do Sol. Uma volta inteira demora um ano: de um aniversário até o outro!', visual: '🎂' }
    ],
    ex: [
      e('Por que existe dia e noite?', ['*porque a Terra gira', 'porque o Sol apaga', 'porque a Lua tampa o Sol']),
      e('Quando o nosso lado da Terra está virado para o Sol, é...', ['*☀️ dia', '🌙 noite']),
      e('A Lua gira em volta de quem?', ['*' + pl('terra'), pl('marte'), pl('saturno')]),
      e('A Lua brilha porque...', ['*o Sol ilumina ela', 'ela tem uma lâmpada', 'ela pega fogo']),
      e('Quanto tempo a Terra leva para dar uma volta no Sol?', ['*1 ano', '1 dia', '1 hora']),
      seq('As fases da Lua: coloque em ordem, da Lua nova até a Lua cheia.', ['🌑', '🌒', '🌓', '🌔', '🌕'])
    ],
    missao: { texto: 'No quarto escuro: uma lanterna é o Sol e uma laranja é a Terra. Gire a laranja devagar e veja o lado claro (dia) e o lado escuro (noite). Marque o Brasil com uma caneta!' }
  });

  A({ id: 'n04', m: 'nat', ass: 'N10', titulo: 'Os continentes e seus bichos',
    slides: [
      { fala: 'A Terra tem 6 continentes: América, Europa, África, Ásia, Oceania e Antártida. A América é tão grande que a gente divide em América do Norte, Central e do Sul.', visual: '🌎 🌍 🌏' },
      { fala: 'Na África vivem leões e girafas. Na Ásia, que é o maior continente, vivem os pandas.', visual: '🦁 🦒 🐼' },
      { fala: 'Na Oceania vivem os cangurus e os coalas. A Antártida é toda de gelo e tem pinguins. Na América do Sul, onde fica o Brasil, tem araras e onças.', visual: '🦘 🐨 🐧 🦜' }
    ],
    ex: [
      e('Em qual continente vivem os cangurus?', ['*🦘 Oceania', 'Europa', 'Antártida']),
      e('Qual continente é todo coberto de gelo?', ['*🐧 Antártida', 'África', 'Ásia']),
      e('Em qual continente vivem leões e girafas soltos na natureza?', ['*🦁 África', 'Antártida', 'Europa']),
      e('Qual é o maior continente?', ['*Ásia', 'Oceania', 'Europa']),
      e('O Brasil fica na...', ['*América do Sul', 'África', 'Oceania'], { visual: '🇧🇷' }),
      e('Qual destes NÃO é um continente?', ['*Atlântico', 'África', 'Ásia'])
    ],
    missao: { texto: 'Faça um cartaz com 6 desenhos (ou figuras de revista): um animal de cada continente. Depois mostre no globo onde fica cada um.' }
  });

  /* =========================================================
     SEMANAS 3 E 4 — um degrau acima (ele acertou tudo no começo)
     ========================================================= */

  /* ---------- Português ---------- */
  A({ id: 'p07', m: 'port', ass: 'P7', titulo: 'A viagem do gato à Lua',
    slides: [
      { fala: 'Hoje a história é maior: 5 frases! Leia com calma. Toda história tem começo, meio e fim.', visual: '📖 🚀' }
    ],
    ex: [
      e('Leia a história. Quem entrou no foguete?', ['*o gato {gato}', 'o cachorro', 'a mãe'], { texto: '{gato} entrou no foguete. O foguete subiu até a Lua. Na Lua, tudo fica mais leve, por isso {gato} pulou bem alto. Depois ele ficou com fome. Então voltou para casa e comeu peixe.', longo: true }),
      e('Para onde o foguete foi?', ['*para a Lua', 'para o mar', 'para Marte'], { texto: '{gato} entrou no foguete. O foguete subiu até a Lua. Na Lua, tudo fica mais leve, por isso {gato} pulou bem alto. Depois ele ficou com fome. Então voltou para casa e comeu peixe.', longo: true }),
      e('O que {gato} fez na Lua?', ['*pulou bem alto', 'dormiu', 'nadou'], { texto: '{gato} entrou no foguete. O foguete subiu até a Lua. Na Lua, tudo fica mais leve, por isso {gato} pulou bem alto. Depois ele ficou com fome. Então voltou para casa e comeu peixe.', longo: true }),
      e('Por que ele voltou para casa?', ['*porque ficou com fome', 'porque choveu', 'porque ficou com medo'], { texto: '{gato} entrou no foguete. O foguete subiu até a Lua. Na Lua, tudo fica mais leve, por isso {gato} pulou bem alto. Depois ele ficou com fome. Então voltou para casa e comeu peixe.', longo: true }),
      seq('Coloque a história em ordem: começo, meio e fim.', ['🚀', '🌙', '🐟']),
      e('Qual é o melhor nome para esta história?', ['*A viagem do gato à Lua', 'O cachorro na praia', 'A festa das flores'])
    ],
    desafio: [
      e('Por que {gato} conseguiu pular tão alto?', ['*porque na Lua tudo fica mais leve', 'porque ele tinha uma mola', 'porque ele estava com medo'], { texto: '{gato} entrou no foguete. O foguete subiu até a Lua. Na Lua, tudo fica mais leve, por isso {gato} pulou bem alto. Depois ele ficou com fome. Então voltou para casa e comeu peixe.', longo: true }),
      e('Como você acha que {gato} ficou depois de comer o peixe?', ['*feliz e satisfeito', 'com mais fome', 'triste'])
    ],
    missao: { texto: 'Invente com um adulto uma história de 3 frases sobre um gato astronauta. O adulto escreve e {nome} lê a história em voz alta para a família.' }
  });

  A({ id: 'p08', m: 'port', ass: 'P5', titulo: 'Ditado espacial',
    slides: [
      { fala: 'Hoje é ditado! Eu falo a palavra e você monta, sem ver ela escrita. Escute bem os sons. Se quiser ouvir de novo, toque no alto-falante.', visual: '🔊 🔤' }
    ],
    ex: [
      seq('Monte a palavra FOGUETE.', ['F', 'O', 'G', 'U', 'E', 'T', 'E'], { visual: '🚀', extras: ['A'] }),
      seq('Monte a palavra LUNETA.', ['L', 'U', 'N', 'E', 'T', 'A'], { visual: '🔭', extras: ['O'] }),
      seq('Monte a palavra SATURNO.', ['S', 'A', 'T', 'U', 'R', 'N', 'O'], { visual: '🪐', extras: ['E'] }),
      seq('Monte a palavra CRATERA.', ['C', 'R', 'A', 'T', 'E', 'R', 'A'], { visual: '🌑', extras: ['O'] }),
      seq('Monte a frase: O GATO VOA NA NAVE.', ['O', 'GATO', 'VOA', 'NA', 'NAVE'], { visual: '🐱 🛸', ditado: true, extras: ['LUA'] }),
      seq('Monte a frase: A LUA É LINDA.', ['A', 'LUA', 'É', 'LINDA'], { visual: '🌙', ditado: true, extras: ['SOL'] })
    ],
    desafio: [
      seq('Monte a palavra GALÁXIA.', ['G', 'A', 'L', 'Á', 'X', 'I', 'A'], { visual: '🌌', extras: ['S'] }),
      seq('Monte a frase: O SOL É UMA ESTRELA.', ['O', 'SOL', 'É', 'UMA', 'ESTRELA'], { visual: '☀️ ⭐', ditado: true, extras: ['LUA'] })
    ],
    missao: { texto: 'Ditado de verdade: o adulto fala 4 palavras (GATO, LUA, SOL, NAVE) e {nome} escreve num papel, sem olhar. Depois conferem juntos.' }
  });

  A({ id: 'p09', m: 'port', ass: 'P8', titulo: 'Letra grande e ponto final',
    slides: [
      { fala: 'Toda frase começa com letra maiúscula, que é a letra grande. E termina com um ponto.', texto: 'O gato dorme.' },
      { fala: 'Nomes de pessoas, de lugares e de planetas também começam com letra maiúscula.', texto: 'Ana · Aracati · Marte' }
    ],
    ex: [
      e('Qual frase está escrita certa?', ['*O gato dorme.', 'o gato dorme.', 'O gato dorme']),
      e('Qual frase está escrita certa?', ['*Marte é vermelho.', 'marte é vermelho.', 'Marte é vermelho']),
      e('Nomes de pessoas começam com letra...', ['*maiúscula (grande)', 'minúscula (pequena)']),
      e('Qual nome de cidade está escrito certo?', ['*Aracati', 'aracati', 'aRACATI']),
      e('O que falta no fim desta frase?', ['*o ponto final', 'uma letra', 'um número'], { texto: 'O foguete subiu' }),
      e('Qual é a maiúscula da letra "g"?', ['*G', 'q', 'C']),
      e('Toque na letra minúscula do "A".', ['*a', 'A', 'e'])
    ],
    desafio: [
      e('Quantas frases tem aqui? Conte os pontos finais.', ['*3', '2', '1'], { texto: 'O gato pulou. A bola caiu. O cachorro latiu.' }),
      e('Qual frase está toda certa?', ['*Ana e Pedro foram a Marte.', 'ana e Pedro foram a Marte.', 'Ana e pedro foram a marte.'])
    ],
    missao: { texto: 'Caça aos erros: o adulto escreve 3 frases com erro (sem letra grande ou sem ponto). {nome} acha e corrige com lápis de cor.' }
  });

  A({ id: 'p10', m: 'port', ass: 'P6', titulo: 'Ordem alfabética',
    slides: [
      { fala: 'As letras têm uma ordem, que se chama alfabeto: A, B, C, D, E, F, G... até o Z!', texto: 'A B C D E F G H I J K L M<br>N O P Q R S T U V W X Y Z', longo: true },
      { fala: 'Para pôr palavras em ordem alfabética, olhe a primeira letra de cada uma. Ana vem antes de Bia, porque A vem antes de B.', texto: 'Ana · Bia · Caio' }
    ],
    ex: [
      seq('Toque nas letras na ordem do alfabeto.', ['A', 'B', 'C', 'D', 'E']),
      e('Que letra vem depois do C?', ['*D', 'B', 'E']),
      e('Que letra vem antes do G?', ['*F', 'H', 'E']),
      seq('Coloque estas letras na ordem do alfabeto.', ['B', 'F', 'L', 'P']),
      e('Qual destas palavras vem primeiro na ordem do alfabeto?', ['*ARARA', 'GATO', 'SOL']),
      seq('Coloque os nomes na ordem do alfabeto.', ['Ana', 'Bia', 'Davi', 'Lia'])
    ],
    desafio: [
      seq('Coloque os planetas na ordem do alfabeto.', ['Júpiter', 'Marte', 'Saturno', 'Terra']),
      e('Que letra vem entre o M e o O?', ['*N', 'P', 'L'])
    ],
    missao: { texto: 'Escreva em papeizinhos o nome de 5 pessoas da família (ou dos gatos). {nome} coloca os papéis em ordem alfabética na mesa.' }
  });

  A({ id: 'p11', m: 'port', ass: 'P4', titulo: 'Detetive da leitura',
    slides: [
      { fala: 'Hoje você é um detetive! A resposta não está escrita direitinho: você tem que ler e descobrir pelas pistas.', visual: '🕵️ 🔎' }
    ],
    ex: [
      e('Leia. O que vai acontecer?', ['*vai chover', 'vai fazer muito sol', 'vai nevar chocolate'], { texto: 'O céu ficou cinza. Começou a pingar. A mãe pegou o guarda-chuva.' }),
      e('Leia. O que o gato quer?', ['*comer', 'dormir', 'tomar banho'], { texto: 'O gato miou na porta da cozinha e olhou para o pote vazio.' }),
      e('Leia. Que festa era?', ['*aniversário', 'Natal', 'casamento'], { texto: '{nome} soprou as velinhas do bolo e todo mundo cantou parabéns.' }),
      e('Leia. Onde o astronauta está?', ['*no espaço', 'na praia', 'na escola'], { texto: 'O astronauta olhou pela janela e viu a Terra bem pequena e azul.' }),
      e('Leia. Como estava o tempo lá fora?', ['*muito frio', 'muito quente', 'normal'], { texto: 'Pedro calçou a bota, vestiu o casaco e pôs o gorro. Lá fora tinha neve.' }),
      e('Leia. Por que o gato correu?', ['*porque viu o cachorro', 'porque estava com sono', 'porque ganhou peixe'], { texto: 'O cachorro latiu bem alto. O gato levou um susto e correu para cima do muro.' })
    ],
    desafio: [
      e('Leia. Quantos gatos tinha na casa antes dos filhotes nascerem?', ['*1', '4', '5'], { texto: 'A gata Luna teve 4 filhotes. Agora a casa tem 5 gatos.' }),
      e('Leia. Que hora é, mais ou menos?', ['*de noite, hora de dormir', 'de manhã', 'hora do almoço'], { texto: 'O Sol se escondeu e as estrelas apareceram. {nome} vestiu o pijama e escovou os dentes.' })
    ],
    missao: { texto: 'Jogo do detetive: o adulto dá 3 pistas de um objeto da casa ("é redondo, fica na cozinha, a gente come em cima dele"). {nome} descobre. Depois trocam!' }
  });

  A({ id: 'p12', m: 'port', ass: 'P10', titulo: 'Sílabas e trava-línguas',
    slides: [
      { fala: 'Sílaba é cada pedacinho da palavra quando a gente fala batendo palma. GA, TO. Gato tem 2 pedacinhos.', texto: 'GA - TO' },
      { fala: 'Trava-língua é uma frase difícil de falar rápido. Tente: O rato roeu a roupa do rei de Roma!', texto: 'O rato roeu a roupa do rei de Roma.' }
    ],
    ex: [
      e('Bata palmas: LU, A. Quantas sílabas tem LUA?', ['*2', '1', '3'], { texto: 'LUA' }),
      e('Bata palmas e conte: quantas sílabas tem PLANETA?', ['*3', '2', '4'], { texto: 'PLANETA' }),
      e('Bata palmas e conte: quantas sílabas tem SOL?', ['*1', '2', '3'], { texto: 'SOL' }),
      e('Qual palavra começa com a mesma sílaba de GATO?', ['*GALINHA', 'PATO', 'MESA'], { visual: '🐱' }),
      e('Qual palavra começa com o mesmo som de MARTE?', ['*MACACO', 'LUA', 'SAPO']),
      e('Complete o trava-língua: O rato roeu a roupa do rei de...', ['*Roma', 'Paris', 'Marte'], { texto: 'O rato roeu a roupa do rei de ___' })
    ],
    desafio: [
      e('Bata palmas e conte: quantas sílabas tem ASTRONAUTA?', ['*4', '3', '5'], { texto: 'ASTRONAUTA' }),
      e('Junte as sílabas: CO, ME, TA. Que palavra forma?', ['*COMETA', 'CAMETA', 'COMIDA'], { texto: 'CO + ME + TA' })
    ],
    missao: { texto: 'Desafio do trava-língua: falar "O rato roeu a roupa do rei de Roma" 3 vezes, cada vez mais rápido. Quem da família consegue sem errar?' }
  });

  /* ---------- Matemática ---------- */
  A({ id: 'm07', m: 'mat', ass: 'M3', titulo: 'Dezenas e unidades',
    slides: [
      { fala: '10 unidades fazem 1 dezena. É como um pacotinho com 10 estrelas.', visual: rep('⭐', 10), miudo: true, texto: '10 unidades = 1 dezena' },
      { fala: 'O número 23 tem 2 dezenas e 3 unidades: dez, mais dez, mais três.', texto: '23 = 10 + 10 + 3' }
    ],
    ex: [
      e('Quantas unidades tem 1 dezena?', ['*10', '1', '100']),
      e('2 dezenas são quantas unidades?', ['*20', '2', '12']),
      e('Quanto é 10 + 10 + 4?', ['*24', '14', '42'], { texto: '10 + 10 + 4 = ?' }),
      e('O número 35 tem quantas dezenas?', ['*3', '5', '35'], { texto: '35' }),
      e('O número 47 tem quantas unidades soltas?', ['*7', '4', '47'], { texto: '47' }),
      e('Qual número tem 5 dezenas e 2 unidades?', ['*52', '25', '7'])
    ],
    desafio: [
      e('Quanto é 30 + 6?', ['*36', '63', '9'], { texto: '30 + 6 = ?' }),
      e('Quantas dezenas tem o número 90?', ['*9', '0', '90'], { texto: '90' })
    ],
    missao: { texto: 'Pegue 40 palitos (ou feijões). Faça montinhos de 10 e prenda com elástico. Depois o adulto fala um número, como 23, e {nome} monta com 2 montinhos e 3 soltos.' }
  });

  A({ id: 'm08', m: 'mat', ass: 'M5', titulo: 'Padrões e sequências',
    slides: [
      { fala: 'Padrão é uma coisa que se repete sempre igual. Vermelho, azul, vermelho, azul... o que vem depois? Vermelho!', visual: '🔴🔵🔴🔵❓' }
    ],
    ex: [
      e('Qual vem depois?', ['*🔵', '🔴', '🟢'], { visual: '🔴🔵🔴🔵🔴❓' }),
      e('Qual vem depois?', ['*🌙', '⭐', '☀️'], { visual: '☀️🌙☀️🌙☀️❓' }),
      e('Qual vem depois?', ['*🐟', '🐱', '🐭'], { visual: '🐱🐱🐟🐱🐱🐟🐱🐱❓', miudo: true }),
      e('Conte de 2 em 2. Qual vem depois?', ['*10', '9', '12'], { texto: '2, 4, 6, 8, ?' }),
      e('Conte de 5 em 5. Qual vem depois?', ['*20', '16', '25'], { texto: '5, 10, 15, ?' }),
      e('Qual vem depois?', ['*🟦', '🔺', '🟡'], { visual: '🔺🟦🔺🟦🔺❓' })
    ],
    desafio: [
      e('Qual número está faltando?', ['*30', '25', '35'], { texto: '10, 20, ?, 40' }),
      e('As fases da Lua se repetem. Qual vem depois?', ['*🌕', '🌑', '🌓'], { visual: '🌑🌓🌕🌑🌓❓' })
    ],
    missao: { texto: 'Faça um colar de macarrão (ou uma fila de tampinhas) com um padrão: 2 de uma cor, 1 de outra, e repete. Mostre para a família e peça para adivinharem o padrão.' }
  });

  A({ id: 'm09', m: 'mat', ass: 'M2', titulo: 'Contas com dezenas',
    slides: [
      { fala: 'Somar dezenas é fácil: 2 dezenas mais 3 dezenas dão 5 dezenas. Vinte mais trinta dá cinquenta!', texto: '20 + 30 = 50' }
    ],
    ex: [
      e('Quanto é 20 + 30?', ['*50', '23', '5'], { texto: '20 + 30 = ?' }),
      e('Quanto é 60 − 20?', ['*40', '80', '4'], { texto: '60 − 20 = ?' }),
      e('Quanto é 25 + 10?', ['*35', '26', '45'], { texto: '25 + 10 = ?' }),
      e('Quanto é 2 + 3 + 4?', ['*9', '8', '10'], { texto: '2 + 3 + 4 = ?' }),
      e('O foguete tinha 30 litros de combustível. Gastou 10. Quantos litros sobraram?', ['*20', '40', '10'], { visual: '⛽' }),
      e('Na nave tinha 12 astronautas. Desceram 5 em Marte. Quantos ficaram na nave?', ['*7', '8', '17'], { visual: '🛸' })
    ],
    desafio: [
      e('Quanto é 45 + 20?', ['*65', '47', '25'], { texto: '45 + 20 = ?' }),
      e('O {nome} tinha 50 estrelas. Ganhou mais 15. Quantas estrelas ele tem agora?', ['*65', '55', '35'], { visual: '⭐' })
    ],
    missao: { texto: 'Lojinha de brinquedo: cada brinquedo custa 10 ou 20 "moedas" (tampinhas). {nome} compra 2 brinquedos e diz quanto gastou.' }
  });

  A({ id: 'm10', m: 'mat', ass: 'M7', titulo: 'Grupos iguais (multiplicar)',
    slides: [
      { fala: 'Quando tem grupos iguais, dá para contar pulando. 3 grupos de 2 gatos: dois, quatro, seis!', visual: '🐱🐱 · 🐱🐱 · 🐱🐱', texto: '2 + 2 + 2 = 6' },
      { fala: 'Isso tem um nome: multiplicação. O sinal é um xis. 3 vezes 2 é igual a 6.', texto: '3 × 2 = 6' }
    ],
    ex: [
      e('São 2 grupos com 3 gatos em cada. Quantos gatos ao todo?', ['*6', '5', '4'], { visual: '🐱🐱🐱 · 🐱🐱🐱' }),
      e('São 4 pratinhos com 2 peixes em cada. Quantos peixes?', ['*8', '6', '4'], { visual: '🐟🐟 · 🐟🐟 · 🐟🐟 · 🐟🐟', miudo: true }),
      e('Cada foguete tem 5 janelas. São 2 foguetes. Quantas janelas?', ['*10', '7', '5'], { visual: '🚀 🚀' }),
      e('Qual conta é igual a 3 grupos de 4?', ['*4 + 4 + 4', '3 + 4', '4 + 4']),
      e('Quanto é 2 + 2 + 2 + 2 + 2?', ['*10', '8', '12'], { texto: '2 + 2 + 2 + 2 + 2 = ?' }),
      e('Cada gato tem 4 patas. Quantas patas têm 3 gatos?', ['*12', '7', '10'], { visual: '🐱🐱🐱' })
    ],
    desafio: [
      e('Três vezes três. Pense em 3 grupos de 3. Quanto dá?', ['*9', '6', '33'], { texto: '3 × 3 = ?' }),
      e('Cada mão tem 5 dedos. Quantos dedos têm 4 mãos?', ['*20', '9', '15'], { visual: '✋✋✋✋' })
    ],
    missao: { texto: 'Arrume 3 pratinhos e coloque 2 biscoitos (ou uvas) em cada. Quantos ao todo? Depois tente 4 pratinhos com 3 em cada. Pode comer no final!' }
  });

  A({ id: 'm11', m: 'mat', ass: 'M8', titulo: 'Repartir igual (dividir)',
    slides: [
      { fala: 'Repartir igual é dar a mesma quantidade para cada um. 6 peixes para 2 gatos: um para cá, um para lá... cada gato ganha 3!', visual: '🐟🐟🐟🐟🐟🐟', texto: '6 ÷ 2 = 3' }
    ],
    ex: [
      e('4 bolinhas de lã para 2 gatos. Cada um ganha quantas?', ['*2', '1', '4'], { visual: '🧶🧶🧶🧶' }),
      e('8 peixes para 4 gatos. Cada um ganha quantos?', ['*2', '4', '3'], { visual: rep('🐟', 8), miudo: true }),
      e('10 estrelas para 2 astronautas. Cada um ganha quantas?', ['*5', '2', '8'], { visual: rep('⭐', 10), miudo: true }),
      e('9 biscoitos para 3 crianças. Cada uma ganha quantos?', ['*3', '6', '9'], { visual: rep('🍪', 9), miudo: true }),
      e('6 astronautas vão em 2 foguetes, o mesmo tanto em cada. Quantos vão em cada foguete?', ['*3', '2', '4'], { visual: '🚀 🚀' }),
      e('Dá para repartir 5 peixes igual para 2 gatos, sem cortar?', ['*Não, sobra 1', 'Sim, 2 para cada', 'Sim, 3 para cada'], { visual: rep('🐟', 5) })
    ],
    desafio: [
      e('12 peixes para 3 gatos. Cada um ganha quantos?', ['*4', '3', '6'], { visual: rep('🐟', 12), miudo: true }),
      e('A metade de 10 é...', ['*5', '2', '10'])
    ],
    missao: { texto: 'Hora de repartir: pegue 12 feijões (ou balas) e reparta igual entre 2 bonecos. Depois entre 3. Depois entre 4. Quanto cada um ganhou em cada vez?' }
  });

  A({ id: 'm12', m: 'mat', ass: 'M6', titulo: 'Maior, menor e mais longe',
    slides: [
      { fala: 'Hoje vamos comparar: quem é maior, quem é menor, quem pesa mais e quem está mais longe.', visual: '🐘 🐭' },
      { fala: 'Júpiter é muito maior que a Terra: dentro dele caberiam mais de mil Terras!', visual: pl('jupiter') + ' ' + pl('terra') }
    ],
    ex: [
      e('Qual planeta é maior?', ['*' + pl('jupiter'), pl('terra')]),
      e('Qual pesa mais?', ['*🐘 elefante', '🐱 gato', '🐭 rato']),
      e('Qual é o mais leve?', ['*🪶 pena', '🧱 tijolo', '🍉 melancia']),
      e('Qual número é o menor?', ['*29', '92', '39']),
      e('Qual planeta está mais longe do Sol?', ['*' + pl('netuno'), pl('terra'), pl('marte')]),
      e('Qual é o mais comprido?', ['*🐍 cobra', '🐛 lagarta', '🐜 formiga'])
    ],
    desafio: [
      seq('Coloque os planetas do menor para o maior: Mercúrio, Marte, Terra e Júpiter.', [pl('mercurio'), pl('marte'), pl('terra'), pl('jupiter')]),
      e('Qual número é maior?', ['*85', '58'])
    ],
    missao: { texto: 'Balança de cabide: pendure dois saquinhos num cabide e coloque um brinquedo em cada. Qual lado desce? Esse é o mais pesado! Testem 5 brinquedos.' }
  });

  /* ---------- Inglês ---------- */
  A({ id: 'i05', m: 'ing', ass: 'I3', titulo: 'Numbers 1 to 10',
    slides: [
      { fala: '[en:One, two, three, four, five.] Um, dois, três, quatro, cinco.', texto: '1 one · 2 two · 3 three · 4 four · 5 five' },
      { fala: '[en:Six, seven, eight, nine, ten.] Seis, sete, oito, nove, dez.', texto: '6 six · 7 seven · 8 eight · 9 nine · 10 ten' }
    ],
    ex: [
      e('Ouça e toque no número: [en:three]', ['*3', '5', '8']),
      e('Ouça e toque no número: [en:seven]', ['*7', '1', '6']),
      e('Ouça e toque no número: [en:ten]', ['*10', '2', '9']),
      e('Ouça e toque no grupo com [en:two] gatos.', ['*🐱🐱', '🐱🐱🐱🐱', '🐱']),
      seq('Ouça e toque em ordem: [en:one, two, three, four, five]', ['1', '2', '3', '4', '5']),
      e('Ouça e toque no número: [en:nine]', ['*9', '6', '4'])
    ],
    desafio: [
      e('Conte os gatos. Como se fala esse número em inglês?', ['*four', 'five', 'three'], { visual: '🐱🐱🐱🐱' }),
      e('Ouça: [en:eight planets!] Quantos planetas?', ['*8', '3', '10'])
    ],
    missao: { texto: 'Suba a escada (ou dê passos pela casa) contando em inglês: one, two, three... até ten!' }
  });

  A({ id: 'i06', m: 'ing', ass: 'I4', titulo: 'Animals',
    slides: [
      { fala: '[en:Cat.] Gato. [en:Dog.] Cachorro.', visual: '🐱 🐶', texto: 'cat · dog' },
      { fala: '[en:Fish.] Peixe. [en:Bird.] Pássaro.', visual: '🐟 🐦', texto: 'fish · bird' },
      { fala: '[en:Lion.] Leão. [en:Monkey.] Macaco.', visual: '🦁 🐒', texto: 'lion · monkey' }
    ],
    ex: [
      e('Ouça e toque no animal: [en:cat]', ['*🐱', '🐶', '🐟']),
      e('Ouça e toque no animal: [en:dog]', ['*🐶', '🐱', '🦁']),
      e('Ouça e toque no animal: [en:bird]', ['*🐦', '🐟', '🐒']),
      e('Ouça e toque no animal: [en:lion]', ['*🦁', '🐱', '🐦']),
      e('Ouça e toque no animal: [en:fish]', ['*🐟', '🐦', '🐶']),
      e('Ouça e toque no animal: [en:monkey]', ['*🐒', '🦁', '🐶'])
    ],
    desafio: [
      e('Ouça: [en:I have three cats.] Quantos gatos?', ['*3', '2', '4']),
      e('Leia: qual palavra quer dizer gato?', ['*cat', 'dog', 'car'], { visual: '🐱' })
    ],
    missao: { texto: 'Jogo da mímica: o adulto fala um animal em inglês (cat, dog, fish, bird, lion, monkey) e {nome} imita. Depois trocam!' }
  });

  A({ id: 'i07', m: 'ing', ass: 'I3', titulo: 'How many?',
    slides: [
      { fala: '[en:How many?] quer dizer quantos? [en:How many cats?] Quantos gatos? [en:Three cats!]', visual: '🐱🐱🐱', texto: 'How many cats? Three!' }
    ],
    ex: [
      e('Ouça e toque: [en:two red balls]', ['*🔴🔴', '🔵🔵', '🔴']),
      e('Ouça e toque: [en:three blue balls]', ['*🔵🔵🔵', '🔵', '🟡🟡🟡']),
      e('Ouça: [en:How many dogs?]', ['*3', '2', '5'], { visual: '🐶🐶🐶' }),
      e('Ouça e toque: [en:four green balls]', ['*🟢🟢🟢🟢', '🟢🟢', '🔴🔴🔴🔴']),
      e('Ouça: [en:How many fish?]', ['*6', '4', '7'], { visual: rep('🐟', 6) }),
      e('Ouça: [en:Show me ten!] Toque no número.', ['*10', '2', '1'])
    ],
    desafio: [
      e('Ouça e toque: [en:three cats and two dogs]', ['*🐱🐱🐱🐶🐶', '🐱🐱🐶🐶🐶', '🐱🐶']),
      e('Ouça: [en:seven plus one]. Quanto dá?', ['*8', '6', '7'])
    ],
    missao: { texto: 'Pela casa, o adulto pergunta "How many?" apontando para coisas (gatos, cadeiras, janelas). {nome} conta e responde em inglês.' }
  });

  A({ id: 'i08', m: 'ing', ass: 'I4', titulo: 'Space words',
    slides: [
      { fala: '[en:Sun.] Sol. [en:Moon.] Lua. [en:Star.] Estrela.', visual: '☀️ 🌙 ⭐', texto: 'sun · moon · star' },
      { fala: '[en:Rocket.] Foguete. [en:Planet.] Planeta. [en:Astronaut.] Astronauta.', visual: '🚀 🪐 🧑‍🚀', texto: 'rocket · planet · astronaut' }
    ],
    ex: [
      e('Ouça e toque: [en:moon]', ['*🌙', '☀️', '⭐']),
      e('Ouça e toque: [en:star]', ['*⭐', '🚀', '🌙']),
      e('Ouça e toque: [en:rocket]', ['*🚀', '🪐', '☀️']),
      e('Ouça e toque: [en:planet]', ['*🪐', '⭐', '🐱']),
      e('Ouça e toque: [en:astronaut]', ['*🧑‍🚀', '🐱', '🚀']),
      e('Ouça: [en:The Sun is a star.] O que quer dizer?', ['*O Sol é uma estrela.', 'A Lua é bonita.', 'O foguete subiu.'])
    ],
    desafio: [
      e('Ouça: [en:The cat is on the Moon.] Onde está o gato?', ['*🌙 na Lua', '☀️ no Sol', '🚀 no foguete']),
      e('Leia: qual palavra quer dizer foguete?', ['*rocket', 'moon', 'star'], { visual: '🚀' })
    ],
    missao: { texto: 'À noite, olhe o céu com um adulto e diga em inglês o que vê: moon, star... Se der para ver um avião, ele vira "rocket"!' }
  });

  /* ---------- Natureza e mundo ---------- */
  A({ id: 'n05', m: 'nat', ass: 'N5', titulo: 'Planetas de pedra e gigantes de gás',
    slides: [
      { fala: 'Mercúrio, Vênus, Terra e Marte são planetas de pedra. Eles têm chão para pisar.', visual: ['mercurio', 'venus', 'terra', 'marte'].map(x => pl(x)).join(' '), miudo: true },
      { fala: 'Júpiter, Saturno, Urano e Netuno são gigantes de gás. Eles não têm chão: se uma nave descesse, ia afundando nas nuvens!', visual: ['jupiter', 'saturno', 'urano', 'netuno'].map(x => pl(x)).join(' '), miudo: true },
      { fala: 'Vênus é o planeta mais quente, mais quente que um forno! Ele fica perto do Sol e tem nuvens grossas que prendem o calor. Netuno é o mais longe e muito gelado.', visual: pl('venus') + ' 🔥 · ' + pl('netuno') + ' 🧊' },
      { fala: 'E Plutão? Ele era chamado de planeta, mas é tão pequeno que hoje se chama planeta-anão.', visual: '🪨 ❄️' }
    ],
    ex: [
      e('A Terra é um planeta de...', ['*🪨 pedra', '💨 gás']),
      e('Qual destes é um gigante de gás?', ['*' + pl('jupiter'), pl('marte'), pl('mercurio')]),
      e('Dá para pisar em Júpiter?', ['*Não, ele é de gás', 'Sim, ele tem areia']),
      e('Qual é o planeta mais quente?', ['*' + pl('venus'), pl('netuno'), pl('urano')]),
      e('Qual planeta fica mais longe do Sol?', ['*' + pl('netuno'), pl('marte'), pl('venus')]),
      e('Plutão hoje se chama...', ['*planeta-anão', 'estrela', 'lua da Terra'])
    ],
    desafio: [
      e('Quantos planetas são de pedra?', ['*4', '8', '2']),
      e('Por que Vênus é tão quente?', ['*fica perto do Sol e as nuvens prendem o calor', 'tem vulcões de chocolate', 'é feito de fogo'])
    ],
    missao: { texto: 'Separe 8 bolinhas (massinha, papel ou frutas): 4 pequenas e duras para os planetas de pedra, e 4 grandes e fofinhas (algodão ou papel amassado) para os gigantes de gás. Monte o Sistema Solar no chão.' }
  });

  A({ id: 'n06', m: 'nat', ass: 'N5', titulo: 'Luas e astronautas',
    slides: [
      { fala: 'A Terra tem só uma Lua. Mas Júpiter e Saturno têm muitas luas: mais de 90 cada um!', visual: pl('terra') + ' ' + pl('lua') + ' · ' + pl('jupiter') },
      { fala: 'Em 1969, os astronautas pisaram na Lua pela primeira vez. O primeiro foi Neil Armstrong.', visual: '🧑‍🚀 🌙 👣' },
      { fala: 'Na Lua não tem ar, nem vento, nem chuva. Por isso as pegadas dos astronautas estão lá até hoje!', visual: '👣' },
      { fala: 'Na Lua a gente fica mais leve e pula bem alto. Isso é por causa da gravidade, a força que puxa a gente para o chão. Na Lua ela é fraquinha.', visual: '🧑‍🚀⬆️' }
    ],
    ex: [
      e('Quantas luas tem a Terra?', ['*1', '2', '10']),
      e('Qual planeta tem muitas luas?', ['*' + pl('jupiter'), pl('terra'), pl('mercurio')]),
      e('Quem já pisou na Lua?', ['*astronautas', 'gatos', 'dinossauros']),
      e('Por que as pegadas ficam na Lua até hoje?', ['*lá não tem vento nem chuva', 'alguém pintou elas', 'a Lua é de cimento']),
      e('Na Lua, a gente pula...', ['*mais alto', 'mais baixo', 'igual à Terra']),
      e('A força que puxa a gente para o chão se chama...', ['*gravidade', 'eletricidade', 'vento'])
    ],
    desafio: [
      e('Quem foi o primeiro astronauta a pisar na Lua?', ['*Neil Armstrong', 'Papai Noel', 'Pedro Álvares Cabral']),
      e('Em que ano o ser humano pisou na Lua pela primeira vez?', ['*1969', '2020', '1500'])
    ],
    missao: { texto: 'Pegadas na Lua: encha uma bandeja com farinha (ou areia) e faça pegadas com um bonequinho. Assopre de leve: na Terra o vento apaga, na Lua não!' }
  });

  A({ id: 'n07', m: 'nat', ass: 'N10', titulo: 'Os 5 oceanos',
    slides: [
      { fala: 'A Terra tem 5 oceanos: Pacífico, Atlântico, Índico, Ártico e Antártico.', visual: '🌊 🌎' },
      { fala: 'O Pacífico é o maior de todos. O Atlântico é o oceano do Brasil e das praias de Aracati.', visual: '🌊 🇧🇷' },
      { fala: 'O Ártico fica lá em cima, no Polo Norte, onde vive o urso-polar. O Antártico fica lá embaixo, perto do Polo Sul, onde vivem os pinguins. Os dois são gelados!', visual: '🐻‍❄️ 🧊 🐧' },
      { fala: 'No oceano vive o maior animal do mundo: a baleia-azul. Ela é maior que um ônibus!', visual: '🐋' }
    ],
    ex: [
      e('Quantos oceanos tem a Terra?', ['*5', '2', '10']),
      e('Qual é o maior oceano?', ['*Pacífico', 'Atlântico', 'Índico']),
      e('Qual oceano tem nas praias do Brasil?', ['*Atlântico', 'Pacífico', 'Ártico'], { visual: '🇧🇷' }),
      e('Onde vive o urso-polar?', ['*🐻‍❄️ no Polo Norte', '🏖️ na praia de Aracati', '🦁 na África']),
      e('Qual é o maior animal do mundo?', ['*🐋 baleia-azul', '🐘 elefante', '🦒 girafa']),
      e('A água do oceano é...', ['*salgada', 'doce', 'de suco'])
    ],
    desafio: [
      e('Qual oceano fica perto do Polo Sul, onde vivem os pinguins?', ['*Antártico', 'Pacífico', 'Atlântico']),
      e('Qual oceano tem o nome parecido com o da Índia?', ['*Índico', 'Ártico', 'Pacífico'])
    ],
    missao: { texto: 'No globo, ache os 5 oceanos com um adulto e cole um papelzinho em cada um com o nome. Qual é o maior?' }
  });

  A({ id: 'n08', m: 'nat', ass: 'N5', titulo: 'Estrelas, cometas e constelações',
    slides: [
      { fala: 'As estrelas são sóis muito, muito longe. Por isso parecem pontinhos no céu. O Sol é a estrela mais perto da Terra.', visual: '☀️ ✨' },
      { fala: 'Constelação é um desenho que a gente imagina ligando as estrelas. No céu do Brasil dá para ver o Cruzeiro do Sul, que parece uma cruz.', visual: '✨ ✝️ ✨' },
      { fala: 'O cometa é uma bola de gelo e poeira com uma cauda brilhante. E a estrela cadente não é estrela: é uma pedrinha do espaço pegando fogo no céu.', visual: '☄️' }
    ],
    ex: [
      e('Por que as estrelas parecem pequenas?', ['*estão muito longe', 'são pequenas de verdade', 'são de papel']),
      e('Qual é a estrela mais perto da Terra?', ['*o Sol', 'a Lua', 'Marte']),
      e('Constelação é...', ['*um desenho que a gente imagina com as estrelas', 'um planeta', 'um foguete']),
      e('Qual constelação parece uma cruz?', ['*Cruzeiro do Sul', 'Estrela do Mar', 'Rabo de Gato']),
      e('O que tem uma cauda brilhante?', ['*☄️ cometa', '🌙 Lua', '🪐 Saturno']),
      e('A estrela cadente é...', ['*uma pedrinha do espaço pegando fogo', 'uma estrela caindo', 'um avião'])
    ],
    desafio: [
      e('Comparado com a Terra, o Sol é...', ['*muito maior', 'menor', 'do mesmo tamanho']),
      e('Do que é feito um cometa?', ['*gelo e poeira', 'fogo e água', 'chocolate'])
    ],
    missao: { texto: 'Faça uma constelação: fure um papel preto com um lápis em forma de cruz (o Cruzeiro do Sul) e coloque na frente de uma lanterna num quarto escuro.' }
  });

  /* ---------- Desafios das aulas das semanas 1 e 2 ---------- */
  const DESAFIOS = {
    p01: [
      e('Leia a frase. Quem voou primeiro?', ['*o gato', 'o cachorro', 'a Lua'], { texto: 'O gato voou primeiro. Depois, o cachorro voou também.' }),
      e('Leia a frase. O que o astronauta esqueceu?', ['*o guarda-chuva', 'o capacete', 'a comida'], { texto: 'O astronauta levou o capacete e a comida, mas esqueceu o guarda-chuva.' })
    ],
    p02: [
      seq('Monte a palavra COMETA.', ['C', 'O', 'M', 'E', 'T', 'A'], { visual: '☄️', extras: ['U', 'S'] }),
      seq('Monte a palavra NAVE.', ['N', 'A', 'V', 'E'], { visual: '🛸', extras: ['F', 'O'] })
    ],
    p03: [
      e('Leia. Por que o gato está molhado?', ['*porque caiu na piscina', 'porque comeu peixe', 'porque dormiu'], { texto: 'O gato caiu na piscina. Agora ele está molhado e bravo.' }),
      e('Leia. Quando o {nome} vai à praia?', ['*no sábado', 'hoje', 'à noite'], { texto: 'No sábado, o {nome} vai à praia com a família.' })
    ],
    p04: [
      e('Qual palavra rima com FOGUETE?', ['*SORVETE', 'PLANETA', 'FOGO'], { visual: '🚀' }),
      e('Qual palavra rima com PLANETA?', ['*CANETA', 'PLANO', 'ESTRELA'], { visual: '🪐' })
    ],
    p05: [
      seq('Monte a palavra ASTRONAUTA.', ['A', 'S', 'T', 'R', 'O', 'N', 'A', 'U', 'T', 'A'], { visual: '🧑‍🚀' }),
      e('Qual palavra está escrita certa?', ['*ESTRELA', 'ISTRELA', 'ESTERLA'], { visual: '⭐' })
    ],
    p06: [
      e('Leia a história. O que aconteceu no fim?', ['*o gato dormiu no tapete', 'o gato fugiu', 'o gato comeu a bola'], { texto: 'O gato brincou com a bola. Depois ele ficou cansado. No fim, ele dormiu no tapete.', longo: true }),
      seq('Coloque em ordem: como a árvore cresce?', ['🌱', '🌿', '🌳'])
    ],
    m01: [
      e('Que número fica entre o 47 e o 49?', ['*48', '46', '50']),
      seq('Faça a contagem do foguete do 10 até o 6!', ['10', '9', '8', '7', '6'], { visual: '🚀' })
    ],
    m02: [
      e('Somando os lados de 2 triângulos, quantos lados dá?', ['*6', '3', '5'], { visual: '🔺🔺' }),
      e('Quantas pontas (cantos) tem um quadrado?', ['*4', '3', '0'], { visual: '🟦' })
    ],
    m03: [
      e('Tinha 5 gatos no sofá. Subiram mais 3 e depois desceram 2. Quantos ficaram?', ['*6', '8', '4'], { visual: '🛋️ 🐱' }),
      e('Quanto é 14 menos 6?', ['*8', '7', '9'], { texto: '14 − 6 = ?' })
    ],
    m04: [
      e('Ouça e toque no número: oitenta e nove.', ['*89', '98', '809']),
      e('Conte de 10 em 10 começando no 5. Qual vem depois?', ['*35', '30', '26'], { texto: '5, 15, 25, ?' })
    ],
    m05: [
      e('Quantas faces (lados quadrados) tem o dado?', ['*6', '4', '8'], { visual: '🎲' }),
      e('Qual destes é uma esfera?', ['*🏀', '🎲', '📦'])
    ],
    m06: [
      e('Sete mais quanto dá quinze?', ['*8', '7', '9'], { texto: '7 + ? = 15' }),
      e('Quanto é 20 + 20 + 5?', ['*45', '40', '25'], { texto: '20 + 20 + 5 = ?' })
    ],
    i01: [
      e('Ouça: [en:Good morning! Thank you! Bye bye!] Qual veio por último?', ['*👋 Tchau', '☀️ Bom dia', '🙏 Obrigado']),
      e('Antes de dormir, o que você fala para o gato?', ['*🌙 Good night!', '☀️ Good morning!', '👋 Hello!'])
    ],
    i02: [
      e('Ouça: [en:The Sun is yellow and the sea is blue.] De que cor é o mar?', ['*🔵', '🟡', '🔴']),
      e('Leia: qual palavra quer dizer vermelho?', ['*red', 'blue', 'green'], { visual: '🔴' })
    ],
    i03: [
      e('Ouça: [en:My name is Luna. I am a cat.] Quem está falando?', ['*🐱 uma gata', '🐶 um cachorro', '🧑‍🚀 um menino']),
      e('Alguém perguntou [en:How are you?] O que você responde?', ['*I am fine!', 'My name is...', 'Good night!'])
    ],
    i04: [
      e('Ouça: [en:Mars is red. Saturn is yellow.] Qual planeta é [en:red]?', ['*' + pl('marte'), pl('saturno'), pl('terra')]),
      e('Leia: qual palavra quer dizer preto?', ['*black', 'white', 'blue'], { visual: '⚫' })
    ],
    n01: [
      e('Qual planeta fica mais perto do Sol?', ['*' + pl('mercurio'), pl('terra'), pl('netuno')]),
      seq('Agora os 4 últimos, em ordem: Júpiter, Saturno, Urano e Netuno.', [pl('jupiter'), pl('saturno'), pl('urano'), pl('netuno')])
    ],
    n02: [
      e('O maior oceano tem um nome que lembra a palavra "paz". Qual é?', ['*Oceano Pacífico', 'Oceano Atlântico', 'Oceano Índico']),
      e('O lugar mais gelado da Terra fica...', ['*no Polo Sul', 'no meio do mapa', 'no Brasil'])
    ],
    n03: [
      e('Quando é dia no Brasil, do outro lado da Terra, no Japão, é...', ['*🌙 noite', '☀️ dia também']),
      e('A Lua cheia parece...', ['*🌕 uma bola toda acesa', '🌑 toda escura', '🌓 metade'])
    ],
    n04: [
      e('Em qual continente vivem os pandas?', ['*🐼 Ásia', 'África', 'América do Sul']),
      e('Quantos continentes tem a Terra?', ['*6', '3', '10'])
    ]
  };
  aulas.forEach(a => { if (DESAFIOS[a.id]) a.desafio = DESAFIOS[a.id]; });

  /* ===================== TESTE DE ENTRADA ===================== */
  const diag = { id: 'diag', m: 'diag', ass: '—', titulo: 'Teste de entrada',
    slides: [{ fala: 'Oi, {nome}! Antes da viagem, vamos ver tudo o que você já sabe. São só umas perguntinhas. Pode errar, tá tudo bem!', visual: '🧑‍🚀' }],
    ex: [
      e('Leia a palavra e toque na figura.', ['*🐱', '🐶', '🐟'], { texto: 'GATO', area: 'leitura' }),
      e('Leia a frase e toque na figura.', ['*☀️', '🌙', '⭐'], { texto: 'O sol é amarelo.', area: 'leitura' }),
      e('Leia e responda: de que cor é a bola?', ['*azul', 'verde', 'branca'], { texto: 'A bola é azul.', area: 'leitura' }),
      e('Leia a história e responda: de que cor é o outro gato?', ['*branco', 'preto', 'azul'], { texto: 'Ana tem dois gatos. Um é preto e o outro é branco.', longo: true, area: 'leitura' }),
      e('Quanto é 4 mais 3?', ['*7', '6', '8'], { texto: '4 + 3 = ?', area: 'contas' }),
      e('Quanto é 9 menos 5?', ['*4', '5', '3'], { texto: '9 − 5 = ?', area: 'contas' }),
      e('Quanto é 13 mais 6?', ['*19', '18', '20'], { texto: '13 + 6 = ?', area: 'contas' }),
      e('São 3 grupos com 2 gatos em cada um. Quantos gatos ao todo?', ['*6', '5', '4'], { visual: '🐱🐱 · 🐱🐱 · 🐱🐱', area: 'contas' }),
      e('6 peixes para 2 gatos. Cada gato ganha a mesma quantidade. Quantos peixes cada um ganha?', ['*3', '2', '4'], { visual: '🐟🐟🐟🐟🐟🐟', miudo: true, area: 'contas' })
    ]
  };

  const ordem = { port: [], mat: [], ing: [], nat: [] };
  aulas.forEach(a => ordem[a.m].push(a.id));
  const porId = {};
  aulas.concat([diag]).forEach(a => porId[a.id] = a);

  window.CONTEUDO = { aulas: porId, ordem, diag, periodo: 1, semanasProntas: 4, semanasPeriodo: 8 };
})();
