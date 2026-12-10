import { useEffect, useState } from 'react'

const links = [
  { href: '#inicio', label: 'Início' },
  { href: '#sobre', label: 'Sobre' },
  { href: '#habilidades', label: 'Habilidades' },
  { href: '#servicos', label: 'Serviços' },
  { href: '#destaques', label: 'Destaques' },
  { href: '#projetos', label: 'Projetos' },
  { href: '#conquistas', label: 'Pódios' },
  { href: '#certificados', label: 'Certificados' },
  { href: '#contatos', label: 'Contatos' },
]

export default function Navbar() {
  // Controla o menu no celular (aberto/fechado)
  const [aberto, setAberto] = useState(false)
  // Qual seção está na tela agora, para destacar no menu
  const [ativa, setAtiva] = useState('#inicio')

  useEffect(() => {
    function conferir() {
      let atual = '#inicio'
      links.forEach(({ href }) => {
        const secao = document.querySelector(href)
        if (secao && secao.getBoundingClientRect().top < window.innerHeight * 0.4) atual = href
      })
      // No fim da página, a última seção é a ativa
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 5) {
        atual = links[links.length - 1].href
      }
      setAtiva(atual)
    }
    conferir()
    window.addEventListener('scroll', conferir, { passive: true })
    return () => window.removeEventListener('scroll', conferir)
  }, [])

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
            <a
              href={link.href}
              className={ativa === link.href ? 'menu-link menu-link-ativo' : 'menu-link'}
              onClick={() => setAberto(false)}
            >
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}
