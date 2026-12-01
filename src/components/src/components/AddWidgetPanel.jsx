import { useState } from 'react'
import { useDashboardStore } from '../store/useDashboardStore'

// Side panel with one tab per category. The checklist shows the category's widgets
// (unchecking removes the widget) and a small form adds a new widget by name and text.
export default function AddWidgetPanel({ initialTab, onClose }) {
  const categories = useDashboardStore((s) => s.categories)
  const applySelection = useDashboardStore((s) => s.applySelection)

  const [tab, setTab] = useState(initialTab ?? categories[0].id)
  const [selection, setSelection] = useState(
    Object.fromEntries(categories.map((c) => [c.id, c.widgets.map((w) => w.id)]))
  )
  const [pending, setPending] = useState(Object.fromEntries(categories.map((c) => [c.id, []])))
  const [name, setName] = useState('')
  const [text, setText] = useState('')
  const [error, setError] = useState('')

  const category = categories.find((c) => c.id === tab)

  const toggle = (widgetId) =>
    setSelection((s) => ({
      ...s,
      [tab]: s[tab].includes(widgetId) ? s[tab].filter((id) => id !== widgetId) : [...s[tab], widgetId],
    }))

  const addPending = (e) => {
    e.preventDefault()
    if (!name.trim()) return setError('Widget name is required.')
    setError('')
    setPending((p) => ({ ...p, [tab]: [...p[tab], { name: name.trim(), text: text.trim() }] }))
    setName('')
    setText('')
  }

  const removePending = (i) =>
    setPending((p) => ({ ...p, [tab]: p[tab].filter((_, idx) => idx !== i) }))

  const confirm = () => {
    applySelection(selection, pending)
    onClose()
  }

  return (
    <div className="overlay" onClick={onClose}>
      <aside className="panel" onClick={(e) => e.stopPropagation()} role="dialog" aria-label="Add Widget">
        <header>
          <span>Add Widget</span>
          <button className="plain" onClick={onClose} aria-label="Close">×</button>
        </header>
        <div className="panel-body">
          <p className="hint">Personalise your dashboard by adding the following widget</p>
          <div className="tabs">
            {categories.map((c) => (
              <button key={c.id} className={c.id === tab ? 'tab active' : 'tab'} onClick={() => setTab(c.id)}>
                {c.name.split(' ')[0]}
              </button>
            ))}
          </div>
          <p className="cat-name">{category.name}</p>

          <ul className="checklist">
            {category.widgets.map((w) => (
              <li key={w.id}>
                <label>
                  <input type="checkbox" checked={selection[tab].includes(w.id)} onChange={() => toggle(w.id)} />
                  {w.name}
                </label>
              </li>
            ))}
            {pending[tab].map((w, i) => (
              <li key={`p-${i}`} className="pending">
                <label>
                  <input type="checkbox" checked readOnly />
                  {w.name} <em>(new)</em>
                </label>
                <button className="plain" onClick={() => removePending(i)} aria-label="Discard new widget">×</button>
              </li>
            ))}
            {category.widgets.length === 0 && pending[tab].length === 0 && (
              <li className="empty">No widgets in this category yet.</li>
            )}
          </ul>

          <form className="new-widget" onSubmit={addPending}>
            <h5>Create a new widget in {category.name}</h5>
            <input placeholder="Widget name" value={name} onChange={(e) => setName(e.target.value)} />
            <textarea placeholder="Widget text" rows={3} value={text} onChange={(e) => setText(e.target.value)} />
            {error && <div className="error">{error}</div>}
            <button type="submit" className="secondary">Add to list</button>
          </form>
        </div>
        <footer>
          <button className="secondary" onClick={onClose}>Cancel</button>
          <button className="primary" onClick={confirm}>Confirm</button>
        </footer>
      </aside>
    </div>
  )
            }
