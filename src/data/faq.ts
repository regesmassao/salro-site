export interface FaqEntry {
  question: string;
  answer: string;
  linkTo?: string;
  linkLabel?: string;
  checkoutExtra?: 'central' | 'vendas';
}

export const FAQ_ITEMS: FaqEntry[] = [
  {
    question: 'Como acesso depois de comprar? Preciso de senha?',
    answer:
      'Não precisa decorar senha. Depois da compra chega um e-mail da Salro: toque em “Entrar agora” e o produto abre já liberado, no e-mail da compra. Se o botão vencer, dentro do produto tem “Receber link de entrada no e-mail”: digite o e-mail da compra e chega outro botão.',
  },
  {
    question: 'Posso pagar no Pix?',
    answer:
      'Sim. O pagamento é pela Hotmart ou pela Kiwify, no Pix ou no cartão, no Brasil e em real. Você escolhe a plataforma ao montar o pedido — mesmo preço nas duas.',
  },
  {
    question: 'E a garantia de 7 dias, como funciona?',
    answer:
      'Se o produto não servir para você, peça o reembolso dentro de 7 dias da compra e receba seu dinheiro de volta, pelas regras da plataforma de pagamento. Sem precisar se justificar.',
  },
  {
    question: 'Troquei de celular. Perco o que comprei?',
    answer:
      'Não. Sua conta Salro guarda seu acesso no e-mail da compra. No celular novo, peça o link de entrada com o mesmo e-mail e tudo abre liberado de novo.',
  },
  {
    question: 'Meus dados ficam onde? Vocês vendem meus dados?',
    answer:
      'Primeiro no seu celular. Sua conta Salro guarda o acesso e, no Manual, o progresso; se você configurar uma ponte de sincronização, uma cópia vai para o seu Google Drive. Nada é vendido. Nos aplicativos de dados, você exporta para Excel quando quiser.',
    linkTo: '/privacidade',
    linkLabel: 'Ver página de Privacidade',
  },
  {
    question: 'O preço vai subir? Quem comprou paga de novo?',
    answer:
      'Os preços de lançamento sobem depois (o Manual, por exemplo, vai de R$ 197 para R$ 997 após os primeiros 100). Quem comprou no lançamento recebe as atualizações daquele produto sem custo extra. Não é mensalidade: é pagamento único.',
  },
  {
    question: 'Preciso saber japonês para usar os apps e o Manual?',
    answer:
      'Não. Tudo é em português simples, pensado para leigo, inclusive senhor de idade. Os termos japoneses que aparecem no holerite e nos documentos vêm explicados.',
  },
  {
    question: 'Como funciona o combo do Manual com os apps?',
    answer:
      'Você monta o pedido passo a passo: Manual (R$ 197) e, se quiser, Salário (+R$ 49,60), Recibos (+R$ 59,70) e Meu IR (+R$ 74,80). O total muda na hora e o pagamento já abre com o combo exato: um pagamento só, sem remarcar nada na tela da plataforma. Sem desconto escondido: a soma é a mesma, a vantagem é não errar.',
  },
  {
    question: 'A Central precisa dos outros apps?',
    answer:
      'Não. A Central (R$ 67,40) funciona sozinha com os números que você registra nela. Se você também usa Salário, Recibos ou Meu IR, ela consolida tudo no Painel da Vida — mas nenhum deles é obrigatório.',
  },
  {
    question: 'O Vendas é pra quem?',
    answer:
      'Pra quem vende online e anuncia ou quer anunciar: ele mostra gasto por campanha, custo por venda e ponto de equilíbrio (R$ 97,40). Se você ainda não vende nada, comece pelo Manual; o Vendas entra quando a venda virar operação. Ele não promete lucro: mostra a conta verdadeira.',
  },
  {
    question: 'Como pago a Central e o Vendas?',
    answer:
      'Os dois têm pagamento próprio nas duas plataformas, separado do combo do Manual. Central R$ 67,40 e Vendas R$ 97,40 podem ser pagos na Hotmart ou na Kiwify. Na sacola (topo da página) você escolhe a plataforma e paga cada item pelo botão dele, sem remarcar nada. Nunca pague um total diferente do mostrado.',
  },
  {
    question: 'O que é grátis de verdade?',
    answer:
      'A Etapa 1 do Manual (documentos por geração + diagnóstico do seu caminho) e o Guia gratuito são grátis, sem cartão e sem pegadinha. Os apps e o Manual completo são pagos, com preço mostrado antes.',
  },
  {
    question: 'Isso serve para turista?',
    answer:
      'Não. O Manual e os apps são para quem vai morar e trabalhar no Japão, ou já mora. Turista tem outra viagem e outras regras.',
  },
  {
    question: 'Vocês garantem emprego, visto ou apartamento?',
    answer:
      'Não. Nenhum produto sério garante isso. A Salro organiza sua chegada, suas contas e suas decisões; visto, emprego e contrato dependem dos órgãos oficiais, da empresa e da imobiliária.',
  },
];
