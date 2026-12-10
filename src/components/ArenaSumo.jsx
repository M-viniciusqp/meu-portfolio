import { useEffect, useRef, useState } from 'react'
import Reveal from './Reveal.jsx'
import ControleDeDedo from './ControleDeDedo.jsx'

const TAMANHO = 360 // largura e altura do desenho
const CENTRO = TAMANHO / 2
const ARENA = 160 // raio da arena
const ROBO = 24 // raio de cada robô

// Dificuldade
const FORCA_JOGADOR = 0.5
const FORCA_RIVAL = 0.38
const CHANCE_DE_VACILAR = 0.18 // de cada vez que chega na borda, quantas ele esquece de voltar

const meio = { x: CENTRO, y: CENTRO }
const distanciaDoMeio = (robo) => Math.hypot(robo.x - CENTRO, robo.y - CENTRO)
const fora = (robo) => distanciaDoMeio(robo) > ARENA

const novaLuta = () => ({
  voce: { x: CENTRO - 70, y: CENTRO, vx: 0, vy: 0 },
  rival: { x: CENTRO + 70, y: CENTRO, vx: 0, vy: 0 },
  naBorda: false,
  vacilou: false,
})

// Empurra o robô um pouco na direção de um ponto
function acelerar(robo, alvo, forca) {
  const dx = alvo.x - robo.x
  const dy = alvo.y - robo.y
  const distancia = Math.hypot(dx, dy)
  if (distancia < 4) return
  robo.vx += (dx / distancia) * forca
  robo.vy += (dy / distancia) * forca
}

function mover(robo) {
  robo.vx *= 0.92 // atrito
  robo.vy *= 0.92
  robo.x += robo.vx
  robo.y += robo.vy
}

// Se os dois encostam, um empurra o outro
function colidir(a, b) {
  const dx = b.x - a.x
  const dy = b.y - a.y
  const distancia = Math.hypot(dx, dy) || 1
  if (distancia >= ROBO * 2) return
  const nx = dx / distancia
  const ny = dy / distancia
  const sobra = (ROBO * 2 - distancia) / 2
  a.x -= nx * sobra
  a.y -= ny * sobra
  b.x += nx * sobra
  b.y += ny * sobra
  const impacto = (a.vx - b.vx) * nx + (a.vy - b.vy) * ny
  const empurrao = Math.max(impacto, 0) + 1.4
  a.vx -= nx * empurrao
  a.vy -= ny * empurrao
  b.vx += nx * empurrao
  b.vy += ny * empurrao
}

// Um instante da luta
function passo(luta, alvo) {
  const { voce, rival } = luta
  acelerar(voce, alvo, FORCA_JOGADOR)

  // O rival ataca e, perto da borda, volta para o meio. Às vezes ele vacila.
  const naBorda = distanciaDoMeio(rival) > ARENA * 0.8
  if (naBorda && !luta.naBorda) luta.vacilou = Math.random() < CHANCE_DE_VACILAR
  luta.naBorda = naBorda

  if (naBorda && !luta.vacilou) acelerar(rival, meio, 0.5)
  else acelerar(rival, voce, FORCA_RIVAL)

  mover(voce)
  mover(rival)
  colidir(voce, rival)
}

function desenharRobo(ctx, robo, olhandoPara, cor, nome) {
  ctx.save()
  ctx.translate(robo.x, robo.y)
  ctx.rotate(Math.atan2(olhandoPara.y - robo.y, olhandoPara.x - robo.x))
  ctx.fillStyle = '#111827' // rodas
  ctx.fillRect(-18, -26, 26, 9)
  ctx.fillRect(-18, 17, 26, 9)
  ctx.fillStyle = cor // corpo
  ctx.fillRect(-20, -19, 36, 38)
  ctx.fillStyle = '#cbd5e1' // rampa da frente
  ctx.fillRect(16, -22, 8, 44)
  ctx.fillStyle = '#0f172a' // sensores
  ctx.beginPath()
  ctx.arc(10, -9, 4, 0, Math.PI * 2)
  ctx.arc(10, 9, 4, 0, Math.PI * 2)
  ctx.fill()
  ctx.restore()
  ctx.fillStyle = '#e2e8f0'
  ctx.font = 'bold 15px Segoe UI, sans-serif'
  ctx.textAlign = 'center'
  ctx.fillText(nome, robo.x, robo.y - 40)
}

function desenhar(ctx, { voce, rival }) {
  ctx.clearRect(0, 0, TAMANHO, TAMANHO)
  ctx.fillStyle = '#05070d'
  ctx.beginPath()
  ctx.arc(CENTRO, CENTRO, ARENA, 0, Math.PI * 2)
  ctx.fill()
  ctx.lineWidth = 8
  ctx.strokeStyle = '#e2e8f0'
  ctx.stroke()

  // Anel azul para a pessoa achar o robô dela na hora
  ctx.lineWidth = 3
  ctx.strokeStyle = '#60a5fa'
  ctx.fillStyle = 'rgba(96, 165, 250, 0.2)'
  ctx.beginPath()
  ctx.arc(voce.x, voce.y, 35, 0, Math.PI * 2)
  ctx.fill()
  ctx.stroke()

  desenharRobo(ctx, voce, rival, '#2563eb', 'VOCÊ')
  desenharRobo(ctx, rival, voce, '#dc2626', 'RIVAL')
}

// Mini jogo: o visitante controla um robô de sumô
export default function ArenaSumo() {
  const canvasRef = useRef(null)
  const luta = useRef(novaLuta())
  const alvo = useRef(meio)
  const [jogando, setJogando] = useState(false)
  const [placar, setPlacar] = useState({ voce: 0, rival: 0 })
  const [aviso, setAviso] = useState('')
  // No celular o jogo usa um controle embaixo da arena
  const [toque] = useState(() => window.matchMedia('(pointer: coarse)').matches)
  const direcao = useRef({ x: 0, y: 0 }) // para onde o controle está apontando
  const caixa = useRef(null)
  const esperando = toque && jogando && Boolean(aviso) // ainda não mexeu no controle

  // Durante a partida no celular, os botões flutuantes saem da frente
  useEffect(() => {
    if (!toque || !jogando) return
    document.body.classList.add('jogando-sumo')
    return () => document.body.classList.remove('jogando-sumo')
  }, [toque, jogando])

  useEffect(() => {
    const ctx = canvasRef.current.getContext('2d')
    desenhar(ctx, luta.current)
    if (!jogando) return

    let quadro = 0
    let anterior = performance.now()
    let sobra = 0
    let comecou = !toque // no celular, o rival espera a pessoa mexer no controle

    function girar(agora) {
      if (!comecou) {
        if (!direcao.current.x && !direcao.current.y) {
          anterior = agora
          quadro = requestAnimationFrame(girar)
          return
        }
        comecou = true
        setAviso('')
      }

      // Mesma velocidade em telas de 60 Hz ou 144 Hz
      sobra += Math.min(agora - anterior, 100)
      anterior = agora
      while (sobra >= 16) {
        sobra -= 16
        if (toque) {
          const eu = luta.current.voce
          alvo.current = { x: eu.x + direcao.current.x * 100, y: eu.y + direcao.current.y * 100 }
        }
        passo(luta.current, alvo.current)
        const { voce, rival } = luta.current
        if (fora(voce) || fora(rival)) {
          const venceu = fora(rival) && !fora(voce)
          setPlacar((p) => (venceu ? { ...p, voce: p.voce + 1 } : { ...p, rival: p.rival + 1 }))
          setAviso(venceu ? 'Você venceu!' : 'O rival venceu.')
          desenhar(ctx, luta.current)
          setJogando(false)
          return
        }
      }
      desenhar(ctx, luta.current)
      quadro = requestAnimationFrame(girar)
    }

    quadro = requestAnimationFrame(girar)
    return () => cancelAnimationFrame(quadro)
  }, [jogando, toque])

  function comecar() {
    luta.current = novaLuta()
    alvo.current = { ...luta.current.rival }
    direcao.current = { x: 0, y: 0 }
    setAviso(toque ? 'Arraste a bolinha azul para começar' : '')
    setJogando(true)
    if (toque) caixa.current.scrollIntoView({ block: 'center', behavior: 'smooth' })
    else canvasRef.current.focus({ preventScroll: true })
  }

  // Converte a posição do mouse/dedo para as medidas do desenho
  function apontar(e) {
    const area = canvasRef.current.getBoundingClientRect()
    alvo.current = {
      x: ((e.clientX - area.left) / area.width) * TAMANHO,
      y: ((e.clientY - area.top) / area.height) * TAMANHO,
    }
  }

  function teclado(e) {
    const setas = { ArrowUp: [0, -1], ArrowDown: [0, 1], ArrowLeft: [-1, 0], ArrowRight: [1, 0] }
    const seta = setas[e.key]
    if (!seta || !jogando) return
    e.preventDefault()
    const { voce } = luta.current
    alvo.current = { x: voce.x + seta[0] * 120, y: voce.y + seta[1] * 120 }
  }

  return (
    <section id="arena" className="secao">
      <Reveal>
        <h2 className="secao-titulo">Arena de Sumô</h2>
        <p className="secao-legenda">Empurre o robô vermelho para fora do círculo.</p>
      </Reveal>

      <Reveal efeito="zoom">
        <div ref={caixa} className="vidro arena">
          <div className="placar" aria-live="polite">
            <span>
              Você <strong>{placar.voce}</strong>
            </span>
            <span>
              <strong>{placar.rival}</strong> Rival
            </span>
          </div>

          <div className="arena-tela">
            <canvas
              ref={canvasRef}
              width={TAMANHO}
              height={TAMANHO}
              className={jogando && !toque ? 'arena-canvas arena-jogando' : 'arena-canvas'}
              onPointerMove={toque ? undefined : apontar}
              onPointerDown={toque ? undefined : apontar}
              onKeyDown={teclado}
              tabIndex={0}
              aria-label="Arena de sumô. Use o mouse, o controle ou as setas do teclado."
            />
            {!jogando && (
              <button className="botao arena-botao" onClick={comecar}>
                {placar.voce + placar.rival === 0 ? 'Jogar' : 'Jogar de novo'}
              </button>
            )}
          </div>

          <p className="arena-aviso" aria-live="polite">
            {aviso}
          </p>

          {toque && (
            <ControleDeDedo aoMover={(d) => (direcao.current = d)} chamando={esperando} />
          )}
        </div>
      </Reveal>
    </section>
  )
}
