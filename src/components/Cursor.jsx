import { useEffect, useRef } from 'react'
import { querMenosMovimento } from '../lib/efeitos.js'

// Círculo que persegue o mouse e cresce em cima de links e botões. Só no computador.
export default function Cursor() {
  const ref = useRef(null)

  useEffect(() => {
    if (querMenosMovimento() || !window.matchMedia('(pointer: fine)').matches) return
    const anel = ref.current
    const mouse = { x: -100, y: -100 }
    const atual = { x: -100, y: -100 }
    let quadro = 0

    function mover(e) {
      mouse.x = e.clientX
      mouse.y = e.clientY
      anel.classList.add('cursor-anel-visivel')
      const clicavel = e.target.closest?.('a, button, input, select, textarea')
      anel.classList.toggle('cursor-anel-grande', Boolean(clicavel))
    }

    function seguir() {
      atual.x += (mouse.x - atual.x) * 0.18
      atual.y += (mouse.y - atual.y) * 0.18
      anel.style.translate = `${atual.x}px ${atual.y}px`
      quadro = requestAnimationFrame(seguir)
    }

    window.addEventListener('pointermove', mover)
    quadro = requestAnimationFrame(seguir)
    return () => {
      window.removeEventListener('pointermove', mover)
      cancelAnimationFrame(quadro)
    }
  }, [])

  return <div ref={ref} className="cursor-anel" aria-hidden="true" />
}
