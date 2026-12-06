import { useState } from 'react'
import { projects } from '../data/projects.js'
import ProjectCard from './ProjectCard.jsx'

const filtros = [
  { id: 'todos', label: 'Todos' },
  { id: 'web', label: 'Web' },
  { id: 'robotica', label: 'Robótica' },
]

export default function Projects() {
  // Guarda qual filtro está selecionado
  const [filtro, setFiltro] = useState('todos')

  const visiveis =
    filtro === 'todos' ? projects : projects.filter((p) => p.category === filtro)

  return (
    <section id="projetos" className="secao">
      <h2 className="secao-titulo">Meus Projetos</h2>
      <p className="secao-legenda">
        Clique em um projeto publicado para abrir o site.
      </p>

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
        {visiveis.map((projeto) => (
          <ProjectCard key={projeto.id} projeto={projeto} />
        ))}
      </div>
    </section>
  )
}
