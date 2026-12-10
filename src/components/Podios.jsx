import { useState } from 'react'
import { eventos, totalPodios, contarLugar } from '../data/conquistas.js'
import { inclinar, desinclinar } from '../lib/efeitos.js'
import Reveal from './Reveal.jsx'

// Ordem do pódio de verdade: prata, ouro, bronze
const degraus = [
  { lugar: 2, nome: 'Prata' },
  { lugar: 1, nome: 'Ouro' },
  { lugar: 3, nome: 'Bronze' },
]

export default function Podios() {
  const [filtro, setFiltro] = useState(0) // 0 = mostra todos

  // Clicar de novo no mesmo degrau volta a mostrar todos
  const escolher = (lugar) => setFiltro(filtro === lugar ? 0 : lugar)

  // Deixa só os prêmios do lugar escolhido e esconde eventos que ficaram vazios
  const visiveis = eventos
    .map((e) => ({ ...e, premios: e.premios.filter((p) => !filtro || p.lugar === filtro) }))
    .filter((e) => e.premios.length > 0)

  return (
    <section id="conquistas" className="secao">
      <Reveal>
        <h2 className="secao-titulo">Meus Pódios</h2>
        <p className="secao-legenda">
          {totalPodios} pódios em competições de robótica. Clique em um degrau para filtrar.
        </p>
      </Reveal>

      <Reveal>
        <div className="podio">
          {degraus.map(({ lugar, nome }) => (
            <button
              key={lugar}
              className={`degrau degrau-${lugar}${filtro === lugar ? ' degrau-ativo' : ''}`}
              onClick={() => escolher(lugar)}
              aria-pressed={filtro === lugar}
            >
              <span className={`medalha medalha-${lugar}`}>{lugar}º</span>
              <span className="degrau-bloco">
                <strong>{contarLugar(lugar)}</strong>
                <span>{nome}</span>
              </span>
            </button>
          ))}
        </div>
      </Reveal>

      {filtro !== 0 && (
        <div className="servicos-chamada podio-limpar">
          <button className="filtro" onClick={() => setFiltro(0)}>
            Mostrar todos
          </button>
        </div>
      )}

      <div className="eventos-grade">
        {visiveis.map((e, i) => (
          <Reveal key={`${filtro}-${e.nome}-${e.ano}`} efeito="zoom" atraso={(i % 3) * 100}>
            <div
              className={e.principal ? 'vidro evento principal evento-principal' : 'vidro evento'}
              onPointerMove={inclinar}
              onPointerLeave={desinclinar}
            >
              {e.foto && <img src={e.foto} alt={`Equipe no ${e.nome}`} loading="lazy" />}
              <div>
                {e.principal && <strong className="selo-principal">Minha principal conquista</strong>}
                <header>
                  <h3>{e.nome}</h3>
                  {e.ano && <span className="destaque-ano">{e.ano}</span>}
                </header>
                <ul>
                  {e.premios.map((p) => (
                    <li key={`${p.lugar}-${p.prova}`}>
                      <span className={`medalha medalha-${p.lugar}`}>{p.lugar}º</span>
                      {p.prova}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
