// Todos os textos e contatos num lugar só.
export const site = {
  nome: "Casco & Damasceno",
  completo: "Casco & Damasceno Advogadas Associadas",
  regiao: "São Paulo, SP",
  whatsapp: "5511995288898",
  whatsappLabel: "(11) 99528-8898",
};
export const zap = (texto: string, numero = site.whatsapp) => `https://wa.me/${numero}?text=${encodeURIComponent(texto)}`;

export const menu = [
  { href: "/atuacao/penal", label: "Penal" },
  { href: "/atuacao/trabalhista", label: "Trabalhista" },
  { href: "/atuacao/familia", label: "Família" },
  { href: "/advogadas", label: "Advogadas" },
  { href: "/contato", label: "Contato" },
];

export type Advogada = { casa: string; slug: "camila" | "luana"; nome: string; curto: string; area: string; resumo: string; texto: string[]; foto: string; alt: string; fatos: [string, string][]; numero: string; numeroLabel: string; instagram: string };
export const advogadas: Advogada[] = [
  {
    casa: "Quase sempre o papel acabou de chegar, e ninguém da casa sabe direito o que ele quer dizer. A Camila lê, explica em que posição você está e só então fala do próximo passo.",
    slug: "camila", nome: "Dra. Camila Casco", curto: "Camila Casco", area: "Penal e Processual Penal",
    resumo: "Criminalista. Da primeira intimação ao último recurso.",
    texto: [
      "Camila é advogada desde 2012 e pós-graduada em Direito Penal e Processual Penal. Atende quem está sendo investigado, quem já responde a um processo e as famílias que precisam entender o que está acontecendo.",
      "Também participa da defesa da própria advocacia, como vice-presidente da Comissão de Direitos e Prerrogativas da OAB Penha de França.",
    ],
    foto: "/fotos/camila.webp", alt: "Dra. Camila Casco",
    fatos: [["Formação", "Pós-graduação em Direito Penal e Processual Penal"], ["Na advocacia", "Desde 2012"], ["Na OAB", "Vice-presidente da Comissão de Direitos e Prerrogativas, Penha de França"]],
    numero: "5511995288898", numeroLabel: "(11) 99528-8898", instagram: "camilacasco",
  },
  {
    casa: "Trabalho e família são os dois lugares onde a vida acontece. A Luana confere contrato, ponto e holerite com o mesmo cuidado que dá à guarda, à pensão e à rotina dos filhos.",
    slug: "luana", nome: "Dra. Luana Damasceno", curto: "Luana Damasceno", area: "Trabalhista e Família",
    resumo: "Trabalho e família, com documento na mão e conversa clara.",
    texto: [
      "Luana é advogada trabalhista e familiarista. No trabalho, atende empregados e orienta empresas sobre jornada, escala, folha e convenção coletiva. Na família, cuida de divórcio, guarda, pensão e autorizações judiciais para crianças e adolescentes.",
      "Preside a Comissão de Direitos e Prerrogativas da OAB Penha de França, que atua quando uma advogada ou um advogado é impedido de trabalhar.",
    ],
    foto: "/fotos/luana.webp", alt: "Dra. Luana Damasceno, de óculos e blazer de linho claro",
    fatos: [["Áreas", "Direito do Trabalho e Direito de Família"], ["Atende", "Pessoas e empresas"], ["Na OAB", "Presidente da Comissão de Direitos e Prerrogativas, Penha de França"]],
    numero: "5511947410960", numeroLabel: "(11) 94741-0960", instagram: "luanadamascenoadv",
  },
];
export const advogada = (s: "camila" | "luana") => advogadas.find((a) => a.slug === s)!;

type Item = { nome: string; texto: string };
export type Area = {
  slug: "penal" | "trabalhista" | "familia"; nome: string; titulo: string; quem: "camila" | "luana"; resumo: string; abertura: string; chamada: string;
  foto: string; alt: string; pos?: string; detalhe: string; detalheAlt: string; detalhePos?: string;
  grupos: { nome?: string; itens: Item[] }[]; frentes: Item[]; separe: string[]; duvidas: { p: string; r: string }[];
  agora?: { titulo: string[]; texto: string; itens: { nome: string; texto: string; fonte: string; href: string }[] };
};
export const areas: Area[] = [
  {
    slug: "penal", nome: "Penal", titulo: "Direito Penal", quem: "camila",
    resumo: "Investigação, processo criminal e orientação a quem recebeu uma intimação.",
    chamada: "Antes de falar, entenda em que posição você está.",
    abertura: "Quase ninguém se prepara para precisar de uma criminalista. A intimação chega num dia comum, com data marcada e pouca explicação. O primeiro trabalho é entender o que ela pede e em que posição você está.",
    foto: "/fotos/penal.webp", alt: "Código Penal encadernado em couro vinho, estatueta da Justiça e um inquérito amarrado com fitilho", pos: "80% 50%",
    detalhe: "/fotos/autos.webp", detalheAlt: "Autos de processo amarrados com fitilho vinho e um óculos de armação fina em cima", detalhePos: "100% 50%",
    grupos: [{ itens: [
      { nome: "Você recebeu uma intimação", texto: "Pode ser como testemunha, investigado ou vítima. Cada posição tem direitos e deveres diferentes." },
      { nome: "Existe um inquérito em andamento", texto: "A defesa pode consultar o que já foi documentado e acompanhar os próximos atos." },
      { nome: "O processo já começou", texto: "Há prazo para responder à acusação, audiência para preparar e provas para discutir." },
      { nome: "Alguém da família foi preso", texto: "As primeiras horas contam: onde a pessoa está, por qual motivo e quando será ouvida por um juiz." },
      { nome: "Você foi vítima de um crime", texto: "Dá para acompanhar a investigação e participar do processo ao lado da acusação." },
    ] }],
    frentes: [
      { nome: "Orientação", texto: "Leitura do documento que chegou e explicação do que fazer antes de falar com qualquer autoridade." },
      { nome: "Investigação", texto: "Acesso ao inquérito, acompanhamento em depoimento e pedidos durante a apuração." },
      { nome: "Processo", texto: "Resposta à acusação, audiência, alegações e recursos, cada etapa no seu prazo." },
      { nome: "Notícia clara", texto: "Você sabe em que fase está e o que vem depois, sem precisar decifrar o andamento." },
    ],
    separe: ["Intimação ou mandado, com o envelope", "Boletim de ocorrência", "Número do inquérito ou do processo", "Documento com foto", "Mensagens, fotos e vídeos, sem editar nem apagar"],
    duvidas: [
      { p: "Preciso de advogada para depor?", r: "Quem é investigado pode ir acompanhado e tem direito ao silêncio. A testemunha tem o dever de dizer a verdade e também pode levar advogada. Antes de ir, descubra em qual dessas posições você foi chamado." },
      { p: "Posso ignorar uma intimação?", r: "Não é uma boa ideia. Faltar sem justificativa pode trazer consequências. Se a data for impossível, dá para pedir a remarcação." },
      { p: "A advogada consegue ver o inquérito?", r: "Sim. A defesa tem acesso às provas que já foram documentadas. É o que garante a Súmula Vinculante 14 do Supremo." },
      { p: "Em quanto tempo quem é preso vê um juiz?", r: "A regra é a audiência de custódia em até 24 horas depois da prisão. Nela, o juiz avalia se a prisão foi legal e se precisa continuar." },
    ],
  },
  {
    slug: "trabalhista", nome: "Trabalhista", titulo: "Direito do Trabalho", quem: "luana",
    resumo: "Jornada, rescisão, verbas e defesa em ação. Para quem trabalha e para quem contrata.",
    chamada: "O contrato, o ponto e a convenção contam a história.",
    abertura: "Boa parte dos conflitos de trabalho nasce de um papel que ninguém leu com calma: o contrato, o ponto, a convenção da categoria. É por eles que a conversa começa, dos dois lados da mesa.",
    foto: "/fotos/trabalho.webp", alt: "Carteira de Trabalho e Previdência Social sobre um exemplar da CLT, com relógio e cartão de ponto", pos: "75% 50%",
    detalhe: "/fotos/escala.webp", detalheAlt: "Escala de trabalho preenchida à mão, com lápis e calculadora", detalhePos: "34% 50%",
    grupos: [
      { nome: "Para quem trabalha", itens: [
        { nome: "A rescisão veio errada", texto: "Valor menor, prazo vencido ou verba que não apareceu no termo." },
        { nome: "A hora extra sumiu do holerite", texto: "O que foi trabalhado não bate com o que foi pago." },
        { nome: "Trabalho sem registro", texto: "Rotina de empregado, mas sem carteira assinada." },
      ] },
      { nome: "Para quem contrata", itens: [
        { nome: "Chegou uma reclamação trabalhista", texto: "Prazo curto, audiência marcada e documentos para reunir." },
        { nome: "A escala precisa mudar", texto: "Turnos, folguistas, hora noturna e custo da folha na nova jornada." },
        { nome: "Dúvida na folha ou na convenção", texto: "Conferir antes sai mais barato do que discutir depois." },
      ] },
    ],
    agora: {
      titulo: ["O que mudou", "agora"], texto: "Duas mudanças recentes que pesam para os dois lados.",
      itens: [
        { nome: "Dois dias de descanso por semana", texto: "Desde 16 de dezembro de 2026, a jornada máxima é de 42 horas semanais, com duas folgas remuneradas. Em 16 de dezembro de 2027, o limite passa para 40 horas.", fonte: "Ministério do Trabalho e Emprego", href: "https://www.gov.br/trabalho-e-emprego/pt-br/assuntos/fim-da-escala-6-x-1" },
        { nome: "O valor de cada pedido ganhou peso", texto: "O Supremo decidiu que, em regra, o valor indicado em cada pedido limita a condenação. Quando não dá para calcular antes, vale a estimativa justificada.", fonte: "STF, ADI 6.002, 25/11/2026", href: "https://conjur.com.br/2026-nov-25/stf-mantem-exigencia-de-valores-na-peticao-inicial-de-acoes-trabalhistas/" },
      ],
    },
    frentes: [
      { nome: "Leitura", texto: "Contrato, holerite, ponto e convenção coletiva, antes de qualquer conclusão." },
      { nome: "Cálculo", texto: "Conferência do que foi pago, do que faltou e do que o pedido vale." },
      { nome: "Acordo ou ação", texto: "Negociação quando ela faz sentido. Processo quando não há conversa." },
      { nome: "Rotina da empresa", texto: "Escala, folha e documentos ajustados para o problema não se repetir." },
    ],
    separe: ["Contrato de trabalho e aditivos", "Holerites", "Registros de ponto", "Termo de rescisão, se houver", "Conversas sobre horário e tarefas", "Empresa: notificação e convenção coletiva"],
    duvidas: [
      { p: "Até quando posso entrar com uma ação?", r: "Até dois anos depois do fim do contrato. A ação pode cobrar o que ficou para trás nos cinco anos anteriores a ela." },
      { p: "Em quanto tempo a rescisão deve ser paga?", r: "Em até dez dias a partir do fim do contrato." },
      { p: "Minha empresa recebeu uma reclamação. E agora?", r: "Guarde a notificação, anote a data da audiência e reúna contrato, ponto, recibos e convenção. A defesa se monta com documento, e o prazo é curto." },
      { p: "A escala 6x1 acabou para todo mundo?", r: "Como regra geral, sim, desde 16 de dezembro de 2026. Algumas atividades têm regras próprias, por isso a convenção da categoria precisa ser lida antes de mexer na escala." },
    ],
  },
  {
    slug: "familia", nome: "Família", titulo: "Direito de Família", quem: "luana",
    resumo: "Divórcio, guarda, pensão e autorização judicial para a imagem dos filhos.",
    chamada: "O que foi combinado em casa precisa estar escrito.",
    abertura: "Separar uma casa em duas mexe com dinheiro, com rotina e com gente pequena. O papel da advogada é transformar o que a família precisa em acordo escrito e, quando não há acordo, levar o caso ao juiz com calma e prova.",
    foto: "/fotos/familia.webp", alt: "Mão de mãe segurando a mão de uma criança, ao lado de uma casinha de madeira e duas alianças", pos: "80% 60%",
    detalhe: "/fotos/urso.webp", detalheAlt: "Celular gravando num tripé ao lado de um ursinho de pano e de um documento", detalhePos: "90% 50%",
    grupos: [{ itens: [
      { nome: "Vocês decidiram se separar", texto: "Com acordo pode ser mais simples. Sem acordo, o juiz decide o que ficou em aberto." },
      { nome: "A guarda precisa ser definida ou revista", texto: "Convivência, escola, viagens e quem decide o quê." },
      { nome: "A pensão não é paga", texto: "Existem caminhos para cobrar, com ou sem processo anterior." },
      { nome: "A pensão ficou fora da realidade", texto: "Mudou a renda ou mudou a despesa: o valor pode ser revisto." },
      { nome: "Seu filho aparece em conteúdo monetizado", texto: "A plataforma pode exigir autorização da Justiça para manter o perfil." },
    ] }],
    agora: {
      titulo: ["Filhos", "nas redes"], texto: "O assunto mudou em 2026, e o prazo da notificação costuma ser curto.",
      itens: [
        { nome: "Quando o alvará é exigido", texto: "Se a criança ou o adolescente aparece de forma habitual em conteúdo monetizado ou impulsionado, as plataformas devem pedir autorização judicial.", fonte: "ECA Digital, Lei 15.211/2025 e Decreto 12.880/2026", href: "https://www.migalhas.com.br/amp/depeso/459331/alvara-judicial-para-menores-em-redes-sociais-quando-e-exigido" },
        { nome: "Quando não é", texto: "Foto de aniversário, viagem e rotina, sem publicidade nem impulsionamento, não dependem de alvará.", fonte: "Mesma regra", href: "https://www.migalhas.com.br/amp/depeso/459331/alvara-judicial-para-menores-em-redes-sociais-quando-e-exigido" },
      ],
    },
    frentes: [
      { nome: "Conversa", texto: "Entender a rotina da casa, os bens e o que é urgente para as crianças." },
      { nome: "Acordo", texto: "Escrever o combinado de um jeito que valha e possa ser cumprido." },
      { nome: "Processo", texto: "Quando não há acordo, levar o caso ao juiz com documento e prova." },
      { nome: "Depois", texto: "Rever guarda, convivência ou pensão quando a vida da família muda." },
    ],
    separe: ["Certidão de casamento ou contrato de união estável", "Certidão de nascimento dos filhos", "Documentos de imóveis, veículos e contas", "Comprovantes de renda", "Despesas das crianças: escola, saúde, transporte", "Perfil monetizado: notificação da plataforma"],
    duvidas: [
      { p: "Dá para se divorciar no cartório?", r: "Dá, quando os dois estão de acordo, e a presença de advogada é obrigatória. Se houver filhos menores, guarda e pensão precisam ser resolvidas na Justiça antes." },
      { p: "Guarda compartilhada é metade do tempo para cada um?", r: "Não necessariamente. O que se divide são as decisões e a responsabilidade. O tempo de convivência segue a rotina da criança." },
      { p: "A pensão é sempre 30% do salário?", r: "Não. A lei não fixa porcentagem. O valor considera o que a criança precisa e o que cada um pode pagar." },
      { p: "Recebi a notificação de uma rede social. O que faço?", r: "Não deixe o prazo passar. Separe a notificação, os dados do perfil e os contratos de publicidade, se existirem. O pedido vai para a Vara da Infância e da Juventude." },
    ],
  },
];
export const area = (s: string) => areas.find((a) => a.slug === s);

export const situacoes: { nome: string; texto: string; foto: string; pos: string; href: string; area: string }[] = [
  { nome: "Chegou uma intimação", texto: "Descubra se você foi chamado como testemunha, investigado ou vítima.", foto: "/fotos/autos.webp", pos: "100% 50%", href: "/atuacao/penal", area: "Penal" },
  { nome: "Alguém foi preso", texto: "Saiba onde a pessoa está e quando ela será ouvida por um juiz.", foto: "/fotos/temis.webp", pos: "100% 50%", href: "/atuacao/penal", area: "Penal" },
  { nome: "Fui demitido e a conta não fecha", texto: "A rescisão se confere com contrato, ponto e holerite na mão.", foto: "/fotos/trabalho.webp", pos: "100% 50%", href: "/atuacao/trabalhista", area: "Trabalhista" },
  { nome: "Minha empresa vai mudar a escala", texto: "Turno, folga e folha precisam fechar com a nova jornada.", foto: "/fotos/escala.webp", pos: "42% 50%", href: "/atuacao/trabalhista", area: "Trabalhista" },
  { nome: "Vamos nos separar", texto: "Com acordo ou sem, tudo precisa ficar escrito do jeito certo.", foto: "/fotos/aliancas.webp", pos: "100% 50%", href: "/atuacao/familia", area: "Família" },
  { nome: "A pensão parou de cair", texto: "Existem caminhos para cobrar, e os comprovantes são o começo.", foto: "/fotos/familia.webp", pos: "100% 50%", href: "/atuacao/familia", area: "Família" },
];

export const passos = [
  { nome: "Você conta", texto: "Do seu jeito, sem precisar saber o termo certo. O sigilo vale desde a primeira mensagem.", foto: "/fotos/telefone.webp", alt: "Telefone antigo cor de marfim sobre linho", pos: "100% 50%" },
  { nome: "A gente lê", texto: "Intimação, contrato, holerite, certidão. Os documentos mostram o que a memória deixa passar.", foto: "/fotos/folheia.webp", alt: "Mãos folheando um processo", pos: "100% 50%" },
  { nome: "Você entende", texto: "Explicamos o cenário em português claro: o que existe, o que é possível e o que não é.", foto: "/fotos/autos.webp", alt: "Autos de processo com óculos em cima", pos: "100% 50%" },
  { nome: "Seguimos juntos", texto: "Se decidir contratar, a advogada que ouviu você é a mesma que acompanha o caso.", foto: "/fotos/assina.webp", alt: "Mão assinando um documento", pos: "100% 50%" },
];
