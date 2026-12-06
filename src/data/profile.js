// Dados pessoais do portfólio. Edite aqui e o site inteiro atualiza.

export const profile = {
  name: 'Marcus Vinicius',
  role: 'Desenvolvedor Front-End, Robótica e Automação',
  // Frase principal: diz o que você faz e para quem
  pitch:
    'Crio sites, landing pages e sistemas de pedidos para negócios que querem vender mais pelo celular.',
  photo: '/img/perfil.jpeg',
  about: [
    'Sou um jovem focado em tecnologia, especialmente em robótica e desenvolvimento web. Gosto de criar projetos práticos, desde robôs para competição até sites em HTML, CSS, JavaScript e React.',
    'Sou curioso, dedicado e sempre busco aprender coisas novas e melhorar minhas habilidades.',
  ],
  highlight: 'Em 2025 fui competir na FIRA RoboWorld Cup, na Coreia do Sul, com a equipe de Robótica do IEMA.',
  // WhatsApp com DDI + DDD + número, só números
  whatsapp: '5598992319086',
  github: 'https://github.com/M-viniciusqp',
}

export const services = [
  {
    group: 'Sites e sistemas',
    items: [
      {
        title: 'Site para a sua empresa',
        text: 'Seu negócio com presença profissional na internet, rápido no celular e fácil de achar no Google.',
      },
      {
        title: 'Landing pages',
        text: 'Uma página focada em transformar visitas em contatos pelo WhatsApp.',
      },
      {
        title: 'Cardápio e catálogo online',
        text: 'Seus clientes veem os produtos e fazem o pedido direto pelo celular.',
      },
      {
        title: 'Sistemas de pedidos',
        text: 'Painel para receber e acompanhar pedidos em tempo real, como a Vitrine.',
      },
    ],
  },
  {
    group: 'Robótica e automação',
    items: [
      {
        title: 'Robôs e protótipos',
        text: 'Robôs sob medida com ESP32, Arduino e Raspberry Pi: movimento, sensores e controle pelo celular.',
      },
      {
        title: 'Visão computacional',
        text: 'Câmera que reconhece gestos, objetos e faixas para comandar robôs e máquinas.',
      },
      {
        title: 'Automação de processos',
        text: 'Tarefas repetitivas feitas sozinhas com Python: organizar dados, gerar relatórios e enviar mensagens.',
      },
      {
        title: 'Automação com eletrônica',
        text: 'Sensores e placas que ligam, desligam e monitoram equipamentos automaticamente.',
      },
    ],
  },
]

export const skills = [
  {
    group: 'Front-End',
    items: ['HTML', 'CSS', 'JavaScript', 'React', 'Tailwind CSS', 'Design responsivo'],
  },
  {
    group: 'Ferramentas',
    items: ['Git e GitHub', 'Vite', 'VS Code'],
  },
  {
    group: 'Robótica e Automação',
    items: ['ESP32 / Arduino', 'Raspberry Pi', 'C++', 'Python', 'Visão computacional', 'OpenCV'],
  },
]
