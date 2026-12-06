import { useState } from 'react'

const links = [
  { href: '#inicio', label: 'Início' },
  { href: '#projetos', label: 'Projetos' },
  { href: '#servicos', label: 'Serviços' },
  { href: '#sobre', label: 'Sobre' },
  { href: '#habilidades', label: 'Habilidades' },
  { href: '#contatos', label: 'Contatos' },
]

export default function Navbar() {
  // Controla o menu no celular (aberto/fechado)
  const [aberto, setAberto] = useState(false)

  return (
    <nav className="navegacao">
      <button
        className="menu-botao"
        onClick={() => setAberto(!aberto)}
        aria-label="Abrir menu"
        aria-expanded={aberto}
      >
        {aberto ? '✕' : '☰'}
      </button>

      <ul className={aberto ? 'menu menu-aberto' : 'menu'}>
        {links.map((link) => (
          <li key={link.href}>
            <a href={link.href} className="menu-link" onClick={() => setAberto(false)}>
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}
