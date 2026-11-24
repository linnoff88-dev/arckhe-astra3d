import { defaultConfig } from "./config.js";
const start = "https://linnoff88-dev.github.io/
export function demoConfig(template) {
  const c = defaultConfig(template);
  c.contactLabel = "Criar um site como este";
  c.contactUrl = start + template;
  if (template === "portfolio") {
    c.name = "Lia Costa Â· Design";
    c.title = "Boas ideias merecem\num novo olhar.";
    c.description =
      "Identidades visuais e experiÃªncias digitais construÃ­das com atenÃ§Ã£o Ã s pessoas. Um portfÃ³lio conceitual para explorar o modelo Ã“rbita.";
    c.about =
      "Lia Costa Ã© uma personagem fictÃ­cia criada para esta demonstraÃ§Ã£o. Seu portfÃ³lio reÃºne trÃªs estudos conceituais sobre identidade, experiÃªncia e estratÃ©gia.\n\nExplore os trabalhos, abra os detalhes e role para ver o portal mudar de perspectiva. VocÃª pode criar seu prÃ³prio site a partir desse modelo.";
    c.items = [
      {
        id: "item-1",
        title: "Casa do encontro",
        category: "Identidade visual",
        description:
          "Um espaÃ§o cultural imaginÃ¡rio que aproxima histÃ³rias e pessoas.",
        url: "",
        body: "Projeto conceitual de demonstraÃ§Ã£o.\n\nO desafio\nCriar uma identidade para uma casa cultural que recebe exposiÃ§Ãµes, rodas de conversa e oficinas. A proposta parte de um sÃ­mbolo de portas abertas.\n\nO processo\nA combinaÃ§Ã£o de formas circulares e tipografia legÃ­vel ajuda a organizar uma programaÃ§Ã£o diversa. Uma paleta natural aproxima cartazes, sinalizaÃ§Ã£o e telas.\n\nA entrega proposta\nSistema visual, cartaz de programaÃ§Ã£o e direÃ§Ã£o para um site. NÃ£o Ã© um trabalho contratado nem um resultado comercial real.",
      },
      {
        id: "item-2",
        title: "Caminhos prÃ³ximos",
        category: "ExperiÃªncia digital",
        description: "Uma forma simples de descobrir iniciativas do bairro.",
        url: "",
        body: "Estudo conceitual de demonstraÃ§Ã£o.\n\nO desafio\nComo tornar mais fÃ¡cil encontrar uma oficina, feira ou atividade perto de casa?\n\nO processo\nO estudo organiza atividades por interesse, local e horÃ¡rio. As informaÃ§Ãµes essenciais aparecem antes dos detalhes para ajudar na decisÃ£o.\n\nA proposta\nUma experiÃªncia acessÃ­vel de descoberta de eventos. Este texto ilustra como apresentar contexto, processo e entrega no portfÃ³lio.",
      },
      {
        id: "item-3",
        title: "Raiz e horizonte",
        category: "DireÃ§Ã£o de arte",
        description: "MemÃ³ria e movimento em uma coleÃ§Ã£o editorial fictÃ­cia.",
        url: "",
        body: "Estudo conceitual de demonstraÃ§Ã£o.\n\nA ideia\nUma coleÃ§Ã£o de publicaÃ§Ãµes sobre lugares que estÃ£o mudando. A direÃ§Ã£o de arte conecta registros de memÃ³ria com formas que sugerem continuidade.\n\nAs escolhas\nMargens generosas, tÃ­tulos claros e uma estrutura que oferece espaÃ§o Ã s histÃ³rias. O projeto pode se desdobrar em impressos, exposiÃ§Ã£o e arquivo digital.\n\nTodos os projetos desta demonstraÃ§Ã£o sÃ£o fictÃ­cios.",
      },
    ];
  } else if (template === "agency") {
    c.name = "EstÃºdio Forma";
    c.title = "Uma ideia encontra\nsua melhor forma.";
    c.description =
      "EstratÃ©gia, identidade e presenÃ§a digital. ConheÃ§a uma demonstraÃ§Ã£o de como um estÃºdio pode apresentar seu trabalho com movimento.";
    c.about =
      "O EstÃºdio Forma Ã© uma marca fictÃ­cia criada para demonstrar este modelo. A proposta combina pensamento estratÃ©gico, direÃ§Ã£o de arte e desenvolvimento de experiÃªncias digitais.\n\nOs cases abaixo mostram como apresentar o desafio, o processo e a entrega. NÃ£o representam clientes reais ou resultados comerciais.";
    c.items = c.items.map((item, i) => ({
      ...item,
      title: [
        "Semente Â· identidade",
        "VÃ©rtice Â· experiÃªncia",
        "Trama Â· direÃ§Ã£o de arte",
      ][i],
      description: [
        "Um sistema visual para uma iniciativa de educaÃ§Ã£o imaginÃ¡ria.",
        "Uma presenÃ§a digital para um espaÃ§o criativo fictÃ­cio.",
        "Um estudo de linguagem visual inspirado em conexÃµes.",
      ][i],
      body: [
        "Case conceitual.\n\nDesafio\nApresentar uma iniciativa educacional com linguagem clara e acolhedora.\n\nProcesso\nOrganizar a mensagem, desenhar uma identidade e explorar aplicaÃ§Ãµes para materiais e ambiente digital.\n\nEntrega proposta\nSistema de identidade, apresentaÃ§Ã£o institucional e direÃ§Ã£o visual para uma pÃ¡gina de inscriÃ§Ã£o. NÃ£o houve cliente ou venda real neste exemplo.",
        "Case conceitual.\n\nDesafio\nReunir programaÃ§Ã£o, apresentaÃ§Ã£o do espaÃ§o e contato em uma experiÃªncia fÃ¡cil de explorar.\n\nProcesso\nDefinir uma ordem de leitura, testar navegaÃ§Ã£o e criar uma direÃ§Ã£o de interface.\n\nEntrega proposta\nUm site responsivo com informaÃ§Ãµes essenciais e espaÃ§o para mostrar projetos.",
        "Case conceitual.\n\nDesafio\nCriar uma linguagem que represente a colaboraÃ§Ã£o entre diferentes especialidades.\n\nProcesso\nEstudar curvas, encontros e intervalos entre elementos. A escultura do inÃ­cio da pÃ¡gina Ã© um exemplo dessa exploraÃ§Ã£o.\n\nEntrega proposta\nDireÃ§Ã£o de arte para imagens de campanha e uma apresentaÃ§Ã£o digital. Este Ã© um exercÃ­cio de demonstraÃ§Ã£o.",
      ][i],
    }));
  } else {
    c.name = "Caderno aberto";
    c.title = "Uma pausa para\nabrir novas ideias.";
    c.description =
      "Ensaios breves sobre criatividade, tecnologia e processo. Leia, busque por uma palavra ou explore as categorias desta publicaÃ§Ã£o de demonstraÃ§Ã£o.";
    c.about =
      "Caderno aberto Ã© uma publicaÃ§Ã£o fictÃ­cia criada para vocÃª experimentar este modelo. Os trÃªs textos sÃ£o exemplos originais e podem ser lidos na Ã­ntegra.\n\nExperimente buscar â€œferramentasâ€ e selecionar uma categoria. Depois, personalize o modelo com seus prÃ³prios artigos.";
  }
  return c;
}
