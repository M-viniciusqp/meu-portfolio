import { profile } from '../data/profile.js'
import { linkWhatsApp } from '../lib/whatsapp.js'

export default function Hero() {
  return (
    <header id="inicio" className="cabecalho">
      <img src={profile.photo} alt={`Foto de ${profile.name}`} className="foto-perfil" />
      <h1>{profile.name}</h1>
      <p className="cabecalho-subtitulo">{profile.role}</p>
      <p className="cabecalho-pitch">{profile.pitch}</p>

      <div className="cabecalho-botoes">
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
        <a href="#projetos" className="botao botao-contorno">
          Ver projetos
        </a>
      </div>
    </header>
  )
}
