// Inclina o card em 3D e faz um brilho seguir o mouse.
// Só passa a posição para o CSS por meio de variáveis; o visual fica no animacoes.css.

export function inclinar(evento) {
  if (evento.pointerType !== 'mouse') return // no celular não inclina
  const card = evento.currentTarget
  const area = card.getBoundingClientRect()
  const x = (evento.clientX - area.left) / area.width // 0 = esquerda, 1 = direita
  const y = (evento.clientY - area.top) / area.height // 0 = topo, 1 = base

  card.style.setProperty('--mx', `${x * 100}%`)
  card.style.setProperty('--my', `${y * 100}%`)
  card.style.setProperty('--rx', `${(0.5 - y) * 8}deg`)
  card.style.setProperty('--ry', `${(x - 0.5) * 8}deg`)
}

export function desinclinar(evento) {
  evento.currentTarget.style.setProperty('--rx', '0deg')
  evento.currentTarget.style.setProperty('--ry', '0deg')
}

// Diz se a pessoa pediu menos animações nas configurações do aparelho
export function querMenosMovimento() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}
