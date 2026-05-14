export default function AlumnoTable({ alumnos, onEdit, onDelete }) {
  if (alumnos.length === 0) {
    return (
      <div className="empty-state">
        <div className="icon">🍽️</div>
        <p>No hay comidas registradas aún.</p>
        <p style={{ fontSize: '.85rem', marginTop: '.25rem' }}>
          Usa el formulario de arriba para agregar la primera.
        </p>
      </div>
    )
  }

  return (
    <div className="table-wrapper">
      <table>
        <thead>
          <tr>
            <th>#</th>
            <th>Nombre</th>
            <th>Precio</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {alumnos.map((a) => (
            <tr key={a.id}>
              <td><span className="badge">{a.id}</span></td>
              <td>{a.nombre}</td>
              <td>${Number(a.precio).toLocaleString()}</td>
              <td>
                <div className="td-actions">
                  <button
                    className="btn btn-ghost btn-sm"
                    onClick={() => onEdit(a)}
                    title="Editar"
                  >
                    ✏️ Editar
                  </button>
                  <button
                    className="btn btn-danger btn-sm"
                    onClick={() => {
                      if (window.confirm(`¿Eliminar ${a.nombre}?`)) {
                        onDelete(a.id)
                      }
                    }}
                    title="Eliminar"
                  >
                    🗑️ Eliminar
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
