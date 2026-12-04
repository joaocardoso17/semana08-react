function Lista({ itens }) {
  return (
    <ul className="concept-list">
      {itens.map((item) => (
        <li key={item}>
          <span className="check-mark" aria-hidden="true">
            ✓
          </span>
          {item}
        </li>
      ))}
    </ul>
  )
}

export default Lista
