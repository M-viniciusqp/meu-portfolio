// ============================================================
//  CERTIFICADOS
//  Para adicionar um novo, copie uma linha e edite.
//  sigla e cor formam o quadradinho ao lado do nome.
//  Os PDFs não vão para o site, porque alguns mostram o CPF.
// ============================================================

const coursera = (nome, data) => ({ nome, quem: 'Coursera', data, sigla: 'C', cor: '#0056d2' })
const microsoft = (nome, data) => ({ nome, quem: 'Microsoft', data, sigla: 'MS', cor: '#2f7d32' })

export const grupos = [
  {
    id: 'coursera',
    nome: 'Coursera',
    // Do mais novo para o mais antigo
    itens: [
      coursera('Interfaces dinâmicas e reativas', 'Nov 2026'),
      coursera('Desenvolvimento em Python', 'Nov 2026'),
      coursera('Desenvolvimento para Web', 'Out 2026'),
      coursera('Design de Experiência e Prototipação', 'Set 2026'),
      coursera('Desenvolvimento de Automações com IA', 'Jun 2026'),
      coursera('Visão Computacional com IA', 'Abr 2026'),
      coursera('Desenvolvimento de Modelos de IA', 'Mar 2026'),
      coursera('Análise de Dados com IA', 'Mar 2026'),
    ],
  },
  {
    id: 'outros',
    nome: 'Outros',
    itens: [
      { nome: 'Automação de Sistemas', quem: 'Instituto Federal (RS)', data: '30h · 2025', sigla: 'IF', cor: '#15803d' },
      microsoft('Trilha fluêncIA', '12h'),
      microsoft('Computadores, celulares e tablets', '2h'),
      microsoft('O que posso aprender com os dados e informações', '2h'),
      { nome: '21ª Semana Nacional de Ciência e Tecnologia', quem: 'Governo do Maranhão', data: '30h · 2024', sigla: 'MA', cor: '#b45309' },
      { nome: 'Final Nacional FIRA Brasil', quem: 'FIRA Brasil', data: '2024', sigla: 'FI', cor: '#7c3aed' },
      { nome: '2ª Copa IEMA de Robótica, 2º lugar', quem: 'IEMA', data: '2023', sigla: 'IE', cor: '#be123c' },
    ],
  },
]
