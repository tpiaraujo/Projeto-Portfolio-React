// PROPS: "titulo" (texto) e "itens" (lista de habilidades).
// O mesmo componente é reutilizado 4 vezes, cada uma com dados diferentes.
export default function SkillGroup({ titulo, itens }) {
  return (
    <div className="skill-group">
      <h3>{titulo}</h3>
      <ul className="tags">
        {itens.map((item) => (
          <li key={item} className="tag">{item}</li>
        ))}
      </ul>
    </div>
  )
}
