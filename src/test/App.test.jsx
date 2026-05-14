import { render, screen, waitFor, fireEvent } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeAll, afterEach, afterAll, describe, it, expect, vi } from 'vitest'
import { http, HttpResponse } from 'msw'
import { server } from './mocks/server'
import App from '../App'

global.URL.createObjectURL = vi.fn(() => 'blob:mock-url')
global.URL.revokeObjectURL = vi.fn()

beforeAll(() => server.listen({ onUnhandledRequest: 'bypass' }))
afterEach(() => server.resetHandlers())
afterAll(() => server.close())

describe('App — renderizado inicial', () => {
  it('muestra el título principal', async () => {
    render(<App />)
    expect(screen.getByText(/Gestión de Comidas/i)).toBeInTheDocument()
  })

  it('muestra el subtítulo con el stack tecnológico', () => {
    render(<App />)
    expect(screen.getByText(/Spring Boot/i)).toBeInTheDocument()
  })

  it('muestra el spinner mientras carga', () => {
    render(<App />)
    expect(document.querySelector('.spinner')).toBeTruthy()
  })

  it('muestra las comidas después de cargar', async () => {
    render(<App />)
    await waitFor(() => expect(screen.getByText('Pizza Margherita')).toBeInTheDocument())
    expect(screen.getByText('Hamburguesa')).toBeInTheDocument()
  })

  it('muestra el contador de comidas en las stats', async () => {
    render(<App />)
    await waitFor(() => {
      const statNums = document.querySelectorAll('.stat-num')
      expect(statNums[0]?.textContent).toBe('3')
    })
  })

  it('muestra el formulario de nueva comida', async () => {
    render(<App />)
    await waitFor(() => expect(screen.getByText(/Nueva comida/i)).toBeInTheDocument())
  })

  it('muestra el panel CSV', async () => {
    render(<App />)
    await waitFor(() =>
      expect(screen.getByText(/Importar \/ Exportar CSV/i)).toBeInTheDocument()
    )
  })
})

describe('App — alertas', () => {
  it('muestra alerta de error si la carga falla', async () => {
    server.use(http.get('/comidas', () => HttpResponse.error()))
    render(<App />)
    await waitFor(() =>
      expect(screen.getByText((content) => content.includes('Error al cargar'))).toBeInTheDocument(),
      { timeout: 3000 }
    )
  })
})

describe('App — flujo de creación', () => {
  it('crea una comida y muestra mensaje de éxito', async () => {
    render(<App />)
    await waitFor(() => expect(screen.getByLabelText(/nombre/i)).toBeInTheDocument())

    await userEvent.type(screen.getByLabelText(/nombre/i), 'Tacos')
    await userEvent.type(screen.getByLabelText(/precio/i), '5990')
    fireEvent.submit(screen.getByRole('button', { name: /agregar/i }).closest('form'))

    await waitFor(() =>
      expect(screen.getByText(/creada correctamente/i)).toBeInTheDocument()
    )
  })
})

describe('App — flujo de edición', () => {
  it('activa el modo edición al hacer click en Editar', async () => {
    render(<App />)
    await waitFor(() => expect(screen.getAllByTitle('Editar').length).toBeGreaterThan(0))

    fireEvent.click(screen.getAllByTitle('Editar')[0])
    await waitFor(() =>
      expect(screen.getByText(/Editar comida/i)).toBeInTheDocument()
    )
  })

  it('cancela la edición al hacer click en Cancelar', async () => {
    render(<App />)
    await waitFor(() => expect(screen.getAllByTitle('Editar').length).toBeGreaterThan(0))

    fireEvent.click(screen.getAllByTitle('Editar')[0])
    await waitFor(() => expect(screen.getByText(/cancelar/i)).toBeInTheDocument())

    await userEvent.click(screen.getByText(/cancelar/i))
    await waitFor(() =>
      expect(screen.getByText(/Nueva comida/i)).toBeInTheDocument()
    )
  })

  it('guarda la edición y vuelve al modo creación', async () => {
    render(<App />)
    await waitFor(() => expect(screen.getAllByTitle('Editar').length).toBeGreaterThan(0))

    fireEvent.click(screen.getAllByTitle('Editar')[0])
    await waitFor(() => expect(screen.getByText(/Editar comida/i)).toBeInTheDocument())

    fireEvent.submit(screen.getByRole('button', { name: /guardar/i }).closest('form'))
    await waitFor(() =>
      expect(screen.getByText(/actualizada correctamente/i)).toBeInTheDocument()
    )
  })
})

describe('App — flujo de eliminación', () => {
  it('elimina una comida al confirmar', async () => {
    vi.spyOn(window, 'confirm').mockReturnValue(true)
    render(<App />)
    await waitFor(() => expect(screen.getAllByTitle('Eliminar').length).toBeGreaterThan(0))

    fireEvent.click(screen.getAllByTitle('Eliminar')[0])
    await waitFor(() =>
      expect(screen.getByText(/eliminada/i)).toBeInTheDocument()
    )
    vi.restoreAllMocks()
  })
})
