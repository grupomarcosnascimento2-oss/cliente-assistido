/* Cliente Assistido – Modelos prontos de campanha (5 versões de mensagem cada).
   Datas comerciais calculadas para o ano corrente (ou o próximo, se a data já passou). */
'use strict';
(function () {
  const d = (y, m, dia) => new Date(y, m - 1, dia);
  // n-ésimo dia da semana do mês (dow: 0=domingo)
  const nthDow = (y, m, dow, n) => { const x = d(y, m, 1); x.setDate(1 + ((7 + dow - x.getDay()) % 7) + 7 * (n - 1)); return x; };
  const pascoa = y => { // algoritmo de Meeus/Jones/Butcher
    const a = y % 19, b = Math.floor(y / 100), c = y % 100, dd = Math.floor(b / 4), e = b % 4, f = Math.floor((b + 8) / 25), g = Math.floor((b - f + 1) / 3),
      h = (19 * a + b - dd - g + 15) % 30, i = Math.floor(c / 4), k = c % 4, l = (32 + 2 * e + 2 * i - h - k) % 7, m = Math.floor((a + 11 * h + 22 * l) / 451),
      mes = Math.floor((h + l - 7 * m + 114) / 31), dia = ((h + l - 7 * m + 114) % 31) + 1;
    return d(y, mes, dia);
  };
  const soma = (x, n) => { const t = new Date(x); t.setDate(t.getDate() + n); return t; };
  const blackFriday = y => { const t = nthDow(y, 11, 4, 4); t.setDate(t.getDate() + 1); return t; };

  const AUD = (o) => Object.assign({ groups: ['todos'], status: 'todos', compraDias: 0, semContatoDias: 0, niverMes: false, semNiver: false }, o || {});

  window.CA_MODELOS = [
    /* ---------- Relacionamento (ano todo) ---------- */
    { key: 'aproximacao', tipo: 'rel', nome: 'Primeiro contato (aproximação)', desc: 'Primeiras mensagens para quem ainda não recebeu nada da loja: um oi, sem vender', aud: AUD({ status: 'nunca' }), msgs: [
      'Oi, {nome}, tudo bem? Aqui é da {loja} 😊 Passando para dizer que agora você também pode falar com a gente por aqui, no WhatsApp. Precisando de algo, é só chamar!',
      'Olá, {nome}! Aqui é da {loja}. Salva o nosso número aí 📲 Por aqui a gente tira suas dúvidas, avisa as novidades e te atende mais rápido.',
      'Oi, {nome}! Que bom ter você como cliente da {loja} 💚 Queremos ficar mais perto de você e cuidar ainda melhor do seu atendimento. Conte sempre com a gente!',
      'Olá, {nome}, tudo certo? Aqui é da {loja}. Estamos entrando em contato com os nossos clientes para ficar mais próximos 🤝 Qualquer dúvida ou necessidade, é só chamar neste número.',
      'Oi, {nome}! Aqui é da {loja} 😊 Passei só para dar um oi e me colocar à disposição. Sempre que precisar, estamos aqui no WhatsApp para te atender com carinho.'
    ] },
    // 1.30.2: modelo pessoal do Marcos (uso como pessoa física): só aparece para a loja dele (lojas: [...]).
    { key: 'alo-pessoal', tipo: 'rel', nome: 'Um alô que não tem preço (pessoal)', desc: 'Aquecimento dos meus contatos: um alô no meio da correria', lojas: ['8b938987-a5ad-4ac4-9699-861d75d20896'], aud: AUD(), msgs: [
      'Oi! 👋 Tudo bem com você? Sei que a correria do dia a dia não para, mas passei aqui só para te dar um alô. Lembrei de você e quis saber como você está. Um abraço, Marcos 👍',
      'Olá! 😄 A vida anda corrida para todo mundo, né? Mas tem coisa que não tem preço: um alô para quem a gente gosta. Então aqui vai o meu! Como estão as coisas por aí? Abraço, Marcos 🤝',
      'Oi, tudo certo? No meio de tanta correria, a gente acaba deixando de falar com quem é importante. Hoje resolvi mudar isso e vim te mandar um alô 📲 Espero que esteja tudo bem com você e com os seus 🙏 Marcos',
      'Tudo bem? 😃 A rotina às vezes engole a gente, mas um simples "oi, como você está?" não pode ficar para depois. Passei para te dar um alô e desejar uma ótima semana! 🌟 Abraço, Marcos',
      'Oi! ☕ Hoje parei um minutinho na correria só para lembrar de quem faz diferença. Um alô de coração, que não tem preço 🙏 Me conta, como você está? Um forte abraço, Marcos',
      'Oi! 🙋‍♂️ Correria daqui, compromisso dali, e a gente quase esquece do que é mais importante: as pessoas. Então fica aqui o meu alô! Como vão as coisas? Abraço, Marcos ✌️',
      'Olá! ⏰ O relógio não para, mas hoje separei um minuto para algo que vale muito: te dar um alô. Espero que esteja tudo bem por aí! Um abraço, Marcos 🙂',
      'Oi, tudo certo? 🚀 Entre uma tarefa e outra, lembrei de você e resolvi mandar um alô. Coisa simples, mas que não tem preço. Me conta, como você está? Abraço, Marcos 👋',
      'Passando rapidinho! 🏃‍♂️ A semana está corrida, mas eu não podia deixar de te mandar um alô. Que esteja tudo bem com você e com a sua família 🙏 Marcos',
      'Oi! 📌 Lembrete do dia: dar um alô para quem é importante. E você está na minha lista! Como estão as coisas por aí? Um abraço, Marcos 😄'
    ] },
    { key: 'boas-vindas', tipo: 'rel', nome: 'Boas-vindas', desc: 'Para clientes novos na lista', aud: AUD({ groups: ['novos'], status: 'nunca' }), msgs: [
      'Oi, {nome}! Que bom ter você com a gente 😊 Salva nosso número para receber novidades e condições especiais.',
      'Olá, {nome}! Seja muito bem-vindo(a). Sempre que precisar, é só chamar aqui que a gente te atende com carinho.',
      'Oi, {nome}, tudo bem? Passando para agradecer a confiança. Salva este contato que de vez em quando mandamos novidades!',
      'Olá, {nome}! Obrigado por escolher a gente. Qualquer dúvida sobre produtos, horários ou entregas, é só mandar mensagem aqui.',
      'Oi, {nome}! Agora você faz parte dos nossos clientes especiais 💚 Fica de olho que sempre tem novidade por aqui.'
    ] },
    { key: 'reconquista', tipo: 'rel', nome: 'Reconquista', desc: 'Clientes sumidos, sem contato há 60 dias', aud: AUD({ groups: ['sumidos', 'outros', 'novos'], semContatoDias: 60 }), msgs: [
      'Oi, {nome}! Faz um tempinho que não te vemos por aqui e sentimos sua falta. Passa para conhecer as novidades?',
      'Olá, {nome}, tudo bem com você? Lembramos de você hoje e queríamos saber como está 😊',
      'Oi, {nome}! Chegou muita coisa nova desde a sua última visita. Quer que eu te mande algumas fotos?',
      'Olá, {nome}! Saudade de você por aqui. Separamos uma condição especial para quem a gente não vê há um tempo. Quer saber?',
      'Oi, {nome}! Só passando para dizer que as portas estão sempre abertas para você. Quando quiser, estamos aqui 💚'
    ] },
    { key: 'vip', tipo: 'rel', nome: 'Clientes especiais (VIP)', desc: 'Frequentes que já responderam', aud: AUD({ groups: ['frequentes'], status: 'respondeu' }), msgs: [
      '{nome}, você é um dos nossos clientes mais especiais. Separamos uma condição só para você esta semana 💚',
      'Oi, {nome}! Clientes como você fazem a nossa história. Antes de todo mundo, queria te mostrar as novidades. Posso mandar?',
      'Olá, {nome}! Como agradecimento pela sua fidelidade, preparamos algo exclusivo para você. Quer saber o que é?',
      'Oi, {nome}! Você sempre está com a gente, e isso merece um carinho especial. Passa aqui esta semana que tem surpresa 🎁',
      '{nome}, obrigado por confiar na gente sempre! Reservamos novidades para os clientes VIP antes de divulgar. Te mostro?'
    ] },
    { key: 'novidades', tipo: 'rel', nome: 'Novidades e lançamentos', desc: 'Para avisar sobre produtos novos', aud: AUD(), msgs: [
      'Oi, {nome}! Chegaram novidades que têm a sua cara. Quer que eu te mande fotos?',
      'Olá, {nome}! Acabou de chegar coleção nova aqui na loja. Vem conferir antes que acabe!',
      'Oi, {nome}, tudo bem? Separei algumas novidades que lembrei de você. Posso te mostrar?',
      'Olá, {nome}! Temos lançamentos fresquinhos esta semana ✨ Quer receber as fotos por aqui?',
      'Oi, {nome}! Novidade boa chegando: produtos novos e alguns que você já pediu voltaram. Quer saber mais?'
    ] },
    { key: 'instagram', tipo: 'rel', nome: 'Siga a gente no Instagram', desc: 'Convida os clientes a seguir o Instagram da loja', aud: AUD(), msgs: [
      'Oi, {nome}! Aqui é da {loja}. Agora a gente também está no Instagram, com novidades, dicas e promoções em primeira mão. Segue a gente: {instagram} 📲',
      'Olá, {nome}! Quer ver as novidades antes de todo mundo? Siga a {loja} no Instagram: {instagram} 😊',
      'Oi, {nome}, tudo bem? Postamos dicas, bastidores e ofertas no nosso Instagram. Vem acompanhar: {instagram}',
      '{nome}, sabia que a {loja} tem Instagram? É lá que a gente avisa primeiro das promoções. É só seguir: {instagram} 💚',
      'Oi, {nome}! Seu apoio faz diferença pra gente: segue a {loja} no Instagram e fica por dentro de tudo. {instagram}'
    ] },
    { key: 'pesquisa', tipo: 'rel', nome: 'Pesquisa de satisfação', desc: 'Quem comprou nos últimos 90 dias', aud: AUD({ compraDias: 90 }), msgs: [
      'Oi, {nome}! Como foi sua última experiência com a gente? Sua opinião ajuda muito 🙏',
      'Olá, {nome}! Queremos melhorar sempre. De 0 a 10, quanto você indicaria nossa loja para um amigo?',
      'Oi, {nome}, tudo bem? Gostou da sua última compra? Se tiver alguma sugestão, adoraríamos ouvir.',
      'Olá, {nome}! Ficou satisfeito(a) com o atendimento e o produto? Pode responder por aqui mesmo, com sinceridade 😊',
      'Oi, {nome}! Sua opinião é muito importante para nós. Tem algo que podemos fazer melhor da próxima vez?'
    ] },
    { key: 'niver-mes', tipo: 'rel', nome: 'Aniversariantes do mês', desc: 'Só quem faz aniversário este mês', aud: AUD({ niverMes: true }), msgs: [
      'Oi, {nome}! Aqui é da {loja}. Este mês é seu, e a gente separou um mimo de aniversário para você. Passa aqui para buscar! 🎁',
      '{nome}, mês de aniversário merece comemoração! 🎉 A equipe da {loja} preparou uma condição especial para você. Vem aproveitar!',
      'Olá, {nome}! A {loja} sabe que este mês é especial para você. Seu presente de aniversário está te esperando aqui. 🎂',
      'Oi, {nome}! Feliz mês do seu aniversário! 🥳 Durante todo este mês, você tem um desconto especial na {loja}.',
      '{nome}, aniversariante do mês tem vantagem na {loja}! Quer saber qual é o seu presente? É só responder esta mensagem. 😊'
    ] },
    { key: 'captar-niver', tipo: 'rel', nome: 'Qual é o seu aniversário?', desc: 'Pede só o dia e o mês (nunca o ano) a quem ainda não tem aniversário cadastrado', aud: AUD({ semNiver: true }), msgs: [
      'Oi, {nome}! Aqui é da {loja}. Queremos lembrar do seu aniversário com um carinho especial 🎂 Me conta o *dia e o mês* do seu aniversário? Por exemplo: 15/08.',
      'Olá, {nome}, tudo bem? A {loja} está preparando mimos para os aniversariantes 🎁 Qual é o *dia e o mês* do seu aniversário? Não precisa do ano 😉',
      'Oi, {nome}! Aqui é da {loja}, tudo bem com você? 😊 É sempre uma alegria ter você como cliente, e a gente gostaria muito de lembrar desse dia tão especial na sua vida. Se não for incômodo, pode nos contar o *dia e o mês* do seu aniversário? Será um prazer celebrar com você! 💚',
      'Oi, {nome}! Estamos atualizando o cadastro dos clientes da {loja}. Pode me passar o *dia e o mês* do seu aniversário? É só para te dar os parabéns 😊',
      'Olá, {nome}! A equipe da {loja} adora comemorar com os clientes 🥳 Em que *dia e mês* você faz aniversário? Só o dia e o mês já está ótimo!'
    ] },

    /* ---------- Datas comerciais ---------- */
    { key: 'volta-aulas', tipo: 'data', nome: 'Volta às aulas', alvo: y => d(y, 2, 1), antes: 25, depois: 10, aud: AUD(), msgs: [
      'Oi, {nome}! A volta às aulas está chegando. Vem garantir tudo com calma antes da correria 📚',
      'Olá, {nome}! Material, mochila, uniforme… já começou a preparar a volta às aulas? A gente te ajuda!',
      'Oi, {nome}! Preparamos condições especiais para a volta às aulas. Quer saber mais?',
      'Olá, {nome}! Evite filas: separe agora o que precisa para a volta às aulas. Posso te mandar as opções?',
      'Oi, {nome}! Volta às aulas sem estresse: chegou tudo o que você precisa por aqui. Vem conferir!'
    ] },
    { key: 'consumidor', tipo: 'data', nome: 'Dia do Consumidor', alvo: y => d(y, 3, 15), antes: 7, depois: 0, aud: AUD(), msgs: [
      '{nome}, no Dia do Consumidor quem ganha presente é você! Condição especial até o dia 15.',
      'Oi, {nome}! Dia do Consumidor chegando e preparamos ofertas para agradecer quem compra com a gente 💚',
      'Olá, {nome}! Semana do Consumidor aqui na loja: condições especiais para você. Quer saber quais?',
      'Oi, {nome}! Para comemorar o Dia do Consumidor, separamos descontos para os nossos clientes. Passa aqui!',
      '{nome}, você merece! No Dia do Consumidor tem vantagem especial para quem já é cliente.'
    ] },
    { key: 'pascoa', tipo: 'data', nome: 'Páscoa', alvo: pascoa, antes: 14, depois: 0, aud: AUD(), msgs: [
      'Oi, {nome}! A Páscoa está chegando. Que tal presentear quem você ama? 🐰',
      'Olá, {nome}! Já escolheu o presente de Páscoa? Temos opções lindas para todos os gostos.',
      'Oi, {nome}! Páscoa é tempo de renovar e celebrar. Vem ver o que preparamos para esta data!',
      'Olá, {nome}! Garanta seus presentes de Páscoa com antecedência e sem correria. Posso te mostrar as opções?',
      'Oi, {nome}! Desejamos uma Páscoa abençoada para você e sua família. Se precisar de um presente, conte com a gente 💚'
    ] },
    { key: 'maes', tipo: 'data', nome: 'Dia das Mães', alvo: y => nthDow(y, 5, 0, 2), antes: 18, depois: 0, aud: AUD(), msgs: [
      '{nome}, o Dia das Mães está chegando! Separamos sugestões de presente para todos os bolsos 💐',
      'Oi, {nome}! Já pensou no presente da sua mãe? A gente te ajuda a escolher algo especial.',
      'Olá, {nome}! Dia das Mães é no domingo que vem. Garanta o presente com calma e embrulho caprichado 🎁',
      'Oi, {nome}! Para a mulher mais importante da sua vida, um presente à altura. Quer ver as opções?',
      '{nome}, homenageie quem sempre cuidou de você. Temos presentes lindos para o Dia das Mães 💐'
    ] },
    { key: 'namorados', tipo: 'data', nome: 'Dia dos Namorados', alvo: y => d(y, 6, 12), antes: 14, depois: 0, aud: AUD(), msgs: [
      'Oi, {nome}! Já pensou no presente do Dia dos Namorados? Te ajudo a escolher ❤️',
      'Olá, {nome}! O Dia dos Namorados está chegando. Temos presentes que vão surpreender.',
      'Oi, {nome}! Quer acertar no presente do dia 12? Me conta o estilo da pessoa que eu te dou sugestões 😉',
      'Olá, {nome}! Amor se demonstra nos detalhes. Vem conferir as opções para o Dia dos Namorados!',
      'Oi, {nome}! Não deixe para a última hora: os presentes do Dia dos Namorados já estão aqui ❤️'
    ] },
    { key: 'pais', tipo: 'data', nome: 'Dia dos Pais', alvo: y => nthDow(y, 8, 0, 2), antes: 14, depois: 0, aud: AUD(), msgs: [
      '{nome}, o Dia dos Pais está chegando! Vem ver as opções que separamos 👔',
      'Oi, {nome}! Já escolheu o presente do seu pai? Temos ideias para todos os estilos.',
      'Olá, {nome}! Dia dos Pais é no domingo que vem. Garanta o presente com tranquilidade.',
      'Oi, {nome}! Para o herói da sua vida, um presente especial. Quer que eu te mostre as opções?',
      '{nome}, homenageie seu pai com algo que ele vai usar e lembrar. Passa aqui que a gente te ajuda!'
    ] },
    { key: 'dia-cliente', tipo: 'data', nome: 'Dia do Cliente', alvo: y => d(y, 9, 15), antes: 7, depois: 0, aud: AUD(), msgs: [
      '{nome}, hoje o dia é seu! Obrigado por fazer parte da nossa história 💚',
      'Oi, {nome}! No Dia do Cliente queremos agradecer a sua confiança com uma condição especial. Quer saber?',
      'Olá, {nome}! Sem você a gente não existiria. Feliz Dia do Cliente! Preparamos um mimo para você 🎁',
      'Oi, {nome}! Semana do Cliente aqui na loja: vantagens especiais para quem é de casa. Passa aqui!',
      '{nome}, obrigado por escolher a gente! Para comemorar o Dia do Cliente, tem surpresa esperando por você.'
    ] },
    { key: 'criancas', tipo: 'data', nome: 'Dia das Crianças', alvo: y => d(y, 10, 12), antes: 14, depois: 0, aud: AUD(), msgs: [
      'Oi, {nome}! O Dia das Crianças está chegando. Temos ideias de presente para todas as idades 🎈',
      'Olá, {nome}! Já pensou no presente da criançada? Vem conferir as novidades!',
      'Oi, {nome}! Dia 12 é dia de alegria. Garanta o presente das crianças com antecedência.',
      'Olá, {nome}! Quer ajuda para escolher o presente do Dia das Crianças? Me fala a idade que eu te dou sugestões 😊',
      'Oi, {nome}! Presentes que fazem a criançada sorrir já estão aqui. Quer ver as opções?'
    ] },
    { key: 'black-friday', tipo: 'data', nome: 'Black Friday', alvo: blackFriday, antes: 7, depois: 3, aud: AUD(), msgs: [
      '{nome}, a Black Friday chegou mais cedo para você! Ofertas exclusivas para clientes antes de abrir ao público.',
      'Oi, {nome}! Black Friday de verdade aqui na loja: descontos reais para quem já é cliente. Quer receber a lista?',
      'Olá, {nome}! Separamos as melhores ofertas da Black Friday para os nossos clientes. Posso te mostrar?',
      'Oi, {nome}! Prepare a lista de desejos: a Black Friday começa nesta semana e você tem acesso antecipado 🖤',
      '{nome}, aproveite a Black Friday com quem você já conhece e confia. Ofertas especiais até domingo!'
    ] },
    { key: 'natal', tipo: 'data', nome: 'Natal', alvo: y => d(y, 12, 24), antes: 23, depois: 0, aud: AUD(), msgs: [
      'Oi, {nome}! O Natal está chegando. Vem garantir os presentes com calma e atenção especial 🎄',
      'Olá, {nome}! Já começou a lista de presentes de Natal? A gente te ajuda a escolher.',
      'Oi, {nome}! Presentes de Natal com embrulho caprichado e preço justo estão te esperando aqui 🎁',
      'Olá, {nome}! Evite a correria de última hora: separe agora os presentes de Natal. Quer ver as opções?',
      'Oi, {nome}! Que este Natal seja cheio de paz e alegria para você e sua família. Se precisar de presentes, conte com a gente 🎄'
    ] },
    { key: 'ano-novo', tipo: 'data', nome: 'Ano Novo', alvo: y => d(y, 12, 31), antes: 5, depois: 1, aud: AUD(), msgs: [
      '{nome}, obrigado por estar com a gente este ano! Desejamos um ano novo cheio de conquistas ✨',
      'Oi, {nome}! Que o próximo ano traga muita saúde, paz e realizações para você e sua família.',
      'Olá, {nome}! Foi uma alegria atender você este ano. Feliz Ano Novo! 🥂',
      'Oi, {nome}! Encerramos o ano agradecendo a sua confiança. Que venha um ano novo incrível!',
      '{nome}, muito obrigado por fazer parte da nossa história este ano. Boas festas e feliz Ano Novo! ✨'
    ] },
    /* ---------- 1.96.0: Paróquia Assistida (seg 'paroquia': só aparecem nas paróquias; o comércio não vê) ----------
       Regras dos textos: acolher, convidar e agradecer; nunca cobrar, nunca falar de valor de dízimo, nunca culpar quem se afastou;
       não inventar horário nem local (a paróquia completa ao revisar). {loja} = nome da paróquia. */
    { key: 'pa-aproximacao', seg: 'paroquia', tipo: 'rel', nome: 'Primeiro oi (aproximação)', desc: 'Para quem ainda não recebeu nada da paróquia: um oi, sem pedir nada', aud: AUD({ status: 'nunca' }), msgs: [
      'Oi, {nome}, tudo bem? Aqui é da {loja} 😊 Agora você também pode falar com a nossa comunidade por aqui, no WhatsApp. Sempre que precisar, é só chamar!',
      'Olá, {nome}! Aqui é da {loja}. Salva o nosso número 📲 Por aqui vamos te avisar das missas, celebrações e encontros da comunidade.',
      'Oi, {nome}! Que alegria ter você na nossa comunidade da {loja} 🙏 Queremos ficar mais perto de você. Conte sempre com a gente!',
      'Olá, {nome}, tudo certo? Aqui é da {loja}. Estamos entrando em contato com os nossos paroquianos para caminhar mais juntos. Qualquer necessidade, é só chamar neste número.',
      'Oi, {nome}! Aqui é da {loja} 😊 Passei só para dar um oi e dizer que a nossa comunidade está de portas abertas para você. Que Deus te abençoe!'
    ] },
    { key: 'pa-boas-vindas', seg: 'paroquia', tipo: 'rel', nome: 'Boas-vindas ao novo paroquiano', desc: 'Para quem chegou agora à comunidade', aud: AUD({ groups: ['novos'], status: 'nunca' }), msgs: [
      'Oi, {nome}! Seja muito bem-vindo(a) à {loja} 🙏 É uma alegria ter você com a gente. Se quiser conhecer as pastorais e os horários das missas, é só me chamar aqui.',
      'Olá, {nome}! Que bom que você chegou à nossa comunidade. A {loja} é a sua casa. Precisando de qualquer coisa, conte com a gente 😊',
      'Oi, {nome}, tudo bem? Passando para te dar as boas-vindas à {loja}. Quer receber por aqui os avisos da comunidade?',
      'Olá, {nome}! A {loja} recebe você de braços abertos 🤗 Se quiser servir em alguma pastoral ou só conhecer melhor a comunidade, me avisa!',
      'Oi, {nome}! Bem-vindo(a) à família da {loja}. Que Deus abençoe a sua caminhada com a gente. Posso te ajudar em alguma coisa?'
    ] },
    { key: 'pa-saudade', seg: 'paroquia', tipo: 'rel', nome: 'Sentimos sua falta', desc: 'Afastados e quem está sem contato há 60 dias: um carinho, sem cobrança', aud: AUD({ groups: ['sumidos', 'outros', 'novos'], semContatoDias: 60 }), msgs: [
      'Oi, {nome}! Aqui é da {loja}. Faz um tempinho que não nos falamos e lembramos de você com carinho. Como você está? 🙏',
      'Olá, {nome}, tudo bem com você e a sua família? A comunidade da {loja} sente a sua falta. As portas estão sempre abertas.',
      'Oi, {nome}! Passando só para dizer que você faz parte da nossa comunidade e é sempre bem-vindo(a). Se precisar de algo, estamos aqui 😊',
      'Olá, {nome}! Hoje rezamos pelos nossos paroquianos e lembramos de você. Tem alguma intenção que você queira que a gente leve à oração?',
      'Oi, {nome}! Aqui é da {loja}. Sem pressa e sem cobrança: quando quiser voltar a caminhar com a gente, será uma alegria te receber 🤗'
    ] },
    { key: 'pa-convite', seg: 'paroquia', tipo: 'rel', nome: 'Convite para missa ou evento', desc: 'Convite para uma celebração, encontro ou evento da comunidade (complete com dia e horário)', aud: AUD(), msgs: [
      'Oi, {nome}! Aqui é da {loja}. Queremos te convidar com carinho para celebrar com a gente. Podemos contar com a sua presença? 🙏',
      'Olá, {nome}! A comunidade da {loja} vai se reunir e a sua presença vai deixar tudo mais bonito. Vem com a gente?',
      'Oi, {nome}, tudo bem? Temos um encontro especial na {loja} e lembramos de você. Quer que eu te mande os detalhes?',
      'Olá, {nome}! Traga a sua família e venha celebrar com a gente na {loja} 😊 Será uma alegria te ver!',
      'Oi, {nome}! Fica aqui o nosso convite para estar com a comunidade da {loja}. Posso te passar o dia e o horário?'
    ] },
    { key: 'pa-padroeiro', seg: 'paroquia', tipo: 'rel', nome: 'Festa do padroeiro', desc: 'Convite para a festa do padroeiro (ajuste o nome do santo e as datas)', aud: AUD(), msgs: [
      'Oi, {nome}! A festa do nosso padroeiro está chegando e a {loja} quer celebrar com você 🙏 Podemos contar com a sua presença?',
      'Olá, {nome}! É tempo de festa na {loja}: vamos celebrar o nosso padroeiro com missa, oração e confraternização. Vem com a sua família!',
      'Oi, {nome}, tudo bem? A comunidade está se preparando para a festa do padroeiro. Quer receber a programação por aqui?',
      'Olá, {nome}! A festa do padroeiro é a festa de toda a comunidade da {loja}. Será uma alegria ter você com a gente 😊',
      'Oi, {nome}! Já reservou um tempo para a festa do nosso padroeiro? Posso te mandar os dias e os horários das celebrações?'
    ] },
    { key: 'pa-niver-mes', seg: 'paroquia', tipo: 'rel', nome: 'Aniversariantes do mês', desc: 'Uma bênção para quem faz aniversário este mês', aud: AUD({ niverMes: true }), msgs: [
      'Oi, {nome}! Este é o mês do seu aniversário e a comunidade da {loja} vai rezar por você 🙏 Que Deus te abençoe com saúde e paz!',
      '{nome}, mês de aniversário é tempo de agradecer a Deus pela sua vida! A {loja} celebra com você 🎂',
      'Olá, {nome}! A {loja} lembra com carinho que este mês é especial para você. Que Nossa Senhora te cubra com o seu manto 🙏',
      'Oi, {nome}! Feliz mês do seu aniversário! Que o Senhor renove as suas forças e ilumine os seus caminhos. Um abraço da {loja} 😊',
      '{nome}, aniversariante do mês na {loja}! Tem alguma intenção que você queira que a gente reze neste mês tão especial?'
    ] },
    { key: 'pa-captar-niver', seg: 'paroquia', tipo: 'rel', nome: 'Qual é o seu aniversário?', desc: 'Pede só o dia e o mês (nunca o ano) a quem ainda não tem aniversário cadastrado', aud: AUD({ semNiver: true }), msgs: [
      'Oi, {nome}! Aqui é da {loja}. Queremos lembrar do seu aniversário e rezar por você nesse dia 🙏 Me conta o *dia e o mês*? Por exemplo: 15/08.',
      'Olá, {nome}, tudo bem? A {loja} reza pelos aniversariantes da comunidade. Qual é o *dia e o mês* do seu aniversário? Não precisa do ano 😉',
      'Oi, {nome}! É sempre uma alegria ter você na nossa comunidade, e gostaríamos de lembrar desse dia tão especial na sua vida. Pode nos contar o *dia e o mês* do seu aniversário? 😊',
      'Oi, {nome}! Estamos atualizando o cadastro dos paroquianos da {loja}. Pode me passar o *dia e o mês* do seu aniversário? É só para te dar os parabéns.',
      'Olá, {nome}! A comunidade da {loja} gosta de celebrar a vida de cada um 🎂 Em que *dia e mês* você faz aniversário? Só o dia e o mês já está ótimo!'
    ] },
    { key: 'pa-pastoral', seg: 'paroquia', tipo: 'rel', nome: 'Convite para servir numa pastoral', desc: 'Convida a conhecer as pastorais e os movimentos da paróquia', aud: AUD(), msgs: [
      'Oi, {nome}! Aqui é da {loja}. Você já pensou em servir em alguma pastoral? Temos lugar para os seus dons 🙏 Quer conhecer?',
      'Olá, {nome}! Na {loja} temos várias pastorais e movimentos, e cada um faz a comunidade crescer. Posso te contar um pouco sobre eles?',
      'Oi, {nome}, tudo bem? Servir é uma forma bonita de viver a fé. Se quiser participar de uma pastoral da {loja}, é só me dizer 😊',
      'Olá, {nome}! A messe é grande e precisamos de você 🤝 Quer saber como participar das pastorais da {loja}?',
      'Oi, {nome}! Toda pessoa tem um dom a oferecer. Tem alguma pastoral que você gostaria de conhecer melhor? Te ajudo a dar o primeiro passo.'
    ] },
    { key: 'pa-intencoes', seg: 'paroquia', tipo: 'rel', nome: 'Pedido de oração e intenções', desc: 'Oferece rezar pelas intenções de cada paroquiano', aud: AUD(), msgs: [
      'Oi, {nome}! Aqui é da {loja}. Esta semana vamos rezar pelas intenções da nossa comunidade 🙏 Tem algum pedido que você queira confiar a nós?',
      'Olá, {nome}, tudo bem? Na {loja}, ninguém reza sozinho. Se tiver uma intenção no coração, pode mandar por aqui que levaremos à oração.',
      'Oi, {nome}! Como você e a sua família estão? Se quiser, pode nos contar uma intenção e vamos rezar por ela 😊',
      'Olá, {nome}! A comunidade da {loja} está unida em oração. Quer que a gente reze por alguém ou por alguma situação especial?',
      'Oi, {nome}! Passando para dizer que você está nas nossas orações. Se tiver um pedido especial, pode responder esta mensagem 🙏'
    ] },
    { key: 'pa-dizimistas', seg: 'paroquia', tipo: 'rel', nome: 'Agradecimento aos dizimistas', desc: 'Só agradece a quem está na pastoral Dizimistas: nunca cobra nem fala de valores', aud: AUD({ pastorais: ['dizimistas'] }), msgs: [
      'Oi, {nome}! Aqui é da {loja}. Queremos agradecer de coração por você fazer parte da Pastoral do Dízimo 🙏 A sua generosidade ajuda a comunidade a evangelizar.',
      'Olá, {nome}! Obrigado por partilhar com a {loja}. Rezamos por você e pela sua família. Que Deus retribua em bênçãos!',
      'Oi, {nome}, tudo bem? Passando só para dizer obrigado. Graças a pessoas como você, a {loja} segue servindo a quem mais precisa 😊',
      'Olá, {nome}! A comunidade da {loja} é grata pela sua fidelidade e pelo seu carinho com a Igreja. Que o Senhor abençoe a sua casa 🙏',
      'Oi, {nome}! Você faz a diferença na nossa comunidade. Obrigado por caminhar com a {loja}. Conte sempre com as nossas orações.'
    ] },
    { key: 'pa-instagram', seg: 'paroquia', tipo: 'rel', nome: 'Siga a paróquia no Instagram', desc: 'Convida a acompanhar o Instagram da paróquia', aud: AUD(), msgs: [
      'Oi, {nome}! Aqui é da {loja}. A gente também está no Instagram, com avisos, fotos das celebrações e mensagens de fé. Segue a gente: {instagram} 🙏',
      'Olá, {nome}! Quer acompanhar a vida da nossa comunidade? Siga a {loja} no Instagram: {instagram} 😊',
      'Oi, {nome}, tudo bem? Postamos os avisos e os momentos da comunidade no nosso Instagram. Vem acompanhar: {instagram}',
      '{nome}, sabia que a {loja} tem Instagram? É lá que publicamos primeiro as novidades da comunidade. É só seguir: {instagram}',
      'Oi, {nome}! Ajude a levar a mensagem mais longe: siga a {loja} no Instagram e compartilhe com quem você ama. {instagram}'
    ] },

    /* Datas litúrgicas (no lugar das datas comerciais nas paróquias) */
    { key: 'pa-cinzas', seg: 'paroquia', art: 'a', tipo: 'data', nome: 'Quarta-feira de Cinzas', alvo: y => soma(pascoa(y), -46), antes: 10, depois: 2, aud: AUD(), msgs: [
      'Oi, {nome}! A Quaresma começa na Quarta-feira de Cinzas. É tempo de oração, jejum e caridade 🙏 Vamos viver esse caminho juntos na {loja}?',
      'Olá, {nome}! A {loja} te convida para a celebração da Quarta-feira de Cinzas e para viver a Quaresma em comunidade.',
      'Oi, {nome}, tudo bem? Estamos chegando à Quaresma, tempo de voltar o coração para Deus. Quer receber os horários das celebrações?',
      'Olá, {nome}! "Convertei-vos e crede no Evangelho." Que esta Quaresma seja um tempo de graça para você e a sua família. Um abraço da {loja} 🙏',
      'Oi, {nome}! A Quaresma é um convite a recomeçar. A comunidade da {loja} vai caminhar junto até a Páscoa. Vem com a gente?'
    ] },
    { key: 'pa-semana-santa', seg: 'paroquia', art: 'a', tipo: 'data', nome: 'Semana Santa', alvo: y => soma(pascoa(y), -7), antes: 7, depois: 4, aud: AUD(), msgs: [
      'Oi, {nome}! A Semana Santa começa no Domingo de Ramos. A {loja} te convida a viver esses dias santos em comunidade 🙏',
      'Olá, {nome}! Ramos, Ceia do Senhor, Paixão e Vigília Pascal: são os dias mais importantes da nossa fé. Quer receber a programação da {loja}?',
      'Oi, {nome}, tudo bem? Vamos acompanhar Jesus nesta Semana Santa? Traga a sua família para as celebrações da {loja}.',
      'Olá, {nome}! Na Semana Santa, a comunidade da {loja} se reúne para rezar e celebrar o amor de Cristo. Será uma alegria ter você com a gente.',
      'Oi, {nome}! Que esta Semana Santa renove a sua fé e a sua esperança. Posso te mandar os horários das celebrações da {loja}?'
    ] },
    { key: 'pa-pascoa', seg: 'paroquia', art: 'a', tipo: 'data', nome: 'Páscoa', alvo: pascoa, antes: 2, depois: 7, aud: AUD(), msgs: [
      'Feliz Páscoa, {nome}! Cristo ressuscitou, aleluia! 🙏 Que a alegria da Ressurreição encha a sua casa. Um abraço da {loja}.',
      'Olá, {nome}! A {loja} deseja a você e à sua família uma Santa Páscoa, cheia de vida nova e esperança.',
      'Oi, {nome}! Ele vive! Que a luz de Cristo ressuscitado ilumine os seus caminhos. Feliz Páscoa! ✨',
      'Olá, {nome}! Neste tempo pascal, a comunidade da {loja} celebra a vitória da vida. Que a paz do Ressuscitado esteja com você 🙏',
      'Oi, {nome}! Feliz Páscoa! Obrigado por fazer parte da nossa comunidade. Que esta alegria continue durante todo o tempo pascal 😊'
    ] },
    { key: 'pa-pentecostes', seg: 'paroquia', art: 'o', tipo: 'data', nome: 'Pentecostes', alvo: y => soma(pascoa(y), 49), antes: 10, depois: 0, aud: AUD(), msgs: [
      'Oi, {nome}! Pentecostes está chegando: vamos pedir juntos a força do Espírito Santo 🙏 A {loja} te espera para celebrar.',
      'Olá, {nome}! "Vinde, Espírito Santo!" Que o Espírito renove a sua vida e a da sua família. Um abraço da {loja}.',
      'Oi, {nome}, tudo bem? Na festa de Pentecostes, a comunidade da {loja} se reúne em oração. Quer receber os horários?',
      'Olá, {nome}! Pentecostes é o aniversário da Igreja. Vamos celebrar juntos na {loja}? 🔥',
      'Oi, {nome}! Que os dons do Espírito Santo encham o seu coração neste Pentecostes. Conte com as orações da {loja} 🙏'
    ] },
    { key: 'pa-corpus', seg: 'paroquia', art: 'o', tipo: 'data', nome: 'Corpus Christi', alvo: y => soma(pascoa(y), 60), antes: 7, depois: 0, aud: AUD(), msgs: [
      'Oi, {nome}! Em Corpus Christi celebramos Jesus presente na Eucaristia 🙏 A {loja} te convida para a missa e a procissão.',
      'Olá, {nome}! Vamos juntos adorar o Senhor no Santíssimo Sacramento? Quer receber a programação de Corpus Christi da {loja}?',
      'Oi, {nome}, tudo bem? Corpus Christi está chegando e precisamos de mãos para preparar os tapetes. Quer ajudar a comunidade?',
      'Olá, {nome}! Na festa de Corpus Christi, a {loja} sai às ruas com Jesus Eucarístico. Será uma alegria caminhar com você.',
      'Oi, {nome}! Que Jesus Eucarístico abençoe você e a sua família neste Corpus Christi. Um abraço da comunidade da {loja} 🙏'
    ] },
    { key: 'pa-maes', seg: 'paroquia', art: 'o', tipo: 'data', nome: 'Dia das Mães', alvo: y => nthDow(y, 5, 0, 2), antes: 10, depois: 0, aud: AUD(), msgs: [
      'Oi, {nome}! No Dia das Mães, a {loja} reza por todas as mães da nossa comunidade 💐 Que Nossa Senhora as proteja sempre.',
      'Olá, {nome}! Que Maria, Mãe de Jesus, abençoe a sua mãe e todas as mães da sua família. Feliz Dia das Mães! 🙏',
      'Oi, {nome}, tudo bem? No domingo das mães, vamos agradecer juntos a Deus pelo dom da vida. Vem celebrar na {loja}?',
      'Olá, {nome}! Um carinho da {loja} para as mães da sua casa. E para quem já tem a mãe no céu, as nossas orações 💐',
      'Oi, {nome}! Feliz Dia das Mães! Tem alguma mãe que você queira que a comunidade da {loja} lembre na oração?'
    ] },
    { key: 'pa-pais', seg: 'paroquia', art: 'o', tipo: 'data', nome: 'Dia dos Pais', alvo: y => nthDow(y, 8, 0, 2), antes: 10, depois: 0, aud: AUD(), msgs: [
      'Oi, {nome}! No Dia dos Pais, a {loja} reza por todos os pais da nossa comunidade 🙏 Que São José seja o seu modelo e protetor.',
      'Olá, {nome}! Que Deus abençoe o seu pai e todos os pais da sua família. Feliz Dia dos Pais!',
      'Oi, {nome}, tudo bem? No domingo dos pais, vamos agradecer juntos a Deus por eles. Vem celebrar na {loja}?',
      'Olá, {nome}! Um abraço da {loja} para os pais da sua casa. E para quem já tem o pai no céu, as nossas orações 🙏',
      'Oi, {nome}! Feliz Dia dos Pais! Tem algum pai que você queira que a comunidade da {loja} lembre na oração?'
    ] },
    { key: 'pa-aparecida', seg: 'paroquia', art: 'a', tipo: 'data', nome: 'Nossa Senhora Aparecida', alvo: y => d(y, 10, 12), antes: 7, depois: 0, aud: AUD(), msgs: [
      'Oi, {nome}! Dia 12 é dia da nossa Padroeira, Nossa Senhora Aparecida 🙏 A {loja} te convida para celebrar com a gente.',
      'Olá, {nome}! Que Nossa Senhora Aparecida, Rainha e Padroeira do Brasil, cubra você e a sua família com o seu manto.',
      'Oi, {nome}, tudo bem? Vamos juntos honrar a Mãe Aparecida? Quer receber os horários das celebrações da {loja}?',
      'Olá, {nome}! No dia de Nossa Senhora Aparecida, a {loja} reza também pelas crianças da nossa comunidade 💙',
      'Oi, {nome}! Salve, Rainha! Que a Mãe Aparecida interceda por você. Um abraço da comunidade da {loja} 🙏'
    ] },
    { key: 'pa-finados', seg: 'paroquia', art: 'o', tipo: 'data', nome: 'Dia de Finados', alvo: y => d(y, 11, 2), antes: 5, depois: 0, aud: AUD(), msgs: [
      'Oi, {nome}. No Dia de Finados, a {loja} reza por todos os que já partiram para a casa do Pai 🙏 Você está nas nossas orações.',
      'Olá, {nome}. Se quiser, pode nos mandar o nome de alguém querido que já partiu, e vamos lembrá-lo na oração da comunidade.',
      'Oi, {nome}. "Eu sou a ressurreição e a vida." Que a esperança em Cristo console o seu coração neste Dia de Finados.',
      'Olá, {nome}. A comunidade da {loja} vai rezar pelos falecidos. Quer receber os horários das missas de Finados?',
      'Oi, {nome}. Lembrar de quem amamos é também um gesto de fé. Conte com as orações e o carinho da {loja} 🙏'
    ] },
    { key: 'pa-advento', seg: 'paroquia', art: 'o', tipo: 'data', nome: 'Advento', alvo: y => { const x = d(y, 12, 24); x.setDate(24 - x.getDay() - 21); return x; }, antes: 7, depois: 3, aud: AUD(), msgs: [
      'Oi, {nome}! O Advento está começando: tempo de preparar o coração para o Natal de Jesus 🕯️ Vamos viver juntos na {loja}?',
      'Olá, {nome}! Quatro semanas de espera e esperança. Que este Advento traga paz para você e a sua família. Um abraço da {loja}.',
      'Oi, {nome}, tudo bem? No Advento, a comunidade da {loja} reza e se prepara para o Natal. Quer receber a programação?',
      'Olá, {nome}! Já acendeu a primeira vela da coroa do Advento? Que a luz de Cristo cresça na sua casa a cada semana 🕯️',
      'Oi, {nome}! Vem, Senhor Jesus! Que este Advento seja um tempo de oração e de gestos de caridade. Conte com a {loja} 🙏'
    ] },
    { key: 'pa-natal', seg: 'paroquia', art: 'o', tipo: 'data', nome: 'Natal', alvo: y => d(y, 12, 25), antes: 10, depois: 1, aud: AUD(), msgs: [
      'Oi, {nome}! O Natal de Jesus está chegando 🎄 A {loja} te convida a celebrar o nascimento do Salvador em comunidade.',
      'Olá, {nome}! Que o Menino Jesus nasça no seu coração e na sua casa. Feliz e Santo Natal! Um abraço da {loja} 🙏',
      'Oi, {nome}, tudo bem? Quer receber os horários das missas de Natal da {loja}? Vai ser uma alegria celebrar com você e a sua família.',
      'Olá, {nome}! Neste Natal, a comunidade da {loja} reza por você. Que a paz de Cristo encha o seu lar ✨',
      'Oi, {nome}! Feliz Natal! Obrigado por caminhar com a nossa comunidade neste ano. Que Deus abençoe você e todos os seus 🎄'
    ] },
    { key: 'pa-ano-novo', seg: 'paroquia', art: 'a', tipo: 'data', nome: 'Santa Maria, Mãe de Deus (Ano Novo)', alvo: y => d(y, 1, 1), antes: 5, depois: 1, aud: AUD(), msgs: [
      'Oi, {nome}! A {loja} deseja um Ano Novo abençoado, colocado nas mãos de Maria, Mãe de Deus 🙏',
      'Olá, {nome}! "O Senhor te abençoe e te guarde." Que o novo ano seja cheio de paz para você e a sua família.',
      'Oi, {nome}, tudo bem? Vamos começar o ano agradecendo a Deus? A comunidade da {loja} te espera para celebrar.',
      'Olá, {nome}! Obrigado por fazer parte da nossa comunidade este ano. Feliz Ano Novo, com fé e esperança! ✨',
      'Oi, {nome}! No primeiro dia do ano celebramos Santa Maria, Mãe de Deus, e rezamos pela paz. Que ela caminhe com você em cada dia 🙏'
    ] }
  ];

  const iso = x => x.getFullYear() + '-' + String(x.getMonth() + 1).padStart(2, '0') + '-' + String(x.getDate()).padStart(2, '0');
  const soData = x => new Date(x.getFullYear(), x.getMonth(), x.getDate());
  // Período da próxima ocorrência de uma data comercial: { inicio, fim, alvo } em AAAA-MM-DD
  window.CA_periodoModelo = function (m, ref) {
    const hoje = soData(ref || new Date());
    for (let y = hoje.getFullYear(); y <= hoje.getFullYear() + 1; y++) {
      const alvo = soData(m.alvo(y));
      const fim = new Date(alvo); fim.setDate(fim.getDate() + (m.depois || 0));
      if (fim >= hoje) { const ini = new Date(alvo); ini.setDate(ini.getDate() - (m.antes || 0)); return { inicio: iso(ini < hoje ? hoje : ini), inicioIdeal: iso(ini), fim: iso(fim), alvo: iso(alvo), ano: y }; }
    }
    return null;
  };
})();
