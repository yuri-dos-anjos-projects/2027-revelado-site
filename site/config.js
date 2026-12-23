window.REVELADO = {
  parametroCondicao: "c",
  condicaoPadrao: "publico",
  precos: {
    leitura: 297,            
    consultaPosterior: 300   
  },
  condicoes: {
    publico: {
      id: "publico",
      rotulo: "público",                 
      precoComConsulta: 597,             
      selo: "",                          
      faixaPlanos: "A leitura é a mesma nos dois. No segundo, você ainda tem uma hora comigo.",
      notaPreco: "São {diferenca} a mais que a leitura.",
      fechoFaq8: "A leitura com consulta custa {consulta}.",
      ateAVirada: {
        mesmoPrecoDe: "grupo",
        notaPreco: "Até 24/12, às 23h59. Depois, {foraDoGrupo}.",
        fechoFaq8: "A leitura com consulta custa {consulta} até 24/12, às 23h59. Depois, {foraDoGrupo}."
      }
    },
    grupo: {
      id: "grupo",
      rotulo: "grupo",
      precoComConsulta: 497,
      selo: "Condição do grupo",
      faixaPlanos: "Condição do grupo: leitura com consulta por {consulta}.",
      notaPreco: "Condição do grupo. Fora dele, {foraDoGrupo}.",
      fechoFaq8: "Aqui no grupo, a leitura com consulta custa {consulta} até 31/12.",
      ateAVirada: { notaPreco: "No grupo, vale até 31/12. Fora dele, {foraDoGrupo} a partir de 25/12." }
    }
  },
  prazos: {
    pedidosTexto: "31/12/2026, às 23h59, horário de Brasília",
    encerramento: "2027-01-01T00:00:00-03:00",
    viradaConsulta: "2026-12-25T00:00:00-03:00"
  },
  whatsapp: {
    numero: "5562999623961",      
    mensagemAtendimento: ""
  },
  links: {
    termos: "/2027-revelado/termos.html",                  
    privacidade: "/2027-revelado/termos.html#privacidade"
  },
  entrega: { nome: "As 12 Cartas do Destino" },
  empresa: { texto: "" },
  pedido: {
    prefixoCodigo: "REV-",
    checkoutUrl: {
      leitura: "",                                   
      consulta: { grupo: "", publico: "" }
    },
    mensagens: {
      leitura: "Olá! Quero o 2027 Revelado, leitura completa por {leitura}.\n\nVi o prazo de até {prazo}, contados a partir de 1º de janeiro de 2027, e vou conferir meus dados de nascimento antes de enviar. Quero seguir com o pedido.",
      consulta: {
        grupo: "Olá! Quero o 2027 Revelado com a consulta O Melhor Ano da Minha Vida, de uma hora, por {consulta} no total, na condição do grupo.\n\nPodem conferir minha condição e a agenda antes de me enviar o link de pagamento?",
        publico: "Olá! Quero o 2027 Revelado com a consulta O Melhor Ano da Minha Vida, de uma hora, por {consulta} no total.\n\nPodem conferir a agenda antes de me enviar o link de pagamento?"
      }
    },
    nomes: {
      leitura: "2027 Revelado",
      consulta: "2027 Revelado + O Melhor Ano da Minha Vida"
    }
  },
  consulta: {
    agendaConferida: true,
    esgotada: false,
    vagas: 20,               
    textoVagas: "{n} vagas com consulta nesta abertura.",
    vagasLeitura: 100,       
    textoVagasLeitura: "{n} leituras nesta abertura."
  },
  pixel: {
    id: "549360853227105"
  },
  utm: {
    chaves: ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"],
    naMensagem: true,
    noLinkDoWhatsApp: false     
  },
  decisoes: {
    O1: { status: "fechada", escolha: "alternativa",
          resumo: "20 vagas com consulta e 100 leituras (Gustavo, 15/12)." },
    O2: { status: "fechada", escolha: "recomendada",
          resumo: "15 dias corridos a partir de 1º de janeiro de 2027, por ordem de compra (Gustavo, 15/12).",
          textos: {
            prazoEntrega: { recomendada: "15 dias corridos", alternativa: "15 dias úteis" }
          } },
    O3: { status: "fechada", escolha: "alternativa",
          resumo: "Refazer por dado errado do cliente custa 50% do valor pago; antes de começar, corrige sem custo (Gustavo, 15/12)." },
    O4: { status: "fechada", escolha: "alternativa",
          resumo: "Garantia até 01/12/2027 (Gustavo, 15/12).",
          textos: {
            garantiaDataExtenso: { recomendada: "25 de dezembro de 2027, às 23h59 de Brasília",
                                   alternativa: "1º de dezembro de 2027, às 23h59 de Brasília" },
            garantiaDataCurta:   { recomendada: "25/12/2027, às 23h59 de Brasília",
                                   alternativa: "01/12/2027, às 23h59 de Brasília" }
          } },
    O5: { status: "fechada", escolha: "alternativa",
          resumo: "A garantia devolve só os R$297 da leitura (Gustavo, 15/12).",
          textos: {
            garantiaDevolucao: {
              recomendada: "Chame a gente no WhatsApp da compra, com a leitura em mãos, e indique os meses ou as áreas que não corresponderam. A gente devolve integralmente o valor pago pelo seu plano, inclusive pela consulta, se você a tiver comprado e já realizado. Isso também inclui a consulta de R$300 comprada depois e vinculada a esta leitura.",
              alternativa: "Chame a gente no WhatsApp da compra, com a leitura em mãos, e indique os meses ou as áreas que não corresponderam. A gente devolve os R$297 da leitura. A consulta já realizada não entra nessa garantia, mesmo quando comprada junto."
            }
          } },
    O6: { status: "fechada", escolha: "recomendada",
          resumo: "R$497 para todo mundo até 24/12, às 23h59; depois, R$597 fora do grupo e R$497 no grupo até 31/12 (Gustavo, 23/12)." },
    E1: { status: "pendente", escolha: "recomendada",
          resumo: "Presente: atender pelo WhatsApp (alternativa: só uso próprio nesta abertura).",
          textos: {
            faqPresente: {
              recomendada: "Pode, falando com a equipe pelo WhatsApp antes de pagar. A leitura precisa dos dados de nascimento de quem vai receber e da autorização dessa pessoa, porque o material fica na conta dela.",
              alternativa: "Nesta abertura, a compra pela página é para uso próprio. Para presentear alguém, fale com a equipe antes de pagar e consulte a possibilidade."
            }
          } }
  }
};
