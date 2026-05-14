import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, it, expect, vi, beforeEach } from 'vitest'
import AlumnoForm from '../../components/AlumnoForm'

const onSubmit = vi.fn()
const onCancel = vi.fn()

beforeEach(() => {
  onSubmit.mockReset()
  onCancel.mockReset()
})

describe('AlumnoForm — modo creación (editing=null)', () => {
  it('muestra el título "Nueva comida"', () => {
    render(<AlumnoForm editing={null} onSubmit={onSubmit} onCancel={onCancel} />)
    expect(screen.getByText(/Nueva comida/i)).toBeInTheDocument()
  })

  it('muestra los campos nombre y precio vacíos', () => {
    render(<AlumnoForm editing={null} onSubmit={onSubmit} onCancel={onCancel} />)
    expect(screen.getByLabelText(/nombre/i)).toHaveValue('')
    expect(screen.getByLabelText(/precio/i)).toHaveValue(null)
  })

  it('no muestra el botón Cancelar en modo creación', () => {
    render(<AlumnoForm editing={null} onSubmit={onSubmit} onCancel={onCancel} />)
    expect(screen.queryByText(/cancelar/i)).not.toBeInTheDocument()
  })

  it('actualiza el campo nombre al escribir', async () => {
    render(<AlumnoForm editing={null} onSubmit={onSubmit} onCancel={onCancel} />)
    const input = screen.getByLabelText(/nombre/i)
    await userEvent.type(input, 'Pizza')
    expect(input).toHaveValue('Pizza')
  })

  it('actualiza el campo precio al escribir', async () => {
    render(<AlumnoForm editing={null} onSubmit={onSubmit} onCancel={onCancel} />)
    const input = screen.getByLabelText(/precio/i)
    await userEvent.type(input, '8990')
    expect(input).toHaveValue(8990)
  })

  it('llama onSubmit con los datos correctos al enviar', async () => {
    onSubmit.mockResolvedValue(true)
    render(<AlumnoForm editing={null} onSubmit={onSubmit} onCancel={onCancel} />)
    await userEvent.type(screen.getByLabelText(/nombre/i), 'Pizza')
    await userEvent.type(screen.getByLabelText(/precio/i), '8990')
    fireEvent.submit(screen.getByRole('button', { name: /agregar/i }).closest('form'))
    await waitFor(() => {
      expect(onSubmit).toHaveBeenCalledWith({ nombre: 'Pizza', precio: 8990 })
    })
  })

  it('limpia el formulario después de un submit exitoso', async () => {
    onSubmit.mockResolvedValue(true)
    render(<AlumnoForm editing={null} onSubmit={onSubmit} onCancel={onCancel} />)
    await userEvent.type(screen.getByLabelText(/nombre/i), 'Pizza')
    await userEvent.type(screen.getByLabelText(/precio/i), '8990')
    fireEvent.submit(screen.getByRole('button', { name: /agregar/i }).closest('form'))
    await waitFor(() => {
      expect(screen.getByLabelText(/nombre/i)).toHaveValue('')
      expect(screen.getByLabelText(/precio/i)).toHaveValue(null)
    })
  })

  it('NO llama onSubmit si nombre está vacío', async () => {
    render(<AlumnoForm editing={null} onSubmit={onSubmit} onCancel={onCancel} />)
    await userEvent.type(screen.getByLabelText(/precio/i), '8990')
    fireEvent.submit(screen.getByRole('button', { name: /agregar/i }).closest('form'))
    expect(onSubmit).not.toHaveBeenCalled()
  })

  it('NO llama onSubmit si precio está vacío', async () => {
    render(<AlumnoForm editing={null} onSubmit={onSubmit} onCancel={onCancel} />)
    await userEvent.type(screen.getByLabelText(/nombre/i), 'Pizza')
    fireEvent.submit(screen.getByRole('button', { name: /agregar/i }).closest('form'))
    expect(onSubmit).not.toHaveBeenCalled()
  })

  it('NO limpia el formulario si onSubmit retorna false', async () => {
    onSubmit.mockResolvedValue(false)
    render(<AlumnoForm editing={null} onSubmit={onSubmit} onCancel={onCancel} />)
    await userEvent.type(screen.getByLabelText(/nombre/i), 'Pizza')
    await userEvent.type(screen.getByLabelText(/precio/i), '8990')
    fireEvent.submit(screen.getByRole('button', { name: /agregar/i }).closest('form'))
    await waitFor(() => {
      expect(screen.getByLabelText(/nombre/i)).toHaveValue('Pizza')
    })
  })
})

describe('AlumnoForm — modo edición (editing != null)', () => {
  const comida = { id: 1, nombre: 'Hamburguesa', precio: 6990 }

  it('muestra el título "Editar comida"', () => {
    render(<AlumnoForm editing={comida} onSubmit={onSubmit} onCancel={onCancel} />)
    expect(screen.getByText(/Editar comida/i)).toBeInTheDocument()
  })

  it('precarga los campos con los datos de la comida', () => {
    render(<AlumnoForm editing={comida} onSubmit={onSubmit} onCancel={onCancel} />)
    expect(screen.getByLabelText(/nombre/i)).toHaveValue('Hamburguesa')
    expect(screen.getByLabelText(/precio/i)).toHaveValue(6990)
  })

  it('muestra el botón Cancelar en modo edición', () => {
    render(<AlumnoForm editing={comida} onSubmit={onSubmit} onCancel={onCancel} />)
    expect(screen.getByText(/cancelar/i)).toBeInTheDocument()
  })

  it('llama onCancel al hacer click en Cancelar', async () => {
    render(<AlumnoForm editing={comida} onSubmit={onSubmit} onCancel={onCancel} />)
    await userEvent.click(screen.getByText(/cancelar/i))
    expect(onCancel).toHaveBeenCalledTimes(1)
  })

  it('llama onSubmit con los datos actualizados', async () => {
    onSubmit.mockResolvedValue(true)
    render(<AlumnoForm editing={comida} onSubmit={onSubmit} onCancel={onCancel} />)
    const nombreInput = screen.getByLabelText(/nombre/i)
    await userEvent.clear(nombreInput)
    await userEvent.type(nombreInput, 'Hamburguesa Doble')
    fireEvent.submit(screen.getByRole('button', { name: /guardar/i }).closest('form'))
    await waitFor(() => {
      expect(onSubmit).toHaveBeenCalledWith({ nombre: 'Hamburguesa Doble', precio: 6990 })
    })
  })

  it('NO limpia el formulario después de editar (editing sigue activo)', async () => {
    onSubmit.mockResolvedValue(true)
    render(<AlumnoForm editing={comida} onSubmit={onSubmit} onCancel={onCancel} />)
    fireEvent.submit(screen.getByRole('button', { name: /guardar/i }).closest('form'))
    await waitFor(() => {
      expect(screen.getByLabelText(/nombre/i)).toHaveValue('Hamburguesa')
    })
  })
})
