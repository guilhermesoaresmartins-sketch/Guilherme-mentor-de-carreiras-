/* ---------- Base de conhecimento por área ---------- */
const AREAS = {
  programacao: {
    nome: "Programação",
    cargos: ["desenvolvedor júnior", "estágio em desenvolvimento", "suporte técnico com foco em código"],
    fundamentos: {
      iniciante: ["lógica de programação", "HTML e CSS", "JavaScript básico", "Git e GitHub"],
      intermediario: ["JavaScript moderno (async, módulos)", "consumo de APIs", "banco de dados e SQL", "testes básicos"],
      avancado: ["arquitetura de aplicações", "segurança e autenticação", "deploy e CI", "revisão de código e documentação"]
    },
    portfolio: ["um app que resolva um problema real de alguém que você conhece", "uma API com banco de dados e documentação", "um clone simplificado de um produto que você usa"],
    onde: "GitHub, LinkedIn, Gupy, Vagas.com e comunidades de programação no Discord"
  },
  design: {
    nome: "Design",
    cargos: ["designer júnior", "estágio em design", "designer de social media"],
    fundamentos: {
      iniciante: ["princípios visuais (hierarquia, contraste, alinhamento)", "tipografia e cor", "Figma", "referências e análise de projetos"],
      intermediario: ["design de interfaces", "sistemas de design", "pesquisa com usuários", "prototipação"],
      avancado: ["estratégia de produto", "métricas de design", "liderança de projeto", "apresentação para clientes"]
    },
    portfolio: ["o redesign de um app ou site que você acha ruim, com o raciocínio documentado", "uma identidade visual completa para um negócio local", "um estudo de caso com problema, processo e resultado"],
    onde: "Behance, Dribbble, LinkedIn e grupos de design no Instagram"
  },
  marketing: {
    nome: "Marketing digital",
    cargos: ["assistente de marketing", "analista de conteúdo", "social media"],
    fundamentos: {
      iniciante: ["como funciona cada rede social", "copywriting básico", "Canva ou editor de vídeo simples", "noções de funil de vendas"],
      intermediario: ["tráfego pago (Meta Ads, Google Ads)", "SEO", "e-mail marketing", "leitura de métricas"],
      avancado: ["planejamento de campanhas", "automação", "análise de resultados por canal", "gestão de equipe ou agências"]
    },
    portfolio: ["a gestão do perfil de um negócio pequeno, com antes e depois", "uma campanha de teste com R$ 30 de orçamento e relatório dos números", "um blog ou newsletter sobre um nicho"],
    onde: "LinkedIn, grupos de marketing, indicação de pequenos negócios e agências locais"
  },
  dados: {
    nome: "Dados",
    cargos: ["analista de dados júnior", "estágio em BI", "analista de operações"],
    fundamentos: {
      iniciante: ["Excel ou Google Sheets avançado", "estatística básica", "SQL", "visualização de dados"],
      intermediario: ["Python com pandas", "Power BI ou Looker Studio", "modelagem de dados", "storytelling com dados"],
      avancado: ["engenharia de dados", "machine learning aplicado", "experimentos e testes A/B", "governança de dados"]
    },
    portfolio: ["uma análise de dados públicos (IBGE, dados.gov.br) com um painel publicado", "um projeto que responda a uma pergunta de negócio com dados reais", "um relatório automatizado em Python"],
    onde: "LinkedIn, Kaggle, GitHub e comunidades de dados"
  },
  administrativo: {
    nome: "Administração e escritório",
    cargos: ["auxiliar administrativo", "assistente financeiro", "assistente de RH"],
    fundamentos: {
      iniciante: ["Excel básico", "comunicação escrita profissional", "organização de rotina e documentos", "noções de finanças e rotinas de RH"],
      intermediario: ["Excel intermediário (tabela dinâmica, PROCV)", "sistemas de gestão (ERP)", "rotinas fiscais e contábeis básicas", "atendimento a clientes e fornecedores"],
      avancado: ["gestão de processos", "indicadores e planejamento", "liderança de equipes", "negociação com fornecedores"]
    },
    portfolio: ["uma planilha de controle financeiro completa como exemplo", "um processo documentado que você melhorou", "certificados de cursos curtos relevantes"],
    onde: "Catho, Indeed, Gupy, SINE e indicação de conhecidos"
  },
  vendas: {
    nome: "Vendas e atendimento",
    cargos: ["vendedor", "SDR (pré-vendas)", "atendente de suporte ao cliente"],
    fundamentos: {
      iniciante: ["escuta ativa e comunicação", "conhecimento do produto", "rotina de prospecção", "lidar com objeções"],
      intermediario: ["CRM", "técnicas de negociação", "venda consultiva", "metas e acompanhamento"],
      avancado: ["gestão de carteira", "previsão de vendas", "liderança comercial", "estratégia de contas"]
    },
    portfolio: ["resultados numéricos de vendas anteriores (mesmo informais)", "um roteiro de abordagem que você testou e o que aprendeu", "depoimentos de clientes ou antigos chefes"],
    onde: "LinkedIn, Indeed, grupos de vendas e empresas que contratam SDR com treinamento"
  }
};

const NIVEIS = { iniciante: "começando do zero", intermediario: "com a base feita", avancado: "com experiência" };
const OBJETIVOS = { emprego: "conseguir emprego ou estágio", freela: "trabalhar por conta própria", crescer: "crescer na área" };

/* ---------- Estado e armazenamento ---------- */
const CHAVE = "mentor-carreiras-v1";
let estado = carregar() || { perfil: null, feitos: [], historico: [] };

function carregar() {
  try { return JSON.parse(localStorage.getItem(CHAVE)); } catch { return null; }
}
function salvar() {
  try { localStorage.setItem(CHAVE, JSON.stringify(estado)); } catch { /* armazenamento indisponível */ }
}

/* ---------- Plano de 90 dias ---------- */
function gerarPlano(p) {
  const a = AREAS[p.area];
  const f = a.fundamentos[p.nivel];
  const ritmoLento = Number(p.horas) <= 3;
  const meta = p.objetivo === "freela"
    ? ["Definir um serviço e um preço inicial", "Mostrar seu trabalho a 5 pessoas e pedir feedback", "Fazer a primeira proposta para um cliente real"]
    : p.objetivo === "crescer"
    ? ["Listar suas entregas com números (resultado, prazo, impacto)", "Conversar com 2 pessoas que estão onde você quer chegar", "Pedir feedback formal ao seu gestor ou a colegas"]
    : ["Atualizar currículo e LinkedIn", "Enviar 5 candidaturas por semana, personalizando cada uma", "Conversar com 3 profissionais da área"];

  return [
    { id: "m1", titulo: ritmoLento ? "Mês 1 (ritmo leve, pode levar 2 meses)" : "Mês 1: base", itens: [
      "Reservar horários fixos na semana para estudar", `Estudar: ${f[0]}`, `Estudar: ${f[1]}`] },
    { id: "m2", titulo: "Mês 2: prática", itens: [
      `Estudar: ${f[2]}`, `Começar o projeto: ${a.portfolio[0]}`, `Estudar: ${f[3]}`] },
    { id: "m3", titulo: "Mês 3: mercado", itens: [
      "Publicar o projeto e escrever como ele foi feito", ...meta] }
  ].map(b => ({ ...b, itens: b.itens.map((t, i) => ({ id: `${b.id}-${i}`, texto: t })) }));
}

function renderPlano() {
  const p = estado.perfil;
  const plano = gerarPlano(p);
  const todos = plano.flatMap(b => b.itens);
  const feitos = todos.filter(i => estado.feitos.includes(i.id)).length;
  const pct = Math.round((feitos / todos.length) * 100);

  document.getElementById("resumo-perfil").textContent =
    `${AREAS[p.area].nome}, ${NIVEIS[p.nivel]}, ${p.horas}h por semana, para ${OBJETIVOS[p.objetivo]}.`;
  document.getElementById("barra-preenchida").style.width = pct + "%";
  document.querySelector(".barra").setAttribute("aria-valuenow", pct);
  document.getElementById("texto-progresso").textContent = `${feitos} de ${todos.length} etapas concluídas`;

  const lista = document.getElementById("lista-plano");
  lista.replaceChildren();
  plano.forEach(b => {
    const bloco = el("div", "bloco");
    bloco.append(el("h3", "", b.titulo));
    b.itens.forEach(i => {
      const marcado = estado.feitos.includes(i.id);
      const rotulo = el("label", "item" + (marcado ? " feito" : ""));
      const cx = document.createElement("input");
      cx.type = "checkbox"; cx.checked = marcado;
      cx.addEventListener("change", () => {
        estado.feitos = cx.checked ? [...estado.feitos, i.id] : estado.feitos.filter(x => x !== i.id);
        salvar(); renderPlano();
      });
      rotulo.append(cx, el("span", "", i.texto));
      bloco.append(rotulo);
    });
    lista.append(bloco);
  });
}

/* ---------- Motor de respostas (simula uma API) ---------- */
const norm = s => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");

function progresso() {
  const total = gerarPlano(estado.perfil).flatMap(b => b.itens);
  return { feitos: total.filter(i => estado.feitos.includes(i.id)).length, total: total.length };
}

const INTENCOES = [
  { re: /\b(oi|ola|bom dia|boa tarde|boa noite|e ai)\b/, resp: (p) =>
    `Oi, ${p.nome}. Já li seu perfil: ${AREAS[p.area].nome}, ${NIVEIS[p.nivel]}.\n\nPode perguntar o que quiser, ou usar um dos atalhos abaixo.` },

  { re: /(roteiro|plano|por onde|comecar|como comeco|o que estudar|proximo passo)/, resp: (p) => {
    const a = AREAS[p.area], f = a.fundamentos[p.nivel], pr = progresso();
    return `Para o seu momento, a ordem que mais faz sentido é:\n\n- ${f.join("\n- ")}\n\nVocê tem ${pr.feitos} de ${pr.total} etapas do plano concluídas. Não tente fazer tudo ao mesmo tempo: termine um item antes de abrir o próximo. Com ${p.horas}h por semana, o que decide o resultado é a constância, não a quantidade de cursos.`;
  }},

  { re: /(curriculo|\bcv\b)/, resp: (p) =>
    `Um currículo bom é curto e específico.\n\n- Uma página só, sem foto e sem dados que não ajudam (RG, CPF).\n- Resumo de duas linhas dizendo o que você faz e o que busca.\n- Cada experiência ou projeto com um resultado concreto. "Fiz o controle de estoque e reduzi as perdas em 15%" vale mais que "responsável pelo estoque".\n- ${p.nivel === "iniciante" ? "Sem experiência formal, coloque seus projetos no lugar de destaque, com link." : "Ajuste as palavras-chave de cada vaga: muitos filtros automáticos leem isso."}\n\nSe quiser, me mande o texto de uma das suas experiências e eu ajudo a reescrever.` },

  { re: /(entrevista|processo seletivo)/, resp: () =>
    `Entrevista é treino, e dá para se preparar em uma noite.\n\n- Tenha pronta uma resposta de um minuto para "fale sobre você": quem é, o que fez, por que está ali.\n- Separe 3 histórias reais (um problema que resolveu, um erro que cometeu, algo que aprendeu rápido). Elas respondem a 80% das perguntas.\n- Pesquise a empresa por 15 minutos e leve 2 perguntas sobre o dia a dia da vaga.\n- Quando não souber algo, diga "não sei, mas faria assim". Fingir é pior.\n\nQuer simular? Me diga a vaga e eu faço as perguntas.` },

  { re: /(portfolio|projeto)/, resp: (p) =>
    `Portfólio não é quantidade, é prova de que você consegue entregar. Três ideias para ${AREAS[p.area].nome}:\n\n- ${AREAS[p.area].portfolio.join("\n- ")}\n\nEscolha uma e termine. Um projeto pequeno e completo, com explicação do que foi feito e por quê, impressiona mais que cinco pela metade.` },

  { re: /linkedin/, resp: (p) =>
    `Para o LinkedIn funcionar:\n\n- Título que diga o que você faz, não só "estudante". Ex.: "${AREAS[p.area].cargos[0]} em formação | projetos em ${AREAS[p.area].nome.toLowerCase()}".\n- Foto simples e bem iluminada, o celular resolve.\n- Seção Sobre com 4 ou 5 linhas, em primeira pessoa.\n- Seus projetos na seção Destaques.\n- Comente em posts da área com algo útil. Aparecer é metade do trabalho.\n\nOnde procurar vagas e contatos: ${AREAS[p.area].onde}.` },

  { re: /(salario|quanto ganha|quanto pagam|remuneracao)/, resp: (p) =>
    `Eu prefiro não te passar um número solto, porque a faixa varia muito por cidade, empresa, e se é CLT ou PJ, e um número errado atrapalha na negociação.\n\nPara descobrir o valor real:\n\n- Veja vagas de "${AREAS[p.area].cargos[0]}" que informam faixa (Glassdoor, Vagas.com, LinkedIn).\n- Pergunte a 2 ou 3 pessoas da área, de forma direta.\n- Na entrevista, só fale de valor depois de entender o escopo, e responda com uma faixa, não com um número fixo.` },

  { re: /(freela|freelancer|cliente|conta propria|autonomo)/, resp: (p) =>
    `Para conseguir os primeiros clientes sem dinheiro:\n\n- Escolha um serviço específico, não "faço de tudo". Ex.: ${p.area === "programacao" ? "site de uma página para pequeno comércio" : "um pacote simples e bem definido"}.\n- Os primeiros vêm de gente próxima e de negócios da sua cidade. Mostre algo pronto, não um discurso.\n- Cobre algo, mesmo que baixo. Trabalho de graça atrai cliente que não valoriza.\n- Combine por escrito o que está incluído e o prazo.\n\nTende a levar de 1 a 3 meses para o primeiro pagamento, e isso se você abordar gente toda semana.` },

  { re: /(estagio|primeiro emprego|sem experiencia|nunca trabalhei)/, resp: (p) =>
    `Sem experiência, o que você tem para mostrar é capacidade de aprender e projetos.\n\n- Candidate-se a vagas de ${AREAS[p.area].cargos.join(", ")}.\n- Troque "experiência" por "prova": projeto publicado, curso concluído, trabalho voluntário.\n- Procure empresas pequenas e locais. Elas aceitam mais gente em início de carreira e respondem mais.\n- Mande mensagem direta para quem trabalha na área e pergunte como entrou. Muita vaga nasce dessas conversas.` },

  { re: /(trocar|transicao|mudar de area|mudanca de carreira)/, resp: (p) =>
    `Mudar de área é possível, mas não é rápido. O caminho mais curto é usar o que você já sabe como ponte: o que você fazia antes quase sempre tem ligação com a nova área.\n\n- Mapeie quais habilidades suas já servem.\n- Estude o que falta, na ordem do plano ao lado.\n- Faça um projeto que una as duas áreas. Isso diferencia você de quem vem do zero.\n- Conte sua história de mudança de forma positiva e direta na entrevista.\n\nO que você faz hoje? Com isso eu ajudo a achar a ponte.` },

  { re: /(desanim|ansios|medo|travad|nao consigo|perdido|cansad|nao sei se)/, resp: () =>
    `Sentir isso é normal nessa fase, e geralmente acontece quando a lista do que fazer parece grande demais.\n\nVamos reduzir: escolha uma única etapa do plano ao lado, a menor possível, e faça só ela hoje. Depois me conta como foi.\n\nO que está pesando mais agora: falta de tempo, dúvida se está no caminho certo, ou sensação de que todo mundo está na frente?` },

  { re: /(progresso|quanto ja fiz|como estou)/, resp: () => {
    const pr = progresso();
    return `Você concluiu ${pr.feitos} de ${pr.total} etapas. ${pr.feitos === 0 ? "Comece pela primeira do Mês 1, é a mais rápida." : pr.feitos === pr.total ? "Plano completo. Hora de revisar o objetivo e montar o próximo ciclo." : "Siga a ordem do plano e marque cada uma ao terminar."}`;
  }}
];

function responder(texto) {
  const t = norm(texto);
  const achada = INTENCOES.find(i => i.re.test(t));
  if (achada) return achada.resp(estado.perfil);
  return `Não entendi bem o que você quer saber, ${estado.perfil.nome}. Posso ajudar com plano de estudos, currículo, entrevista, portfólio, LinkedIn, salário, trabalho por conta própria ou primeiro emprego.\n\nSe preferir, descreva sua situação em uma ou duas frases e eu direciono.`;
}

/* Imita a forma de resposta de uma API de chat. Para usar uma API real,
   troque o corpo desta função por um fetch para o seu servidor. */
function chamarApi(mensagens) {
  const ultima = mensagens[mensagens.length - 1].content;
  return new Promise(resolve => {
    setTimeout(() => resolve({ content: [{ type: "text", text: responder(ultima) }] }), 500 + Math.random() * 700);
  });
}

/* ---------- Interface do chat ---------- */
function el(tag, classe = "", texto = "") {
  const n = document.createElement(tag);
  if (classe) n.className = classe;
  if (texto) n.textContent = texto;
  return n;
}

function mostrar(autor, texto, extra = "") {
  const caixa = el("div", `msg ${autor} ${extra}`.trim());
  let lista = null;
  texto.split("\n").forEach(linha => {
    if (linha.startsWith("- ")) {
      if (!lista) { lista = el("ul"); caixa.append(lista); }
      lista.append(el("li", "", linha.slice(2)));
    } else if (linha.trim()) {
      lista = null;
      caixa.append(el("p", "", linha));
    }
  });
  const area = document.getElementById("mensagens");
  area.append(caixa);
  area.scrollTop = area.scrollHeight;
  return caixa;
}

async function enviar(texto) {
  texto = texto.trim();
  if (!texto) return;
  const botao = document.querySelector("#form-chat button");
  mostrar("usuario", texto);
  estado.historico.push({ role: "user", content: texto });
  botao.disabled = true;
  const aviso = mostrar("mentor", "Pensando...", "digitando");
  const r = await chamarApi(estado.historico);
  aviso.remove();
  const resposta = r.content[0].text;
  mostrar("mentor", resposta);
  estado.historico.push({ role: "assistant", content: resposta });
  estado.historico = estado.historico.slice(-30);
  salvar();
  botao.disabled = false;
  document.getElementById("campo").focus();
}

const ATALHOS = ["Por onde começo?", "Como montar meu currículo?", "Dicas de entrevista", "Que projeto fazer?", "Como melhorar meu LinkedIn?", "Estou desanimado"];

function iniciarApp() {
  document.getElementById("boas-vindas").hidden = true;
  document.getElementById("app").hidden = false;
  document.getElementById("btn-reiniciar").hidden = false;

  const s = document.getElementById("sugestoes");
  s.replaceChildren();
  ATALHOS.forEach(t => {
    const b = el("button", "", t);
    b.type = "button";
    b.addEventListener("click", () => enviar(t));
    s.append(b);
  });

  renderPlano();
  const area = document.getElementById("mensagens");
  area.replaceChildren();
  if (estado.historico.length) {
    estado.historico.forEach(m => mostrar(m.role === "user" ? "usuario" : "mentor", m.content));
  } else {
    mostrar("mentor", `Olá, ${estado.perfil.nome}. Montei o plano de 90 dias ao lado com base no que você me contou.\n\nPode começar por onde preferir. Se não souber o que perguntar, use um dos atalhos.`);
  }
}

/* ---------- Eventos ---------- */
const seletorArea = document.querySelector("#form-perfil [name=area]");
Object.entries(AREAS).forEach(([k, v]) => {
  const o = document.createElement("option");
  o.value = k; o.textContent = v.nome;
  seletorArea.append(o);
});

document.getElementById("form-perfil").addEventListener("submit", e => {
  e.preventDefault();
  estado = { perfil: Object.fromEntries(new FormData(e.target)), feitos: [], historico: [] };
  salvar();
  iniciarApp();
});

document.getElementById("form-chat").addEventListener("submit", e => {
  e.preventDefault();
  const campo = document.getElementById("campo");
  const v = campo.value;
  campo.value = "";
  enviar(v);
});

document.getElementById("btn-reiniciar").addEventListener("click", () => {
  if (!confirm("Apagar seu perfil, plano e conversa deste navegador?")) return;
  try { localStorage.removeItem(CHAVE); } catch { /* ignorar */ }
  location.reload();
});

if (estado.perfil) iniciarApp();
