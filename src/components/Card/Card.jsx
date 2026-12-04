function Card({ number, title, description, label }) {
  return (
    <article className="concept-card">
      <div className="card-topline">
        <span className="card-number">{number}</span>
        <span className="card-arrow" aria-hidden="true">
          ↗
        </span>
      </div>
      <div>
        <span className="card-label">{label}</span>
        <h3>{title}</h3>
        <p>{description}</p>
      </div>
    </article>
  )
}

export default Card
