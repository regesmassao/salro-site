export interface TrustSection {
  title: string;
  paragraphs?: string[];
  bullets?: string[];
}

export interface TrustPageData {
  slug: 'quem-faz' | 'seguranca' | 'privacidade' | 'termos';
  kicker: string;
  title: string;
  lead: string;
  summaryLabel: string;
  summaryText: string;
  updatedAt: string;
  sections: TrustSection[];
}

export const TRUST_PAGES: Record<TrustPageData['slug'], TrustPageData> = {
  'quem-faz': {
    slug: 'quem-faz',
    kicker: 'Quem faz',
    title: 'Feito por quem vive o caminho.',
    lead: 'A Salro não nasceu numa sala de reunião. Nasceu da vida real de um brasileiro no Japão — e continua sendo construída assim.',
    summaryLabel: 'Princípio fundador:',
    summaryText: 'pessoas primeiro. Dinheiro é consequência de ajudar — e é ferramenta, nunca o objetivo.',
    updatedAt: 'Última atualização: 25 de dezembro de 2026.',
    sections: [
      {
        title: 'Quem sou eu',
        paragraphs: [
          'Sou o Reges, brasileiro, moro no Japão com minha esposa e trabalho em fábrica. Como muita gente que chega aqui, eu me perdi em papelada, dinheiro e idioma: documento que faltava, imposto que ninguém avisou, holerite que eu não sabia ler.',
        ],
      },
      {
        title: 'Por que a Salro existe',
        paragraphs: [
          'Cada ferramenta da Salro nasceu de uma dor real minha: entender meu salário, saber para onde o dinheiro foi, acompanhar quanto já juntei, enxergar se a vida está progredindo e organizar a chegada de quem vem depois. Primeiro eu construo para mim e uso de verdade; depois vira produto para ajudar o próximo.',
        ],
      },
      {
        title: 'Como trabalhamos',
        bullets: [
          'Passo a passo, sem promessa milagrosa: sem garantia de visto, emprego ou riqueza fácil.',
          'Linguagem de leigo: pensado para qualquer pessoa, inclusive senhor de idade: botão grande, frase curta, o óbvio dito.',
          'Número honesto: estimativa marcada como estimativa; cálculo para bater com o documento real.',
          'Erros documentados: a jornada é registrada passo a passo — erro encontrado, correção feita — porque o caminho documentado também ajuda quem vem atrás.',
          'Tempo de volta: se uma ferramenta faz você perder tempo, ela está errada.',
        ],
      },
      {
        title: 'A frase da casa',
        paragraphs: [
          'Valorizando cada momento. É isso que a Salro tenta devolver para você: tempo e clareza para viver, não só para sobreviver à papelada.',
          'Acompanhe a jornada no Instagram @regesmassao e comece pelo Guia gratuito ou pela Etapa 1 gratuita do Manual.',
        ],
      },
    ],
  },
  seguranca: {
    slug: 'seguranca',
    kicker: 'Segurança',
    title: 'Proteção de verdade, explicada simples.',
    lead: 'Você não precisa entender de tecnologia. Precisa saber que sua conta e seus números estão protegidos — e como.',
    summaryLabel: 'Em uma frase:',
    summaryText:
      'cada usuário só vê os próprios dados, as chaves do servidor ficam só no servidor, você entra sem senha pelo e-mail da compra e o conteúdo pago só é liberado para quem realmente comprou.',
    updatedAt: 'Última atualização: 25 de dezembro de 2026.',
    sections: [
      {
        title: '1. Cada um só vê o que é seu',
        paragraphs: [
          'O banco de dados da Salro tem uma trava por usuário (chamada RLS): mesmo que algo falhe numa tela, o banco não entrega registro de outra pessoa. Sem login válido, a resposta é vazia.',
        ],
      },
      {
        title: '2. Chaves do servidor só no servidor',
        paragraphs: [
          'Senhas de banco e chaves do servidor da Salro nunca vão para o seu celular nem ficam no código dos aplicativos. Elas vivem só no servidor, que confere quem você é antes de responder. A sessão da sua conta e, se você configurar, a chave da sua ponte de sincronização ficam no seu aparelho; trate essa chave como senha e não a compartilhe.',
        ],
      },
      {
        title: '3. Entrada sem senha',
        paragraphs: [
          'Você entra pelo botão enviado ao e-mail da compra. Não há senha para esquecer, anotar em papel ou vazar. O link é de uso único e vence; se vencer, você pede outro dentro do produto.',
        ],
      },
      {
        title: '4. Conteúdo pago só para quem comprou',
        paragraphs: [
          'A liberação vem da confirmação de pagamento da Hotmart ou da Kiwify, conferida no servidor — não é o navegador que decide. Se houver reembolso ou contestação, o acesso é bloqueado. O código completo do aplicativo Vendas já é entregue só pelo servidor a quem comprou; os demais aplicativos estão sendo migrados para o mesmo padrão, um por vez, sem apagar dados de quem já usa.',
        ],
      },
      {
        title: '5. Seus dados continuam seus',
        paragraphs: [
          'Nos aplicativos de dados, você exporta para Excel quando quiser. A Salro não vende dados pessoais. Detalhes na página Privacidade.',
        ],
      },
      {
        title: '6. O que você pode fazer',
        bullets: [
          'Use o mesmo e-mail da compra para entrar.',
          'Não compartilhe o link de entrada nem o link e a chave da ponte de sincronização com ninguém.',
          'Desconfie de qualquer mensagem pedindo senha de banco ou pagamento fora da Hotmart/Kiwify em nome da Salro.',
        ],
      },
    ],
  },
  privacidade: {
    slug: 'privacidade',
    kicker: 'Privacidade',
    title: 'Seus dados são seus.',
    lead: 'Sem letra miúda escondida: aqui está, em português simples, onde seus dados ficam e o que a Salro faz — e não faz — com eles.',
    summaryLabel: 'Resumo em 3 linhas:',
    summaryText:
      'seus registros ficam primeiro no seu aparelho; a nuvem entra quando você usa conta, ponte de sincronização ou leitura por IA. A Salro não vende seus dados. Nos apps, você exporta seus dados para Excel quando quiser.',
    updatedAt: 'Última atualização: 25 de dezembro de 2026.',
    sections: [
      {
        title: '1. Dados no seu aparelho',
        paragraphs: [
          'Os aplicativos Salro guardam seus registros (salário, recibos, patrimônio, vendas) no armazenamento local do seu navegador/celular. Sem conta, sem ponte de sincronização e sem leitura por IA, esses registros não saem do seu aparelho.',
        ],
      },
      {
        title: '2. Conta, sincronização e pontes (quando você usa)',
        paragraphs: [
          'Se você criar conta ou entrar pelo link enviado ao e-mail da compra, os dados de acesso, compras, suporte e progresso do Manual são guardados em banco de dados na nuvem (Neon, em Singapura), acessado por um servidor próprio da Salro (Cloudflare Worker, rede global). O e-mail com link ou código de entrada é enviado pela Resend, que armazena dados nos Estados Unidos. Cada usuário só enxerga os próprios dados no banco da Salro: ele tem trava por usuário (RLS) e o servidor confere sua sessão antes de entregar qualquer registro.',
          'Alguns aplicativos também têm uma ponte opcional de sincronização: se você configurar o link e a chave, uma cópia dos registros — no Recibos, inclusive fotos — vai para o seu Google Drive por um script do Google Apps Script. Quem tiver o link e a chave dessa ponte pode ler e gravar essa cópia; trate a chave como senha. No Recibos, tocar em “ler com IA” envia a foto por essa ponte para leitura pelo Google Gemini; confira os campos antes de salvar. A Salro ainda está auditando retenção e condições dessa leitura e não promete que a foto nunca seja retida pelo Google.',
          'O site e os aplicativos são hospedados no GitHub Pages, que pode registrar endereço IP e dados técnicos de visita. Vídeos e contador usam Cloudflare Workers.',
        ],
      },
      {
        title: '3. Compra e pagamento',
        paragraphs: [
          'O pagamento é feito na Hotmart ou na Kiwify. A Salro recebe dessas plataformas o e-mail usado, produto, valor, identificação e status do pedido, para liberar ou bloquear seu acesso. Hotmart e Kiwify também tratam os dados da conta e do pagamento nas próprias plataformas. Dados de cartão e Pix ficam com a plataforma de pagamento — a Salro não recebe nem guarda número de cartão.',
        ],
      },
      {
        title: '4. Suporte e feedback',
        paragraphs: [
          'Quando você manda mensagem pelo suporte dentro do Manual, guardamos a mensagem e o e-mail para responder. Contadores próprios no Manual e nas páginas do Guia registram evento, página ou categoria e versão, sem nome ou valor no conteúdo enviado; como em qualquer site, o servidor também recebe dados técnicos da conexão, como endereço IP. O campo “o que faltou?” guarda o texto que você escrever — não coloque dado pessoal nele.',
        ],
      },
      {
        title: '5. Armazenamento local e cookies técnicos',
        paragraphs: [
          'Site e apps usam armazenamento local do navegador para lembrar suas escolhas (tema claro/escuro, sacola, sessão e seus registros). Não usamos isso para vender publicidade nem colocamos rastreadores de publicidade de terceiros no site ou nos aplicativos.',
        ],
      },
      {
        title: '6. O que a Salro não faz',
        bullets: [
          'Não vende nem aluga seus dados pessoais.',
          'Não compartilha seus registros financeiros com terceiros para marketing.',
          'Não pede senha de banco, de e-mail ou de órgãos oficiais.',
        ],
      },
      {
        title: '7. Seus direitos e como pedir',
        paragraphs: [
          'Nos aplicativos de dados, você pode exportar para Excel. Para pedir acesso, correção ou exclusão dos dados ligados à sua conta, fale pelo suporte dentro do Manual ou pelo Instagram @regesmassao. A exclusão é feita manualmente após conferirmos que o pedido é seu — não prometemos exclusão automática instantânea, porque hoje ela não existe; prometemos tratar o pedido com seriedade e responder pelo mesmo canal.',
        ],
      },
      {
        title: '8. Mudanças nesta página',
        paragraphs: [
          'Se a forma de tratar dados mudar, esta página é atualizada e a data no fim dela muda junto.',
        ],
      },
    ],
  },
  termos: {
    slug: 'termos',
    kicker: 'Termos de uso',
    title: 'Regras claras, sem pegadinha.',
    lead: 'O que você compra, como acessa, qual é a garantia e onde estão os limites — dito antes, não depois.',
    summaryLabel: 'Resumo:',
    summaryText:
      'produto digital com pagamento único, acesso pelo e-mail da compra sem decorar senha, garantia de 7 dias e atualizações do produto comprado sem custo extra. Estimativa é estimativa; documento oficial é a verdade.',
    updatedAt: 'Última atualização: 25 de dezembro de 2026.',
    sections: [
      {
        title: '1. O que são os produtos',
        paragraphs: [
          'A Salro vende produtos digitais: o Manual no Japão e os aplicativos Salário, Recibos, Meu IR, Central e Vendas. A Etapa 1 do Manual e o Guia são gratuitos. Os preços são mostrados antes da compra, em real, e o pagamento é feito na Hotmart ou na Kiwify (Pix ou cartão).',
        ],
      },
      {
        title: '2. Acesso depois da compra',
        paragraphs: [
          'Após a compra, você recebe um e-mail com botão de entrada: um toque e o produto abre liberado, sem decorar senha. Se o botão vencer, dentro do produto você pede um novo link informando o e-mail da compra. O acesso é pessoal e ligado ao e-mail da compra.',
        ],
      },
      {
        title: '3. Garantia de 7 dias',
        paragraphs: [
          'Se o produto não servir para você, peça o reembolso dentro de 7 dias da compra, pelas regras da plataforma de pagamento, e receba seu dinheiro de volta. Em caso de reembolso ou contestação de pagamento (chargeback), o acesso ao produto é bloqueado.',
        ],
      },
      {
        title: '4. Atualizações',
        paragraphs: [
          'Quem compra recebe as atualizações futuras daquele produto sem custo adicional. Isso não é promessa de acesso vitalício nem de que o produto existirá para sempre na mesma forma: é o compromisso de não cobrar de novo pela evolução do que você já comprou.',
        ],
      },
      {
        title: '5. Números, estimativas e documentos oficiais',
        paragraphs: [
          'Os apps calculam para bater com seus documentos reais (por exemplo, o holerite), mas todo valor previsto é marcado como estimativa e pode mudar quando a cobrança oficial chegar. A verdade final é sempre o documento oficial: holerite, boleto, carta da prefeitura e extrato. Confira antes de decidir.',
        ],
      },
      {
        title: '6. Limites honestos',
        paragraphs: [
          'O Manual e os apps organizam sua vida e suas contas; eles não substituem orientação jurídica, contábil ou de órgãos oficiais, e não garantem visto, emprego, apartamento ou resultado financeiro. Decisões oficiais dependem dos órgãos, empresas e profissionais responsáveis.',
        ],
      },
      {
        title: '7. Uso justo',
        paragraphs: [
          'Não revenda, não redistribua o conteúdo pago e não compartilhe seu acesso. Isso protege quem pagou e mantém o preço justo para os próximos.',
        ],
      },
      {
        title: '8. Suporte',
        paragraphs: [
          'O suporte é pelo canal dentro do produto e pelo Instagram @regesmassao. Não prometemos prazo de resposta que não possamos cumprir; prometemos responder com seriedade.',
        ],
      },
    ],
  },
};
