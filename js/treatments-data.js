/* Dados da clínica e dos tratamentos — RMURAO */

const CLINIC = {
  name: "RMURAO Odontologia e Harmonização Facial",
  responsible: "Dra. Renata Murao",
  crosp: "CROSP 64995",
  specialties: "Ortopedia funcional dos maxilares · Endodontia microscópica · Harmonização orofacial",
  address: "São Sebastião · SP",
  phoneDisplay: "(12) 98114-0230",
  whatsapp: "5512981140230",
  hours: "Segunda a sexta, 9h às 17h",
};

const TREATMENTS = [
  {
    id: "ortopedia-funcional",
    group: "odontologia",
    groupLabel: "Odontologia",
    title: "Ortopedia funcional dos maxilares",
    cardDesc: "Correção do desenvolvimento e do posicionamento da arcada, em crianças e adultos.",
    heroLead: "O que é, quando é indicada e como funciona a avaliação — antes de qualquer decisão sobre o tratamento.",
    whatIs:
      "A ortopedia funcional dos maxilares atua no desenvolvimento e no posicionamento dos ossos da face e da arcada dentária. É indicada tanto na infância, período de maior potencial de crescimento, quanto em adultos, com objetivos mais direcionados ao equilíbrio funcional.",
    whenIndicated: [
      "Alterações no crescimento dos maxilares identificadas na avaliação",
      "Mordida cruzada, aberta ou outras desarmonias entre as arcadas",
      "Hábitos que interferem no desenvolvimento, como respiração bucal",
    ],
    note: "A indicação é sempre individual. Nem todo caso tem indicação para o procedimento, e isso é definido na avaliação presencial.",
    faq: [
      { q: "Qual a idade certa para começar?", a: "Depende do caso: quanto antes identificado, mais opções de conduta. A avaliação define o momento mais adequado." },
      { q: "O tratamento substitui o aparelho ortodôntico?", a: "Não necessariamente — muitas vezes os dois trabalham juntos, em etapas diferentes do tratamento." },
      { q: "Quanto tempo dura o acompanhamento?", a: "Varia conforme o objetivo e a resposta de cada paciente, sempre reavaliado nas consultas de retorno." },
    ],
  },
  {
    id: "endodontia-microscopica",
    group: "odontologia",
    groupLabel: "Odontologia",
    title: "Endodontia microscópica",
    cardDesc: "Tratamento de canal com microscópio clínico, para maior precisão e conservação do dente.",
    heroLead: "O que é, quando é indicada e como funciona a avaliação — antes de qualquer decisão sobre o tratamento.",
    whatIs:
      "A endodontia microscópica é o tratamento de canal realizado com auxílio do microscópio clínico, que amplia a visão de estruturas internas do dente. Isso permite maior precisão na limpeza dos canais e favorece a conservação do dente natural.",
    whenIndicated: [
      "Inflamação ou infecção da polpa dentária",
      "Dor persistente ou sensibilidade após estímulos",
      "Retratamento de canais já tratados anteriormente",
    ],
    note: "A indicação é sempre individual. Nem todo caso tem indicação para o procedimento, e isso é definido na avaliação presencial.",
    faq: [
      { q: "Dói fazer tratamento de canal?", a: "O procedimento é feito com anestesia local; o objetivo dele é justamente aliviar a dor causada pela inflamação." },
      { q: "Quantas sessões são necessárias?", a: "Depende da complexidade do caso, definida na avaliação e nas imagens realizadas antes do procedimento." },
      { q: "O dente fica mais frágil depois?", a: "Por isso a conservação da estrutura é priorizada, e em alguns casos é indicada uma proteção adicional após o tratamento." },
    ],
  },
  {
    id: "harmonizacao-orofacial",
    group: "harmonizacao",
    groupLabel: "Harmonização orofacial",
    title: "Harmonização orofacial",
    cardDesc: "Procedimentos de equilíbrio facial realizados dentro da competência do cirurgião-dentista.",
    heroLead: "O que é, quando é indicada e como funciona a avaliação — antes de qualquer decisão sobre o tratamento.",
    whatIs:
      "A harmonização orofacial reúne procedimentos voltados ao equilíbrio estético e funcional da face, realizados dentro das competências previstas para o cirurgião-dentista. Cada plano é construído a partir da avaliação individual, considerando saúde bucal e proporções faciais.",
    whenIndicated: [
      "Busca por equilíbrio entre terço inferior, médio e superior da face",
      "Queixas específicas avaliadas clinicamente, como volume ou linhas de expressão",
      "Complementação de tratamentos odontológicos já em andamento",
    ],
    note: "A indicação é sempre individual. Nem todo caso tem indicação para o procedimento, e isso é definido na avaliação presencial.",
    faq: [
      { q: "Harmonização orofacial é a mesma coisa que estética facial genérica?", a: "Não. É realizada dentro do escopo de atuação do cirurgião-dentista, com foco também na relação entre face e saúde bucal." },
      { q: "Preciso fazer todos os procedimentos de uma vez?", a: "Não. O plano é construído por etapas, de acordo com a prioridade definida na avaliação." },
      { q: "Existe acompanhamento após os procedimentos?", a: "Sim, o retorno faz parte do plano e é agendado conforme o procedimento realizado." },
    ],
  },
  {
    id: "toxina-botulinica",
    group: "harmonizacao",
    groupLabel: "Harmonização orofacial",
    title: "Toxina botulínica",
    cardDesc: "Suavização de linhas de expressão, com avaliação individual antes da indicação.",
    heroLead: "O que é, quando é indicada e como funciona a avaliação — antes de qualquer decisão sobre o tratamento.",
    whatIs:
      "A toxina botulínica atua sobre a musculatura responsável pelas linhas de expressão. Na odontologia, seu uso está previsto dentro da harmonização orofacial e exige avaliação prévia da função muscular e da saúde bucal.",
    whenIndicated: [
      "Linhas de expressão em terço superior da face",
      "Casos de hiperatividade muscular avaliados clinicamente",
      "Situações em que há relação com apertamento ou bruxismo, mediante diagnóstico",
    ],
    note: "A indicação é sempre individual. Nem todo caso tem indicação para o procedimento, e isso é definido na avaliação presencial.",
    faq: [
      { q: "Quanto tempo dura a aplicação?", a: "A sessão costuma durar poucos minutos, após a avaliação." },
      { q: "Preciso de algum preparo?", a: "As orientações são passadas na consulta de avaliação, de acordo com o seu caso." },
      { q: "Existe período de retorno?", a: "Sim, o retorno faz parte do acompanhamento e é agendado junto com o procedimento." },
    ],
  },
  {
    id: "preenchimento",
    group: "harmonizacao",
    groupLabel: "Harmonização orofacial",
    title: "Preenchimento",
    cardDesc: "Reposição de volume e sustentação facial, conforme avaliação clínica.",
    heroLead: "O que é, quando é indicada e como funciona a avaliação — antes de qualquer decisão sobre o tratamento.",
    whatIs:
      "O preenchimento facial é utilizado para repor volume e sustentação em regiões específicas da face, com ácido hialurônico. A indicação considera as proporções faciais e a saúde bucal, sempre avaliadas antes de qualquer procedimento.",
    whenIndicated: [
      "Perda de volume em regiões como lábios, sulcos ou terço inferior da face",
      "Busca por mais harmonia entre os terços do rosto",
      "Casos avaliados clinicamente, sem contraindicação identificada",
    ],
    note: "A indicação é sempre individual. Nem todo caso tem indicação para o procedimento, e isso é definido na avaliação presencial.",
    faq: [
      { q: "Quanto tempo dura o resultado?", a: "Varia conforme a região tratada e o organismo de cada paciente, explicado na avaliação." },
      { q: "Dói aplicar o preenchimento?", a: "É utilizada anestesia tópica ou local para maior conforto durante o procedimento." },
      { q: "Existe tempo de recuperação?", a: "Pequenos inchaços ou vermelhidão são possíveis nos primeiros dias, com orientações específicas passadas após a aplicação." },
    ],
  },
  {
    id: "ultrassom-microfocado",
    group: "harmonizacao",
    groupLabel: "Harmonização orofacial",
    title: "Ultrassom microfocado",
    cardDesc: "Estímulo de colágeno por ultrassom, sem procedimento cirúrgico.",
    heroLead: "O que é, quando é indicada e como funciona a avaliação — antes de qualquer decisão sobre o tratamento.",
    whatIs:
      "O ultrassom microfocado estimula a produção de colágeno em camadas mais profundas da pele, sem cortes ou procedimento cirúrgico. É indicado para flacidez leve a moderada, sempre após avaliação da pele e da saúde geral do paciente.",
    whenIndicated: [
      "Flacidez leve a moderada em regiões como face e papada",
      "Busca por estímulo de colágeno sem procedimento cirúrgico",
      "Casos avaliados clinicamente, sem contraindicação identificada",
    ],
    note: "A indicação é sempre individual. Nem todo caso tem indicação para o procedimento, e isso é definido na avaliação presencial.",
    faq: [
      { q: "Quantas sessões são necessárias?", a: "Depende do grau de flacidez avaliado; muitas vezes uma sessão já é indicada, com reavaliação posterior." },
      { q: "Quando o resultado aparece?", a: "O colágeno é estimulado gradualmente, com resultado progressivo nas semanas seguintes." },
      { q: "Preciso de anestesia?", a: "Em geral não, mas o desconforto e a necessidade de conforto adicional são avaliados caso a caso." },
    ],
  },
];

function whatsappLink(message) {
  return `https://wa.me/${CLINIC.whatsapp}?text=${encodeURIComponent(message)}`;
}

function scheduleMessage(treatmentTitle) {
  return treatmentTitle
    ? `Olá! Gostaria de agendar uma avaliação para ${treatmentTitle} com a Dra. Renata Murao.`
    : `Olá! Gostaria de agendar uma avaliação com a Dra. Renata Murao.`;
}
