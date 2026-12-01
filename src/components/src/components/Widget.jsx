export default function Widget({ widget, onRemove }) {
  return (
    <div className="card widget">
      <button className="remove" aria-label={`Remove ${widget.name}`} onClick={onRemove}>
        ×
      </button>
      <h4>{widget.name}</h4>
      <p>{widget.text}</p>
    </div>
  )
}
