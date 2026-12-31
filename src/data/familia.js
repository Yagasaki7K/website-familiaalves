// Dados da Família Alves extraídos, sem acréscimos, de:
// - ~/workspace/projects/website-familiaalves/src/page/Arvore.jsx
// - ~/workspace/projects/website-familiaalves/src/App.jsx
//
// Regras de leitura aplicadas nesta extração:
// - `null` significa AUSÊNCIA de registro na fonte. Não significa "não existe",
//   "está vivo", "não tem filhos" nem qualquer outra afirmação.
// - Placeholders da fonte ("xx/xx/xx", "XXXXXXXX", "Xx, xx, xx") viram `null`,
//   nunca um dado inventado nem uma contagem presumida.
// - As fórmulas de idade da fonte (ex.: ano atual - 1959) NÃO foram convertidas
//   em ano de nascimento. Quando a data é "xx/xx/xx" e a fórmula usa um ano,
//   esse ano fica registrado apenas como pista na nota de qualidade.
// - Nomes entre parênteses foram preservados exatamente como registrados, no
//   campo `anotacaoEntreParenteses`, sem interpretar o parentesco além do que
//   a fonte escreveu.
// - Grafias foram mantidas como na fonte, mesmo quando divergem entre si
//   (ex.: "Marta Alves Wally" e o cônjuge "Wandir Wially Junior").
//
// Qualidade do dado:
// - "provado": respaldado por documento lido. Vale para a filiação de
//   Anderson e o nome dos quatro avós, pela certidão de nascimento dele
//   (Cartório Santa Cruz, 2º Subdistrito de Campinas, 14/07/1997).
//   O restante segue memória ou pista do site antigo.
// - "memória": registrado no site antigo como dado da família, sem documento
//   na fonte para conferir.
// - "pista": placeholder, fórmula de idade ou anotação incompleta na fonte;
//   serve como ponto de partida para confirmar, não como fato.

export const legendaQualidade = {
  provado: "Respaldado por documento lido, como a certidão de nascimento de Anderson.",
  memoria: "Registrado no site antigo, sem documento na fonte para conferir.",
  pista: "Placeholder, fórmula ou anotação incompleta na fonte; confirmar antes de publicar como fato.",
};

export const familia = {
  fonte: [
    "website-familiaalves/src/page/Arvore.jsx",
    "website-familiaalves/src/App.jsx",
    "Certidão de nascimento de Anderson Marlon Tomaz Alves, Cartório Santa Cruz, 2º Subdistrito de Campinas, registro de 14/07/1997 (arquivo fora do repositório)",
    "Relato da árvore de Marcos Tomaz Alves no MyHeritage (144 pessoas), recolhido pelo Assistente com aprovação de Marcos em 31/12/2026, somente leitura; datas e lugares abaixo marcados como relato MyHeritage, sem documento conferido.",
  ],

  // Vínculo provado pela certidão de nascimento de Anderson.
  vinculoProvado: {
    pessoa: "Anderson Marlon Tomaz Alves",
    nascimento: "25/05/1997",
    localNascimento: "Maternidade do Hospital Dr. Albert Sabin, Campinas, SP",
    pai: { nome: "Marcos Alves", naturalidade: "Campinas, SP" },
    mae: { nome: "Filomena de Jesus da Silva", naturalidade: "São Paulo, SP" },
    avosPaternos: ["Pompílio Alves Filho", "Lourdes Tomaz Alves"],
    avosMaternos: ["Benedito Candido da Silva Filho", "Maria Helena Ocanha da Silva"],
    qualidade: "provado",
    notaQualidade:
      "Filiação e avós conforme a certidão. A certidão grafa Pompilio sem acento e o pai só como Marcos Alves, sem Ceneme; as grafias do site antigo foram mantidas nos demais campos.",
  },

  patriarcas: [
    {
      id: "pompilio-alves-filho",
      nome: "Pompílio Alves Filho",
      papel: "Patriarca",
      conjuge: "Lourdes Tomaz Alves",
      nascimento: "24/08/1924",
      localNascimento: "Anchieta, BA",
      falecimento: "13/07/2024",
      localFalecimento: "Campinas, SP",
      sepultamento: "Cemitério Parque das Flores",
      observacoesRegistradas: [
        "Nasceu em Anchieta, BA, faleceu em Campinas aos 99 anos e foi sepultado no Cemitério Parque das Flores (relato da árvore de Marcos no MyHeritage). Pais não constam.",
        "Representado como Rei no brasão da Família Alves (App.jsx).",
        "Bombeiro, sua principal profissão, segundo o texto do brasão (App.jsx).",
      ],
      qualidade: "provado",
      notaQualidade:
        "Nome e vínculo de avô paterno de Anderson provados pela certidão de nascimento dele. Datas, Anchieta/BA, Campinas e sepultamento são relato da árvore de Marcos no MyHeritage, sem documento conferido. Profissão e brasão seguem memória do site antigo.",
    },
    {
      id: "lourdes-tomaz-alves",
      nome: "Lourdes Tomaz Alves",
      papel: "Matriarca",
      conjuge: "Pompílio Alves Filho",
      nascimento: "05/06/1929",
      falecimento: "30/04/2014",
      observacoesRegistradas: [
        "Faleceu aos 84 anos; local de nascimento, local de falecimento, sepultamento e pais não constam (relato da árvore de Marcos no MyHeritage). Data e local do casamento também não constam.",
        "Representada como Rainha no brasão da Família Alves (App.jsx).",
        "Frase atribuída a ela no texto do brasão: Ebenézer (אבנעזר), \"Até aqui nos ajudou o Senhor\" (App.jsx).",
      ],
      qualidade: "provado",
      notaQualidade:
        "Nome e vínculo de avó paterna de Anderson provados pela certidão de nascimento dele. Datas são relato da árvore de Marcos no MyHeritage, sem documento conferido. Frase Ebenézer e brasão seguem memória do site antigo.",
    },
  ],

  // Filhos na ordem do relato MyHeritage de Marcos (13 ligados ao casal: Ana Maria, Míriam, João, Raquel, Eliseo, Marcos, Marlene, Marta, Lucas, Pedro, Ester, Ivonete Aparecida e Débora), seguidos dos 3 divergentes do site sem confirmação: Andréa, Daniel e Maria. A ordem visual é a do array; ver docs/pesquisa.md.
  filhos: [
    {
      id: "ana-maria-rodrigues-de-paula",
      nome: "Ana Maria Rodrigues de Paula",
      conjuge: "Wantuil Rodrigues de Paula",
      nascimento: "1951",
      falecimento: null,
      filhos: [
        { nome: "Fernanda", anotacaoEntreParenteses: null },
        { nome: "Juliana", anotacaoEntreParenteses: null },
        { nome: "Santiago", anotacaoEntreParenteses: null },
      ],
      netos: [
        { nome: "João Gabriel", anotacaoEntreParenteses: "Juliana" },
        { nome: "Nicoly", anotacaoEntreParenteses: "Santiago" },
      ],
      bisnetos: [{ nome: "Valentina", anotacaoEntreParenteses: "Nicoly" }],
      qualidade: "memória",
      notaQualidade:
        "Ano de nascimento 1951 conforme relato da árvore de Marcos no MyHeritage. Mato Grosso: Nicoly nasceu em Cuiabá em 1995 e Valentina, filha dela, também em Cuiabá em 2017; João Gabriel Torres nasceu em Cuiabá em 2001 (relato MyHeritage).",
    },
    {
      id: "miriam-faria",
      nome: "Miriam Faria",
      conjuge: "Adalberto Borges Faria",
      nascimento: "26/10/1952",
      falecimento: null,
      filhos: [
        { nome: "Abner", anotacaoEntreParenteses: null },
        { nome: "Adna", anotacaoEntreParenteses: null },
        { nome: "Marcela", anotacaoEntreParenteses: null },
        { nome: "Helder", anotacaoEntreParenteses: null },
        { nome: "Mariana", anotacaoEntreParenteses: null },
      ],
      netos: [
        { nome: "Ian", anotacaoEntreParenteses: "Abner" },
        { nome: "Rute", anotacaoEntreParenteses: "Marcela" },
        { nome: "Luis", anotacaoEntreParenteses: "Mariana" },
        { nome: "Carlos", anotacaoEntreParenteses: "Mariana" },
        { nome: "Ariel", anotacaoEntreParenteses: "Mariana" },
      ],
      bisnetos: null,
      qualidade: "memória",
      notaQualidade: "Dados conforme registrados no site antigo, sem documento na fonte.",
    },
    {
      id: "joao-alves",
      nome: "João Alves",
      conjuge: "Eliete Alves",
      nascimento: "05/06/1955",
      falecimento: "14/09/2015",
      idadeAoFalecerRegistrada: "60 anos",
      filhos: [
        { nome: "Rodrigo", anotacaoEntreParenteses: "Oyama" },
        { nome: "Fabiana", anotacaoEntreParenteses: "Oyama" },
        { nome: "Diego", anotacaoEntreParenteses: "Eliete" },
        { nome: "Thomas", anotacaoEntreParenteses: "Eliete" },
        { nome: "João", anotacaoEntreParenteses: "Eliete" },
      ],
      netos: [{ nome: null, anotacaoEntreParenteses: "Rodrigo" }],
      bisnetos: null,
      qualidade: "memória",
      notaQualidade:
        "Divergência: site registra 05/06/1955 a 14/09/2015; relato da árvore de Marcos no MyHeritage registra 1954-2015. Marcado como falecido na lista (classe death). O neto consta como \"xx (Rodrigo)\": nome ausente (null), apenas a anotação entre parênteses é pista.",
    },
    {
      id: "raquel-alves-dos-santos",
      nome: "Raquel Alves dos Santos",
      conjuge: null,
      nascimento: "11/11/1955",
      falecimento: null,
      filhos: [
        { nome: "André", anotacaoEntreParenteses: "Célio" },
        { nome: "Leonardo", anotacaoEntreParenteses: "Célio" },
      ],
      netos: null,
      bisnetos: null,
      qualidade: "memória",
      notaQualidade:
        "Cônjuge consta só como placeholder comentado e netos como \"xx (Xx), xx (Xx) e xx (Xx)\" visíveis: são placeholders (pista), não nomes nem contagem, por isso null.",
    },
    {
      id: "eliseo-alves",
      nome: "Eliseo Alves",
      conjuge: null,
      nascimento: "05/05/1958",
      falecimento: null,
      filhos: null,
      netos: null,
      bisnetos: null,
      qualidade: "memória",
      notaQualidade:
        "Cônjuge, filhos e netos constam só como placeholders comentados na fonte, por isso null.",
    },
    {
      id: "marcos-alves-ceneme",
      nome: "Marcos Alves Ceneme",
      // Anderson informou em 29/12/2026 que Marcos não é mais casado
      // com Natália: ela entra como ex-esposa, nunca como cônjuge atual.
      conjuge: null,
      unioes: [
        { nome: "Glória", rotulo: "Mãe de Talita e Jonathan" },
        { nome: "Filomena de Jesus da Silva (Lena)", rotulo: "Mãe de Anderson e Marcelo" },
        { nome: "Natália Alves Ceneme", rotulo: "Ex-esposa, mãe de Alana", ex: true },
      ],
      nascimento: "18/08/1959",
      falecimento: null,
      filhos: [
        { nome: "Talita", anotacaoEntreParenteses: "Glória" },
        { nome: "Jonathan", anotacaoEntreParenteses: "Glória" },
        { nome: "Anderson", anotacaoEntreParenteses: "Filomena (Lena)" },
        { nome: "Marcelo", anotacaoEntreParenteses: "Filomena (Lena)" },
        { nome: "Thais", anotacaoEntreParenteses: "Desconhecida" },
        { nome: "Alana", anotacaoEntreParenteses: "Natália" },
      ],
      netos: null,
      bisnetos: null,
      qualidade: "provado",
      notaQualidade:
        "Vínculo provado pela certidão de nascimento de Anderson: pai Marcos Alves, natural de Campinas, filho de Pompílio Alves Filho e Lourdes Tomaz Alves; mãe de Anderson, Filomena de Jesus da Silva, natural de São Paulo. Anderson confirmou em 31/12/2026: Filomena é a Lena das uniões de Marcos no MyHeritage, mesma pessoa, unificada aqui. Filhos separados pelas mães conforme as anotações: Talita e Jonathan (Glória), Anderson e Marcelo (Filomena), Thais (mãe desconhecida) e Alana (Natália). Anderson informou em 29/12/2026 que Marcos não é mais casado com Natália, registrada como ex-esposa. Data de nascimento e sobrenome Ceneme seguem memória do site antigo. Netos constam só como placeholder comentado, por isso null.",
    },
    {
      id: "marlene-torres-de-azevedo",
      nome: "Marlene Torres de Azevedo",
      conjuge: "Cecílio Torres de Azevedo",
      conjugeFalecido: true,
      nascimento: "02/09/1960",
      falecimento: null,
      filhos: [
        { nome: "Kacilene", anotacaoEntreParenteses: null },
        { nome: "Kamila", anotacaoEntreParenteses: null },
        { nome: "Kacia", anotacaoEntreParenteses: null },
        { nome: "Kalebe", anotacaoEntreParenteses: null },
      ],
      netos: [
        { nome: "Liz", anotacaoEntreParenteses: "Kacilene" },
        { nome: "Beatriz", anotacaoEntreParenteses: "Kacilene" },
      ],
      bisnetos: null,
      qualidade: "memória",
      notaQualidade:
        "Cônjuge Cecílio no site, Cacilio (1956-2006) no relato MyHeritage. Mato Grosso: Kacilene nasceu em Cuiabá em 1988 e Kacia em Tangará da Serra em 1993; Nilo Torres faleceu em Tangará da Serra em 1995 (relato MyHeritage).",
    },
    {
      id: "marta-alves-wally",
      nome: "Marta Alves Wally",
      conjuge: "Wandir Wially Junior",
      nascimento: "02/09/1961",
      falecimento: null,
      filhos: [{ nome: "Priscila", anotacaoEntreParenteses: null }],
      netos: null,
      bisnetos: null,
      qualidade: "memória",
      notaQualidade:
        "Grafias preservadas como na fonte: \"Wally\" no nome dela e \"Wially\" no nome do cônjuge. Netos constam só como placeholder comentado, por isso null.",
    },
    {
      id: "lucas-alves",
      nome: "Lucas Alves",
      conjuge: null,
      nascimento: "17/07/1963",
      falecimento: null,
      filhos: null,
      netos: null,
      bisnetos: null,
      qualidade: "memória",
      notaQualidade:
        "Cônjuge consta como XXXXXXXX e filhos como \"Xx, xx, xx\" visíveis na fonte: são placeholders (pista), não nomes nem contagem de filhos, por isso null.",
    },
    {
      id: "pedro-tomaz-alves",
      nome: "Pedro Tomaz Alves",
      conjuge: "Josanay Alves",
      nascimento: "23/09/1967",
      falecimento: null,
      filhos: [
        { nome: "Melissa", anotacaoEntreParenteses: null },
        { nome: "Gabriela", anotacaoEntreParenteses: null },
        { nome: "Nayana", anotacaoEntreParenteses: null },
        { nome: "Felipe", anotacaoEntreParenteses: null },
        { nome: "Luana", anotacaoEntreParenteses: null },
      ],
      netos: null,
      bisnetos: null,
      qualidade: "memória",
      notaQualidade:
        "Netos constam só como placeholder comentado na fonte, por isso null.",
    },
    {
      id: "ester-alves-lemos",
      nome: "Ester Alves Lemos",
      conjuge: "Geraldo Lemos",
      nascimento: "12/01/1970",
      falecimento: null,
      filhos: [
        { nome: "Christovão", anotacaoEntreParenteses: null },
        { nome: "Estevam", anotacaoEntreParenteses: null },
        { nome: "Sofia", anotacaoEntreParenteses: null },
      ],
      netos: null,
      bisnetos: null,
      qualidade: "memória",
      notaQualidade:
        "Netos constam só como placeholder comentado na fonte, por isso null.",
    },
    {
      id: "ivonete-aparecida-alves-costa",
      nome: "Ivonete Aparecida Alves Costa",
      nomeNaLista: "Ivonete Alves",
      conjuge: "Alfredo Alves Costa",
      nascimento: "15/07/1970",
      falecimento: null,
      filhos: [
        { nome: "Arthur", anotacaoEntreParenteses: null },
        { nome: "Rebeca", anotacaoEntreParenteses: null },
        { nome: "Larissa", anotacaoEntreParenteses: null },
      ],
      netos: null,
      bisnetos: null,
      qualidade: "memória",
      notaQualidade:
        "Na lista da árvore consta como \"Ivonete Alves\" e no detalhe como \"Ivonete Aparecida Alves Costa\"; as duas grafias foram preservadas. Netos constam só como placeholder comentado, por isso null.",
    },
    {
      id: "debora-alves",
      nome: "Débora Alves",
      conjuge: null,
      nascimento: "22/05/1972",
      falecimento: null,
      filhos: null,
      netos: null,
      bisnetos: null,
      qualidade: "memória",
      notaQualidade:
        "Cônjuge, filhos e netos constam só como placeholders comentados na fonte, por isso null.",
    },
    {
      id: "andrea-ribeiro-alves-bonfim",
      nome: "Andréa Ribeiro Alves Bonfim",
      conjuge: "Valdir Alves Bonfim",
      nascimento: null,
      falecimento: null,
      filhos: [{ nome: "Davi", anotacaoEntreParenteses: null }],
      netos: null,
      bisnetos: null,
      qualidade: "memória",
      notaQualidade:
        "DIVERGENTE, sem confirmar: consta entre os 16 filhos no site, mas não está ligada ao casal na árvore de Marcos no MyHeritage (13 filhos ligados). Pode ser filha do casal, de outra geração ou registro duplicado; aguardando confirmação de Marcos. Nascimento xx/xx/xx, fórmula usa 1959 apenas como pista.",
    },
    {
      id: "daniel-tomaz-alves",
      nome: "Daniel Tomaz Alves",
      conjuge: null,
      nascimento: "22/08/1990",
      falecimento: null,
      filhos: null,
      netos: null,
      bisnetos: null,
      qualidade: "pista",
      notaQualidade:
        "DIVERGENTE, sem confirmar: consta entre os 16 filhos no site (nascimento 22/08/1990), mas não está ligado ao casal na árvore de Marcos no MyHeritage (13 filhos ligados). Pode ser de outra geração ou registro duplicado; aguardando confirmação de Marcos.",
    },
    {
      id: "maria-alves",
      nome: "Maria Alves",
      conjuge: null,
      nascimento: null,
      falecimento: null,
      falecida: true,
      filhos: null,
      netos: null,
      bisnetos: null,
      qualidade: "pista",
      notaQualidade:
        "DIVERGENTE, sem confirmar: consta entre os 16 filhos no site, marcada como falecida sem datas, mas não está ligada ao casal na árvore de Marcos no MyHeritage (13 filhos ligados). Pode ser filha do casal, de outra geração ou registro duplicado; aguardando confirmação de Marcos.",
    },
  ],
};

export default familia;
