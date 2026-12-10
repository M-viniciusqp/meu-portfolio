import { useEffect, useRef, useState } from 'react'
import { querMenosMovimento } from '../lib/efeitos.js'

// Fotos que passam sozinhas. Dá para usar as setas, as bolinhas ou arrastar o dedo.
export default function Carrossel({ fotos, aoAmpliar, pausado }) {
  const [atual, setAtual] = useState(0)
  const [mouseEmCima, setMouseEmCima] = useState(false)
  const inicioDoToque = useRef(0)

  // Soma o tamanho da lista para a volta funcionar nos dois sentidos
  const ir = (numero) => setAtual((numero + fotos.length) % fotos.length)

  useEffect(() => {
    if (pausado || mouseEmCima || querMenosMovimento()) return
    const relogio = setTimeout(() => setAtual((atual + 1) % fotos.length), 3500)
    return () => clearTimeout(relogio)
  }, [atual, pausado, mouseEmCima, fotos.length])

  function soltarDedo(e) {
    const distancia = e.changedTouches[0].clientX - inicioDoToque.current
    if (Math.abs(distancia) > 40) ir(atual + (distancia < 0 ? 1 : -1))
  }

  return (
    <div
      className="carrossel"
      onPointerEnter={(e) => e.pointerType === 'mouse' && setMouseEmCima(true)}
      onPointerLeave={() => setMouseEmCima(false)}
    >
      <div
        className="carrossel-janela"
        onTouchStart={(e) => (inicioDoToque.current = e.touches[0].clientX)}
        onTouchEnd={soltarDedo}
      >
        <div className="carrossel-trilho" style={{ transform: `translateX(-${atual * 100}%)` }}>
          {fotos.map((foto, i) => (
            <button
              key={foto.src}
              className={i === atual ? 'carrossel-foto carrossel-foto-atual' : 'carrossel-foto'}
              style={{ '--fundo': `url(${foto.src})` }}
              onClick={() => aoAmpliar(foto)}
              tabIndex={i === atual ? 0 : -1}
              aria-label={`Ampliar foto: ${foto.legenda}`}
            >
              <img src={foto.src} alt={foto.legenda} loading="lazy" />
            </button>
          ))}
        </div>

        <button className="seta seta-esquerda" onClick={() => ir(atual - 1)} aria-label="Foto anterior">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M15 5l-7 7 7 7" />
          </svg>
        </button>
        <button className="seta seta-direita" onClick={() => ir(atual + 1)} aria-label="Próxima foto">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>

      <p className="carrossel-legenda" key={atual}>
        {fotos[atual].legenda}
      </p>

      <div className="bolinhas">
        {fotos.map((foto, i) => (
          <button
            key={foto.src}
            className={i === atual ? 'bolinha bolinha-ativa' : 'bolinha'}
            onClick={() => ir(i)}
            aria-label={`Ver foto ${i + 1}`}
          />
        ))}
      </div>
    </div>
  )
}
