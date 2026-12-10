import { useEffect } from 'react'
import { createPortal } from 'react-dom'

// Mostra a foto em tela cheia. Fecha com clique ou com a tecla Esc.
export default function FotoAmpliada({ foto, fechar }) {
  useEffect(() => {
    function tecla(e) {
      if (e.key === 'Escape') fechar()
    }
    window.addEventListener('keydown', tecla)
    document.body.style.overflow = 'hidden' // trava a rolagem enquanto a foto está aberta
    return () => {
      window.removeEventListener('keydown', tecla)
      document.body.style.overflow = ''
    }
  }, [fechar])

  // createPortal coloca a janela direto no body, por cima de tudo
  return createPortal(
    <div className="ampliada" role="dialog" aria-modal="true" aria-label={foto.legenda} onClick={fechar}>
      <figure>
        <img src={foto.src} alt={foto.legenda} />
        <figcaption>{foto.legenda}</figcaption>
      </figure>
      <button className="ampliada-fechar" aria-label="Fechar foto" autoFocus>
        ✕
      </button>
    </div>,
    document.body
  )
}
