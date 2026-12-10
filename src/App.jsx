import { useCallback, useState } from 'react'
import Abertura from './components/Abertura.jsx'
import AberturaCelular from './components/AberturaCelular.jsx'
import { querMenosMovimento } from './lib/efeitos.js'
import FundoInterativo from './components/FundoInterativo.jsx'
import Rolagem from './components/Rolagem.jsx'
import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import Faixa from './components/Faixa.jsx'
import Numeros from './components/Numeros.jsx'
import Destaques from './components/Destaques.jsx'
import Podios from './components/Podios.jsx'
import ArenaSumo from './components/ArenaSumo.jsx'
import Cursor from './components/Cursor.jsx'
import About from './components/About.jsx'
import Services from './components/Services.jsx'
import Skills from './components/Skills.jsx'
import Certificados from './components/Certificados.jsx'
import Projects from './components/Projects.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'
import WhatsAppFlutuante from './components/WhatsAppFlutuante.jsx'

// O App só junta as seções, na ordem em que aparecem na página.
export default function App() {
  // A animação de entrada aparece toda vez que a página é carregada
  const [abrindo, setAbrindo] = useState(() => !querMenosMovimento())
  // Celular e tablet têm uma entrada própria, mais leve
  const [Entrada] = useState(() =>
    window.matchMedia('(pointer: coarse), (max-width: 800px)').matches ? AberturaCelular : Abertura
  )
  const [revelado, setRevelado] = useState(false)
  const revelarSite = useCallback(() => setRevelado(true), [])
  const terminarAbertura = useCallback(() => setAbrindo(false), [])

  return (
    // Enquanto a abertura está fechada, as animações do topo ficam esperando
    <div className={abrindo && !revelado ? 'com-abertura' : undefined}>
      {abrindo && <Entrada aoRevelar={revelarSite} aoTerminar={terminarAbertura} />}
      <FundoInterativo />
      <Rolagem />
      <Cursor />
      <Navbar />
      <main>
        {/* Primeiro, quem eu sou e o que faço */}
        <Hero />
        <Faixa />
        <About />
        <Numeros />
        <Skills />
        <Services />
        {/* Depois, os destaques e os projetos */}
        <Destaques />
        <Projects />
        {/* Por fim, conquistas, certificados, jogo e contato */}
        <Podios />
        <Certificados />
        <ArenaSumo />
        <Contact />
      </main>
      <Footer />
      <WhatsAppFlutuante />
    </div>
  )
}
