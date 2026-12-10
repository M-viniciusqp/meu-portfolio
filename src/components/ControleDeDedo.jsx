import { useState } from 'react'

const PARADO = { x: 0, y: 0 }

// Controle de videogame para o celular: a pessoa arrasta a bolinha para o lado
// que quer ir. Assim o dedo não fica em cima da arena.
export default function ControleDeDedo({ aoMover, chamando }) {
  const [bola, setBola] = useState(PARADO)

  function arrastar(e) {
    const area = e.currentTarget.getBoundingClientRect()
    const raio = area.width / 2
    let x = (e.clientX - area.left - raio) / raio // -1 = esquerda, 1 = direita
    let y = (e.clientY - area.top - raio) / raio // -1 = cima, 1 = baixo
    const tamanho = Math.hypot(x, y)
    if (tamanho > 1) {
      x /= tamanho
      y /= tamanho
    }
    setBola({ x, y })
    // Perto do meio não anda. Arrastando pouco, anda devagar.
    aoMover(tamanho > 0.15 ? { x, y } : PARADO)
  }

  function soltar() {
    setBola(PARADO)
    aoMover(PARADO)
  }

  return (
    <div
      className={chamando ? 'controle controle-chamando' : 'controle'}
      onPointerDown={(e) => {
        e.currentTarget.setPointerCapture(e.pointerId) // continua valendo se o dedo sair do círculo
        arrastar(e)
      }}
      onPointerMove={(e) => e.currentTarget.hasPointerCapture(e.pointerId) && arrastar(e)}
      onPointerUp={soltar}
      onPointerCancel={soltar}
      onContextMenu={(e) => e.preventDefault()}
      role="application"
      aria-label="Controle: arraste para mover o robô azul"
    >
      <span className="controle-bola" style={{ translate: `${bola.x * 36}px ${bola.y * 36}px` }} />
    </div>
  )
}
