import { useState } from 'react'
import { useAlumnos } from './hooks/useAlumnos'
import AlumnoForm  from './components/AlumnoForm'
import AlumnoTable from './components/AlumnoTable'
import CsvPanel    from './components/CsvPanel'

export default function App() {
  const {
    alumnos, loading, error, success,
    crear, actualizar, eliminar, exportar, importar
  } = useAlumnos()

  const [editing, setEditing] = useState(null)

  const handleSubmit = async (form) => {
    if (editing) {
      const ok = await actualizar(editing.id, form)
      if (ok) setEditing(null)
      return ok
    }
    return crear(form)
  }

  return (
    <div className="app-wrapper">
      <header className="app-header">
        <h1>🍽️ Gestión de Comidas</h1>
        <p>Sistema CRUD — Spring Boot + PostgreSQL + React</p>
      </header>

      {error   && <div className="alert alert-error">⚠️ {error}</div>}
      {success && <div className="alert alert-success">✅ {success}</div>}

      <div className="stats-bar">
        <div className="stat-card">
          <div className="stat-num">{alumnos.length}</div>
          <div className="stat-label">Total comidas</div>
        </div>
        <div className="stat-card">
          <div className="stat-num">
            {alumnos.length > 0
              ? `$${Math.round(alumnos.reduce((sum, a) => sum + (a.precio || 0), 0)).toLocaleString()}`
              : '$0'}
          </div>
          <div className="stat-label">Valor total</div>
        </div>
      </div>

      <AlumnoForm
        editing={editing}
        onSubmit={handleSubmit}
        onCancel={() => setEditing(null)}
      />

      <CsvPanel onExport={exportar} onImport={importar} />

      <div className="card">
        <div className="card-title">
          📋 Lista de comidas
          {loading && <span style={{ fontSize: '.8rem', color: 'var(--text-muted)', marginLeft: 'auto' }}>
            Cargando...
          </span>}
        </div>

        {loading ? (
          <div className="spinner-wrap"><div className="spinner" /></div>
        ) : (
          <AlumnoTable
            alumnos={alumnos}
            onEdit={setEditing}
            onDelete={eliminar}
          />
        )}
      </div>

      <footer style={{ textAlign: 'center', color: 'var(--text-muted)', fontSize: '.8rem', marginTop: '1rem' }}>
        API: <code>{import.meta.env.VITE_API_URL || 'http://localhost:8080'}/comidas</code>
      </footer>
    </div>
  )
}
