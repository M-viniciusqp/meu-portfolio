// ============================================================
//  MEUS DESTAQUES E PÓDIOS
//  Para adicionar um pódio novo, coloque no evento certo
//  (ou crie um evento novo no topo da lista).
//  lugar: 1, 2 ou 3
// ============================================================

export const destaques = [
  {
    id: 'coreia',
    ano: '2025',
    principal: true,
    titulo: 'Mundial na Coreia do Sul',
    texto:
      'É a conquista mais importante para mim: a primeira vez que viajei para fora do Brasil. Fui um dos 8 competidores do IEMA classificados para a FIRA RoboWorld Cup 2025 e voltei com dois primeiros lugares e um segundo.',
    fotos: [
      { src: '/img/coreia-equipe.webp', legenda: 'Com os troféus e certificados na Coreia do Sul' },
      { src: '/img/coreia-time.webp', legenda: 'A equipe na FIRA RoboWorld Cup 2025' },
      { src: '/img/coreia-bandeira.webp', legenda: 'Robótica IEMA com a bandeira, os troféus e os certificados' },
      { src: '/img/coreia-trofeu.webp', legenda: 'Troféu de 1º lugar no DRC Explorer U19' },
    ],
    link: 'https://jeremiasribeiro.com.br/maranhense-e-selecionado-para-envento-robotico-na-coreia-do-sul/',
  },
  {
    id: 'fira-2024',
    ano: '2024',
    titulo: 'FIRA 2024 no Brasil',
    texto:
      'Em 2024 São Luís sediou a RoboWorld Cup FIRA. Subi ao pódio cinco vezes, com destaque para o 1º lugar no Super DRC e o título de Super Campeão no cabo de guerra.',
    fotos: [
      { src: '/img/fira-2024-equipe.webp', legenda: 'A equipe de Robótica do IEMA na RoboWorld Cup FIRA 2024' },
      { src: '/img/fira-2024-robo.webp', legenda: 'Com a equipe e o nosso robô no palco da FIRA 2024' },
    ],
    link: 'https://www.al.ma.leg.br/sitealema/tv/robotica-mundial-sao-luis-sedia-a-roboworld-cup-fira-2024/',
  },
]

// A Coreia vem primeiro por ser a principal; depois, do mais novo para o mais antigo
export const eventos = [
  {
    nome: 'Mundial, Coreia do Sul',
    ano: '2025',
    principal: true,
    foto: '/img/coreia-time.webp',
    premios: [
      { lugar: 1, prova: 'Super DRC Explorer' },
      { lugar: 1, prova: 'DRC Explorer' },
      { lugar: 2, prova: 'DRC Explorer' },
    ],
  },
  {
    nome: 'LNR',
    ano: '2026',
    premios: [
      { lugar: 2, prova: 'Robot Soccer' },
      { lugar: 2, prova: 'Balloon Battle' },
      { lugar: 3, prova: 'Delivery Challenge' },
    ],
  },
  { nome: 'FIRA Nacional, Conde (PB)', ano: '2026', premios: [{ lugar: 2, prova: 'Carros Autônomos' }] },
  { nome: 'Estadual Online', ano: '', premios: [{ lugar: 1, prova: 'Carros Autônomos' }] },
  {
    nome: 'Nacional, São Paulo',
    ano: '2025',
    premios: [
      { lugar: 1, prova: 'Super Campeão Missão Impossível' },
      { lugar: 1, prova: 'Missão Impossível' },
    ],
  },
  { nome: 'Estadual Online', ano: '2025', premios: [{ lugar: 1, prova: 'Missão Impossível' }] },
  { nome: 'Nacional', ano: '2024', premios: [{ lugar: 2, prova: 'Missão Impossível' }] },
  { nome: 'Estadual Online', ano: '2024', premios: [{ lugar: 2, prova: 'Missão Impossível' }] },
  {
    nome: 'Mundial, Brasil',
    ano: '2024',
    premios: [
      { lugar: 1, prova: 'Super Campeão Cabo de Guerra' },
      { lugar: 1, prova: 'Super DRC' },
      { lugar: 2, prova: 'Cabo de Guerra em dupla' },
      { lugar: 2, prova: 'Missão Impossível' },
      { lugar: 3, prova: 'Cabo de Guerra individual' },
    ],
  },
  { nome: 'Copa IEMA', ano: '2023', premios: [{ lugar: 2, prova: '2º lugar na Copa' }] },
  { nome: 'Nacional', ano: '2023', premios: [{ lugar: 3, prova: 'Missão Impossível' }] },
  { nome: 'Estadual', ano: '2023', premios: [{ lugar: 3, prova: 'Cliff Hanger' }] },
]

const todosOsPremios = eventos.flatMap((evento) => evento.premios)

export const totalPodios = todosOsPremios.length

// Quantas vezes fiquei em cada lugar
export function contarLugar(lugar) {
  return todosOsPremios.filter((premio) => premio.lugar === lugar).length
}
