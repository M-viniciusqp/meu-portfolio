import { useState } from 'react'
import { projects } from '../data/projects.js'
import ProjectCard from './ProjectCard.jsx'
import Reveal from './Reveal.jsx'

const filtros = [
  { id: 'todos', label: 'Todos' },
  { id: 'robotica', label: 'Robótica' },
  { id: '3d', label: 'Impressão 3D' },
  { id: 'web', label: 'Web' },
]

export default function Projects() {
  // Guarda qual filtro está selecionado
  const [filtro, setFiltro] = useState('todos')

  const visiveis =
    filtro === 'todos' ? projects : projects.filter((p) => p.category === filtro)

  return (
    <section id="projetos" className="secao">
      <Reveal>
        <h2 className="secao-titulo">Meus Projetos</h2>
        <p className="secao-legenda">Clique em um projeto publicado para abrir o site.</p>
      </Reveal>

      <div className="filtros">
        {filtros.map((f) => (
          <button
            key={f.id}
            className={filtro === f.id ? 'filtro filtro-ativo' : 'filtro'}
            onClick={() => setFiltro(f.id)}
          >
            {f.label}
          </button>
        ))}
      </div>

      <div className="projetos-grade">
        {visiveis.map((projeto, i) => (
          // A key com o filtro faz os cards animarem de novo ao trocar de filtro
          <Reveal key={`${filtro}-${projeto.id}`} efeito="zoom" atraso={(i % 3) * 120}>
            <ProjectCard projeto={projeto} />
          </Reveal>
        ))}
      </div>
    </section>
  )
}
