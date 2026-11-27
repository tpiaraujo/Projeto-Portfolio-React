import { useState } from 'react'
import { Link } from 'react-router-dom'
import { perfil, habilidades } from '../data/portfolio.js'
import SkillGroup from '../components/SkillGroup.jsx'
import TechScene from '../components/TechScene.jsx'

export default function Home() {
  const [hoverStacks, setHoverStacks] = useState(false)
  const [focusStacks, setFocusStacks] = useState(false)
  const [touchStacks, setTouchStacks] = useState(false)
  const mostrarStacks = hoverStacks || focusStacks || touchStacks

  return (
    <>
      <section className="hero">
        <img className="hero__foto" src={perfil.foto} alt={`Foto de ${perfil.nome}`} />
        <div>
          <div
            className="hero__tech-interaction"
            role="group"
            tabIndex={0}
            aria-label="Passe o ponteiro ou use o foco para revelar as tecnologias."
            onPointerEnter={(event) => {
              if (event.pointerType === 'mouse' || event.pointerType === 'pen') {
                setHoverStacks(true)
              }
            }}
            onPointerLeave={(event) => {
              if (event.pointerType === 'mouse' || event.pointerType === 'pen') {
                setHoverStacks(false)
              }
            }}
            onFocus={() => setFocusStacks(true)}
            onBlur={(event) => {
              if (!event.currentTarget.contains(event.relatedTarget)) {
                setFocusStacks(false)
                setTouchStacks(false)
              }
            }}
            onPointerDown={(event) => {
              if (event.pointerType === 'touch') setTouchStacks(true)
            }}
          >
            <h1>Olá, eu sou {perfil.nome}</h1>
            <p className="hero__cargo">{perfil.cargo}</p>
            <TechScene active={mostrarStacks} />
          </div>
          <p>{perfil.descricao}</p>
          <div className="hero__acoes">
            <Link to="/projetos" className="btn">Ver projetos</Link>
            <Link to="/contato" className="btn btn--ghost">Falar comigo</Link>
          </div>
        </div>
      </section>

      <section>
        <h2>Habilidades</h2>
        <div className="grid">
          {habilidades.map((h) => (
            <SkillGroup key={h.grupo} titulo={h.grupo} itens={h.itens} />
          ))}
        </div>
      </section>
    </>
  )
}
