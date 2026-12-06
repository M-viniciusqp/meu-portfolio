import { profile } from '../data/profile.js'

export default function About() {
  return (
    <section id="sobre" className="secao">
      <h2 className="secao-titulo">Sobre Mim</h2>
      <div className="vidro sobre-caixa">
        {profile.about.map((texto) => (
          <p key={texto}>{texto}</p>
        ))}
        <p className="sobre-destaque">{profile.highlight}</p>
      </div>
    </section>
  )
}
