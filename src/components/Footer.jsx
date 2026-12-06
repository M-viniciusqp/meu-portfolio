import { profile } from '../data/profile.js'

export default function Footer() {
  return (
    <footer className="rodape">
      <p>
        © {new Date().getFullYear()} {profile.name}. Feito com React.
      </p>
    </footer>
  )
}
