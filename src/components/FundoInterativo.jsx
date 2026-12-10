import { useEffect, useRef } from 'react'
import { querMenosMovimento } from '../lib/efeitos.js'

// Fundo com pontos ligados por linhas, como um circuito.
// Os pontos se conectam ao mouse.
export default function FundoInterativo() {
  const ref = useRef(null)

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas.getContext('2d')
    const mouse = { x: -999, y: -999 }
    const parado = querMenosMovimento()
    let largura = 0
    let altura = 0
    let pontos = []
    let quadro = 0

    function criarPontos() {
      const densidade = window.devicePixelRatio > 1 ? Math.min(window.devicePixelRatio, 2) : 1
      largura = window.innerWidth
      altura = window.innerHeight
      canvas.width = largura * densidade
      canvas.height = altura * densidade
      ctx.setTransform(densidade, 0, 0, densidade, 0, 0)

      // Tela pequena = menos pontos, para não pesar no celular
      const quantidade = Math.min(90, Math.floor((largura * altura) / 14000))
      pontos = Array.from({ length: quantidade }, () => ({
        x: Math.random() * largura,
        y: Math.random() * altura,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5,
      }))
    }

    function linha(a, b, distancia, alcance, cor) {
      ctx.strokeStyle = `rgba(${cor}, ${1 - distancia / alcance})`
      ctx.beginPath()
      ctx.moveTo(a.x, a.y)
      ctx.lineTo(b.x, b.y)
      ctx.stroke()
    }

    function desenhar() {
      ctx.clearRect(0, 0, largura, altura)

      pontos.forEach((p, i) => {
        p.x += p.vx
        p.y += p.vy
        if (p.x < 0 || p.x > largura) p.vx *= -1
        if (p.y < 0 || p.y > altura) p.vy *= -1

        ctx.fillStyle = 'rgba(165, 180, 252, 0.8)'
        ctx.beginPath()
        ctx.arc(p.x, p.y, 1.8, 0, Math.PI * 2)
        ctx.fill()

        for (let j = i + 1; j < pontos.length; j++) {
          const d = Math.hypot(p.x - pontos[j].x, p.y - pontos[j].y)
          if (d < 120) linha(p, pontos[j], d, 120, '129, 140, 248')
        }

        const ate = Math.hypot(p.x - mouse.x, p.y - mouse.y)
        if (ate < 180) linha(p, mouse, ate, 180, '192, 132, 252')
      })

      if (!parado) quadro = requestAnimationFrame(desenhar)
    }

    function mover(e) {
      if (e.pointerType !== 'mouse') return // no dedo, as linhas ficavam presas na tela
      mouse.x = e.clientX
      mouse.y = e.clientY
    }

    function sair() {
      mouse.x = -999
      mouse.y = -999
    }

    function redimensionar() {
      // No celular, a barra de endereço aparece e some ao rolar e muda só a altura.
      // Refazer o fundo nessa hora fazia a tela piscar.
      if (window.innerWidth === largura && Math.abs(window.innerHeight - altura) < 160) return
      criarPontos()
      if (parado) desenhar()
    }

    criarPontos()
    desenhar()
    window.addEventListener('resize', redimensionar)
    window.addEventListener('pointermove', mover)
    document.documentElement.addEventListener('pointerleave', sair)

    return () => {
      cancelAnimationFrame(quadro)
      window.removeEventListener('resize', redimensionar)
      window.removeEventListener('pointermove', mover)
      document.documentElement.removeEventListener('pointerleave', sair)
    }
  }, [])

  return (
    <>
      <div className="particulas" />
      <canvas ref={ref} className="fundo-canvas" aria-hidden="true" />
    </>
  )
}
