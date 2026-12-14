export const profile = {
  description:
    'Trabalho principalmente com React, Next.js e TypeScript no desenvolvimento de interfaces e aplicações web. Tenho atenção à experiência do usuário, à usabilidade e à qualidade do código, buscando criar soluções funcionais e bem estruturadas.',
  photo: 'https://juniorsantos.dev.br/img/foto-perfil-cor.png',
};

export const projects = [
  {
    name: 'APAE São Rafael',
    category: 'Profissional',
    categoryType: 'professional',
    description:
      'Site institucional com informações sobre serviços, apoio, notícias, depoimentos e parceiros. Desenvolvido com Next.js e integrações de conteúdo e pagamento.',
    technologies: ['Next.js', 'TypeScript', 'Tailwind CSS'],
    image:
      'https://raw.githubusercontent.com/JoaoBatistaJr/apae-sao-rafael/main/assets/preview.webp',
    repository: 'https://github.com/JoaoBatistaJr/apae-sao-rafael',
    website: 'https://apae-sao-rafael.vercel.app',
  },
  {
    name: 'Portfólio pessoal',
    category: 'Web',
    categoryType: 'website',
    stars: 2,
    description:
      'Portfólio desenvolvido com Next.js, TypeScript e Tailwind CSS, com apresentação de projetos selecionados e dados atualizados a partir do GitHub.',
    technologies: ['Next.js', 'TypeScript', 'Tailwind CSS'],
    image: 'https://juniorsantos.dev.br/_next/image?url=%2Fopengraph-image&w=640&q=75',
    repository: 'https://github.com/JoaoBatistaJr/Portfolio',
    website: 'https://juniorsantos.dev.br',
  },
  {
    name: 'ApoiaDev',
    category: 'Web',
    status: 'Protótipo',
    categoryType: 'website',
    description:
      'Protótipo de plataforma para criadores receberem apoio do público, com autenticação via GitHub, área de painel e persistência de dados com Prisma.',
    technologies: ['Next.js', 'TypeScript', 'Prisma'],
    repository: 'https://github.com/JoaoBatistaJr/apoia-dev',
  },
  {
    name: 'API Projetos-Portfolio',
    category: 'Web',
    categoryType: 'website',
    description:
      'API em Next.js que consulta repositórios públicos do GitHub e mantém os dados em cache para apresentar projetos selecionados no portfólio.',
    technologies: ['Next.js', 'GitHub REST API', 'Cache'],
    repository: 'https://github.com/JoaoBatistaJr/Projetos-Portfolio',
  },
  {
    name: 'Dogs',
    category: 'Web',
    categoryType: 'website',
    description:
      'Aplicação React desenvolvida como projeto final do curso React Completo, da Origamid.',
    technologies: ['React', 'JavaScript', 'CSS'],
    image: 'https://juniorsantos.dev.br/img/Dogs.webp',
    repository: 'https://github.com/JoaoBatistaJr/Projeto-Dogs-Origamid',
    website: 'https://projeto-dogs-origamid.vercel.app',
  },
  {
    name: 'Threads of Mana',
    category: 'Game',
    status: 'Em desenvolvimento',
    categoryType: 'game',
    description:
      'Jogo em Godot com servidor dedicado, launcher com atualização automática e bots para testes de carga.',
    technologies: ['Godot', 'GDScript'],
    repository: 'https://github.com/JoaoBatistaJr/threads-of-mana',
  },
];

export const socials = [
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/jbjunior03/',
    icon: 'https://juniorsantos.dev.br/img/svg/linkedin-icon-light.svg',
  },
  {
    label: 'GitHub',
    href: 'https://github.com/JoaoBatistaJr',
    icon: 'https://juniorsantos.dev.br/img/svg/github-icon-light.svg',
  },
  {
    label: 'Instagram',
    href: 'https://www.instagram.com/joaob.dev/',
    icon: 'https://juniorsantos.dev.br/img/svg/intagram-icon-light.svg',
  },
];
