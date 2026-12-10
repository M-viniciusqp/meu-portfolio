import { useEffect, useState } from 'react'

// Barra no topo que mostra quanto da página já foi lido + botão de voltar ao topo.
export default function Rolagem() {
  const [progresso, setProgresso] = useState(0)

  useEffect(() => {
    function atualizar() {
      const total = document.documentElement.scrollHeight - window.innerHeight
      setProgresso(total > 0 ? Math.min(window.scrollY / total, 1) : 0)
    }
    atualizar()
    window.addEventListener('scroll', atualizar, { passive: true })
    return () => window.removeEventListener('scroll', atualizar)
  }, [])

  return (
    <>
      <div className="barra-progresso" style={{ transform: `scaleX(${progresso})` }} />
      <button
        className={progresso > 0.15 ? 'voltar-topo voltar-topo-visivel' : 'voltar-topo'}
        onClick={() => window.scrollTo({ top: 0 })}
        aria-label="Voltar ao topo"
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 19V5M5 12l7-7 7 7" />
        </svg>
      </button>
    </>
  )
}
