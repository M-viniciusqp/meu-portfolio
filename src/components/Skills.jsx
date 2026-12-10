import { skills } from '../data/profile.js'
import { inclinar, desinclinar } from '../lib/efeitos.js'
import Reveal from './Reveal.jsx'

export default function Skills() {
  return (
    <section id="habilidades" className="secao">
      <Reveal>
        <h2 className="secao-titulo">Habilidades</h2>
      </Reveal>
      <div className="habilidades-grade">
        {skills.map((grupo, i) => (
          <Reveal key={grupo.group} efeito={['esquerda', 'subir', 'direita'][i % 3]}>
            <div
              className="vidro habilidades-card"
              onPointerMove={inclinar}
              onPointerLeave={desinclinar}
            >
              <h3>{grupo.group}</h3>
              <ul className="tags">
                {grupo.items.map((item, j) => (
                  <li key={item} className="tag" style={{ '--i': j }}>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
