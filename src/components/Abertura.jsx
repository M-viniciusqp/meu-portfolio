import { useEffect, useRef } from 'react'
import { profile } from '../data/profile.js'

// Trilhas de um lado do chip. Os outros três lados são cópias giradas.
const trilhas = [
  { pino: -48, caminho: 'M-600 -230H-330L-148 -48H-80' },
  { pino: -16, caminho: 'M-600 -70H-250L-196 -16H-80' },
  { pino: 16, caminho: 'M-600 120H-270L-166 16H-80' },
  { pino: 48, caminho: 'M-600 290H-370L-128 48H-80' },
]
const lados = [0, 90, 180, 270]
const areas = ['Robótica', 'Automação', 'Impressão 3D', 'Sites']

const limitar = (n) => Math.min(1, Math.max(0, n)) // mantém o número entre 0 e 1

// Entrada do site, controlada pela rolagem:
// 1ª metade: a energia percorre o circuito até o chip e acende as áreas.
// 2ª metade: o chip abre como uma janela e o portfólio aparece por dentro dele.
// As duas medidas viram variáveis no CSS (--carga e --abrir), que movem o desenho.
export default function Abertura({ aoRevelar, aoTerminar }) {
  const tela = useRef(null)
  const abrirTudo = useRef(() => {})

  useEffect(() => {
    let destino = 0 // até onde a pessoa rolou (de 0 a 1)
    let atual = 0 // onde a animação está (vai atrás do destino, suavemente)
    let quadro = 0
    let fim = 0
    let dedo = 0

    const pagina = document.documentElement
    pagina.style.overflow = 'hidden' // a página só rola depois que a entrada abrir
    window.scrollTo({ top: 0, behavior: 'instant' })

    function animar() {
      atual += (destino - atual) * 0.12
      if (Math.abs(destino - atual) < 0.002) atual = destino

      const carga = limitar(atual / 0.5)
      const abrir = limitar((atual - 0.5) / 0.5)
      tela.current.style.setProperty('--carga', carga)
      tela.current.style.setProperty('--abrir', abrir)
      tela.current.style.setProperty('--zoom', 10 ** abrir)

      if (atual > 0.15) aoRevelar() // o topo do site já vai se montando por trás
      if (atual === 1) fim = setTimeout(aoTerminar, 300)
      quadro = atual === destino ? 0 : requestAnimationFrame(animar)
    }

    function andar(passo) {
      if (atual === 1) return
      destino = limitar(destino + passo)
      if (!quadro) quadro = requestAnimationFrame(animar)
    }
    abrirTudo.current = () => andar(1)

    // Rodinha do mouse, dedo no celular e teclado
    const rodinha = (e) => andar((e.deltaY * (e.deltaMode === 1 ? 33 : 1)) / 1100)
    const tocar = (e) => (dedo = e.touches[0].clientY)
    const arrastar = (e) => {
      const y = e.touches[0].clientY
      andar((dedo - y) / (window.innerHeight * 0.8))
      dedo = y
    }
    const tecla = (e) => {
      if (e.key === 'ArrowDown' || e.key === 'PageDown') andar(0.2)
      if (e.key === 'ArrowUp' || e.key === 'PageUp') andar(-0.2)
      if (e.key === 'Escape') andar(1)
    }

    window.addEventListener('wheel', rodinha, { passive: true })
    window.addEventListener('touchstart', tocar, { passive: true })
    window.addEventListener('touchmove', arrastar, { passive: true })
    window.addEventListener('keydown', tecla)

    return () => {
      cancelAnimationFrame(quadro)
      clearTimeout(fim)
      window.removeEventListener('wheel', rodinha)
      window.removeEventListener('touchstart', tocar)
      window.removeEventListener('touchmove', arrastar)
      window.removeEventListener('keydown', tecla)
      pagina.style.overflow = ''
    }
  }, [aoRevelar, aoTerminar])

  return (
    <div ref={tela} className="abertura">
      <svg
        className="circuito"
        viewBox="-600 -600 1200 1200"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        {/* A máscara faz o furo por onde o portfólio aparece */}
        <mask id="janela" maskUnits="userSpaceOnUse" x="-600" y="-600" width="1200" height="1200">
          <rect x="-600" y="-600" width="1200" height="1200" fill="#fff" />
          <rect className="furo" x="-80" y="-80" width="160" height="160" rx="18" fill="#000" />
        </mask>
        <rect x="-600" y="-600" width="1200" height="1200" fill="#05070d" mask="url(#janela)" />

        <g className="placa">
          {lados.map((giro, lado) => (
            <g key={giro} transform={`rotate(${giro})`}>
              {trilhas.map((trilha, i) => (
                <g key={trilha.pino} style={{ '--ordem': ((i * 3 + lado) % 4) * 0.1 }}>
                  <path className="trilha" d={trilha.caminho} pathLength="1" />
                  <path className="pulso" d={trilha.caminho} pathLength="1" />
                  <path className="energia" d={trilha.caminho} pathLength="1" />
                  <circle className="pino" cx="-80" cy={trilha.pino} r="4" />
                  <circle className="pino-aceso" cx="-80" cy={trilha.pino} r="5" />
                </g>
              ))}
            </g>
          ))}

          <g className="miolo">
            <rect className="chip-fundo" x="-80" y="-80" width="160" height="160" rx="18" />
            <path className="iniciais" d="M-50 28V-28L-29 4L-8 -28V28" pathLength="1" />
            <path className="iniciais iniciais-v" d="M8 -28L29 28L50 -28" pathLength="1" />
          </g>
          <rect className="chip" x="-80" y="-80" width="160" height="160" rx="18" pathLength="1" />
          <rect className="chip-carga" x="-80" y="-80" width="160" height="160" rx="18" pathLength="1" />
        </g>
      </svg>

      <div className="abertura-texto">
        <p className="abertura-nome">{profile.name}</p>
        <ul className="abertura-areas">
          {areas.map((area, i) => (
            <li key={area} style={{ '--i': i }}>
              {area}
            </li>
          ))}
        </ul>
      </div>

      <button className="abertura-rolar" onClick={() => abrirTudo.current()}>
        <span className="rolar-mouse" aria-hidden="true" />
        <span className="com-mouse">Role para abrir</span>
        <span className="com-dedo">Deslize para cima</span>
      </button>
    </div>
  )
}
