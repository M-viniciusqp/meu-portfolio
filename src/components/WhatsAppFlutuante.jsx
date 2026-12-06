import { profile } from '../data/profile.js'
import { linkWhatsApp } from '../lib/whatsapp.js'

// Botão fixo no canto da tela: o visitante pode chamar de qualquer ponto da página.
export default function WhatsAppFlutuante() {
  return (
    <a
      href={linkWhatsApp(profile.whatsapp, 'Olá, Marcus! Vi seu portfólio e quero conversar.')}
      target="_blank"
      rel="noopener noreferrer"
      className="whatsapp-flutuante"
      aria-label="Chamar no WhatsApp"
    >
      <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true">
        <path d="M20 2H4a2 2 0 0 0-2 2v18l4-4h14a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2z" />
      </svg>
      <span>WhatsApp</span>
    </a>
  )
}
