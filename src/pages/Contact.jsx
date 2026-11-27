import { useState } from 'react'
import { perfil } from '../data/portfolio.js'

export default function Contact() {
  // Um único objeto guarda os campos do formulário
  const [form, setForm] = useState({ nome: '', mensagem: '' })
  const [enviado, setEnviado] = useState(false)

  // Atualiza só o campo que mudou, mantendo os outros
  function aoDigitar(e) {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  function aoEnviar(e) {
    e.preventDefault() // evita recarregar a página
    setEnviado(true)   // não há servidor: só mostramos a confirmação
  }

  return (
    <section>
      <h1>Contato</h1>
      <p>
        Prefere e-mail? <a href={`mailto:${perfil.email}`}>{perfil.email}</a>
      </p>
      <p>
        <a href={perfil.github} target="_blank" rel="noreferrer">GitHub</a> e{' '}
        <a href={perfil.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
      </p>

      {enviado ? (
        <p className="aviso">Obrigado, {form.nome}! Sua mensagem foi registrada.</p>
      ) : (
        <form className="form" onSubmit={aoEnviar}>
          <label>
            Nome
            <input name="nome" value={form.nome} onChange={aoDigitar} required />
          </label>
          <label>
            Mensagem
            <textarea name="mensagem" rows="5" value={form.mensagem} onChange={aoDigitar} required />
          </label>
          <button className="btn" type="submit">Enviar mensagem</button>
        </form>
      )}
    </section>
  )
}
