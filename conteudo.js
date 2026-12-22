/* Conteúdo das aulas — Período 1 (semanas 1 e 2)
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

  window.CONTEUDO = { aulas: porId, ordem, diag, periodo: 1, semanasProntas: 2, semanasPeriodo: 8 };
})();
