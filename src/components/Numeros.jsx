import { useEffect, useRef, useState } from 'react'
import { projects } from '../data/projects.js'
import { totalPodios, contarLugar } from '../data/conquistas.js'
import { querMenosMovimento } from '../lib/efeitos.js'

// Os números são contados a partir das listas: nunca ficam desatualizados.
const numeros = [
  { valor: totalPodios, texto: 'pódios em robótica' },
  { valor: contarLugar(1), texto: 'primeiros lugares' },
  { valor: projects.filter((p) => p.category === 'robotica').length, texto: 'projetos de robótica' },
  { valor: projects.filter((p) => p.demo).length, texto: 'sites publicados' },
]

// Conta de 0 até o valor quando aparece na tela
function Contador({ valor }) {
  const ref = useRef(null)
  const [atual, setAtual] = useState(0)

  useEffect(() => {
    if (querMenosMovimento()) {
      setAtual(valor)
      return
    }
    let quadro = 0
    const observador = new IntersectionObserver(([entrada]) => {
      if (!entrada.isIntersecting) return
      observador.disconnect()
      const inicio = performance.now()
      function contar(agora) {
        const parte = Math.min((agora - inicio) / 1500, 1)
        setAtual(Math.round(valor * parte))
        if (parte < 1) quadro = requestAnimationFrame(contar)
      }
      quadro = requestAnimationFrame(contar)
    })
    observador.observe(ref.current)
    return () => {
      observador.disconnect()
      cancelAnimationFrame(quadro)
    }
  }, [valor])

  return <strong ref={ref}>{atual}</strong>
}

export default function Numeros() {
  return (
    <div className="numeros">
      {numeros.map((n) => (
        <div key={n.texto} className="vidro numero">
          <Contador valor={n.valor} />
          <span>{n.texto}</span>
        </div>
      ))}
    </div>
  )
}
