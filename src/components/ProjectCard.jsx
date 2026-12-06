// Um card de projeto.
// Regra principal: se o projeto tem "demo" (publicado), o card inteiro
// é um link que abre o site. Se não tem, o card não é clicável.
// Nos sites (categoria "web") há também um botão que chama no WhatsApp
// dizendo qual projeto o visitante gostou: é assim que nascem os contatos.

import { profile } from '../data/profile.js'
import { linkWhatsApp } from '../lib/whatsapp.js'

export default function ProjectCard({ projeto }) {
  const { title, description, tags, image, imagePosition, demo, github, category } = projeto
  const publicado = Boolean(demo)

  // Texto do selo no canto da imagem
  const selo = publicado ? 'Publicado' : github ? 'Código no GitHub' : 'Código privado'

  // Sem imagem, a capa mostra as iniciais do projeto
  const iniciais = title
    .split(/[\s—-]+/)
    .filter((palavra) => palavra.length > 2)
    .slice(0, 2)
    .map((palavra) => palavra[0].toUpperCase())
    .join('')

  const querAssim = linkWhatsApp(
    profile.whatsapp,
    `Olá, Marcus! Vi o projeto "${title}" no seu portfólio e quero algo parecido.`
  )

  const conteudo = (
    <>
      <div className="card-capa">
        {image ? (
          <img
            src={image}
            alt={title}
            loading="lazy"
            style={imagePosition ? { objectPosition: imagePosition } : undefined}
          />
        ) : (
          <span className="card-iniciais" aria-hidden="true">
            {iniciais}
          </span>
        )}
        <span className={publicado ? 'selo selo-online' : 'selo'}>{selo}</span>
      </div>

      <div className="card-texto">
        <h3>{title}</h3>
        <p>{description}</p>
        <ul className="tags">
          {tags.map((tag) => (
            <li key={tag} className="tag">
              {tag}
            </li>
          ))}
        </ul>
      </div>
    </>
  )

  const temAcoes = publicado || github || category === 'web'

  return (
    <article className={publicado ? 'card card-link' : 'card'}>
      {publicado ? (
        <a href={demo} target="_blank" rel="noopener noreferrer" className="card-area">
          {conteudo}
        </a>
      ) : (
        <div className="card-area">{conteudo}</div>
      )}

      <div className={temAcoes ? 'card-acoes' : 'card-acoes-vazio'}>
        {publicado && (
          <a href={demo} target="_blank" rel="noopener noreferrer" className="card-botao">
            Abrir site ↗
          </a>
        )}
        {category === 'web' && (
          <a
            href={querAssim}
            target="_blank"
            rel="noopener noreferrer"
            className="card-botao card-botao-contorno"
          >
            Quero um assim
          </a>
        )}
        {github && (
          <a
            href={github}
            target="_blank"
            rel="noopener noreferrer"
            className="card-botao card-botao-contorno"
          >
            Código ↗
          </a>
        )}
      </div>
    </article>
  )
}
