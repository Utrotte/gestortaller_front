import { render, screen, fireEvent } from '@testing-library/react'
import { describe, it, expect, vi, beforeEach } from 'vitest'
import AlumnoTable from '../../components/AlumnoTable'

const onEdit   = vi.fn()
const onDelete = vi.fn()

const COMIDAS = [
  { id: 1, nombre: 'Pizza Margherita', precio: 8990  },
  { id: 2, nombre: 'Hamburguesa',      precio: 6990  },
]

beforeEach(() => {
  onEdit.mockReset()
  onDelete.mockReset()
})

describe('AlumnoTable — lista vacía', () => {
  it('muestra el estado vacío cuando no hay comidas', () => {
    render(<AlumnoTable alumnos={[]} onEdit={onEdit} onDelete={onDelete} />)
    expect(screen.getByText(/No hay comidas registradas/i)).toBeInTheDocument()
  })

  it('muestra el ícono de estado vacío', () => {
    render(<AlumnoTable alumnos={[]} onEdit={onEdit} onDelete={onDelete} />)
    expect(screen.getByText('🍽️')).toBeInTheDocument()
  })

  it('no renderiza la tabla cuando no hay comidas', () => {
    render(<AlumnoTable alumnos={[]} onEdit={onEdit} onDelete={onDelete} />)
    expect(screen.queryByRole('table')).not.toBeInTheDocument()
  })
})

describe('AlumnoTable — con comidas', () => {
  it('renderiza la tabla con encabezados correctos', () => {
    render(<AlumnoTable alumnos={COMIDAS} onEdit={onEdit} onDelete={onDelete} />)
    expect(screen.getByText('#')).toBeInTheDocument()
    expect(screen.getByText('Nombre')).toBeInTheDocument()
    expect(screen.getByText('Precio')).toBeInTheDocument()
    expect(screen.getByText('Acciones')).toBeInTheDocument()
  })

  it('muestra todas las comidas en la tabla', () => {
    render(<AlumnoTable alumnos={COMIDAS} onEdit={onEdit} onDelete={onDelete} />)
    expect(screen.getByText('Pizza Margherita')).toBeInTheDocument()
    expect(screen.getByText('Hamburguesa')).toBeInTheDocument()
  })

  it('muestra el id de cada comida como badge', () => {
    render(<AlumnoTable alumnos={COMIDAS} onEdit={onEdit} onDelete={onDelete} />)
    expect(screen.getByText('1')).toBeInTheDocument()
    expect(screen.getByText('2')).toBeInTheDocument()
  })

  it('llama onEdit con la comida correcta al hacer click en Editar', () => {
    render(<AlumnoTable alumnos={COMIDAS} onEdit={onEdit} onDelete={onDelete} />)
    const editBtns = screen.getAllByTitle('Editar')
    fireEvent.click(editBtns[0])
    expect(onEdit).toHaveBeenCalledWith(COMIDAS[0])
  })

  it('llama onDelete con el id correcto al confirmar eliminación', () => {
    vi.spyOn(window, 'confirm').mockReturnValue(true)
    render(<AlumnoTable alumnos={COMIDAS} onEdit={onEdit} onDelete={onDelete} />)
    const deleteBtns = screen.getAllByTitle('Eliminar')
    fireEvent.click(deleteBtns[0])
    expect(onDelete).toHaveBeenCalledWith(1)
    vi.restoreAllMocks()
  })

  it('NO llama onDelete si el usuario cancela la confirmación', () => {
    vi.spyOn(window, 'confirm').mockReturnValue(false)
    render(<AlumnoTable alumnos={COMIDAS} onEdit={onEdit} onDelete={onDelete} />)
    const deleteBtns = screen.getAllByTitle('Eliminar')
    fireEvent.click(deleteBtns[0])
    expect(onDelete).not.toHaveBeenCalled()
    vi.restoreAllMocks()
  })

  it('muestra el mensaje correcto en el confirm de eliminación', () => {
    const confirmSpy = vi.spyOn(window, 'confirm').mockReturnValue(false)
    render(<AlumnoTable alumnos={COMIDAS} onEdit={onEdit} onDelete={onDelete} />)
    fireEvent.click(screen.getAllByTitle('Eliminar')[0])
    expect(confirmSpy).toHaveBeenCalledWith('¿Eliminar Pizza Margherita?')
    vi.restoreAllMocks()
  })

  it('renderiza el número correcto de filas', () => {
    render(<AlumnoTable alumnos={COMIDAS} onEdit={onEdit} onDelete={onDelete} />)
    const rows = screen.getAllByRole('row')
    expect(rows).toHaveLength(3)
  })
})
