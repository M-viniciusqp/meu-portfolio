import { useEffect, useState } from 'react'
import { querMenosMovimento } from '../lib/efeitos.js'

// Efeito de máquina de escrever: digita uma frase, apaga e passa para a próxima.
export function useDigitacao(frases) {
  const [indice, setIndice] = useState(0) // qual frase
  const [letras, setLetras] = useState(0) // quantas letras aparecem
  const [apagando, setApagando] = useState(false)
  const parado = querMenosMovimento()

  useEffect(() => {
    if (parado) return
    const frase = frases[indice]
    let espera = apagando ? 35 : 75

    if (!apagando && letras === frase.length) espera = 1600 // pausa para ler

    const relogio = setTimeout(() => {
      if (!apagando && letras === frase.length) {
        setApagando(true)
      } else if (apagando && letras === 0) {
        setApagando(false)
        setIndice((indice + 1) % frases.length)
      } else {
        setLetras(letras + (apagando ? -1 : 1))
      }
    }, espera)

    return () => clearTimeout(relogio)
  }, [frases, indice, letras, apagando, parado])

  return parado ? frases[0] : frases[indice].slice(0, letras)
}
