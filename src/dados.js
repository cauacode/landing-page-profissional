// Todo o conteúdo da página fica aqui. Para mudar um texto, edite este arquivo.
// IMPORTANTE: troque tudo que estiver marcado com "TROCAR" antes de publicar.

export const pessoa = {
  nome: 'Cauã de Oliveira Lima',
  primeiroNome: 'Cauã',
  titulo: 'Técnico em Informática',
  cidade: 'Viçosa/RN',
  ano: 2026,
  frase:
    'Crio sites e cuido de computadores e redes, com foco em soluções simples que funcionam.',
  ilustracao: '/ilustracao-inicio.svg',
  ilustracaoAlt:
    'Ilustração de um notebook com código na tela, um ícone de rede e um selo de verificado',
}

export const menu = [
  { id: 'inicio', rotulo: 'Início' },
  { id: 'sobre', rotulo: 'Sobre' },
  { id: 'servicos', rotulo: 'Serviços' },
  { id: 'habilidades', rotulo: 'Habilidades' },
  { id: 'projetos', rotulo: 'Projetos' },
  { id: 'trajetoria', rotulo: 'Trajetória' },
  { id: 'contato', rotulo: 'Contato' },
]

export const secoes = {
  sobre: { titulo: 'Sobre mim', subtitulo: 'Um pouco da minha história.' },
  servicos: { titulo: 'Serviços', subtitulo: 'No que posso ajudar?' },
  habilidades: {
    titulo: 'Habilidades',
    subtitulo: 'O que já domino e o que estou aprendendo.',
  },
  projetos: {
    titulo: 'Projetos',
    subtitulo: 'Alguns trabalhos que desenvolvi no curso.',
  },
  trajetoria: {
    titulo: 'Trajetória',
    subtitulo: 'Os marcos da minha formação.',
  },
  contato: {
    titulo: 'Vamos conversar?',
    subtitulo: 'Fico feliz em receber mensagens sobre estágios e projetos.',
  },
}

export const sobre = {
  texto:
  'Sou de Viçosa/RN, estudo no curso Técnico Integrado em Informática do IFRN, Campus Pau dos Ferros, e atualmente estagio na área de TI. Gosto de transformar ideias em páginas e sistemas que as pessoas realmente usam. Meu objetivo é crescer na área de desenvolvimento web.',
}

export const servicos = [
  {
    id: 1,
    nome: 'Criação de sites',
    descricao:
      'Páginas simples, rápidas e que funcionam bem no mobile e desktop.',
  },
  {
    id: 2,
    nome: 'Manutenção de computadores',
    descricao: 'Limpeza, formatação e instalação de programas.',
  },
  {
    id: 3,
    nome: 'Redes',
    descricao:
      'Configuração de Wi-Fi, cabeamento e solução de falhas de conexão.',
  },
  {
    id: 4,
    nome: 'Suporte técnico',
    descricao: 'Ajuda no dia a dia com equipamentos, impressoras e sistemas.',
  },
]

export const habilidades = [
  {
    id: 'desenvolvimento',
    grupo: 'Desenvolvimento',
    itens: ['HTML', 'CSS', 'JavaScript', 'React', 'Python'],
  },
  {
    id: 'infraestrutura',
    grupo: 'Infraestrutura',
    itens: ['Redes', 'Manutenção', 'Sistemas operacionais'],
  },
  {
    id: 'ferramentas',
    grupo: 'Ferramentas',
    itens: ['Git e GitHub', 'VS Code', 'Vite', 'Vercel'],
  },
  {
    id: 'comportamentais',
    grupo: 'Comportamentais',
    itens: ['Comunicação', 'Trabalho em equipe', 'Organização'],
  },
]

// TROCAR: coloque o link real do GitHub (codigo) e, se existir, o link online.
// Se um projeto não tiver versão online, deixe online: '' que o botão some.
export const projetos = [
  {
    id: 'achados-perdidos',
    nome: 'Achados e Perdidos IFRN',
    descricao:
      'O sistema de Achados e Perdidos permite cadastrar, consultar e localizar objetos perdidos, facilitando a comunicação entre alunos e a instituição. O projeto busca organizar esse processo, tornando mais fácil recuperar itens esquecidos ou encontrados no ambiente escolar.',
    imagem: '/projeto-achados-perdidos.svg',
    alt: 'Ilustração de uma caixa de achados e perdidos com um caderno e uma garrafa, e uma lupa ao lado',
    tecnologias: ['HTML', 'CSS', 'JavaScript'],
    codigo: 'https://github.com/cauacode/achados-ifrn.git', // TROCAR
    online: '', // TROCAR (ou deixe vazio)
  },
  {
    id: 'otica-support',
    nome: 'Ótica Support',
    descricao:
      'O Suporte Ótica é um sistema que reúne catálogo de produtos, vendas e agendamentos de consultas em uma única plataforma. Ele foi criado para facilitar o atendimento aos clientes, organizar a rotina das óticas e permitir que os proprietários acompanhem pedidos e agendamentos com mais praticidade.',
    imagem: '/projeto-otica-support.svg',
    alt: 'Ilustração de um óculos de grau, uma etiqueta de preço e um calendário de agendamentos',
    tecnologias: ['HTML', 'CSS', 'JavaScript', 'Python'],
    codigo: 'https://github.com/Limalls/Otica_Support_Front.git', // TROCAR
    online: '', // TROCAR (ou deixe vazio)
  },
  {
    id: 'helptech',
    nome: 'HelpTech',
    descricao:
      'O HelpTech é um sistema web desenvolvido para organizar e gerenciar chamados de suporte técnico de TI em instituições públicas. O projeto busca substituir solicitações feitas por aplicativos de mensagens, facilitando o controle e o acompanhamento dos atendimentos. A plataforma permite abrir, atribuir e acompanhar chamados, registrar soluções e consultar históricos.',
    imagem: '/projeto-helptech.svg',
    alt: 'Ilustração de um chamado de suporte com status resolvido, um fone de atendimento e uma engrenagem',
    tecnologias: ['Projeto Integrador'], // TROCAR: liste as tecnologias usadas
    codigo: '', // TROCAR
    online: '', // TROCAR (ou deixe vazio)
  },
]

export const trajetoria = [
  {
    id: 1,
    periodo: '2024',
    titulo: 'Entrada no curso',
    descricao: 'Início no Técnico Integrado em Informática, no IFRN.',
  },
  {
    id: 2,
    periodo: '2025',
    titulo: 'Primeiros projetos',
    descricao: 'Primeiras páginas e programas desenvolvidos nas disciplinas.',
  },
  {
    id: 3,
    periodo: '2026',
    titulo: 'Projeto Integrador',
    descricao: 'Projeto em equipe aplicando o que aprendi no curso.',
  },
  {
    id: 4,
    periodo: '2026',
    titulo: 'Estágio na Prefeitura Municipal de Viçosa/R',
    descricao: 'Atuando no suporte técnico de TI e aplicando na prática o que aprendi no curso.',
  },
  {
    id: 5,
    periodo: 'Próximos passos',
    titulo: 'Crescer na área',
    descricao: 'Concluir o curso tècnico, aprofundar React e JavaScrip e seguir na carreira de desenvolvimento web.',
  },
]

// TROCAR: use apenas e-mail e perfis profissionais (nada de telefone ou endereço).
export const contatos = [
  {
    id: 'email',
    rotulo: 'E-mail',
    href: 'contratacao.cauanzinho@gmail.com', // TROCAR
    principal: true,
  },
  {
    id: 'linkedin',
    rotulo: 'LinkedIn',
    href: 'https://www.linkedin.com/in/SEU-PERFIL', // TROCAR
    principal: false,
  },
  {
    id: 'github',
    rotulo: 'GitHub',
    href: 'https://github.com/cauacode', // TROCAR
    principal: false,
  },
]
