import { useEffect, useState } from 'react'
import { profile } from '../data/profile.js'
import { trilhas, lados } from '../lib/circuito.js'

const DURACAO = 3000 // tempo até entrar sozinho, em milissegundos

const circuito = lados.map((giro) => (
  <g key={giro} transform={`rotate(${giro})`}>
    {trilhas.map((trilha) => (
      <path key={trilha.pino} d={trilha.caminho} />
    ))}
  </g>
))

// Entrada para celular: mais leve que a do computador.
// Só anima transparência e tamanho, que o celular faz sem travar.
// Entra sozinha, ou na hora com um toque ou deslizando o dedo.
export default function AberturaCelular({ aoRevelar, aoTerminar }) {
  const [saindo, setSaindo] = useState(false)
  const entrar = () => setSaindo(true)

  useEffect(() => {
    const pagina = document.documentElement
    pagina.style.overflow = 'hidden'
    window.scrollTo({ top: 0, behavior: 'instant' })
    aoRevelar() // o topo do site já vai se montando por trás
    const relogio = setTimeout(() => setSaindo(true), DURACAO)
    return () => {
      clearTimeout(relogio)
      pagina.style.overflow = ''
    }
  }, [aoRevelar])

  // Espera a tela sumir antes de remover a entrada
  useEffect(() => {
    if (!saindo) return
    const fim = setTimeout(aoTerminar, 600)
    return () => clearTimeout(fim)
  }, [saindo, aoTerminar])

  return (
    <div
      className={saindo ? 'entrada entrada-saindo' : 'entrada'}
      onClick={entrar}
      onTouchMove={entrar}
    >
      <svg className="entrada-base" viewBox="-600 -600 1200 1200" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        {circuito}
      </svg>
      {/* A mesma placa, acesa, aparece por cima aos poucos */}
      <svg className="entrada-energia" viewBox="-600 -600 1200 1200" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        {circuito}
      </svg>
      <svg viewBox="-600 -600 1200 1200" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <rect className="entrada-chip" x="-80" y="-80" width="160" height="160" rx="18" />
        <path className="entrada-iniciais" d="M-50 28V-28L-29 4L-8 -28V28M8 -28L29 28L50 -28" />
      </svg>

      <div className="entrada-texto">
        <p className="entrada-nome">{profile.name}</p>
        <p className="entrada-areas">Robótica · Automação · Sites</p>
      </div>

      <button className="entrada-toque">Toque para entrar</button>
    </div>
  )
}
