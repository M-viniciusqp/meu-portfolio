import { useState } from 'react'
import { grupos } from '../data/certificados.js'
import { profile } from '../data/profile.js'
import Reveal from './Reveal.jsx'

export default function Certificados() {
  const [aba, setAba] = useState(grupos[0].id) // qual grupo está aberto
  const grupo = grupos.find((g) => g.id === aba)

  return (
    <section id="certificados" className="secao">
      <Reveal>
        <h2 className="secao-titulo">Certificados</h2>
      </Reveal>

      <div className="filtros">
        {grupos.map((g) => (
          <button
            key={g.id}
            className={aba === g.id ? 'filtro filtro-ativo' : 'filtro'}
            onClick={() => setAba(g.id)}
            aria-pressed={aba === g.id}
          >
            {g.nome} ({g.itens.length})
          </button>
        ))}
      </div>

      <Reveal>
        {/* A key faz a lista animar de novo quando troca de aba */}
        <ul key={aba} className="certificados">
          {grupo.itens.map((item, i) => (
            <li key={item.nome} className="certificado" style={{ '--i': i }}>
              <span className="certificado-sigla" style={{ background: item.cor }} aria-hidden="true">
                {item.sigla}
              </span>
              <div>
                <h3>{item.nome}</h3>
                <p>
                  {item.quem} · {item.data}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </Reveal>

      <div className="servicos-chamada">
        <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="botao botao-contorno">
          Ver meu LinkedIn ↗
        </a>
      </div>
    </section>
  )
}
