// =====================================================
// TODO O CONTEÚDO DO SITE FICA AQUI.
// Para personalizar, basta editar este arquivo.
// Os componentes só "leem" estes dados e mostram na tela.
// =====================================================

export const perfil = {
  nome: 'Thomas Phelipe ',
  cargo: 'Estudante de Desenvolvimento de Sistemas de Software',
  descricao:
    'Estou construindo minha base em Front-End e gosto de transformar ideias em interfaces simples e úteis, e que possa resolver problemas reais.',
  foto: '/minha-foto.jpg', // troque por /minha-foto.jpg (coloque o arquivo na pasta public)
  email: 'thomasphelipe2005@icloud.com',
  github: 'https://github.com/tpiaraujo',
  linkedin: 'https://www.linkedin.com/in/thomas-phelipe-5296aa298/',
}

export const habilidades = [
  { grupo: 'Linguagens', itens: ['HTML', 'CSS', 'JavaScript', 'TypeScript ' ] },
  { grupo: 'Bibliotecas e frameworks', itens: ['React', 'React Router', 'Vite'] },
  { grupo: 'Ferramentas', itens: ['Git', 'GitHub', 'VS Code'] },
  { grupo: 'Aprendendo agora', itens: ['TypeScript', 'Node.js', 'Testes'] },
]

// Cada item vira uma aba na página "Sobre mim"
export const sobre = [
  {
    id: 'interesses',
    titulo: 'Interesses',
    texto:
      'Gosto de desenvolvimento web, design de interfaces e de entender como pequenos detalhes melhoram a experiência de quem usa um site.',
  },
  {
    id: 'objetivos',
    titulo: 'Objetivos',
    texto:
      'Quero conseguir meu primeiro estágio na área, aprofundar meus conhecimentos em React e construir projetos que resolvam problemas reais.',
  },
  {
    id: 'formacao',
    titulo: 'Formação',
    texto:
      'Cursando graduação na área de tecnologia, com estudos complementares em cursos online e projetos pessoais.',
  },
]

export const projetos = [
  {
    id: 1,
    titulo: 'Projeto de Pinturas',
    categoria: 'Web',
    imagem: '/galvao-pinturas.png',
    resumo:
      'Landing page para apresentar os serviços de pintura do meu tio e facilitar o contato com clientes.',
    detalhes:
      'Página para que as pessoas conheçam o serviço de pintura e entrem em contato para solicitar informações.',
    tecnologias: [],
    link: 'https://github.com/tpiaraujo/Galv-o-Pinturass',
  },
  {
    id: 2,
    titulo: 'Sistema Restaurante — Forno',
    categoria: 'Web',
    imagem: '/forno-sistema.svg',
    resumo: 'Demonstração de um sistema de gestão para pizzarias.',
    detalhes:
      'Reúne áreas para cozinha, pedidos, entregas, estoque, equipe, financeiro e painel. Os dados são demonstrativos e não ficam salvos.',
    tecnologias: ['HTML', 'CSS', 'JavaScript'],
    link: 'https://github.com/tpiaraujo/Sistema-Empresa',
    demo: 'https://sistema-six-vert.vercel.app',
  },
]
