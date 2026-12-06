// ============================================================
//  PROJETOS DO PORTFÓLIO
//  Para adicionar um projeto novo, copie um bloco e edite.
//
//  demo   -> link do site publicado. Se existir, o card inteiro
//            vira um link e leva a pessoa direto para o projeto.
//  github -> link do código (só para robótica; projetos web não mostram código).
//  image  -> imagem em /public/img (opcional, senão mostra as iniciais).
//  category -> "web" ou "robotica" (usado no filtro).
// ============================================================

const GITHUB = 'https://github.com/M-viniciusqp'

export const projects = [
  {
    id: 'creative-code',
    title: 'Creative Code',
    category: 'web',
    description:
      'Site da agência de marketing digital e criação de sites: serviços, portfólio de trabalhos e contato direto pelo WhatsApp.',
    tags: ['HTML', 'CSS', 'JavaScript', 'SEO'],
    image: '/img/creative-code.png',
    demo: 'https://creative-code-nine.vercel.app/',
  },
  {
    id: 'vitrine',
    title: 'Vitrine — Catálogo e Pedidos',
    category: 'web',
    description:
      'Plataforma SaaS multi-tenant de catálogo e pedidos para qualquer segmento: lanchonetes, lojas, farmácias, joalherias e prestadores de serviço. O cliente pede pelo celular; a empresa recebe em tempo real, imprime em impressora térmica e acompanha tudo em um painel.',
    tags: ['SaaS', 'Multi-tenant', 'Next.js', 'Tempo real'],
    image: '/img/vitrine.webp',
    imagePosition: 'top',
    demo: 'https://creativcode.vercel.app/',
  },
  {
    id: 'arduino-academy',
    title: 'Arduino Academy',
    category: 'web',
    description:
      'Plataforma de aulas práticas de Arduino e eletrônica, com acesso por login para os alunos acompanharem o conteúdo.',
    tags: ['React', 'Supabase', 'Login de alunos'],
    image: '/img/arduino-academy.webp',
    demo: 'https://aulas-arduino.vercel.app/',
  },
  {
    id: 'saguiar',
    title: 'Saguiar Premoldados',
    category: 'web',
    description:
      'Site de uma fábrica de pré-moldados de concreto em São Luís – MA, com catálogo de produtos, SEO e contato pelo WhatsApp.',
    tags: ['HTML', 'CSS', 'JavaScript', 'SEO'],
    image: '/img/saguiar.webp',
    demo: 'https://m-viniciusqp.github.io/saguiar-premoldados/',
  },
  {
    id: 'nilda-veras',
    title: 'Nilda Veras — Atelier de Bolos',
    category: 'web',
    description:
      'Landing page de confeitaria com catálogo de produtos, montagem do pedido e envio direto para o WhatsApp.',
    tags: ['HTML', 'CSS', 'JavaScript'],
    image: '/img/nilda-veras.webp',
    demo: 'https://m-viniciusqp.github.io/nildaveras-bolo/',
  },
  {
    id: 'visao-computacional',
    title: 'Robô com Visão Computacional',
    category: 'robotica',
    description:
      'Robô móvel controlado por visão computacional com ESP32. A detecção é feita em Python (OpenCV) e os comandos são enviados ao robô, que responde em tempo real. Integra eletrônica, programação e comunicação web.',
    tags: ['Python', 'OpenCV', 'ESP32', 'C++'],
    image: '/img/visao-computacional.jpg',
    github: `${GITHUB}/CONTROLANDO-HERBY-COM-GESTO`,
  },
  {
    id: 'gestos',
    title: 'Reconhecimento de Gestos',
    category: 'robotica',
    description:
      'Sistema que reconhece gestos pela câmera e envia comandos para a ESP32. Quando o gesto é identificado, a placa acende LEDs ou executa a ação programada.',
    tags: ['Python', 'Visão computacional', 'ESP32'],
    image: '/img/gestos.jpg',
  },
  {
    id: 'aranha',
    title: 'Robô Aranha',
    category: 'robotica',
    description:
      'Robô de quatro patas articuladas por servomotores, com sensor ultrassônico para detectar obstáculos.',
    tags: ['Robótica', 'Servomotores', 'Sensor ultrassônico'],
    image: '/img/aranha.jpg',
    imagePosition: '50% 49%', // parte da foto que aparece na capa
  },
  {
    id: 'carro-urbano',
    title: 'Carro Autônomo — Desafio Urbano',
    category: 'robotica',
    description:
      'Software em Python para um carro autônomo: leitura de placas, faixas de pedestre, navegação e controle dos motores usando câmera.',
    tags: ['Python', 'OpenCV', 'Autônomos'],
    image: '/img/carro-urbano.jpg',
  },
  {
    id: 'corrida-cones',
    title: 'Carro Autônomo — Corrida de Cones',
    category: 'robotica',
    description:
      'Visão computacional para o carro seguir faixas e desviar de cones, com calibração de câmera e controle de direção.',
    tags: ['Python', 'OpenCV', 'Autônomos'],
    image: '/img/carro-corrida.jpg',
  },
]
