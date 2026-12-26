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
    id: 'salario',
    name: 'Salro Salário',
    accent: '#CD9264',
    releases: [
      {
        version: 'Versão 6.2',
        recommended: true,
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
        version: 'Versão 1.32',
        recommended: true,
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
        version: 'Versão 3.1.1',
        recommended: true,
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
        version: 'Conteúdo versão 1.2',
        recommended: true,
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
        version: 'Versão 1.2',
        recommended: true,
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
        version: 'Versão atual',
        recommended: true,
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
