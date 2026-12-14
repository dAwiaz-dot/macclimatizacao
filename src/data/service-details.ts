// Conteúdo complementar das páginas de serviço: benefícios e dúvidas.
// Texto descritivo e genérico — sem prazos, garantias, preços ou números
// que a empresa não tenha confirmado.

type Detail = {
  benefits: { title: string; text: string }[];
  faq: { question: string; answer: string }[];
};

const orcamentoFaq = {
  question: "Como peço um orçamento?",
  answer:
    "Pelo WhatsApp (35) 99957-4681 ou pelo formulário do site. Conte o que precisa e, se possível, envie fotos do equipamento e do local — isso agiliza a avaliação.",
};

export const serviceDetails: Record<string, Detail> = {
  "venda-de-ar-condicionado": {
    benefits: [
      { title: "Escolha orientada", text: "Ajudamos a definir capacidade, tecnologia e modelo de acordo com o ambiente e o uso." },
      { title: "Venda e instalação juntas", text: "Você resolve a compra e a instalação com a mesma equipe." },
      { title: "Residencial e comercial", text: "Opções para quartos, salas, escritórios, lojas e clínicas." },
    ],
    faq: [
      { question: "Como sei quantos BTUs preciso?", answer: "Use a nossa calculadora de BTUs para ter uma estimativa e confirme com a equipe. O dimensionamento final considera sol, pessoas, equipamentos e características do ambiente." },
      { question: "Inverter ou convencional?", answer: "O inverter costuma ser indicado para uso frequente, por ajustar a rotação do compressor. Para uso esporádico, o convencional pode atender bem. A equipe orienta conforme o seu caso." },
      orcamentoFaq,
    ],
  },
  "instalacao-de-ar-condicionado": {
    benefits: [
      { title: "Avaliação do local", text: "Verificamos posição das unidades, passagem da tubulação, dreno e parte elétrica antes de instalar." },
      { title: "Acabamento cuidadoso", text: "Atenção à fixação, ao alinhamento e à limpeza do ambiente ao final do serviço." },
      { title: "Teste de funcionamento", text: "O equipamento é ligado e testado na entrega do serviço." },
    ],
    faq: [
      { question: "Vocês instalam aparelho comprado em outra loja?", answer: "Fale com a equipe informando marca, modelo e capacidade do aparelho para avaliarmos a instalação." },
      { question: "O local precisa de alguma preparação?", answer: "Depende do imóvel. Se ainda não houver tubulação, dreno ou ponto elétrico adequado, também fazemos a infraestrutura." },
      orcamentoFaq,
    ],
  },
  "manutencao-preventiva": {
    benefits: [
      { title: "Menos chance de falhas", text: "A revisão periódica ajuda a identificar desgastes antes que virem problema." },
      { title: "Desempenho mantido", text: "Componentes limpos e revisados ajudam o aparelho a trabalhar como deveria." },
      { title: "Mais vida útil", text: "Cuidar do equipamento com regularidade contribui para que ele dure mais." },
    ],
    faq: [
      { question: "De quanto em quanto tempo devo fazer?", answer: "A frequência depende do uso e do ambiente. Ambientes comerciais ou de uso intenso costumam precisar de revisões mais frequentes. A equipe indica o intervalo ideal para o seu caso." },
      { question: "Atendem empresas com vários aparelhos?", answer: "Sim. Atendemos residências, comércios e empresas." },
      orcamentoFaq,
    ],
  },
  "manutencao-corretiva-e-reparos": {
    benefits: [
      { title: "Diagnóstico da causa", text: "Avaliamos o equipamento para entender o que está provocando a falha." },
      { title: "Correção adequada", text: "Propomos o reparo indicado e explicamos antes de executar." },
      { title: "Para vários sintomas", text: "Aparelho sem gelar, pingando, com barulho, sem ligar ou com código de erro." },
    ],
    faq: [
      { question: "Meu ar não está gelando. O que fazer?", answer: "Desligue o aparelho se notar cheiro de queimado ou ruído anormal e chame a equipe. Evite abrir o equipamento ou mexer na parte elétrica por conta própria." },
      { question: "O aparelho mostra um código de erro.", answer: "Anote o código, a marca e o modelo e envie pelo WhatsApp. Isso ajuda na avaliação, mas o diagnóstico só é confirmado com o equipamento em mãos." },
      orcamentoFaq,
    ],
  },
  "limpeza-e-higienizacao": {
    benefits: [
      { title: "Ar mais limpo", text: "Remove poeira e sujeira acumuladas nos filtros e componentes internos." },
      { title: "Menos odores", text: "A higienização ajuda a eliminar o mau cheiro causado por sujeira acumulada." },
      { title: "Conforto no ambiente", text: "Um aparelho limpo tende a trabalhar melhor no dia a dia." },
    ],
    faq: [
      { question: "Qual a diferença entre limpar o filtro e higienizar?", answer: "A limpeza do filtro pode ser feita em casa. A higienização é mais completa: envolve componentes internos e deve ser feita por profissional." },
      { question: "Meu ar está com mau cheiro. É sujeira?", answer: "Pode ser. Mau cheiro costuma estar ligado a sujeira acumulada, mas a avaliação confirma a causa." },
      orcamentoFaq,
    ],
  },
  "desinstalacao-e-reinstalacao": {
    benefits: [
      { title: "Retirada segura", text: "Desinstalação feita com cuidado para preservar o equipamento." },
      { title: "Novo local avaliado", text: "Verificamos o novo ambiente antes da reinstalação." },
      { title: "Ideal para mudanças", text: "Para quem vai trocar de imóvel ou mudar o aparelho de cômodo." },
    ],
    faq: [
      { question: "Posso desinstalar sozinho?", answer: "Não é recomendado. A retirada envolve a parte elétrica e o fluido refrigerante, e deve ser feita por profissional." },
      orcamentoFaq,
    ],
  },
  "infraestrutura-para-ar-condicionado": {
    benefits: [
      { title: "Para obras e reformas", text: "Tubulação, dreno e ponto elétrico preparados antes do acabamento." },
      { title: "Instalação mais limpa", text: "Com a infraestrutura pronta, a instalação do aparelho fica mais simples." },
      { title: "Planejamento do ambiente", text: "Ajuda a definir a melhor posição das unidades." },
    ],
    faq: [
      { question: "Quando devo fazer a infraestrutura?", answer: "O ideal é durante a obra ou reforma, antes do acabamento de paredes e forros." },
      orcamentoFaq,
    ],
  },
  "laudo-tecnico": {
    benefits: [
      { title: "Situação clara", text: "Registro das condições encontradas no equipamento." },
      { title: "Apoio à decisão", text: "Ajuda a decidir entre manter, reparar ou trocar o aparelho." },
      { title: "Para residências e empresas", text: "Útil também para documentação de equipamentos em estabelecimentos." },
    ],
    faq: [orcamentoFaq],
  },
  "venda-de-insumos": {
    benefits: [
      { title: "Insumos de instalação", text: "Materiais usados na instalação de ar-condicionado." },
      { title: "Insumos de refrigeração", text: "Itens para manutenção e reparo." },
      { title: "Consulta rápida", text: "Pergunte pelo WhatsApp e verificamos a disponibilidade." },
    ],
    faq: [orcamentoFaq],
  },
};
