import { skills } from '../data/profile.js'

export default function Skills() {
  return (
    <section id="habilidades" className="secao">
      <h2 className="secao-titulo">Habilidades</h2>
      <div className="habilidades-grade">
        {skills.map((grupo) => (
          <div key={grupo.group} className="vidro habilidades-card">
            <h3>{grupo.group}</h3>
            <ul className="tags">
              {grupo.items.map((item) => (
                <li key={item} className="tag">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}
