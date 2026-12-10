import { useCallback, useState } from 'react'
import { destaques } from '../data/conquistas.js'
import Reveal from './Reveal.jsx'
import Carrossel from './Carrossel.jsx'
import FotoAmpliada from './FotoAmpliada.jsx'

export default function Destaques() {
  const [aberta, setAberta] = useState(null) // foto que está em tela cheia
  const fechar = useCallback(() => setAberta(null), [])

  return (
    <section id="destaques" className="secao">
      <Reveal>
        <h2 className="secao-titulo">Meus Destaques</h2>
        <p className="secao-legenda">Passe pelas fotos e toque para ampliar.</p>
      </Reveal>

      {destaques.map((destaque, i) => (
        <article key={destaque.id} className={i % 2 ? 'destaque destaque-invertido' : 'destaque'}>
          <Reveal efeito={i % 2 ? 'direita' : 'esquerda'}>
            <Carrossel fotos={destaque.fotos} aoAmpliar={setAberta} pausado={Boolean(aberta)} />
          </Reveal>

          <Reveal efeito={i % 2 ? 'esquerda' : 'direita'} atraso={150}>
            <div className={destaque.principal ? 'vidro destaque-texto principal' : 'vidro destaque-texto'}>
              {destaque.principal && <strong className="selo-principal">Minha principal conquista</strong>}
              <span className="destaque-ano">{destaque.ano}</span>
              <h3>{destaque.titulo}</h3>
              <p>{destaque.texto}</p>
              <a href={destaque.link} target="_blank" rel="noopener noreferrer" className="botao">
                Visitar site ↗
              </a>
              <small>Veja a reportagem sobre o evento.</small>
            </div>
          </Reveal>
        </article>
      ))}

      {aberta && <FotoAmpliada foto={aberta} fechar={fechar} />}
    </section>
  )
}
