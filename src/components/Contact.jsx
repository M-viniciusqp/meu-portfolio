import { useState } from 'react'
import { profile } from '../data/profile.js'
import { linkWhatsApp } from '../lib/whatsapp.js'
import Reveal from './Reveal.jsx'

const tiposDeProjeto = [
  'Robô ou protótipo',
  'Automação de processos',
  'Modelagem ou impressão 3D',
  'Site para a minha empresa',
  'Landing page',
  'Cardápio ou catálogo online',
  'Sistema de pedidos',
  'Outro assunto',
]

export default function Contact() {
  // Os campos do formulário ficam guardados no estado
  const [nome, setNome] = useState('')
  const [tipo, setTipo] = useState(tiposDeProjeto[0])
  const [mensagem, setMensagem] = useState('')

  function enviarWhatsApp(evento) {
    evento.preventDefault() // não recarrega a página

    const texto = `Olá, Marcus! Me chamo ${nome}. Tenho interesse em: ${tipo}.\n${mensagem}`
    window.open(linkWhatsApp(profile.whatsapp, texto), '_blank', 'noopener,noreferrer')
  }

  return (
    <section id="contatos" className="secao">
      <Reveal>
        <h2 className="secao-titulo">Vamos conversar sobre o seu projeto?</h2>
        <p className="secao-legenda">
          Conte o que você precisa. A mensagem chega direto no meu WhatsApp.
        </p>
      </Reveal>

      <Reveal efeito="zoom">
        <form className="vidro formulario" onSubmit={enviarWhatsApp}>
          <div className="grupo-form">
            <input
              className="campo"
              placeholder="Seu nome"
              value={nome}
              onChange={(e) => setNome(e.target.value)}
              required
            />
          </div>

          <div className="grupo-form">
            <select className="campo" value={tipo} onChange={(e) => setTipo(e.target.value)}>
              {tiposDeProjeto.map((opcao) => (
                <option key={opcao} value={opcao}>
                  {opcao}
                </option>
              ))}
            </select>
          </div>

          <div className="grupo-form">
            <textarea
              className="campo"
              placeholder="Conte um pouco sobre o que você precisa"
              rows="5"
              value={mensagem}
              onChange={(e) => setMensagem(e.target.value)}
              required
            />
          </div>

          <button type="submit" className="botao botao-cheio">
            Enviar pelo WhatsApp
          </button>
        </form>
      </Reveal>
    </section>
  )
}
