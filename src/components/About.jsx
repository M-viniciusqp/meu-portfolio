import { profile } from '../data/profile.js'
import Reveal from './Reveal.jsx'

// À esquerda, quem eu sou. À direita, minha trajetória em uma linha do tempo.
export default function About() {
  return (
    <section id="sobre" className="secao">
      <Reveal>
        <h2 className="secao-titulo">Sobre Mim</h2>
      </Reveal>

      <div className="sobre">
        <Reveal efeito="esquerda">
          <div className="sobre-texto">
            <h3>{profile.aboutTitle}</h3>
            {profile.about.map((texto) => (
              <p key={texto}>{texto}</p>
            ))}
          </div>
        </Reveal>

        <Reveal efeito="direita" atraso={150}>
          <ol className="trajetoria">
            {profile.trajetoria.map((item) => (
              <li key={item.titulo} className={item.ouro ? 'ouro' : undefined}>
                <span>{item.quando}</span>
                <strong>{item.titulo}</strong>
              </li>
            ))}
          </ol>
        </Reveal>
      </div>
    </section>
  )
}
