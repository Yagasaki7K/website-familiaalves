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
//   (ex.: grafia antiga registrada no site antigo, corrigida com nota de qualidade).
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
    pai: { nome: "Marcos Tomaz Alves", naturalidade: "Campinas, SP" },
    mae: { nome: "Filomena de Jesus da Silva", naturalidade: "São Paulo, SP" },
    avosPaternos: ["Pompílio Alves Filho", "Lourdes Tomaz Alves"],
    avosMaternos: ["Benedito Candido da Silva Filho", "Maria Helena Ocanha da Silva"],
    qualidade: "provado",
    notaQualidade:
      "Filiação e avós conforme a certidão. A certidão grafa Pompilio sem acento e o pai como Marcos Alves; Anderson informou em 31/12/2026 que ele é Marcos Tomaz Alves e não usa Ceneme desde a separação de Natália.",
  },

  patriarcas: [
    {
      id: "pompilio-alves-filho",
      nome: "Pompílio Alves Filho",
      papel: "Patriarca",
      conjuge: "Lourdes Tomaz Alves",
      casamento: "05/01/1950",
      localCasamento: "Mogi Mirim, SP",
      nascimento: "24/08/1924",
      localNascimento: "Anchieta, BA",
      falecimento: "13/07/2024",
      localFalecimento: "Campinas, SP",
      sepultamento: "Cemitério Parque das Flores",
      observacoesRegistradas: [
        "Nasceu em Anchieta, BA, faleceu em Campinas aos 99 anos e foi sepultado no Cemitério Parque das Flores (relato da árvore de Marcos no MyHeritage). Pais não constam.",
        "Casamento com Lourdes Tomaz Alves em 05/01/1950, em Mogi Mirim, SP, informado por Marcos em 31/12/2026.",
        "Representado como Rei no brasão da Família Alves (App.jsx).",
        "Bombeiro, sua principal profissão, segundo o texto do brasão (App.jsx).",
      ],
      qualidade: "provado",
      notaQualidade:
        "Nome e vínculo de avô paterno de Anderson provados pela certidão de nascimento dele. Datas, Anchieta/BA, Campinas e sepultamento são relato da árvore de Marcos no MyHeritage, sem documento conferido. Casamento em 05/01/1950, em Mogi Mirim, SP, informado por Marcos em 31/12/2026. Profissão e brasão seguem memória do site antigo.",
    },
    {
      id: "lourdes-tomaz-alves",
      nome: "Lourdes Tomaz Alves",
      papel: "Matriarca",
      conjuge: "Pompílio Alves Filho",
      casamento: "05/01/1950",
      localCasamento: "Mogi Mirim, SP",
      nascimento: "05/06/1929",
      localNascimento: "Itapira, SP",
      falecimento: "30/04/2014",
      localFalecimento: "Campinas, SP",
      sepultamento: "Cemitério Parque das Flores, Campinas, SP",
      observacoesRegistradas: [
        "Nasceu em Itapira, SP, faleceu em Campinas, SP, aos 84 anos e foi sepultada no Cemitério Parque das Flores, Campinas, SP (árvore de Marcos no MyHeritage, informado em 31/12/2026). Pais não constam. Casamento com Pompílio em 05/01/1950, em Mogi Mirim, SP, informado por Marcos em 31/12/2026.",
        "Representada como Rainha no brasão da Família Alves (App.jsx).",
        "Frase atribuída a ela no texto do brasão: Ebenézer (אבנעזר), \"Até aqui nos ajudou o Senhor\" (App.jsx).",
      ],
      qualidade: "provado",
      notaQualidade:
        "Nome e vínculo de avó paterna de Anderson provados pela certidão de nascimento dele. Datas, Itapira/SP, Campinas/SP e sepultamento são relato da árvore de Marcos no MyHeritage, sem documento conferido. Casamento em 05/01/1950, em Mogi Mirim, SP, informado por Marcos em 31/12/2026. Frase Ebenézer e brasão seguem memória do site antigo.",
    },
  ],

  // Filhos: Maria, primeira filha, seguida da ordem do relato MyHeritage e de Andréa e Daniel. Andréa, Daniel e Ivonete são filhos, sem destaque diferente no site (Anderson, 31/12/2026). Nascidos em Campinas, SP, exceto Andréa Ribeiro Alves Bonfim, nascida em Hortolândia, SP (correção de Marcos, 01/01/2027).
  filhos: [
    {
      id: "maria-tomaz-alves",
      nome: "Maria Tomaz Alves",
      conjuge: null,
      nascimento: null,
      localNascimento: "Campinas, SP",
      falecimento: null,
      falecida: true,
      filhos: null,
      netos: null,
      bisnetos: null,
      qualidade: "memória",
      notaQualidade:
        "Primeira filha de Pompílio e Lourdes, faleceu antes de completar um ano; Marcos informou em 31/12/2026 que não tem as datas dela.",
    },
    {
      id: "ana-maria-rodrigues-de-paula",
      nome: "Ana Maria Alves Rodrigues de Paula",
      conjuge: "Wantuil Rodrigues de Paula",
      casamento: "11/02/1977",
      localCasamento: "Campinas, SP",
      nascimento: "26/09/1951",
      localNascimento: "Campinas, SP",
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
        "Nascimento em 26/09/1951 informado por Marcos em 31/12/2026. Casamento com Wantuil Rodrigues de Paula em 11/02/1977, em Campinas, SP, pela certidão na árvore de Marcos no MyHeritage, informado em 01/01/2027. Mato Grosso: Nicoly nasceu em Cuiabá em 1995 e Valentina, filha dela, também em Cuiabá em 2017; João Gabriel Torres nasceu em Cuiabá em 2001 (relato MyHeritage).",
    },
    {
      id: "miriam-faria",
      nome: "Míriam Alves",
      conjuge: null,
      unioes: [
        {
          nome: "Adalberto Borges Faria",
          rotulo: "Ex-marido",
          ex: true,
          casamento: "05/12/1975",
          localCasamento: "Campinas, SP",
          divorcio: "11/08/1995",
          nascimento: "18/01/1951",
          localNascimento: "Santa Vitória, MG",
        },
      ],
      nascimento: "26/10/1952",
      localNascimento: "Campinas, SP",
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
      notaQualidade: "Marcos informou em 31/12/2026 que ela usa somente Míriam Alves. Casamento com Adalberto Borges Faria em 05/12/1975, em Campinas, SP, e divórcio em 11/08/1995, pela certidão na árvore de Marcos no MyHeritage, informado em 01/01/2027; Adalberto nasceu em 18/01/1951, em Santa Vitória, MG. Demais dados conforme registrados no site antigo.",
    },
    {
      id: "joao-alves",
      nome: "João Alves",
      conjuge: "Eliete Aparecida Ferreira Alves",
      unioes: [
        {
          nome: "Oyama Catunda Monteiro",
          rotulo: "Primeira esposa, mãe de Rodrigo e Fabiana",
          ex: true,
          casamento: "22/02/1974",
          localCasamento: "Campinas, SP",
        },
        {
          nome: "Eliete Aparecida Ferreira Alves",
          rotulo: "Esposa, mãe de Diego, Thomas e João",
          casamento: "13/12/2007",
          localCasamento: "Campinas, SP",
          nascimento: "05/09/1965",
          localNascimento: "Londrina, PR",
        },
      ],
      nascimento: "05/06/1954",
      localNascimento: "Campinas, SP",
      falecimento: "14/09/2015",
      localFalecimento: "Campinas, SP",
      sepultamento: "Cemitério Parque das Flores, Campinas, SP",
      idadeAoFalecerRegistrada: "61 anos",
      filhos: [
        { nome: "Rodrigo", anotacaoEntreParenteses: "Oyama" },
        { nome: "Fabiana", anotacaoEntreParenteses: "Oyama" },
        { nome: "Diego", anotacaoEntreParenteses: "Eliete" },
        { nome: "Thomas", anotacaoEntreParenteses: "Eliete" },
        { nome: "João", anotacaoEntreParenteses: "Eliete" },
      ],
      netos: [
        { nome: "Ana Flávia Alves", anotacaoEntreParenteses: "Rodrigo" },
        { nome: "Clara Alves", anotacaoEntreParenteses: "Rodrigo" },
      ],
      bisnetos: null,
      descendenteConjuge: {
        descendente: "Rodrigo Alves",
        conjuge: "Vânia Aparecida Pereira Alves",
        casamento: "14/09/2019",
        rotulo: "Mãe de Ana Flávia Alves e Clara Alves",
      },
      qualidade: "memória",
      notaQualidade:
        "Marcos confirmou em 31/12/2026: João nasceu em 05/06/1954, faleceu em Campinas, SP, em 14/09/2015 e foi sepultado no Cemitério Parque das Flores, Campinas, SP. Marcado como falecido na lista (classe death). Marcos informou em 31/12/2026 que Rodrigo, filho de Oyama, tem duas filhas, Ana Flávia e Clara. Árvore de Marcos no MyHeritage, informado em 01/01/2027: Rodrigo Alves é casado desde 14/09/2019 com Vânia Aparecida Pereira Alves, mãe de Ana Flávia Alves e Clara Alves; primeiro casamento de João com Oyama Catunda Monteiro em 22/02/1974, em Campinas, SP, divórcio sem registro; casamento com Eliete Aparecida Ferreira Alves em 13/12/2007, em Campinas, SP, ela nascida em 05/09/1965, em Londrina, PR.",
    },
    {
      id: "raquel-alves-dos-santos",
      nome: "Raquel Alves",
      conjuge: null,
      nascimento: "11/11/1955",
      localNascimento: "Campinas, SP",
      falecimento: null,
      filhos: [
        { nome: "André", anotacaoEntreParenteses: "Idelino" },
        { nome: "Leonardo", anotacaoEntreParenteses: "Idelino" },
        { nome: "Carolina", anotacaoEntreParenteses: "Idelino" },
      ],
      netos: null,
      bisnetos: null,
      qualidade: "memória",
      notaQualidade:
        "Marcos informou em 31/12/2026 que ela usa somente Raquel Alves e corrigiu: André, Leonardo e Carolina são filhos de Raquel com Idelino; no site André e Leonardo constavam anotados como filhos de Célio e Carolina não constava. Netos constam só como placeholders, por isso null.",
    },
    {
      id: "eliseo-alves",
      nome: "Eliseo Alves",
      conjuge: null,
      nascimento: "05/05/1958",
      localNascimento: "Campinas, SP",
      falecimento: null,
      filhos: null,
      netos: null,
      bisnetos: null,
      qualidade: "memória",
      notaQualidade:
        "Cônjuge, filhos e netos constam só como placeholders comentados na fonte, por isso null.",
    },
    {
      id: "marcos-tomaz-alves",
      nome: "Marcos Tomaz Alves",
      // Anderson informou em 29/12/2026 que Marcos não é mais casado
      // com Natália: ela entra como ex-esposa, nunca como cônjuge atual.
      conjuge: null,
      unioes: [
        {
          nome: "Maria da Glória Zoia",
          rotulo: "Ex-esposa, mãe de Talita e Jonathan",
          ex: true,
          casamento: "04/01/1986",
          separacao: "29/10/1999",
          divorcio: "04/07/2019",
          nascimento: "15/08/1960",
          localNascimento: "Louveira, SP",
        },
        { nome: "Filomena de Jesus da Silva", rotulo: "Mãe de Anderson e Marcelo, união more uxório", falecimento: "18/06/2008", localFalecimento: "Campinas, SP", sepultamento: "Cemitério de Hortolândia, SP" },
        { nome: "Ivonete Alcântara", rotulo: "Mãe de Thais Cristina de Alcântara, união more uxório" },
        { nome: "Natália Alves Ceneme", rotulo: "Ex-esposa, mãe de Alana", ex: true },
      ],
      nascimento: "18/08/1959",
      localNascimento: "Campinas, SP",
      falecimento: null,
      filhos: [
        { nome: "Talita", anotacaoEntreParenteses: "Glória" },
        { nome: "Jonathan", anotacaoEntreParenteses: "Glória" },
        { nome: "Anderson", anotacaoEntreParenteses: "Filomena" },
        { nome: "Marcelo", anotacaoEntreParenteses: "Filomena", localNascimento: "Campinas, SP" },
        { nome: "Thais Cristina de Alcântara", anotacaoEntreParenteses: "Ivonete Alcântara" },
        { nome: "Alana", anotacaoEntreParenteses: "Natália" },
      ],
      netos: [{ nome: "Heitor", anotacaoEntreParenteses: "Talita" }],
      bisnetos: null,
      qualidade: "provado",
      notaQualidade:
        "Vínculo provado pela certidão de nascimento de Anderson: pai Marcos Tomaz Alves, natural de Campinas, filho de Pompílio Alves Filho e Lourdes Tomaz Alves; mãe de Anderson, Filomena de Jesus da Silva, natural de São Paulo. Anderson confirmou em 31/12/2026: Filomena de Jesus da Silva é a mesma pessoa registrada como Lena nas uniões de Marcos no MyHeritage; no site consta só Filomena de Jesus da Silva. Filhos separados pelas mães conforme as anotações: Talita e Jonathan (Glória), Anderson e Marcelo (Filomena), Thais Cristina de Alcântara (Ivonete Alcântara, mãe identificada por Marcos em 31/12/2026, pessoa distinta de Ivonete Aparecida Alves Costa) e Alana (Natália). Anderson informou em 29/12/2026 que Marcos não é mais casado com Natália, registrada como ex-esposa. Anderson informou em 31/12/2026 que Marcos é Marcos Tomaz Alves e deixou de ser Ceneme ao se separar de Natália. Anderson informou em 31/12/2026 que Heitor é filho de Talita; os demais netos constam só como placeholder comentado. Local de nascimento de Marcelo Vinicius Tomaz Alves corrigido para Campinas, SP, na árvore de Marcos no MyHeritage, informado em 31/12/2026. Uniões de Marcos com Filomena de Jesus da Silva e com Ivonete Alcântara foram more uxório, informado em 01/01/2027. Filomena de Jesus da Silva faleceu em 18/06/2008 em Campinas, SP, sepultada no Cemitério de Hortolândia, SP, informado por Marcos via Assistente em 01/01/2027; no site o nome segue só Filomena de Jesus da Silva, sem Lena entre parênteses, conforme Anderson. Marcos casou com Maria da Glória Zoia em 04/01/1986, religioso com efeito civil, em comunhão parcial de bens; Glória nasceu em 15/08/1960 em Louveira, SP; separação judicial consensual averbada em 29/10/1999 e divórcio em 04/07/2019, pela certidão na árvore de Marcos no MyHeritage, informado em 01/01/2027.",
    },
    {
      id: "marlene-torres-de-azevedo",
      nome: "Marlene Alves Torres de Azevedo",
      conjuge: "Cacílio Torres de Azevedo",
      conjugeFalecido: true,
      casamento: "17/01/1987",
      nascimento: "02/09/1960",
      localNascimento: "Campinas, SP",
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
        "Marcos confirmou em 31/12/2026: o marido de Marlene é Cacílio (1956-2006 no relato MyHeritage). Marcos informou em 31/12/2026 que o nome correto é Marlene Alves Torres de Azevedo e que ela e Cacílio Torres de Azevedo casaram em 17/01/1987. Mato Grosso: Kacilene nasceu em Cuiabá em 1988 e Kacia em Tangará da Serra em 1993; Nilo Torres faleceu em Tangará da Serra em 1995 (relato MyHeritage).",
    },
    {
      id: "marta-alves-wally",
      nome: "Marta Alves Wially",
      conjuge: "Wandir Wially Junior",
      nascimento: "02/09/1961",
      localNascimento: "Campinas, SP",
      falecimento: null,
      filhos: [{ nome: "Priscila", anotacaoEntreParenteses: null }],
      netos: null,
      bisnetos: null,
      qualidade: "memória",
      notaQualidade:
        "Marcos confirmou em 31/12/2026: o sobrenome é Marta Alves Wially, igual ao do cônjuge; no site antigo constava Wally. Netos constam só como placeholder comentado, por isso null.",
    },
    {
      id: "lucas-alves",
      nome: "Lucas Alves",
      conjuge: "Alvina Vilela Alves",
      casamento: "28/11/1981",
      localCasamento: "Rochedo, MS",
      conjugeNascimento: "08/01/1964",
      conjugeLocalNascimento: "Taboco, Corguinho, MT",
      nascimento: "17/07/1963",
      localNascimento: "Campinas, SP",
      falecimento: null,
      filhos: [
        { nome: "William Vilela", anotacaoEntreParenteses: null, aniversario: "26/09" },
        { nome: "Luana Vilela", anotacaoEntreParenteses: null },
        { nome: "Jhennifer Vilela", anotacaoEntreParenteses: null },
      ],
      netos: null,
      bisnetos: null,
      qualidade: "memória",
      notaQualidade:
        "Árvore de Marcos no MyHeritage, informado em 01/01/2027: Lucas nasceu em 17/07/1963, em Campinas, SP, e casou com Alvina Vilela Alves em 28/11/1981, em Rochedo, MS; Alvina nasceu em 08/01/1964, em Taboco, Corguinho, MT, como consta na certidão. Filhos: William Vilela, aniversário em 26/09, Luana Vilela e Jhennifer Vilela.",
    },
    {
      id: "pedro-tomaz-alves",
      nome: "Pedro Tomaz Alves",
      conjuge: "Josanay Rodrigues de Brito Alves",
      casamento: "18/02/1995",
      localCasamento: "Cuiabá, MT",
      conjugeNascimento: "20/05/1977",
      conjugeLocalNascimento: "Cuiabá, MT",
      nascimento: "23/09/1967",
      localNascimento: "Campinas, SP",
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
        "Casamento com Josanay Rodrigues de Brito Alves em 18/02/1995, em Cuiabá, MT, pela certidão na árvore de Marcos no MyHeritage, informado em 01/01/2027; Josanay nasceu em 20/05/1977, em Cuiabá, MT. Netos constam só como placeholder comentado na fonte, por isso null.",
    },
    {
      id: "ester-alves-lemos",
      nome: "Ester Alves Lemos",
      conjuge: "Geraldo Magela Lemos",
      casamento: "12/01/2002",
      localCasamento: "Campinas, SP",
      conjugeNascimento: "22/10/1969",
      nascimento: "12/01/1970",
      localNascimento: "Campinas, SP",
      falecimento: null,
      filhos: [
        { nome: "Cristovam Alves Lemos", anotacaoEntreParenteses: null },
        { nome: "Estevam Alves Lemos", anotacaoEntreParenteses: null },
        { nome: "Sofia Alves Lemos", anotacaoEntreParenteses: null },
      ],
      netos: null,
      bisnetos: null,
      qualidade: "memória",
      notaQualidade:
        "Árvore de Marcos no MyHeritage, informado em 01/01/2027: Ester é casada com Geraldo Magela Lemos, nascido em 22/10/1969, desde 12/01/2002, em Campinas, SP. Filhos: Cristovam Alves Lemos, Estevam Alves Lemos e Sofia Alves Lemos. Netos constam só como placeholder comentado na fonte, por isso null.",
    },
    {
      id: "ivonete-aparecida-alves-costa",
      nome: "Ivonete Aparecida Alves Costa",
      nomeNaLista: "Ivonete Alves",
      conjuge: "Alfredo Luiz Costa",
      casamento: "01/02/1991",
      localCasamento: "Campinas, SP",
      nascimento: "15/07/1970",
      localNascimento: "Campinas, SP",
      falecimento: null,
      filhos: [
        { nome: "Larissa Alves Costa", anotacaoEntreParenteses: null },
        { nome: "Rebeca Alves Costa", anotacaoEntreParenteses: null },
        { nome: "Arthur Alves Costa", anotacaoEntreParenteses: null },
      ],
      netos: null,
      bisnetos: null,
      qualidade: "memória",
      notaQualidade:
        "Na lista da árvore consta como \"Ivonete Alves\" e no detalhe como \"Ivonete Aparecida Alves Costa\", sem o \"da\", corrigido na árvore de Marcos no MyHeritage, informado em 01/01/2027. Casada com Alfredo Luiz Costa desde 01/02/1991, em Campinas, SP. Filhos: Larissa Alves Costa, Rebeca Alves Costa e Arthur Alves Costa. Netos constam só como placeholder comentado, por isso null.",
    },
    {
      id: "debora-alves",
      nome: "Débora Alves",
      conjuge: null,
      nascimento: "22/05/1972",
      localNascimento: "Campinas, SP",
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
      conjuge: "Valdir Aparecido Bonfim",
      casamento: "13/07/2010",
      celebracaoCasamento: "10/07/2010",
      conjugeNascimento: "18/01/1966",
      nascimento: "23/11/1971",
      localNascimento: "Hortolândia, SP",
      falecimento: null,
      filhos: [{ nome: "Davi", anotacaoEntreParenteses: null }],
      netos: null,
      bisnetos: null,
      qualidade: "memória",
      notaQualidade:
        "Filha de Pompílio e Lourdes, sem destaque diferente no site. Nascimento em 23/11/1971, em Hortolândia, SP, corrigido na árvore de Marcos no MyHeritage, informado em 01/01/2027; antes constava Campinas, SP. Casada com Valdir Aparecido Bonfim, nascido em 18/01/1966, desde 13/07/2010, com celebração em 10/07/2010. Filho: Davi.",
    },
    {
      id: "daniel-tomaz-alves",
      nome: "Daniel Tomaz Alves",
      conjuge: "Janaina",
      nascimento: "22/08/1988",
      localNascimento: "Campinas, SP",
      falecimento: null,
      filhos: [{ nome: "Alice", anotacaoEntreParenteses: "Janaina" }],
      netos: null,
      bisnetos: null,
      qualidade: "pista",
      notaQualidade:
        "Filho de Pompílio e Lourdes, nascimento 22/08/1988 em Campinas, SP, informado por Marcos em 31/12/2026; no site constava 22/08/1990. Marcos informou em 31/12/2026 que Janaina é esposa de Daniel e que Alice é filha de Daniel com Janaina, somente com o nome.",
    },
  ],
};

export default familia;
