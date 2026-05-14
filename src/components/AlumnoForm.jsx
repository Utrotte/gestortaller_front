import { useState, useEffect } from 'react'

const EMPTY = { nombre: '', precio: '' }

export default function AlumnoForm({ editing, onSubmit, onCancel }) {
  const [form, setForm] = useState(EMPTY)

  useEffect(() => {
    setForm(editing ? { nombre: editing.nombre, precio: editing.precio } : EMPTY)
  }, [editing])

  const handle = (e) => setForm(f => ({ ...f, [e.target.name]: e.target.value }))

  const submit = async (e) => {
    e.preventDefault()
    if (!form.nombre.trim() || !form.precio) return
    const ok = await onSubmit({ ...form, precio: Number(form.precio) })
    if (ok && !editing) setForm(EMPTY)
  }

  return (
    <div className="card">
      <div className="card-title">
        {editing ? '✏️ Editar comida' : '➕ Nueva comida'}
      </div>
      <form onSubmit={submit}>
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="nombre">Nombre</label>
            <input
              id="nombre" name="nombre" value={form.nombre}
              onChange={handle} placeholder="Ej: Pizza Margherita"
              required autoComplete="off"
            />
          </div>
          <div className="form-group">
            <label htmlFor="precio">Precio</label>
            <input
              id="precio" name="precio" type="number" step="any"
              value={form.precio}
              onChange={handle} placeholder="Ej: 8990"
              required autoComplete="off"
            />
          </div>
        </div>
        <div className="btn-actions">
          <button type="submit" className="btn btn-primary">
            {editing ? 'Guardar cambios' : 'Agregar comida'}
          </button>
          {editing && (
            <button type="button" className="btn btn-ghost" onClick={onCancel}>
              Cancelar
            </button>
          )}
        </div>
      </form>
    </div>
  )
}
