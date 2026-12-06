import { useEffect, useRef, useState } from 'react'

// Faz o conteúdo aparecer suavemente quando entra na tela ao rolar.
export default function Reveal({ children }) {
  const ref = useRef(null)
  const [visivel, setVisivel] = useState(false)

  useEffect(() => {
    const observador = new IntersectionObserver(
      ([entrada]) => {
        if (entrada.isIntersecting) {
          setVisivel(true)
          observador.disconnect() // só anima na primeira vez
        }
      },
      { threshold: 0.05 }
    )
    observador.observe(ref.current)
    return () => observador.disconnect()
  }, [])

  return (
    <div ref={ref} className={visivel ? 'revelar revelar-visivel' : 'revelar'}>
      {children}
    </div>
  )
}
