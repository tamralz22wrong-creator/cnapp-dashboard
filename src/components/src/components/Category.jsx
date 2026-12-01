import Widget from './Widget'

export default function Category({ category, widgets, filtering, onAdd, onRemove }) {
  return (
    <section className="category">
      <h3>{category.name}</h3>
      <div className="grid">
        {widgets.map((w) => (
          <Widget key={w.id} widget={w} onRemove={() => onRemove(category.id, w.id)} />
        ))}
        {!filtering && (
          <button className="card add-card" onClick={() => onAdd(category.id)}>
            + Add Widget
          </button>
        )}
        {filtering && widgets.length === 0 && <p className="empty">No matching widgets.</p>}
      </div>
    </section>
  )
}
