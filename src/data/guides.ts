export interface GuideFaq {
  question: string;
  answer: string;
}

export interface GuideItem {
  slug: string;
  shortLabel: string;
  shortHint: string;
  title: string;
  cardDescription: string;
  lead: string;
  steps: string[];
  warning: string;
  diagnosticUrl: string;
  faqs: GuideFaq[];
}

export const GUIDES: GuideItem[] = [
  {
    slug: 'documentos-nisei-japao',
    shortLabel: 'Nisei',
    shortHint: 'documentos primeiro',
    title: 'Nisei: quais documentos juntar primeiro?',
    cardDescription: 'Koseki do pai ou da mãe japonês, suas certidões e nomes batendo em tudo.',
    lead: 'Ser filho de japonês é o caminho mais direto — mas também precisa de prova. O que trava não é um papel só: é mostrar, documento por documento, que você é filho de quem está no registro japonês, com os nomes batendo em todos.',
    steps: [
      'Desenhe a ligação: nome do pai ou da mãe japonês exatamente como está no registro japonês.',
      'Localize o koseki (registro familiar) completo do pai ou da mãe japonês. Sem saber a cidade de registro, não dá para pedir.',
      'Junte nascimento e casamento dos pais e o seu nascimento. Nome divergente entre certidões é bloqueio, não detalhe.',
      'Defina quem está no Japão: garantidor e quem sustenta as despesas, ou prove sustento próprio.',
      'Documento japonês com validade curta só no fim: pedir cedo demais é pagar duas vezes.',
      'Confira a lista oficial atual antes de enviar: requisito muda, e a Etapa 1 gratuita mostra a ordem completa.',
    ],
    warning:
      'Filho de japonês não é aprovação automática. Sem a cadeia de documentos provando a filiação, o processo trava — e nenhum guia honesto promete resolver isso por você.',
    diagnosticUrl: 'https://regesmassao.github.io/salro-manual/?origem=busca-nisei',
    faqs: [
      {
        question: 'Preciso de agência?',
        answer: 'Não é requisito oficial. É serviço opcional — e nunca garantia de aprovação.',
      },
      {
        question: 'Não sei a cidade do koseki. E agora?',
        answer:
          'Sem a cidade de registro não dá para pedir o koseki. Comece pelos documentos da família no Brasil: eles costumam apontar a origem.',
      },
    ],
  },
  {
    slug: 'documentos-sansei-japao',
    shortLabel: 'Sansei',
    shortHint: 'documentos primeiro',
    title: 'Sansei: quais documentos juntar primeiro?',
    cardDescription: 'Koseki dos avós, cadeia de certidões e o erro que faz pagar duas vezes.',
    lead: 'Ser neto de japonês abre um caminho, mas não dispensa prova. O que trava a maioria não é um papel só: é a cadeia inteira — avós japoneses, pais, você — com nomes batendo em todos os documentos.',
    steps: [
      'Desenhe a árvore: nome dos avós exatamente como está no registro japonês.',
      'Localize o koseki (registro familiar) completo dos avós. Sem saber a cidade de registro, não dá para pedir.',
      'Junte nascimento e casamento de cada geração: avós, pais e o seu. Nome divergente é bloqueio, não detalhe.',
      'Defina quem está no Japão: garantidor e quem sustenta as despesas, ou prove saldo próprio com promessa de emprego.',
      'Antecedentes criminais e identidade oficial entram na lista do sansei.',
      'Documento japonês com validade curta só no fim: pedir cedo demais é pagar duas vezes.',
    ],
    warning:
      'Sem garantidor no Japão e sem sustento provado, o processo trava. Nenhum guia honesto promete resolver isso por você.',
    diagnosticUrl: 'https://regesmassao.github.io/salro-manual/?origem=busca-sansei',
    faqs: [
      {
        question: 'Preciso de japonês?',
        answer:
          'Para o período de 5 anos, adulto precisa provar nível de japonês. Sem essa prova, não peça 5 anos como se fosse automático.',
      },
      {
        question: 'Agência é obrigatória?',
        answer: 'Não é requisito oficial. É serviço opcional — e nunca garantia de aprovação.',
      },
    ],
  },
  {
    slug: 'yonsei-apoiador-japao',
    shortLabel: 'Yonsei',
    shortHint: 'sem apoiador não tem caminho',
    title: 'Yonsei: sem apoiador, não tem caminho',
    cardDescription: 'O que é o supporter obrigatório e quem pode ser.',
    lead: 'Yonsei adulto não é “sansei com um papel a mais”. É um programa próprio, de 18 a 35 anos, para conhecer a cultura japonesa — e ele exige um supporter: pessoa ou organização no Japão que recebe e apoia você de graça nos primeiros 3 anos.',
    steps: [
      'Confira a idade: programa adulto é de 18 a 35 anos.',
      'Japonês mínimo por faixa etária: 18–30 pede base provada; 31–35 pede nível maior.',
      'Ache o supporter: parente, família anfitriã, empregador ou organização sem fins lucrativos qualificada.',
      'Supporter assina compromisso e entrega documentos dele para o seu processo.',
      'Sem família acompanhando no programa adulto — cônjuge e filhos não vão junto.',
      'Teto anual de vagas e período máximo de 5 anos, renovando com requisitos subindo.',
    ],
    warning:
      'Supporter não é garantidor de dinheiro nem agência cobrando. Sem um qualificado, o caminho do yonsei está bloqueado — e é melhor saber disso antes de gastar.',
    diagnosticUrl: 'https://regesmassao.github.io/salro-manual/?origem=busca-yonsei',
    faqs: [
      {
        question: 'Posso levar minha esposa?',
        answer: 'No programa adulto, não: a regra é não acompanhar família.',
      },
      {
        question: 'Vira residência definitiva?',
        answer: 'Não automaticamente. É programa de até 5 anos, com renovação e exigências.',
      },
    ],
  },
  {
    slug: 'working-holiday-japao-curriculo',
    shortLabel: 'Working Holiday',
    shortHint: 'currículo e plano',
    title: 'Working Holiday: o currículo que não te reprova',
    cardDescription: 'Currículo e plano de 1 ano, na ordem certa.',
    lead: 'O visto de Férias-Trabalho é para férias primeiro: conhecer o Japão, com trabalho só para complementar os custos. Quem monta currículo e plano como se fosse visto de emprego entrega o motivo da recusa na própria mão.',
    steps: [
      'Confira o básico: brasileiro, morando no Brasil, 18 a 30 anos, nunca recebeu esse visto.',
      'Currículo no modelo do consulado: simples, honesto, sem inflar cargo.',
      'Plano de 1 ano: onde quer conhecer, o que quer aprender, como se sustenta no início.',
      'Carta de motivação de cerca de 1 página: por que o Japão, por que agora.',
      'Dinheiro inicial provado sem depender de salário depois da chegada.',
      'Passagem de volta ou dinheiro para comprá-la, seguro de saúde e passaporte válido.',
    ],
    warning:
      'Japonês não é requisito. O que reprova é plano com trabalho como objetivo principal e dinheiro inicial dependendo de “arrumo emprego lá”.',
    diagnosticUrl: 'https://regesmassao.github.io/salro-manual/?origem=busca-working-holiday',
    faqs: [
      {
        question: 'Precisa de garantidor no Japão?',
        answer: 'Em princípio, não. Campos de convidador podem ficar em branco.',
      },
      {
        question: 'Posso prorrogar ou mudar de visto lá?',
        answer: 'Não: até 1 ano, uma única vez, sem prorrogação nem mudança de status.',
      },
    ],
  },
  {
    slug: 'custo-ate-primeiro-salario-japao',
    shortLabel: 'Primeiro salário',
    shortHint: 'a conta real da reserva',
    title: 'O custo até o primeiro salário (a conta real)',
    cardDescription: 'Quanto levar para aguentar até o dinheiro entrar.',
    lead: 'O erro mais caro de quem chega não é a passagem. É achar que o primeiro salário vem rápido. Entre chegar, começar a trabalhar, fechar o mês e receber, passam cerca de 60 dias — comendo, morando e andando de trem todo dia.',
    steps: [
      'Some a chegada: passagem, primeiras noites, depósito e entrada da moradia quando houver.',
      'Moradia e contas dos dois primeiros meses, sem contar salário nenhum.',
      'Comida simples e transporte diário por 60 dias — anote o seu número, não o do vídeo dos outros.',
      'Documentos, celular, itens básicos da casa e imprevisto de saúde.',
      'Reserva até o segundo salário: o primeiro costuma vir menor, com mês incompleto.',
      'Separe real e iene na conta: converta com a taxa do dia e anote a taxa usada.',
    ],
    warning:
      'Estes valores são estimativa para planejar, não promessa. Cidade, moradia e emprego mudam a conta — o que não muda é precisar de reserva.',
    diagnosticUrl: 'https://regesmassao.github.io/salro-manual/?origem=busca-custo-primeiro-salario',
    faqs: [
      {
        question: 'Dá para chegar com pouco e trabalhar logo?',
        answer:
          'Trabalhar logo ajuda, mas o salário demora. Sem reserva, qualquer atraso vira dívida.',
      },
      {
        question: 'Quanto é “suficiente”?',
        answer: 'O suficiente é a sua soma dos 60 dias mais reserva — não um número mágico da internet.',
      },
    ],
  },
  {
    slug: 'juminzei-segundo-ano-japao',
    shortLabel: 'Juminzei',
    shortHint: 'a conta do segundo ano',
    title: 'Juminzei: a conta do segundo ano',
    cardDescription: 'O imposto municipal que pega quem chegou de surpresa.',
    lead: 'No primeiro ano, muita gente acha que imposto no Japão é só o que desconta no holerite. Aí chega o juminzei, imposto de residência da prefeitura, cobrado sobre a renda do ano anterior — e pega quem não guardou nada.',
    steps: [
      'Entenda a lógica: trabalhou num ano, a prefeitura cobra no ano seguinte.',
      'Guarde uma parte de cada salário desde o primeiro mês, como se a conta já existisse.',
      'Confira se a empresa desconta no holerite ou se chega boleto para pagar por fora.',
      'Mudou de cidade? A cobrança segue o endereço de 1º de janeiro — organize os papéis.',
      'Boleto chegou: pague no prazo em konbini ou banco; atraso vira multa e problema no visto.',
      'Anote cada parcela paga: comprovante guardado evita dor de cabeça depois.',
    ],
    warning:
      'Valor exato depende da renda e da cidade: trate qualquer número da internet como estimativa. O que é certo é a conta chegar.',
    diagnosticUrl: 'https://regesmassao.github.io/salro-manual/?origem=busca-juminzei',
    faqs: [
      {
        question: 'Quem acabou de chegar paga?',
        answer:
          'Sem renda no Japão no ano anterior, em regra não há cobrança naquele ciclo. O susto vem no segundo ano.',
      },
      {
        question: 'Posso parcelar?',
        answer:
          'As cobranças costumam vir em parcelas com vencimento. Confira os boletos da sua prefeitura.',
      },
    ],
  },
];

export function getGuideBySlug(slug: string): GuideItem | undefined {
  return GUIDES.find((g) => g.slug === slug);
}
