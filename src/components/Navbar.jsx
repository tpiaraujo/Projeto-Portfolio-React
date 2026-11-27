import { NavLink } from 'react-router-dom'
import { perfil } from '../data/portfolio.js'

const links = [
  { para: '/', texto: 'Início' },
  { para: '/sobre', texto: 'Sobre mim' },
  { para: '/projetos', texto: 'Meus Projetos' },
  { para: '/contato', texto: 'Contato' },
]

export default function Navbar() {
  return (
    <header className="navbar">
      <div className="container navbar__inner">
        <span className="navbar__logo">{perfil.nome}</span>
        <nav>
          {links.map((l) => (
            // NavLink adiciona a classe "active" no link da página atual
            <NavLink key={l.para} to={l.para} end className="navbar__link">
              {l.texto}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  )
}
