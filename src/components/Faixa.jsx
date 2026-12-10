import { skills } from '../data/profile.js'

// Faixa de tecnologias que passa sem parar. A lista vem duplicada para não ter "buraco".
const tecnologias = skills.flatMap((grupo) => grupo.items)

export default function Faixa() {
  return (
    <div className="faixa" aria-hidden="true">
      <div className="faixa-trilho">
        {[...tecnologias, ...tecnologias].map((nome, i) => (
          <span key={i} className="faixa-item">
            {nome}
          </span>
        ))}
      </div>
    </div>
  )
}
