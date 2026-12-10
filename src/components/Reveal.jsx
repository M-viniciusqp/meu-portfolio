import { useEffect, useRef, useState } from 'react'

// Anima o conteúdo quando ele entra na tela ao rolar.
// efeito: "subir", "esquerda", "direita" ou "zoom"
// atraso: em milissegundos, para os itens aparecerem um depois do outro
export default function Reveal({ children, efeito = 'subir', atraso = 0 }) {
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
      { threshold: 0.1 }
    )
    observador.observe(ref.current)
    return () => observador.disconnect()
  }, [])

  return (
    <div
      ref={ref}
      className={`revelar revelar-${efeito}${visivel ? ' revelar-visivel' : ''}`}
      style={{ transitionDelay: `${atraso}ms` }}
    >
      {children}
    </div>
  )
}
