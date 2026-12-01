ï»¿import { defaultConfig } from "./config.js";
const start = "https://linnoff88-dev.github.io/arckhe-astra3d/
export function demoConfig(template) {
  const c = defaultConfig(template);
  c.contactLabel = "Criar um site como este";
  c.contactUrl = start + template;
  if (template === "portfolio") {
    c.name = "Lia Costa êÂ· Design";
    c.title = "Boas ideias merecem\num novo olhar.";
    c.description =
      "Identidades visuais e experiêÂªncias digitais construêÂ­das com atenêÂ§êÂ£o êÂ s pessoas. Um portfêÂ³lio conceitual para explorar o modelo êârbita.";
    c.about =
      "Lia Costa êÂ© uma personagem fictêÂ­cia criada para esta demonstraêÂ§êÂ£o. Seu portfêÂ³lio reêÂºne trêÂªs estudos conceituais sobre identidade, experiêÂªncia e estratêÂ©gia.\n\nExplore os trabalhos, abra os detalhes e role para ver o portal mudar de perspectiva. VocêÂª pode criar seu prêÂ³prio site a partir desse modelo.";
    c.items = [
      {
        id: "item-1",
        title: "Casa do encontro",
        category: "Identidade visual",
        description:
          "Um espaêÂ§o cultural imaginêÂ¡rio que aproxima histêÂ³rias e pessoas.",
        url: "",
        body: "Projeto conceitual de demonstraêÂ§êÂ£o.\n\nO desafio\nCriar uma identidade para uma casa cultural que recebe exposiêÂ§êÂµes, rodas de conversa e oficinas. A proposta parte de um sêÂ­mbolo de portas abertas.\n\nO processo\nA combinaêÂ§êÂ£o de formas circulares e tipografia legêÂ­vel ajuda a organizar uma programaêÂ§êÂ£o diversa. Uma paleta natural aproxima cartazes, sinalizaêÂ§êÂ£o e telas.\n\nA entrega proposta\nSistema visual, cartaz de programaêÂ§êÂ£o e direêÂ§êÂ£o para um site. NêÂ£o êÂ© um trabalho contratado nem um resultado comercial real.",
      },
      {
        id: "item-2",
        title: "Caminhos prêÂ³ximos",
        category: "ExperiêÂªncia digital",
        description: "Uma forma simples de descobrir iniciativas do bairro.",
        url: "",
        body: "Estudo conceitual de demonstraêÂ§êÂ£o.\n\nO desafio\nComo tornar mais fêÂ¡cil encontrar uma oficina, feira ou atividade perto de casa?\n\nO processo\nO estudo organiza atividades por interesse, local e horêÂ¡rio. As informaêÂ§êÂµes essenciais aparecem antes dos detalhes para ajudar na decisêÂ£o.\n\nA proposta\nUma experiêÂªncia acessêÂ­vel de descoberta de eventos. Este texto ilustra como apresentar contexto, processo e entrega no portfêÂ³lio.",
      },
      {
        id: "item-3",
        title: "Raiz e horizonte",
        category: "DireêÂ§êÂ£o de arte",
        description: "MemêÂ³ria e movimento em uma coleêÂ§êÂ£o editorial fictêÂ­cia.",
        url: "",
        body: "Estudo conceitual de demonstraêÂ§êÂ£o.\n\nA ideia\nUma coleêÂ§êÂ£o de publicaêÂ§êÂµes sobre lugares que estêÂ£o mudando. A direêÂ§êÂ£o de arte conecta registros de memêÂ³ria com formas que sugerem continuidade.\n\nAs escolhas\nMargens generosas, têÂ­tulos claros e uma estrutura que oferece espaêÂ§o êÂ s histêÂ³rias. O projeto pode se desdobrar em impressos, exposiêÂ§êÂ£o e arquivo digital.\n\nTodos os projetos desta demonstraêÂ§êÂ£o sêÂ£o fictêÂ­cios.",
      },
    ];
  } else if (template === "agency") {
    c.name = "EstêÂºdio Forma";
    c.title = "Uma ideia encontra\nsua melhor forma.";
    c.description =
      "EstratêÂ©gia, identidade e presenêÂ§a digital. ConheêÂ§a uma demonstraêÂ§êÂ£o de como um estêÂºdio pode apresentar seu trabalho com movimento.";
    c.about =
      "O EstêÂºdio Forma êÂ© uma marca fictêÂ­cia criada para demonstrar este modelo. A proposta combina pensamento estratêÂ©gico, direêÂ§êÂ£o de arte e desenvolvimento de experiêÂªncias digitais.\n\nOs cases abaixo mostram como apresentar o desafio, o processo e a entrega. NêÂ£o representam clientes reais ou resultados comerciais.";
    c.items = c.items.map((item, i) => ({
      ...item,
      title: [
        "Semente êÂ· identidade",
        "VêÂ©rtice êÂ· experiêÂªncia",
        "Trama êÂ· direêÂ§êÂ£o de arte",
      ][i],
      description: [
        "Um sistema visual para uma iniciativa de educaêÂ§êÂ£o imaginêÂ¡ria.",
        "Uma presenêÂ§a digital para um espaêÂ§o criativo fictêÂ­cio.",
        "Um estudo de linguagem visual inspirado em conexêÂµes.",
      ][i],
      body: [
        "Case conceitual.\n\nDesafio\nApresentar uma iniciativa educacional com linguagem clara e acolhedora.\n\nProcesso\nOrganizar a mensagem, desenhar uma identidade e explorar aplicaêÂ§êÂµes para materiais e ambiente digital.\n\nEntrega proposta\nSistema de identidade, apresentaêÂ§êÂ£o institucional e direêÂ§êÂ£o visual para uma pêÂ¡gina de inscriêÂ§êÂ£o. NêÂ£o houve cliente ou venda real neste exemplo.",
        "Case conceitual.\n\nDesafio\nReunir programaêÂ§êÂ£o, apresentaêÂ§êÂ£o do espaêÂ§o e contato em uma experiêÂªncia fêÂ¡cil de explorar.\n\nProcesso\nDefinir uma ordem de leitura, testar navegaêÂ§êÂ£o e criar uma direêÂ§êÂ£o de interface.\n\nEntrega proposta\nUm site responsivo com informaêÂ§êÂµes essenciais e espaêÂ§o para mostrar projetos.",
        "Case conceitual.\n\nDesafio\nCriar uma linguagem que represente a colaboraêÂ§êÂ£o entre diferentes especialidades.\n\nProcesso\nEstudar curvas, encontros e intervalos entre elementos. A escultura do inêÂ­cio da pêÂ¡gina êÂ© um exemplo dessa exploraêÂ§êÂ£o.\n\nEntrega proposta\nDireêÂ§êÂ£o de arte para imagens de campanha e uma apresentaêÂ§êÂ£o digital. Este êÂ© um exercêÂ­cio de demonstraêÂ§êÂ£o.",
      ][i],
    }));
  } else {
    c.name = "Caderno aberto";
    c.title = "Uma pausa para\nabrir novas ideias.";
    c.description =
      "Ensaios breves sobre criatividade, tecnologia e processo. Leia, busque por uma palavra ou explore as categorias desta publicaêÂ§êÂ£o de demonstraêÂ§êÂ£o.";
    c.about =
      "Caderno aberto êÂ© uma publicaêÂ§êÂ£o fictêÂ­cia criada para vocêÂª experimentar este modelo. Os trêÂªs textos sêÂ£o exemplos originais e podem ser lidos na êÂ­ntegra.\n\nExperimente buscar ê¢â¬Åferramentasê¢â¬Â e selecionar uma categoria. Depois, personalize o modelo com seus prêÂ³prios artigos.";
  }
  return c;
}
