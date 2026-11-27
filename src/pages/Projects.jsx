import { useState } from 'react'
import { projetos } from '../data/portfolio.js'
import ProjectCard from '../components/ProjectCard.jsx'

export default function Projects() {
  const [filtro, setFiltro] = useState('Todos')

  // Monta a lista de categorias sem repetir: ['Todos', 'Web', 'Experiência']
  const categorias = ['Todos', ...new Set(projetos.map((p) => p.categoria))]

  // Se o filtro for "Todos", mostra tudo; senão, só a categoria escolhida
  const visiveis = filtro === 'Todos' ? projetos : projetos.filter((p) => p.categoria === filtro)

  return (
    <section>
      <h1>Projetos e experiências</h1>
      <div className="abas">
        {categorias.map((c) => (
          <button
            key={c}
            className={c === filtro ? 'aba aba--ativa' : 'aba'}
            onClick={() => setFiltro(c)}
          >
            {c}
          </button>
        ))}
      </div>
      <div className="grid">
        {visiveis.map((p) => (
          <ProjectCard key={p.id} projeto={p} />
        ))}
      </div>
    </section>
  )
}
