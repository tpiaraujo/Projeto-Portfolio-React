import { useEffect, useState } from 'react'
import { sobre } from '../data/portfolio.js'
import AboutIntro from '../components/AboutIntro.jsx'

export default function About() {
  const [introAtiva, setIntroAtiva] = useState(
    () => !window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  )
  // Guarda o id da aba escolhida. Começa na primeira.
  const [abaAtiva, setAbaAtiva] = useState(sobre[0].id)

  useEffect(() => {
    if (!introAtiva) return

    const timer = window.setTimeout(() => setIntroAtiva(false), 4500)
    return () => window.clearTimeout(timer)
  }, [introAtiva])

  // Procura nos dados qual aba corresponde ao id ativo
  const conteudo = sobre.find((aba) => aba.id === abaAtiva)

  if (introAtiva) {
    return <AboutIntro onFinish={() => setIntroAtiva(false)} />
  }

  return (
    <section className="about-content">
      <h1>Sobre mim</h1>
      <div className="abas" role="tablist">
        {sobre.map((aba) => (
          <button
            key={aba.id}
            role="tab"
            aria-selected={aba.id === abaAtiva}
            className={aba.id === abaAtiva ? 'aba aba--ativa' : 'aba'}
            onClick={() => setAbaAtiva(aba.id)}
          >
            {aba.titulo}
          </button>
        ))}
      </div>
      <p className="aba__texto">{conteudo.texto}</p>
    </section>
  )
}
