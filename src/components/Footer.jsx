import { perfil } from '../data/portfolio.js'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        © {new Date().getFullYear()} {perfil.nome}.
      </div>
    </footer>
  )
}
