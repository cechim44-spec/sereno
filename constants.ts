import { Category, CBTContent, ContentType } from './types';

export const APP_NAME = "Micro-Dose";
export const DISCLAIMER_TEXT_PT = "Este aplicativo fornece perspectivas educacionais para autorreflexão. Não substitui o acompanhamento profissional.";

export const FRIENDLY_CATEGORY_LABELS: Record<Category, string> = {
  [Category.ANXIETY]: "Mente Acelerada",
  [Category.BURNOUT]: "Sobrecarga",
  [Category.INSOMNIA]: "Desacelerar",
  [Category.FOCUS]: "Foco",
  [Category.DEPRESSION]: "Sentindo-se Preso",
  [Category.SOCIAL]: "Conexão",
  [Category.SELF_ESTEEM]: "Auto-Dúvida",
  [Category.GROWTH]: "Crescimento Estóico"
};

// Expanded Symptom Library (20 Items) with Nature/Abstract Icon mappings
export const SYMPTOM_OPTIONS = [
  // ANXIETY (Overthinking) -> Waves/Water
  {
    category: Category.ANXIETY,
    label: "Sinto um aperto constante no peito e preocupação com o futuro.",
    icon: "waves"
  },
  {
    category: Category.ANXIETY,
    label: "Muitas vezes imagino o pior cenário para cada situação.",
    icon: "cloud-lightning"
  },
  {
    category: Category.ANXIETY,
    label: "Sinto agitação física e não consigo ficar parado.",
    icon: "wind"
  },
  {
    category: Category.ANXIETY,
    label: "Sinto tensão constante no maxilar ou nos ombros.",
    icon: "zap" // Tension
  },

  // DEPRESSION (Feeling Stuck) -> Stone/Heavy
  {
    category: Category.DEPRESSION,
    label: "Não tenho vontade de sair da cama de manhã.",
    icon: "anchor"
  },
  {
    category: Category.DEPRESSION,
    label: "Sinto-me anestesiado e nada mais me traz alegria.",
    icon: "cloud-off"
  },
  {
    category: Category.DEPRESSION,
    label: "Sinto uma névoa pesada sobre meus pensamentos.",
    icon: "cloud"
  },

  // BURNOUT (Overwhelmed) -> Wilted/Battery
  {
    category: Category.BURNOUT,
    label: "Sinto-me fisicamente drenado e emocionalmente distante do trabalho.",
    icon: "battery-warning"
  },
  {
    category: Category.BURNOUT,
    label: "Ressinto cada novo pedido feito ao meu tempo.",
    icon: "shield"
  },
  {
    category: Category.BURNOUT,
    label: "Sinto que estou sem energia, não importa o quanto eu durma.",
    icon: "coffee"
  },

  // INSOMNIA (Unwinding) -> Moon/Stars
  {
    category: Category.INSOMNIA,
    label: "Não consigo desligar meus pensamentos quando tento dormir.",
    icon: "moon"
  },
  {
    category: Category.INSOMNIA,
    label: "Acordo no meio da noite e não consigo voltar a dormir.",
    icon: "clock"
  },

  // FOCUS -> Layers/Structure
  {
    category: Category.FOCUS,
    label: "Começo muitas tarefas, mas não termino nenhuma.",
    icon: "layers"
  },
  {
    category: Category.FOCUS,
    label: "Me distraio facilmente com pequenos ruídos ou notificações.",
    icon: "smartphone"
  },

  // SOCIAL (Connection) -> Users/Heart
  {
    category: Category.SOCIAL,
    label: "Preocupo-me que as pessoas estejam me julgando silenciosamente.",
    icon: "eye"
  },
  {
    category: Category.SOCIAL,
    label: "Sinto-me sozinho mesmo cercado de pessoas.",
    icon: "heart"
  },
  {
    category: Category.SOCIAL,
    label: "Repasso conversas na cabeça imaginando se disse algo errado.",
    icon: "message-circle"
  },

  // SELF-ESTEEM (Self-Doubt) -> Reflection
  {
    category: Category.SELF_ESTEEM,
    label: "Sinto-me uma fraude apesar das minhas conquistas.",
    icon: "award"
  },
  {
    category: Category.SELF_ESTEEM,
    label: "Sou meu crítico mais severo.",
    icon: "frown"
  },
  {
    category: Category.SELF_ESTEEM,
    label: "Comparo-me constantemente com os outros e me sinto inferior.",
    icon: "minimize" // Feeling small
  }
];

// Special option for Growth Mode
export const GROWTH_OPTION = {
  category: Category.GROWTH,
  label: "Quero construir disciplina, resiliência e caráter.",
  icon: "mountain"
};

export const CONTENT_REPOSITORY: Record<Category, CBTContent[]> = {
  [Category.ANXIETY]: [
    {
      id: "ot_01",
      text: "Pensamentos são hipóteses, não fatos. Só porque você pensou, não significa que é verdade.",
      source: "Defusão Cognitiva",
      type: ContentType.REFLECTION
    },
    {
      id: "ot_02",
      text: "Sofrer por antecipação é viver o desastre duas vezes. Fique no agora.",
      source: "Sêneca",
      type: ContentType.REFLECTION
    },
    {
      id: "ot_03",
      text: "Você não controla o que sente, mas controla como reage. A emoção é um visitante, não o dono da casa.",
      source: "Estoicismo",
      type: ContentType.ACTIONABLE
    },
    {
      id: "ot_04",
      text: "Pergunte-se: 'Qual a evidência real de que isso vai acontecer?'. Duvide das certezas do seu medo.",
      source: "Reestruturação Cognitiva",
      type: ContentType.ACTIONABLE
    },
    {
      id: "ot_05",
      text: "A ansiedade mente sobre a urgência. Quase nada precisa ser resolvido agora.",
      source: "Mindfulness",
      type: ContentType.REFLECTION
    }
  ],
  [Category.DEPRESSION]: [
    {
      id: "fs_01",
      text: "Ação precede a motivação. Não espere ter vontade para fazer; faça para ter vontade.",
      source: "Ativação Comportamental",
      type: ContentType.ACTIONABLE
    },
    {
      id: "fs_02",
      text: "Feito é melhor que perfeito. Um passo imperfeito quebra a inércia; o planejamento perfeito mantém você parado.",
      source: "Produtividade",
      type: ContentType.ACTIONABLE
    },
    {
      id: "fs_03",
      text: "Se criticar não funcionou até agora, tente outra coisa. A autocompaixão é combustível, não indulgência.",
      source: "Kristin Neff",
      type: ContentType.REFLECTION
    },
    {
      id: "fs_04",
      text: "O cansaço mental te diz para parar, mas o corpo precisa de movimento para gerar energia.",
      source: "Neurociência",
      type: ContentType.ACTIONABLE
    },
    {
      id: "fs_05",
      text: "Não julgue seu dia pela colheita, mas pelas sementes que plantou.",
      source: "Robert Louis Stevenson",
      type: ContentType.REFLECTION
    }
  ],
  [Category.GROWTH]: [
    {
      id: "gw_01",
      text: "Disciplina é escolher entre o que você quer agora e o que você quer mais.",
      source: "Sabedoria Estoica",
      type: ContentType.ACTIONABLE
    },
    {
      id: "gw_02",
      text: "Não peça para que as coisas aconteçam como você quer, mas queira que elas aconteçam como acontecem.",
      source: "Epicteto (Amor Fati)",
      type: ContentType.REFLECTION
    },
    {
      id: "gw_03",
      text: "O obstáculo é o caminho. O que bloqueia a ação, avança a ação.",
      source: "Marco Aurélio",
      type: ContentType.ACTIONABLE
    },
    {
      id: "gw_04",
      text: "Somos o que fazemos repetidamente. A excelência, portanto, não é um ato, mas um hábito.",
      source: "Aristóteles",
      type: ContentType.REFLECTION
    },
    {
      id: "gw_05",
      text: "Temos duas vidas. A segunda começa quando percebemos que só temos uma.",
      source: "Confúcio",
      type: ContentType.REFLECTION
    }
  ],
  [Category.BURNOUT]: [
    {
      id: 'brn-1',
      text: "O descanso é uma necessidade biológica, não uma recompensa pela produtividade. Você não precisa 'merecer' seu sono.",
      source: "Necessidades Biológicas",
      type: ContentType.REFLECTION
    },
    {
      id: 'brn-2',
      text: "Dizer 'não' aos outros é dizer 'sim' para a sua própria sustentabilidade.",
      source: "Limites Saudáveis",
      type: ContentType.ACTIONABLE
    },
    {
      id: 'brn-3',
      text: "O perfeccionismo é inimigo do feito. Um trabalho nota 7 entregue é melhor que um nota 10 que destrói você.",
      source: "Padrões Adaptativos",
      type: ContentType.REFLECTION
    }
  ],
  [Category.INSOMNIA]: [
    {
      id: 'ins-1',
      text: "Tentar forçar o sono o afasta. Seu trabalho é apenas descansar o corpo; o sono é um efeito colateral.",
      source: "Intenção Paradoxal",
      type: ContentType.REFLECTION
    },
    {
      id: 'ins-2',
      text: "Uma mente acelerada à noite é sinal de um dia não processado. Reserve um 'tempo de preocupação' mais cedo.",
      source: "Controle de Estímulo",
      type: ContentType.ACTIONABLE
    },
    {
      id: 'ins-3',
      text: "Acordar é normal. O sofrimento vem do julgamento de que 'eu preciso dormir agora'.",
      source: "Aceitação do Sono",
      type: ContentType.REFLECTION
    }
  ],
  [Category.FOCUS]: [
    {
      id: 'foc-1',
      text: "Multitarefa é um mito. Você está apenas alternando rapidamente, o que diminui o QI. Faça uma coisa, mal se precisar, mas apenas uma.",
      source: "Tarefa Única",
      type: ContentType.ACTIONABLE
    },
    {
      id: 'foc-2',
      text: "A distração é muitas vezes uma fuga emocional. Que sentimento você está evitando ao checar o celular?",
      source: "Regulação Emocional",
      type: ContentType.REFLECTION
    },
    {
      id: 'foc-3',
      text: "A motivação segue a ação. Não espere sentir vontade. Comece pequeno para acionar o ciclo de dopamina.",
      source: "Ativação Comportamental",
      type: ContentType.ACTIONABLE
    }
  ],
  [Category.SOCIAL]: [
    {
      id: 'soc-1',
      text: "As pessoas focam nelas mesmas 99% do tempo. Elas não estão examinando cada movimento seu.",
      source: "Efeito Holofote",
      type: ContentType.REFLECTION
    },
    {
      id: 'soc-2',
      text: "Um silêncio constrangedor é uma responsabilidade compartilhada, não apenas sua para consertar.",
      source: "Reestruturação Cognitiva",
      type: ContentType.REFLECTION
    },
    {
      id: 'soc-3',
      text: "Faça uma pergunta aberta. Ouvir reduz a pressão de ter que performar.",
      source: "Mudança de Foco",
      type: ContentType.ACTIONABLE
    }
  ],
  [Category.SELF_ESTEEM]: [
    {
      id: 'est-1',
      text: "Você não precisa ser extraordinário para ser digno de amor e pertencimento.",
      source: "Valor Incondicional",
      type: ContentType.REFLECTION
    },
    {
      id: 'est-2',
      text: "Fale com você mesmo como falaria com um amigo querido. Você seria tão duro com ele?",
      source: "Técnica do Padrão Duplo",
      type: ContentType.ACTIONABLE
    },
    {
      id: 'est-3',
      text: "Sentir-se uma fraude muitas vezes significa que você está se desafiando, não que é incompetente.",
      source: "Mindset de Crescimento",
      type: ContentType.REFLECTION
    }
  ]
};