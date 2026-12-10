// Dados pessoais do portfólio. Edite aqui e o site inteiro atualiza.

export const profile = {
  name: 'Marcus Vinicius',
  role: 'Robótica, Automação e Desenvolvimento Front-End',
  // Frases do efeito de digitação no topo
  roles: [
    'Campeão mundial de robótica',
    'Técnico em Eletrotécnica',
    'Estudante de Análise e Desenvolvimento de Sistemas',
    'Desenvolvedor Front-End',
  ],
  // Frase principal: diz o que você faz e para quem
  pitch: 'Construo e programo robôs, crio automações e também faço sites para negócios.',
  photo: '/img/perfil.jpeg',
  aboutTitle: 'Minha área principal é a robótica.',
  about: [
    'Construo e programo robôs para competição, de sumô a carros autônomos, usando ESP32, Arduino, Raspberry Pi, visão computacional e impressão 3D.',
    'Também desenvolvo sites e sistemas web com HTML, CSS, JavaScript e React.',
  ],
  // Linha do tempo do Sobre Mim. "ouro" pinta o item de dourado.
  trajetoria: [
    { quando: 'Mundial 2025', titulo: 'Dois primeiros lugares na Coreia do Sul, representando o IEMA', ouro: true },
    { quando: 'Cursando', titulo: 'Análise e Desenvolvimento de Sistemas (ADS)' },
    { quando: 'Formado pelo IEMA', titulo: 'Técnico em Eletrotécnica' },
  ],
  // WhatsApp com DDI + DDD + número, só números
  whatsapp: '5598992319086',
  linkedin: 'https://www.linkedin.com/in/marcus-vinicius-802202355/',
}

export const services = [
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
  {
    group: 'Impressão 3D',
    items: [
      {
        title: 'Modelagem 3D',
        text: 'Desenho da peça sob medida, pronta para imprimir.',
      },
      {
        title: 'Impressão 3D',
        text: 'Medalhas, brindes personalizados, protótipos e peças para robôs.',
      },
    ],
  },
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
]

export const skills = [
  {
    group: 'Robótica e Automação',
    items: ['ESP32 / Arduino', 'Raspberry Pi', 'C++', 'Python', 'Visão computacional', 'OpenCV', 'Robô de sumô'],
  },
  {
    group: 'Impressão 3D',
    items: ['Modelagem 3D', 'Impressão 3D', 'Prototipagem'],
  },
  {
    group: 'Front-End',
    items: ['HTML', 'CSS', 'JavaScript', 'React', 'Tailwind CSS', 'Design responsivo'],
  },
  {
    group: 'Ferramentas',
    items: ['Git e GitHub', 'Vite', 'VS Code'],
  },
]
