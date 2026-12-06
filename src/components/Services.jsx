import { services, profile } from '../data/profile.js'
import { linkWhatsApp } from '../lib/whatsapp.js'

export default function Services() {
  return (
    <section id="servicos" className="secao">
      <h2 className="secao-titulo">O que eu faço</h2>
      <p className="secao-legenda">
        Do site do seu negócio a robôs e automações que poupam o seu tempo.
      </p>

      {services.map((grupo) => (
        <div key={grupo.group} className="servicos-grupo">
          <h3 className="servicos-grupo-titulo">{grupo.group}</h3>
          <div className="servicos-grade">
            {grupo.items.map((servico) => (
              <div key={servico.title} className="vidro servico-card">
                <h4>{servico.title}</h4>
                <p>{servico.text}</p>
              </div>
            ))}
          </div>
        </div>
      ))}

      <div className="servicos-chamada">
        <a
          href={linkWhatsApp(
            profile.whatsapp,
            'Olá, Marcus! Vi seu portfólio e gostaria de conversar sobre um projeto.'
          )}
          target="_blank"
          rel="noopener noreferrer"
          className="botao"
        >
          Chamar no WhatsApp
        </a>
      </div>
    </section>
  )
}
