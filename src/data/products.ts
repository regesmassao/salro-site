import type { ProductSlug } from './ofertas';

export interface ProductVideo {
  title: string;
  src: string;
  poster: string;
  caption: string;
  ariaLabel: string;
  autoplay?: boolean;
}

export interface ProductFeature {
  title: string;
  description: string;
}

export interface ProductFaq {
  question: string;
  answer: string;
}

export interface ProductData {
  slug: ProductSlug;
  name: string;
  shortName: string;
  kicker: string;
  tagline: string;
  heroTitle: string;
  heroLead: string;
  accent: string;
  coverImage: string;
  coverAlt: string;
  priceNote: string;
  afterPrice?: string;
  seals: string;
  ctaLabel: string;
  entryLabel: string;
  entryUrl: string;
  checkoutMode: 'configurator' | 'extra-bag' | 'combo-optional';
  painTitle: string;
  pains: string[];
  painSummary: string;
  featuresTitle: string;
  features: ProductFeature[];
  faqs: ProductFaq[];
  trustFourthTitle: string;
  trustFourthText: string;
  mathTitle: string;
  mathRows: Array<{ label: string; value: string }>;
  mathSummary: string;
  videos: ProductVideo[];
}

export const PRODUCTS: ProductData[] = [
  {
    slug: 'manual',
    name: 'Manual no Japão',
    shortName: 'Manual',
    kicker: 'Manual do Brasileiro no Japão',
    tagline: 'Do embarque aos primeiros 5 anos, na ordem certa. Etapa 1 grátis.',
    heroTitle: 'Quanto vale 5 anos da sua vida?',
    heroLead:
      'Cinco anos de vida dentro de um único manual: do embarque aos primeiros 5 anos no Japão, na ordem certa de fazer cada coisa, em português simples.',
    accent: '#E60012',
    coverImage: '/images/foto-manual.webp',
    coverAlt: 'Capa do produto Manual no Japão',
    priceNote: 'primeiros 100 · depois R$ 997',
    afterPrice: 'depois R$ 997',
    seals: 'Pix e cartão no Brasil · Garantia de 7 dias · Acesso no celular, sem digitar senha',
    ctaLabel: 'Montar meu pedido — a partir de R$ 197',
    entryLabel: 'Ler a Etapa 1 grátis primeiro',
    entryUrl: 'https://regesmassao.github.io/salro-manual/',
    checkoutMode: 'configurator',
    painTitle: 'E se eu chegar e não souber nem por onde começar?',
    pains: [
      '“Quanto dinheiro eu preciso levar até o primeiro salário cair — e até o segundo?”',
      '“O que eu faço primeiro: prefeitura, banco, celular ou moradia?”',
      '“E se eu assinar um aluguel sem entender o que estou pagando?”',
      '“Como funciona o salário: o que desconta, o que sobra, o que é cada linha do holerite?”',
      '“Ouvi falar de um imposto que chega no segundo ano. Quanto é? Quando vem?”',
    ],
    painSummary:
      'Essas dúvidas não são falta de inteligência. São falta de ordem. Quem chega sem ordem resolve tudo ao mesmo tempo, cansado da viagem, com o relógio correndo e o dinheiro saindo. O Manual é a ordem: a Ordem da Chegada, do embarque aos primeiros 5 anos.',
    featuresTitle: 'O que você recebe: os 12 capítulos',
    features: [
      {
        title: 'Etapa 1 gratuita, antes de comprar.',
        description:
          'Descubra seu caminho (nisei, sansei, yonsei ou Working Holiday) e junte os documentos certos, com checklist para marcar o que já fez.',
      },
      {
        title: 'Capítulos 1 a 4.',
        description:
          'Antes de sair do Brasil, primeiros 14 dias, moradia sem armadilha e como o trabalho funciona.',
      },
      {
        title: 'Capítulos 5 a 8.',
        description:
          'Salário e holerite linha por linha, saúde, transporte e vida prática sem travar.',
      },
      {
        title: 'Capítulos 9 a 12.',
        description:
          'Idioma e cultura da vida real, família, erros que custam caro, checklists e glossário.',
      },
      {
        title: 'Checklists e exemplos com número.',
        description:
          'Listas curtas para marcar no celular e exemplos preenchidos. Valor que pode mudar vem marcado como ESTIMATIVA.',
      },
    ],
    faqs: [
      {
        question: 'Isso é golpe? Como sei que vou receber?',
        answer:
          'Você paga pela plataforma (Hotmart ou Kiwify), no Pix ou no cartão. Depois da compra, chega um e-mail da Salro: toque em “Entrar no Manual agora” e o Manual abre liberado, sem digitar senha. Antes de pagar, leia a Etapa 1 e o capítulo 1 grátis. E você tem 7 dias de garantia.',
      },
      {
        question: 'Eu já vi vídeo de graça na internet. Por que pagar?',
        answer:
          'Vídeo solto mostra pedaço. O problema não é falta de vídeo: é falta de ordem. Aqui os 5 anos vêm na sequência, com checklist e exemplo, em um lugar só, escrito por quem viveu. Se os vídeos já fecharam seu plano, não compre. Se ainda tem buraco, é esse buraco que o Manual fecha.',
      },
      {
        question: 'Serve para turista?',
        answer:
          'Não. Este Manual é para quem vai morar e trabalhar no Japão. Turista tem outra viagem e outras regras. Não compre para turismo.',
      },
      {
        question: 'Vocês garantem emprego, visto ou apartamento?',
        answer:
          'Não. Nenhum manual sério garante isso. O Manual organiza sua chegada e suas decisões. Visto, emprego e contrato dependem dos órgãos oficiais, da empresa e da imobiliária — e o Manual manda confirmar na fonte oficial onde o assunto é oficial.',
      },
      {
        question: 'Não sei mexer bem no celular. Vou conseguir?',
        answer:
          'O Manual foi feito pensando em leigo, inclusive senhor de idade: letra legível, frase curta, botão grande. Se você sabe abrir uma mensagem e tocar em um link, você consegue. E tem suporte dentro do próprio Manual.',
      },
      {
        question: 'O Manual está completo?',
        answer:
          'Sim. O Manual está completo, com a Etapa 1 gratuita e os 12 capítulos. Quem comprar agora recebe as próximas atualizações deste produto sem custo extra.',
      },
      {
        question: 'Preciso comprar os apps também?',
        answer:
          'Não. Os apps são opcionais: você escolhe aqui e o combo já vai pronto para o pagamento, sem marcar nada de novo. O Manual é completo sozinho. App é para quem quer executar no celular o que o Manual ensina.',
      },
    ],
    trustFourthTitle: 'Seus dados não são vendidos',
    trustFourthText:
      'A Salro não vende seus dados. O pagamento é feito na Hotmart ou na Kiwify, sem a Salro guardar seu cartão.',
    mathTitle: 'Você escolhe, o total muda na hora, só paga no final',
    mathRows: [
      { label: 'Primeiros 100 leitores', value: 'R$ 197,00' },
      { label: 'Depois dos 100', value: 'R$ 997,00' },
      { label: 'R$ 197 ÷ 5 anos que o Manual cobre', value: 'R$ 39,40 por ano' },
      { label: 'R$ 197 ÷ 60 meses', value: 'R$ 3,28 por mês' },
    ],
    mathSummary:
      'Não é mensalidade: é pagamento único. A conta é só para você enxergar o tamanho do investimento perto do tamanho do que ele protege: um único erro de ordem — aluguel assinado sem entender, imposto do segundo ano sem reserva, um dia de trabalho perdido — custa mais que o Manual inteiro.',
    videos: [
      {
        title: 'Vídeo — veja o Manual por dentro',
        src: 'https://salro-videos.salro.workers.dev/manual-v2.mp4',
        poster: 'https://salro-videos.salro.workers.dev/manual-v2-poster.jpg',
        caption:
          'Veja por dentro e depois monte seu pedido passo a passo: Etapa 1 grátis → diagnóstico → 12 capítulos → acesso pelo botão do e-mail.',
        ariaLabel: 'Vídeo — veja o Manual por dentro',
        autoplay: true,
      },
      {
        title: 'Vídeo narrado — tour completo do Manual (54s)',
        src: 'https://salro-videos.salro.workers.dev/manual-narrado-v3.mp4',
        poster: 'https://salro-videos.salro.workers.dev/manual-narrado-v3-poster.jpg',
        caption:
          'Tour narrado: Etapa 1 grátis → diagnóstico → 12 capítulos → progresso salvo → acesso pelo botão do e-mail.',
        ariaLabel: 'Vídeo narrado do Manual',
      },
    ],
  },
  {
    slug: 'salario',
    name: 'Salário',
    shortName: 'Salário',
    kicker: 'App Salário · quanto ganho',
    tagline: 'Quanto você ganha, fiel ao holerite. Sem conta de cabeça.',
    heroTitle: 'Você sabe quanto realmente ganha?',
    heroLead:
      'O holerite vem em japonês, cheio de desconto. O Salro Salário acompanha suas horas e mostra seu salário mês a mês, fiel ao que chega no holerite.',
    accent: '#CD9264',
    coverImage: '/images/foto-salario.webp',
    coverAlt: 'Capa do produto Salro Salário',
    priceNote: 'lançamento · depois R$ 99,30',
    afterPrice: 'depois R$ 99,30',
    seals: 'Pix e cartão no Brasil · Garantia de 7 dias · Acesso no celular, sem digitar senha',
    ctaLabel: 'Quero o Salro Salário por R$ 49,60',
    entryLabel: 'Já comprou? Entrar no Salário',
    entryUrl: 'https://regesmassao.github.io/meu-salario-japao/',
    checkoutMode: 'combo-optional',
    painTitle: 'A dor de quem trabalha e não enxerga o salário',
    pains: [
      '“Trabalhei o mês inteiro e não sei quanto vai cair.”',
      '“O holerite está em japonês: o que é cada desconto?”',
      '“Fiz hora extra, mas não sei se pagaram certo.”',
      '“Meu mês não começa no dia 1 — e nenhuma planilha respeita isso.”',
    ],
    painSummary:
      'Sem enxergar o salário, você não planeja nada: nem a reserva, nem a remessa, nem o imposto do segundo ano. O Salário transforma o holerite em número claro, no seu celular.',
    featuresTitle: 'O que o app faz',
    features: [
      {
        title: 'Ponto manual, do seu jeito.',
        description:
          'Você marca entrada e saída tocando no botão. Sem rastreio escondido: o ponto é seu.',
      },
      {
        title: 'Fiel ao holerite.',
        description:
          'Valor da hora, adicionais e descontos do jeito que chegam no papel, com a porcentagem de cada parte.',
      },
      {
        title: 'Seu mês, suas datas.',
        description:
          'Você define quando seu mês começa e fecha — funcionário ou autônomo, cada um com seu ciclo.',
      },
      {
        title: 'Ocultar valores.',
        description:
          'Um toque no olho e os números somem da tela. Só os números: o resto continua legível.',
      },
      {
        title: 'Exporta para Excel.',
        description: 'Seus dados saem do app quando você quiser, direto do celular.',
      },
    ],
    faqs: [
      {
        question: 'Preciso saber japonês para usar?',
        answer:
          'Não. O app é em português simples, pensado para leigo. Os termos do holerite aparecem explicados.',
      },
      {
        question: 'Ele calcula igual ao holerite da empresa?',
        answer:
          'Ele foi feito para ficar fiel ao holerite: mesma conta, mesmos descontos. Se a empresa mudar uma regra, você ajusta os valores no app. Estimativa vem sempre marcada como ESTIMATIVA.',
      },
      {
        question: 'Meus dados ficam onde?',
        answer:
          'Primeiro no seu celular. Sua conta Salro guarda o acesso; se você configurar a ponte de sincronização, uma cópia vai para o seu Google Drive. Você exporta para Excel quando quiser. A Salro não vende seus dados.',
      },
      {
        question: 'E se eu trocar de celular?',
        answer:
          'Sua conta Salro guarda seu acesso. Comprou uma vez, o app fica liberado no seu e-mail, em qualquer celular.',
      },
      {
        question: 'O app está completo?',
        answer:
          'Sim para o trabalho do dia a dia, com cálculo conferido contra o holerite. Quem comprar agora recebe as próximas atualizações deste produto sem custo extra.',
      },
    ],
    trustFourthTitle: 'Você leva seus dados',
    trustFourthText: 'Exporte para Excel quando quiser. A Salro não vende seus dados.',
    mathTitle: 'R$ 49,60 — a conta mostrada inteira',
    mathRows: [
      { label: 'Preço de lançamento', value: 'R$ 49,60' },
      { label: 'Depois do lançamento', value: 'R$ 99,30' },
      { label: 'R$ 49,60 ÷ 12 meses de uso', value: 'R$ 4,13 por mês' },
    ],
    mathSummary:
      'Pagamento único, não é mensalidade. A conta mostra o tamanho: menos que um café por mês para enxergar seu salário inteiro, todo mês.',
    videos: [
      {
        title: 'Vídeo — veja o Salário por dentro',
        src: 'https://salro-videos.salro.workers.dev/salario-v2.mp4',
        poster: 'https://salro-videos.salro.workers.dev/salario-v2-poster.jpg',
        caption:
          'Veja por dentro: o mês antes do holerite → ponto de um toque → cada desconto com sua % → acesso pelo botão do e-mail.',
        ariaLabel: 'Vídeo — veja o Salário por dentro',
        autoplay: true,
      },
      {
        title: 'Vídeo narrado — tour completo do Salário (52s)',
        src: 'https://salro-videos.salro.workers.dev/salario-narrado-v2.mp4',
        poster: 'https://salro-videos.salro.workers.dev/salario-narrado-v2-poster.jpg',
        caption:
          'Tour narrado: o mês antes do holerite → ponto de um toque → descontos com % → seu ciclo → acesso pelo botão do e-mail.',
        ariaLabel: 'Vídeo narrado do Salário',
      },
    ],
  },
  {
    slug: 'recibos',
    name: 'Recibos',
    shortName: 'Recibos',
    kicker: 'App Recibos · pra onde foi',
    tagline: 'Pra onde foi seu dinheiro, recibo por recibo.',
    heroTitle: 'Pra onde foi o seu dinheiro?',
    heroLead:
      'Mercado, konbini, farmácia: o dinheiro sai em recibo pequeno e some. O Salro Recibos lê a foto do recibo e mostra o mês fechando, sem planilha.',
    accent: '#B45309',
    coverImage: '/images/foto-recibos.webp',
    coverAlt: 'Capa do produto Salro Recibos',
    priceNote: 'lançamento · depois R$ 119,40',
    afterPrice: 'depois R$ 119,40',
    seals: 'Pix e cartão no Brasil · Garantia de 7 dias · Acesso no celular, sem digitar senha',
    ctaLabel: 'Quero o Salro Recibos por R$ 59,70',
    entryLabel: 'Já comprou? Entrar no Recibos',
    entryUrl: 'https://regesmassao.github.io/-meus-recibos-jp/',
    checkoutMode: 'combo-optional',
    painTitle: 'A dor de quem ganha e não vê pra onde foi',
    pains: [
      '“O salário caiu, mas no fim do mês não sobrou nada. Pra onde foi?”',
      '“Recibo em japonês eu nem leio: jogo fora e perco o controle.”',
      '“Planilha eu até começo, mas não mantenho nem uma semana.”',
      '“Não sei quanto gasto de mercado, nem quanto sobra de verdade.”',
    ],
    painSummary:
      'Quem não vê pra onde foi, repete o mês seguinte igual. O Recibos mostra cada gasto com a porcentagem do total: o olho enxerga na hora onde o dinheiro está vazando.',
    featuresTitle: 'O que o app faz',
    features: [
      {
        title: 'Foto do recibo, leitura automática.',
        description:
          'Você fotografa, o app lê os valores e mostra para você conferir e corrigir antes de salvar. Nada entra sem sua conferência.',
      },
      {
        title: 'Mês fechando sozinho.',
        description: 'Totais por categoria, cada uma com sua porcentagem do gasto do mês.',
      },
      {
        title: 'Seu mês, suas datas.',
        description: 'Começo e fechamento do mês do seu jeito, igual ao seu salário.',
      },
      {
        title: 'Ocultar valores.',
        description: 'Um toque no olho e os números somem da tela.',
      },
      {
        title: 'Exporta para Excel.',
        description: 'Seus dados saem do app quando você quiser, direto do celular.',
      },
    ],
    faqs: [
      {
        question: 'A leitura da foto erra?',
        answer:
          'Pode errar — por isso nada é salvo sem você conferir. O app mostra o que leu em tela editável; campo que não deu para ler fica em branco, nunca inventado.',
      },
      {
        question: 'Preciso fotografar tudo?',
        answer:
          'Só o que você quer controlar. Comece pelo mercado: é onde a maioria descobre o vazamento.',
      },
      {
        question: 'Meus dados ficam onde?',
        answer:
          'Primeiro no seu celular. Sua conta Salro guarda o acesso; se você configurar a ponte de sincronização, uma cópia vai para o seu Google Drive. Você exporta para Excel quando quiser. A Salro não vende seus dados.',
      },
      {
        question: 'E se eu trocar de celular?',
        answer:
          'Sua conta Salro guarda seu acesso: comprou uma vez, o app fica liberado no seu e-mail.',
      },
      {
        question: 'O app está completo?',
        answer:
          'É o app que mais está evoluindo. Compre pelo que ele já faz hoje; as melhorias chegam como atualização sem custo extra para quem comprou no lançamento.',
      },
    ],
    trustFourthTitle: 'Você leva seus dados',
    trustFourthText: 'Exporte para Excel quando quiser. A Salro não vende seus dados.',
    mathTitle: 'R$ 59,70 — a conta mostrada inteira',
    mathRows: [
      { label: 'Preço de lançamento', value: 'R$ 59,70' },
      { label: 'Depois do lançamento', value: 'R$ 119,40' },
      { label: 'R$ 59,70 ÷ 12 meses de uso', value: 'R$ 4,98 por mês' },
    ],
    mathSummary:
      'Pagamento único, não é mensalidade. Se o app te mostrar um único vazamento de mercado por mês, ele já se pagou.',
    videos: [
      {
        title: 'Vídeo — veja o Recibos por dentro',
        src: 'https://salro-videos.salro.workers.dev/recibos-v2.mp4',
        poster: 'https://salro-videos.salro.workers.dev/recibos-v2-poster.jpg',
        caption:
          'Veja por dentro: pra onde foi o dinheiro → foto do recibo → categorias em % → acesso pelo botão do e-mail.',
        ariaLabel: 'Vídeo — veja o Recibos por dentro',
        autoplay: true,
      },
      {
        title: 'Vídeo narrado — tour completo do Recibos (53s)',
        src: 'https://salro-videos.salro.workers.dev/recibos-narrado-v2.mp4',
        poster: 'https://salro-videos.salro.workers.dev/recibos-narrado-v2-poster.jpg',
        caption:
          'Tour narrado: pra onde foi → foto do recibo → você confere → histórico → acesso pelo botão do e-mail.',
        ariaLabel: 'Vídeo narrado do Recibos',
      },
    ],
  },
  {
    slug: 'meu-ir',
    name: 'Meu IR',
    shortName: 'Meu IR',
    kicker: 'App Meu IR · quanto tenho',
    tagline: 'Quanto você já tem, crescendo mês a mês.',
    heroTitle: 'Quanto você tem — e o que declarar?',
    heroLead:
      'Dinheiro no Brasil e no Japão, imposto dos dois lados. O Salro Meu IR organiza seu patrimônio e sua declaração ano a ano, sem você virar contador.',
    accent: '#0B7A55',
    coverImage: '/images/foto-meu-ir.webp',
    coverAlt: 'Capa do produto Salro Meu IR',
    priceNote: 'lançamento · depois R$ 149,70',
    afterPrice: 'depois R$ 149,70',
    seals: 'Pix e cartão no Brasil · Garantia de 7 dias · Acesso no celular, sem digitar senha',
    ctaLabel: 'Quero o Salro Meu IR por R$ 74,80',
    entryLabel: 'Já comprou? Entrar no Meu IR',
    entryUrl: 'https://regesmassao.github.io/minha-declaracao-ir/',
    checkoutMode: 'combo-optional',
    painTitle: 'A dor de quem tem patrimônio e medo do imposto',
    pains: [
      '“Tenho conta e investimento no Brasil e moro no Japão. Declaro onde?”',
      '“Todo ano pago contador e continuo sem entender nada.”',
      '“Não sei quanto tenho no total: um pedaço em cada lugar.”',
      '“Tenho medo de declarar errado e cair em problema nos dois países.”',
    ],
    painSummary:
      'Patrimônio espalhado sem mapa vira ansiedade todo ano. O Meu IR junta o retrato: quanto você tem, onde está e o que entra na declaração, ano a ano.',
    featuresTitle: 'O que o app faz',
    features: [
      {
        title: 'Patrimônio em um lugar só.',
        description:
          'Contas e investimentos do Brasil e do Japão no mesmo retrato, cada parte com sua porcentagem do total.',
      },
      {
        title: 'Declaração ano a ano.',
        description: 'O histórico organizado para você não recomeçar do zero a cada ano.',
      },
      {
        title: 'R$ e ¥ sempre separados.',
        description:
          'Moeda diferente nunca é somada como se fosse a mesma. Conversão só com a taxa mostrada.',
      },
      {
        title: 'Meta de liberdade — definida por você.',
        description:
          'Você escolhe o valor da sua meta (o app começa com R$ 2 milhões só como exemplo) e a barra mostra quanto já andou e quanto falta, em %.',
      },
      {
        title: 'Exporta para Excel.',
        description: 'Seus dados saem do app quando você quiser, direto do celular.',
      },
    ],
    faqs: [
      {
        question: 'O app substitui o contador?',
        answer:
          'Não. Ele organiza seus números e sua declaração para você chegar ao contador (ou à declaração) com tudo na mão. Decisão fiscal definitiva se confirma com profissional habilitado.',
      },
      {
        question: 'Serve para quem só tem conta no Brasil?',
        answer: 'Serve. O retrato começa com o que você tem hoje e cresce com você.',
      },
      {
        question: 'Meus dados ficam onde?',
        answer:
          'Primeiro no seu celular. Sua conta Salro guarda o acesso; se você configurar a ponte de sincronização, uma cópia vai para o seu Google Drive. Você exporta para Excel quando quiser. A Salro não vende seus dados.',
      },
      {
        question: 'E se eu trocar de celular?',
        answer:
          'Sua conta Salro guarda seu acesso: comprou uma vez, o app fica liberado no seu e-mail.',
      },
      {
        question: 'O app está completo?',
        answer:
          'Ele já organiza patrimônio e declaração. As melhorias chegam como atualização sem custo extra para quem comprou no lançamento.',
      },
    ],
    trustFourthTitle: 'Você leva seus dados',
    trustFourthText: 'Exporte para Excel quando quiser. A Salro não vende seus dados.',
    mathTitle: 'R$ 74,80 — a conta mostrada inteira',
    mathRows: [
      { label: 'Preço de lançamento', value: 'R$ 74,80' },
      { label: 'Depois do lançamento', value: 'R$ 149,70' },
      { label: 'Contador por declaração (ESTIMATIVA)', value: 'cerca de R$ 150 por ano' },
      { label: 'R$ 74,80 ÷ 12 meses', value: 'R$ 6,23 por mês' },
    ],
    mathSummary:
      'Pagamento único, não é mensalidade. Um contador costuma cobrar cerca de R$ 150 por declaração (ESTIMATIVA, varia por caso); o app serve todo ano, e você chega na declaração sabendo seus números.',
    videos: [
      {
        title: 'Vídeo — veja o Meu IR por dentro',
        src: 'https://salro-videos.salro.workers.dev/meu-ir-v2.mp4',
        poster: 'https://salro-videos.salro.workers.dev/meu-ir-v2-poster.jpg',
        caption:
          'Veja por dentro: patrimônio numa tela → meta em % → ano organizado → acesso pelo botão do e-mail.',
        ariaLabel: 'Vídeo — veja o Meu IR por dentro',
        autoplay: true,
      },
      {
        title: 'Vídeo narrado — tour completo do Meu IR (53s)',
        src: 'https://salro-videos.salro.workers.dev/meu-ir-narrado-v3.mp4',
        poster: 'https://salro-videos.salro.workers.dev/meu-ir-narrado-v3-poster.jpg',
        caption:
          'Tour narrado: patrimônio numa tela → aportes → sua meta, definida por você → ano organizado → acesso pelo botão do e-mail.',
        ariaLabel: 'Vídeo narrado do Meu IR',
      },
    ],
  },
  {
    slug: 'central',
    name: 'Central',
    shortName: 'Central',
    kicker: 'App Central · a vida está progredindo',
    tagline: 'A vida está progredindo? Tudo em um painel só, ¥ e R$ separados.',
    heroTitle: 'A vida está progredindo?',
    heroLead:
      'Salário em um lugar, gastos em outro, investimentos em outro. A Salro Central junta tudo em um painel só — e você enxerga, em segundos, se o esforço está virando progresso.',
    accent: '#7C5CD6',
    coverImage: '/images/foto-central.webp',
    coverAlt: 'Capa do produto Central: casal olhando o mapa-múndi violeta da vida reunida em um painel',
    priceNote: 'lançamento · pagamento único',
    seals: 'Garantia de 7 dias · Acesso no celular, sem digitar senha · ¥ e R$ sempre separados',
    ctaLabel: 'Quero a Salro Central por R$ 67,40',
    entryLabel: 'Já comprou? Entrar na Central',
    entryUrl: 'https://regesmassao.github.io/salro-central/',
    checkoutMode: 'extra-bag',
    painTitle: 'A dor de trabalhar muito e não enxergar o conjunto',
    pains: [
      '“Ganho em iene, gasto em iene, invisto em real. No fim do mês, avancei ou só rodei?”',
      '“Cada app mostra um pedaço. Ninguém me mostra a foto inteira.”',
      '“Mandei dinheiro pro Brasil, mas não sei quanto já foi no total.”',
      '“Trabalho 12 horas por dia. Preciso saber se isso está valendo a pena.”',
    ],
    painSummary:
      'Sem o conjunto, cada número solto engana: um mês bom de salário esconde um mês ruim de gasto. A Central é a foto inteira, sempre com ¥ e R$ separados — porque misturar as duas moedas é onde a conta mente.',
    featuresTitle: 'O que o app faz',
    features: [
      {
        title: 'Painel da Vida.',
        description:
          'Salário, gastos e patrimônio consolidados em uma tela só, com a porcentagem de cada parte.',
      },
      {
        title: '¥ e R$ separados, sempre.',
        description:
          'Nada de somar iene com real e fingir que é um número só. Cada moeda no seu lugar.',
      },
      {
        title: 'Remessas acompanhadas.',
        description:
          'Quanto já foi pro Brasil, quando e a que câmbio — o histórico que a memória não guarda.',
      },
      {
        title: 'O mapa da sua vida.',
        description:
          'A tela inicial é o mapa: de onde você veio, onde você está, pra onde está indo.',
      },
      {
        title: 'Ocultar valores.',
        description:
          'Um toque no olho e os números somem da tela. Só os números: o resto continua legível.',
      },
    ],
    faqs: [
      {
        question: 'A Central precisa dos outros apps Salro?',
        answer:
          'Não. Ela funciona sozinha, com os números que você registra nela. Se você também usa Salário, Recibos ou Meu IR, a Central consolida tudo em um painel só — mas nenhum deles é obrigatório.',
      },
      {
        question: 'Preciso saber japonês para usar?',
        answer:
          'Não. O app é em português simples, pensado para leigo, inclusive senhor de idade: botão grande, frase curta, número com porcentagem.',
      },
      {
        question: 'Meus dados ficam onde?',
        answer:
          'Primeiro no seu celular. Sua conta Salro guarda o acesso; se você configurar a ponte de sincronização, uma cópia vai para o seu Google Drive. Você exporta para Excel quando quiser. A Salro não vende seus dados.',
      },
      {
        question: 'E se eu trocar de celular?',
        answer:
          'Sua conta Salro guarda seu acesso. Comprou uma vez, o app fica liberado no seu e-mail, em qualquer celular.',
      },
      {
        question: 'Como pago a Central hoje?',
        answer:
          'Você escolhe a plataforma: Hotmart ou Kiwify, sempre R$ 67,40, sem remarcar nada. Se o total não bater, não pague.',
      },
    ],
    trustFourthTitle: 'Você leva seus dados',
    trustFourthText: 'Exporte para Excel quando quiser. A Salro não vende seus dados.',
    mathTitle: 'R$ 67,40 — a conta mostrada inteira',
    mathRows: [
      { label: 'Preço de lançamento', value: 'R$ 67,40' },
      { label: 'R$ 67,40 ÷ 12 meses de uso', value: 'R$ 5,62 por mês' },
    ],
    mathSummary:
      'Pagamento único, não é mensalidade. A conta mostra o tamanho: R$ 5,62 por mês para enxergar a vida inteira em um painel só.',
    videos: [
      {
        title: 'Vídeo — veja a Central por dentro',
        src: 'https://salro-videos.salro.workers.dev/central-v2.mp4',
        poster: 'https://salro-videos.salro.workers.dev/central-v2-poster.jpg',
        caption:
          'Veja por dentro: o mapa da sua vida → o Painel da Vida → ¥ e R$ separados → acesso pelo botão do e-mail.',
        ariaLabel: 'Vídeo — veja a Central por dentro',
        autoplay: true,
      },
      {
        title: 'Vídeo narrado — tour completo da Central',
        src: 'https://salro-videos.salro.workers.dev/central-narrado-v2.mp4',
        poster: 'https://salro-videos.salro.workers.dev/central-narrado-v2-poster.jpg',
        caption:
          'Tour narrado: o mapa da sua vida → Painel da Vida → remessas → acesso pelo botão do e-mail.',
        ariaLabel: 'Vídeo narrado da Central',
      },
    ],
  },
  {
    slug: 'vendas',
    name: 'Vendas',
    shortName: 'Vendas',
    kicker: 'App Vendas · o negócio se paga',
    tagline: 'O negócio se paga? Gasto, custo por venda e equilíbrio, sem achismo.',
    heroTitle: 'O negócio se paga?',
    heroLead:
      'Anúncio rodando, venda pingando — e a conta que decide tudo fica na cabeça. O Salro Vendas mostra gasto, custo por venda e ponto de equilíbrio, campanha por campanha, sem somar o que não deve.',
    accent: '#D6540A',
    coverImage: '/images/foto-vendas.webp',
    coverAlt: 'Capa do produto Vendas: notebook com gráfico de crescimento, pedidos e caixas do negócio',
    priceNote: 'lançamento · pagamento único',
    seals: 'Garantia de 7 dias · Acesso no celular, sem digitar senha · Feito pra quem vende online',
    ctaLabel: 'Quero o Salro Vendas por R$ 97,40',
    entryLabel: 'Já comprou? Entrar no Vendas',
    entryUrl: 'https://regesmassao.github.io/salro-vendas/',
    checkoutMode: 'extra-bag',
    painTitle: 'A dor de quem vende e não sabe se lucra',
    pains: [
      '“Gastei no anúncio, vendeu. Mas sobrou alguma coisa?”',
      '“Qual campanha dá lucro e qual só queima dinheiro?”',
      '“Quanto posso pagar por venda antes de começar a perder?”',
      '“O dinheiro cai na plataforma, mas imposto e taxa comem quanto?”',
    ],
    painSummary:
      'Sem essa conta, você escala o prejuízo achando que está escalando o lucro. O Vendas nasceu dentro de uma operação real, testando anúncio com dinheiro de verdade — cada número aqui responde uma pergunta que já custou caro.',
    featuresTitle: 'O que o app faz',
    features: [
      {
        title: 'Gasto por campanha, nunca somado errado.',
        description:
          'Cada produto com seu gasto e seu resultado — campanha de um produto não esconde o prejuízo do outro.',
      },
      {
        title: 'Custo por venda com alerta.',
        description:
          'Você vê quanto cada venda custou e recebe o aviso quando passa do limite que você definiu.',
      },
      {
        title: 'Ponto de equilíbrio claro.',
        description:
          'Quantas vendas pagam o anúncio, a taxa da plataforma e o produto. Acima disso, é lucro; abaixo, é prejuízo — sem achismo.',
      },
      {
        title: 'Funil e bumps medidos.',
        description:
          'Quantos clicaram, quantos compraram, quantos levaram o item extra — com a porcentagem de cada etapa.',
      },
      {
        title: 'Reserva de imposto e repasses.',
        description:
          'O que separar de cada venda e o que já caiu na conta, pra não gastar o dinheiro do imposto.',
      },
    ],
    faqs: [
      {
        question: 'O Vendas é pra quem?',
        answer:
          'Pra quem vende online — infoproduto, loja, serviço — e anuncia ou quer anunciar. Se você ainda não vende nada, comece pelo Manual e pelos outros apps; o Vendas entra quando a primeira venda virar operação.',
      },
      {
        question: 'Ele promete lucro ou venda garantida?',
        answer:
          'Não. Nenhum app sério promete isso. O Vendas mostra a conta verdadeira da sua operação pra você decidir com número, não com esperança. Quem vende é a sua oferta; o app impede você de se enganar.',
      },
      {
        question: 'Meus dados ficam onde?',
        answer:
          'Primeiro no seu celular. Sua conta Salro guarda o acesso; se você configurar a ponte de sincronização, uma cópia vai para o seu Google Drive. Você exporta para Excel quando quiser. A Salro não vende seus dados.',
      },
      {
        question: 'E se eu trocar de celular?',
        answer:
          'Sua conta Salro guarda seu acesso. Comprou uma vez, o app fica liberado no seu e-mail, em qualquer celular.',
      },
      {
        question: 'Como pago o Vendas hoje?',
        answer:
          'Você escolhe a plataforma: Hotmart ou Kiwify, sempre R$ 97,40, sem remarcar nada. Se o total não bater, não pague.',
      },
    ],
    trustFourthTitle: 'Código entregue só a quem comprou',
    trustFourthText:
      'O código completo do Vendas fica no servidor e só é entregue depois da compra conferida. Seus dados exportam para Excel quando você quiser.',
    mathTitle: 'R$ 97,40 — a conta mostrada inteira',
    mathRows: [
      { label: 'Preço de lançamento', value: 'R$ 97,40' },
      { label: 'R$ 97,40 ÷ 12 meses de uso', value: 'R$ 8,12 por mês' },
    ],
    mathSummary:
      'Pagamento único, não é mensalidade. A conta mostra o tamanho: R$ 8,12 por mês para saber, todo dia, se o negócio se paga — uma campanha errada cortada a tempo paga o app muitas vezes.',
    videos: [
      {
        title: 'Vídeo — veja o Vendas por dentro',
        src: 'https://salro-videos.salro.workers.dev/vendas-v2.mp4',
        poster: 'https://salro-videos.salro.workers.dev/vendas-v2-poster.jpg',
        caption:
          'Veja por dentro: gasto por campanha → custo por venda → ponto de equilíbrio → acesso pelo botão do e-mail.',
        ariaLabel: 'Vídeo — veja o Vendas por dentro',
        autoplay: true,
      },
      {
        title: 'Vídeo narrado — tour completo do Vendas',
        src: 'https://salro-videos.salro.workers.dev/vendas-narrado-v2.mp4',
        poster: 'https://salro-videos.salro.workers.dev/vendas-narrado-v2-poster.jpg',
        caption:
          'Tour narrado: gasto por campanha → custo por venda → funil e bumps → acesso pelo botão do e-mail.',
        ariaLabel: 'Vídeo narrado do Vendas',
      },
    ],
  },
];

export function getProductBySlug(slug: string): ProductData | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}
