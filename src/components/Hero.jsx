import { profile } from '../data/profile.js'
import { linkWhatsApp } from '../lib/whatsapp.js'
import { useDigitacao } from '../hooks/useDigitacao.js'

// Etiquetas que giram em volta da foto
const orbita = ['ESP32', 'Python', 'Arduino', 'React']

export default function Hero() {
  const funcao = useDigitacao(profile.roles)
  let posicao = 0 // contador para cada letra do nome entrar na sua vez

  return (
    <header id="inicio" className="cabecalho">
      <div className="foto-area">
        <div className="foto-anel" />
        <img src={profile.photo} alt={`Foto de ${profile.name}`} className="foto-perfil" />
        <div className="orbita" aria-hidden="true">
          {orbita.map((nome, i) => (
            <span key={nome} className="orbita-item" style={{ '--angulo': `${i * 90 + 45}deg` }}>
              <span>{nome}</span>
            </span>
          ))}
        </div>
      </div>

      <h1 aria-label={profile.name}>
        {profile.name.split(' ').map((palavra) => (
          <span key={palavra} className="palavra" aria-hidden="true">
            {[...palavra].map((letra, i) => (
              <span key={i} className="letra" style={{ '--i': posicao++ }}>
                {letra}
              </span>
            ))}
          </span>
        ))}
      </h1>

      <p className="cabecalho-subtitulo entrar" style={{ '--ordem': 1 }}>
        <span className="so-leitor">{profile.role}</span>
        <span aria-hidden="true">
          {funcao}
          <span className="cursor-texto" />
        </span>
      </p>
      <p className="cabecalho-pitch entrar" style={{ '--ordem': 2 }}>
        {profile.pitch}
      </p>

      <div className="cabecalho-botoes entrar" style={{ '--ordem': 3 }}>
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
        <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="botao botao-contorno">
          LinkedIn ↗
        </a>
      </div>
    </header>
  )
}
