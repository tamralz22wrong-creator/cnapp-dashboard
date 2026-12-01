import { useState } from 'react'
import { useDashboardStore } from './store/useDashboardStore'
import Category from './components/Category'
import AddWidgetPanel from './components/AddWidgetPanel'
import './index.css'

export default function App() {
  const { title, categories, search, setSearch, removeWidget, reset } = useDashboardStore()
  const [panelTab, setPanelTab] = useState(null) // null = closed, otherwise the category id to open
  const query = search.trim().toLowerCase()
  const filtering = query.length > 0

  const visible = categories
    .map((c) => ({
      category: c,
      widgets: filtering
        ? c.widgets.filter((w) => (w.name + ' ' + w.text).toLowerCase().includes(query))
        : c.widgets,
    }))
    .filter((v) => !filtering || v.widgets.length > 0)

  return (
    <div className="app">
      <header className="topbar">
        <span className="crumb">Home &gt; <b>Dashboard V2</b></span>
        <input
          className="search"
          type="search"
          placeholder="Search anything..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </header>

      <main>
        <div className="title-row">
          <h2>{title}</h2>
          <div className="actions">
            <button className="secondary" onClick={() => setPanelTab(categories[0].id)}>Add Widget +</button>
            <button className="secondary" onClick={reset} title="Restore the original JSON data">Reset</button>
          </div>
        </div>

        {filtering && visible.length === 0 && <p className="empty">No widgets match "{search}".</p>}

        {visible.map(({ category, widgets }) => (
          <Category
            key={category.id}
            category={category}
            widgets={widgets}
            filtering={filtering}
            onAdd={setPanelTab}
            onRemove={removeWidget}
          />
        ))}
      </main>

      {panelTab && <AddWidgetPanel initialTab={panelTab} onClose={() => setPanelTab(null)} />}
    </div>
  )
}
