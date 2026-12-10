import { services } from '../data/profile.js'
import { inclinar, desinclinar } from '../lib/efeitos.js'
import Reveal from './Reveal.jsx'

export default function Services() {
  return (
    <section id="servicos" className="secao">
      <Reveal>
        <h2 className="secao-titulo">O que eu faço</h2>
        <p className="secao-legenda">
          Robôs, automações e peças em 3D, além de sites para o seu negócio.
        </p>
      </Reveal>

      {services.map((grupo) => (
        <div key={grupo.group} className="servicos-grupo">
          <h3 className="servicos-grupo-titulo">{grupo.group}</h3>
          <div className="servicos-grade">
            {grupo.items.map((servico, i) => (
              <Reveal key={servico.title} atraso={i * 120}>
                <div
                  className="vidro servico-card"
                  onPointerMove={inclinar}
                  onPointerLeave={desinclinar}
                >
                  <h4>{servico.title}</h4>
                  <p>{servico.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      ))}
    </section>
  )
}
