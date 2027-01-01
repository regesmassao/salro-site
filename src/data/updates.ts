export interface UpdateRelease {
  version: string;
  recommended?: boolean;
  sections: Array<{
    heading: string;
    items: string[];
  }>;
  entryUrl?: string;
  entryLabel?: string;
}

export interface ProductUpdateGroup {
  id: string;
  name: string;
  accent: string;
  releases: UpdateRelease[];
}

export const UPDATE_GROUPS: ProductUpdateGroup[] = [
  {
    id: 'site',
    name: 'Site Salro',
    accent: '#091835',
    releases: [
      {
        version: 'Atualização de 31/12/2026',
        recommended: true,
        entryUrl: 'https://salro.com.br/',
        entryLabel: 'Abrir o site',
        sections: [
          {
            heading: 'O que mudou hoje',
            items: [
              'Site em papel quase branco, marinho e pouco dourado, igual aos apps, sem tema escuro seguindo o aparelho.',
              'Por onde começar agora abre com Nisei, depois Sansei, Yonsei e Working Holiday.',
              'Página do Manual com Etapa 1 gratuita visível e carrossel de antes e depois para arrastar no seu ritmo.',
              'Vídeos dos apps corrigidos e com a frase certa: acesso simples, um toque e já abre, sem senha.',
              'Isotipo oficial no topo, no favicon e no meio do rodapé, com suporte visível.',
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'salario',
    name: 'Salro Salário',
    accent: '#CD9264',
    releases: [
      {
        version: 'Versão 6.7.19 — 01/01/2027',
        recommended: true,
        entryUrl: 'https://regesmassao.github.io/meu-salario-japao/',
        entryLabel: 'Entrar / Comprar (app pago)',
        sections: [
          {
            heading: 'O que mudou hoje',
            items: [
              'Agora o app avisa quando sai versão nova — atualizar é grátis, seus dados continuam salvos e você decide quando; nada é forçado.',
              'Quem está em versão antiga recebe esta ao abrir com internet; o aviso vale das próximas versões em diante.',
            ],
          },
        ],
      },
      {
        version: 'Versão 6.7.18 — 31/12/2026',
        entryUrl: 'https://regesmassao.github.io/meu-salario-japao/',
        entryLabel: 'Entrar / Comprar (app pago)',
        sections: [
          {
            heading: 'O que mudou hoje',
            items: [
              'Tela inicial curta e direta, com o número principal grande e atalhos claros.',
              'Papel quase branco, marinho e detalhe cobre; isotipo oficial no meio do rodapé, com versão e suporte visíveis.',
              'Login memorizado: entrou uma vez no ícone, abre direto nas próximas.',
              'Chave de sincronização escondida em bolinhas, com olho para mostrar e quadradinhos pequenos de copiar e colar em cada campo.',
            ],
          },
        ],
      },
      {
        version: 'Versão 6.2',
        entryUrl: 'https://regesmassao.github.io/meu-salario-japao/',
        entryLabel: 'Entrar / Comprar (app pago)',
        sections: [
          {
            heading: 'O que entrou de novo',
            items: [
              'O resumo do mês agora se atualiza sozinho a cada dia lançado — sem precisar apertar botão nenhum.',
              'Calculadora de cada mês, separada: dá pra simular sem mexer nos lançamentos de verdade.',
              'Comparação holerite × dias lançados: você vê lado a lado o que a empresa pagou e o que os seus dias somam — diferença aparece na hora.',
              'A leitura do holerite por foto ficou editável e reabrível: conferiu errado, corrige sem fotografar de novo.',
              'Desfazer com um toque, igual ao Excel: salvou errado, volta como estava.',
              'Botão próprio pra lançar bônus, sem misturar com o salário do mês.',
              'Copiar o dia anterior e lançar hayade (saída antecipada) como registro do dia.',
              'Exportar pra Excel (.xlsx) direto do aparelho.',
            ],
          },
          {
            heading: 'O que foi corrigido',
            items: [
              'Lançar o bônus pelo caminho do holerite escondia o resumo do mês — erro que qualquer pessoa cometeria. Agora o bônus tem caminho próprio e o resumo fica.',
              'O tipo do dia (trabalho, folga…) podia sumir em aparelho com versão antiga — corrigido e protegido.',
              'Toda estimativa (imposto municipal, seguro social) agora vem escrita ESTIMATIVA na tela — número estimado nunca se passa por valor exato.',
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'recibos',
    name: 'Salro Recibos',
    accent: '#B45309',
    releases: [
      {
        version: 'Versão 1.35.19 — 01/01/2027',
        recommended: true,
        entryUrl: 'https://regesmassao.github.io/-meus-recibos-jp/',
        entryLabel: 'Entrar / Comprar (app pago)',
        sections: [
          {
            heading: 'O que mudou hoje',
            items: [
              'Agora o app avisa quando sai versão nova — atualizar é grátis, seus dados continuam salvos e você decide quando; nada é forçado.',
              'Quem está em versão antiga recebe esta ao abrir com internet; o aviso vale das próximas versões em diante.',
            ],
          },
        ],
      },
      {
        version: 'Versão 1.35.18 — 01/01/2027',
        entryUrl: 'https://regesmassao.github.io/-meus-recibos-jp/',
        entryLabel: 'Entrar / Comprar (app pago)',
        sections: [
          {
            heading: 'O que foi corrigido',
            items: [
              'Os gastos do mês agora baixam do salário do mês anterior, que é o dinheiro que já entrou. Janeiro usa o salário de dezembro — o saldo não fica mais vermelho no começo do mês.',
              'Na tela inicial está escrito de qual mês é o salário usado no saldo.',
            ],
          },
        ],
      },
      {
        version: 'Versão 1.35.17 — 31/12/2026',
        entryUrl: 'https://regesmassao.github.io/-meus-recibos-jp/',
        entryLabel: 'Entrar / Comprar (app pago)',
        sections: [
          {
            heading: 'O que mudou hoje',
            items: [
              'Tela inicial curta com saldo do mês em destaque e atalhos claros.',
              'Papel quase branco e isotipo oficial no meio do rodapé, com versão e suporte visíveis.',
              'Login memorizado e chave escondida em bolinhas, com quadradinhos de copiar e colar por campo.',
              'Ponte com o Salário e leitura de recibo com linhas completas, para conferir item por item antes de salvar.',
            ],
          },
        ],
      },
      {
        version: 'Versão 1.32',
        entryUrl: 'https://regesmassao.github.io/-meus-recibos-jp/',
        entryLabel: 'Entrar / Comprar (app pago)',
        sections: [
          {
            heading: 'O que mudou',
            items: [
              'Ao tocar no +, as quatro portas aparecem de cara: Recibo · Conta · Transferência · Promoção. Agora você escolhe pelo que vai lançar, e a foto é uma opção dentro de cada porta.',
              'Novo botão Dinheiro vivo na Transferência: saque vira Yucho → Dinheiro vivo em dois toques; depósito é o caminho inverso.',
            ],
          },
          {
            heading: 'O que foi corrigido',
            items: [
              'No primeiro teste, a leitura com IA leu a conta de água mas lançou só o valor da água, sem somar o esgoto. Agora, em conta de utilidade (água, luz, gás), o total é o 合計金額 impresso — a soma dos componentes, nunca um pedaço sozinho.',
            ],
          },
        ],
      },
      {
        version: 'Versão 1.31',
        sections: [
          {
            heading: 'O que entrou de novo',
            items: [
              'Leitura com IA de verdade (Gemini, do Google): preenche loja, data, hora impressa, total, valor entregue, troco e categoria. Nada é salvo sozinho: você confere e toca em Salvar.',
              'Com a hora impressa, a trava de recibo duplicado ficou mais esperta: duas compras iguais no mesmo dia, em horas diferentes, não são mais tratadas como duplicado.',
              'Se a IA não responder (sem internet, por exemplo), o app avisa em linguagem simples e lê no aparelho — nada trava, nada se perde.',
            ],
          },
        ],
      },
      {
        version: 'Versão 1.30 (com ajuste 1.30.1)',
        sections: [
          {
            heading: 'O que entrou de novo',
            items: [
              'Botão grande Novo recibo no topo da tela Início: um toque e a câmera abre direto.',
              'Desfazer: salvou ou excluiu errado, aparece o botão Desfazer por alguns segundos — inclusive no outro aparelho da família.',
              'Suas contas como botões na Transferência (Yucho, Wise, Nomad, Nubank, Rakuten): montar a rota virou dois toques.',
            ],
          },
          {
            heading: 'O que foi corrigido',
            items: [
              'O ajuste 1.30.1 colocou o mesmo botão de novo recibo dentro do app, pra ninguém depender do atalho do iPhone.',
            ],
          },
        ],
      },
      {
        version: 'Versão 1.29',
        sections: [
          {
            heading: 'O que entrou de novo',
            items: [
              'Novo tipo de lançamento: Transferência — dinheiro que foi de uma conta sua pra outra (ex.: Yucho → Wise). Não entra nos totais de gasto.',
            ],
          },
          {
            heading: 'O que foi corrigido',
            items: [
              'O Top lugares agora ordena por visitas — quem você mais frequenta vem primeiro.',
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'central',
    name: 'Salro Central',
    accent: '#7C5CD6',
    releases: [
      {
        version: 'Versão 3.3.17 — 01/01/2027',
        recommended: true,
        entryUrl: 'https://regesmassao.github.io/salro-central/',
        entryLabel: 'Entrar / Comprar (app pago)',
        sections: [
          {
            heading: 'O que mudou hoje',
            items: [
              'Agora o app avisa quando sai versão nova — atualizar é grátis, seus dados continuam salvos e você decide quando; nada é forçado.',
              'Quem está em versão antiga recebe esta ao abrir com internet; o aviso vale das próximas versões em diante.',
            ],
          },
        ],
      },
      {
        version: 'Versão 3.3.16 — 31/12/2026',
        entryUrl: 'https://regesmassao.github.io/salro-central/',
        entryLabel: 'Entrar / Comprar (app pago)',
        sections: [
          {
            heading: 'O que mudou hoje',
            items: [
              'Central puxando os dados dos outros apps: Salário, Recibos, Meu IR e Vendas no mesmo painel.',
              'Medidor de Liberdade no automático, mostrando de onde vem cada sinal; também dá para escolher o nível na mão.',
              'Tela inicial curta, papel quase branco e isotipo oficial no meio do rodapé, com versão visível.',
              'Login memorizado, chaves escondidas em bolinhas e quadradinhos de copiar e colar por campo.',
            ],
          },
        ],
      },
      {
        version: 'Versão 3.1.1',
        entryUrl: 'https://regesmassao.github.io/salro-central/',
        entryLabel: 'Entrar / Comprar (app pago)',
        sections: [
          {
            heading: 'O que entrou de novo',
            items: [
              'Trava de abertura: a Central pede Face ID (ou PIN, como reserva) toda vez que abre.',
              'Esqueceu o PIN? Existe caminho de recuperação desde o primeiro dia.',
            ],
          },
          {
            heading: 'O que foi corrigido',
            items: [
              'Na 3.1.0, o desbloqueio funcionava, mas a tela da trava não sumia depois de abrir. A 3.1.1 corrigiu — destravou, entrou.',
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'manual-app',
    name: 'Salro Manual',
    accent: '#E60012',
    releases: [
      {
        version: 'Versão 1.17.15 — 01/01/2027',
        recommended: true,
        entryUrl: 'https://regesmassao.github.io/salro-manual/',
        entryLabel: 'Abrir o Manual',
        sections: [
          {
            heading: 'O que mudou hoje',
            items: [
              'Agora o app avisa quando sai versão nova — atualizar é grátis, seus dados continuam salvos e você decide quando; nada é forçado.',
              'Quem está em versão antiga recebe esta ao abrir com internet; o aviso vale das próximas versões em diante.',
            ],
          },
        ],
      },
      {
        version: 'Versão 1.17.14 — 01/01/2027',
        entryUrl: 'https://regesmassao.github.io/salro-manual/',
        entryLabel: 'Abrir o Manual',
        sections: [
          {
            heading: 'O que mudou hoje',
            items: [
              'Etapa 1 gratuita logo no começo: documentos de Nisei, Sansei, Yonsei e Working Holiday, com diagnóstico para descobrir o seu caminho.',
              'Entrada simples: comprou, chega um e-mail, um toque no botão e o Manual abre já liberado, sem decorar senha.',
              'Tela inicial curta, papel quase branco, detalhe vermelho Japão e isotipo oficial no meio do rodapé, com versão e suporte visíveis.',
              'Login memorizado no ícone: entrou uma vez, abre direto nas próximas.',
              'Se algo travar, o Manual avisa a Salro só com o erro técnico e a versão — sem nome, e-mail, senha, progresso ou valores — para corrigir mais rápido.',
            ],
          },
        ],
      },
      {
        version: 'Conteúdo versão 1.2',
        entryUrl: 'https://regesmassao.github.io/salro-manual/',
        entryLabel: 'Instalar / abrir esta versão',
        sections: [
          {
            heading: 'O que entrou de novo',
            items: [
              'Os 12 capítulos completos do Manual do Brasileiro no Japão, com progresso de leitura, checklists marcáveis e glossário pesquisável — e o capítulo 1 gratuito pra conhecer.',
              'História nova no capítulo de moradia: “O aluguel que eu achei que estava no débito automático” — o erro real, as 6 lições e o Erro nº 5 no capítulo 11.',
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'vendas',
    name: 'Salro Vendas',
    accent: '#D6540A',
    releases: [
      {
        version: 'Versão 1.5.14 — 01/01/2027',
        recommended: true,
        entryUrl: 'https://regesmassao.github.io/salro-vendas/',
        entryLabel: 'Entrar / Comprar (app pago)',
        sections: [
          {
            heading: 'O que mudou hoje',
            items: [
              'Agora o app avisa quando sai versão nova — atualizar é grátis, seus dados continuam salvos e você decide quando; nada é forçado.',
              'Quem está em versão antiga recebe esta ao abrir com internet; o aviso vale das próximas versões em diante.',
            ],
          },
        ],
      },
      {
        version: 'Versão 1.5.13 — 31/12/2026',
        entryUrl: 'https://regesmassao.github.io/salro-vendas/',
        entryLabel: 'Entrar / Comprar (app pago)',
        sections: [
          {
            heading: 'O que mudou hoje',
            items: [
              'Tela inicial curta respondendo se o negócio se paga, com lucro em destaque e atalhos claros.',
              'Papel quase branco, detalhe laranja e isotipo oficial no meio do rodapé, com versão e suporte visíveis.',
              'Login memorizado, chave escondida em bolinhas e quadradinhos de copiar e colar por campo.',
              'Código do app protegido no servidor: quem não comprou não baixa o app.',
            ],
          },
        ],
      },
      {
        version: 'Versão 1.2',
        sections: [
          {
            heading: 'O que esta versão faz',
            items: [
              'Registra vendas e campanhas com resumo claro do período — o placar do negócio sem planilha confusa.',
              'Backup na nuvem pelo mesmo sistema dos outros apps da família.',
              'Exporta pra Excel, com valores de verdade e totais conferíveis — iene e real nunca misturados na mesma coluna.',
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'meu-ir',
    name: 'Meu IR',
    accent: '#0B7A55',
    releases: [
      {
        version: 'Versão 32.13 — 01/01/2027',
        recommended: true,
        entryUrl: 'https://regesmassao.github.io/minha-declaracao-ir/',
        entryLabel: 'Entrar / Comprar (app pago)',
        sections: [
          {
            heading: 'O que mudou hoje',
            items: [
              'Agora o app avisa quando sai versão nova — atualizar é grátis, seus dados continuam salvos e você decide quando; nada é forçado.',
              'Quem está em versão antiga recebe esta ao abrir com internet; o aviso vale das próximas versões em diante.',
            ],
          },
        ],
      },
      {
        version: 'Versão 32.12 — 31/12/2026',
        entryUrl: 'https://regesmassao.github.io/minha-declaracao-ir/',
        entryLabel: 'Entrar / Comprar (app pago)',
        sections: [
          {
            heading: 'O que mudou hoje',
            items: [
              'Tela inicial curta com quanto você tem hoje em destaque e atalhos para a carteira.',
              'Cotações brasileiras pela chave brapi, guardada escondida em bolinhas no aparelho.',
              'Papel quase branco, detalhe verde-pinheiro e isotipo oficial no meio do rodapé, com versão visível.',
              'Login memorizado e quadradinhos de copiar e colar em cada campo.',
            ],
          },
        ],
      },
      {
        version: 'Versão atual',
        entryUrl: 'https://regesmassao.github.io/minha-declaracao-ir/',
        entryLabel: 'Entrar / Comprar (app pago)',
        sections: [
          {
            heading: 'O que o app faz',
            items: [
              'Organiza a declaração de IR dos investimentos no Brasil: posição em 31/12, preço médio, proventos e blocos prontos pra copiar e colar na declaração.',
              'Aba Carteira: quanto tem em cada ativo e classe, com alerta quando um ativo passa de 25% da carteira.',
              'Cotações automáticas dos ativos brasileiros, pra enxergar o valor de mercado ao lado do custo.',
              'Assistente de rebalanceamento só com aportes — sem vender nada, o próximo aporte corrige a rota.',
            ],
          },
        ],
      },
    ],
  },
];
