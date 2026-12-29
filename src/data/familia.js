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
// - "provado": respaldado por documento. NENHUM dado desta extração é provado,
//   porque a fonte é apenas o registro do site antigo, sem documento anexado.
// - "memória": registrado no site antigo como dado da família, sem documento
//   na fonte para conferir.
// - "pista": placeholder, fórmula de idade ou anotação incompleta na fonte;
//   serve como ponto de partida para confirmar, não como fato.

export const legendaQualidade = {
  provado: "Respaldado por documento. Nenhum dado desta extração tem esse nível.",
  memoria: "Registrado no site antigo, sem documento na fonte para conferir.",
  pista: "Placeholder, fórmula ou anotação incompleta na fonte; confirmar antes de publicar como fato.",
};

export const familia = {
  fonte: [
    "website-familiaalves/src/page/Arvore.jsx",
    "website-familiaalves/src/App.jsx",
  ],

  patriarcas: [
    {
      id: "pompilio-alves-filho",
      nome: "Pompílio Alves Filho",
      papel: "Patriarca",
      conjuge: "Lourdes Tomaz Alves",
      nascimento: null,
      falecimento: null,
      observacoesRegistradas: [
        "Representado como Rei no brasão da Família Alves (App.jsx).",
        "Bombeiro, sua principal profissão, segundo o texto do brasão (App.jsx).",
      ],
      qualidade: "memória",
      notaQualidade:
        "Nome e observações registrados no site antigo; nenhuma data consta na fonte, por isso nascimento e falecimento são null.",
    },
    {
      id: "lourdes-tomaz-alves",
      nome: "Lourdes Tomaz Alves",
      papel: "Matriarca",
      conjuge: "Pompílio Alves Filho",
      nascimento: null,
      falecimento: null,
      observacoesRegistradas: [
        "Representada como Rainha no brasão da Família Alves (App.jsx).",
        "Frase atribuída a ela no texto do brasão: Ebenézer (אבנעזר), \"Até aqui nos ajudou o Senhor\" (App.jsx).",
      ],
      qualidade: "memória",
      notaQualidade:
        "Nome e observações registrados no site antigo; nenhuma data consta na fonte, por isso nascimento e falecimento são null.",
    },
  ],

  // Os 16 filhos, na ordem em que aparecem na lista de Arvore.jsx.
  filhos: [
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
        "Nascimento registrado como xx/xx/xx; a fórmula de idade usa 1959, o que é apenas pista, não ano de nascimento confirmado. Netos constam só como placeholder comentado, por isso null.",
    },
    {
      id: "ana-maria-rodrigues-de-paula",
      nome: "Ana Maria Rodrigues de Paula",
      conjuge: "Wantuil Rodrigues de Paula",
      nascimento: null,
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
        "Nascimento registrado como xx/xx/xx; a fórmula de idade usa 1959, o que é apenas pista, não ano de nascimento confirmado.",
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
      qualidade: "memória",
      notaQualidade:
        "Cônjuge, filhos e netos constam só como placeholders comentados na fonte, por isso null.",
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
        "Marcado como falecido na lista (classe death) e com data de falecimento no detalhe. O neto consta como \"xx (Rodrigo)\": nome ausente (null), apenas a anotação entre parênteses é pista.",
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
      id: "marcos-alves-ceneme",
      nome: "Marcos Alves Ceneme",
      conjuge: "Natália Alves Ceneme",
      nascimento: "18/08/1959",
      falecimento: null,
      filhos: [
        { nome: "Talita", anotacaoEntreParenteses: "Glória" },
        { nome: "Jonathan", anotacaoEntreParenteses: "Glória" },
        { nome: "Anderson", anotacaoEntreParenteses: "Filomena" },
        { nome: "Marcelo", anotacaoEntreParenteses: "Filomena" },
        { nome: "Thais", anotacaoEntreParenteses: "Desconhecida" },
        { nome: "Alana", anotacaoEntreParenteses: "Natália" },
      ],
      netos: null,
      bisnetos: null,
      qualidade: "memória",
      notaQualidade:
        "Anderson consta entre os filhos de Marcos Alves Ceneme, com a anotação (Filomena) exatamente como registrada. Netos constam só como placeholder comentado, por isso null.",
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
        "Marcada como falecida na lista (classe death), mas nascimento e falecimento constam como xx/xx/xx, com fórmula de idade usando 1959 apenas como pista. Cônjuge, filhos e netos são placeholders comentados, por isso null.",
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
        "O cônjuge consta como \"Cecílio Torres de Azevedo (Falecido)\", sem data de falecimento na fonte.",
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
  ],
};

export default familia;
