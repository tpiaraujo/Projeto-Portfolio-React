import { useState } from 'react'

// PROPS: recebe um objeto "projeto".
export default function ProjectCard({ projeto }) {
  // useState guarda se os detalhes estão visíveis. Começa fechado (false).
  const [aberto, setAberto] = useState(false)

  return (
    <article className="card">
      {projeto.imagem && (
        <img className="card__logo" src={projeto.imagem} alt={`Logo ${projeto.titulo}`} />
      )}
      <span className="card__categoria">{projeto.categoria}</span>
      <h3>{projeto.titulo}</h3>
      <p>{projeto.resumo}</p>

      {/* Renderização condicional: só mostra se "aberto" for true */}
      {aberto && (
        <div className="card__detalhes">
          <p>{projeto.detalhes}</p>
          <ul className="tags">
            {projeto.tecnologias.map((t) => (
              <li key={t} className="tag">{t}</li>
            ))}
          </ul>
          {projeto.link && (
            <p>
              <a href={projeto.link} target="_blank" rel="noreferrer">Ver no GitHub</a>
            </p>
          )}
          {projeto.demo && (
            <p>
              <a href={projeto.demo} target="_blank" rel="noreferrer">Ver demonstração</a>
            </p>
          )}
        </div>
      )}

      {/* Ao clicar, invertemos o valor: true vira false e vice-versa */}
      <button className="btn btn--ghost" onClick={() => setAberto(!aberto)} aria-expanded={aberto}>
        {aberto ? 'Esconder detalhes' : 'Ver detalhes'}
      </button>
    </article>
  )
}
