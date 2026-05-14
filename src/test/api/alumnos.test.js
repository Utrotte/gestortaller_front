import { beforeAll, afterEach, afterAll, describe, it, expect } from 'vitest'
import { server } from '../mocks/server'
import {
  getAlumnos, createAlumno, updateAlumno,
  deleteAlumno, exportCSV, importCSV
} from '../../api/alumnos'

beforeAll(() => server.listen({ onUnhandledRequest: 'warn' }))
afterEach(() => server.resetHandlers())
afterAll(() => server.close())

describe('API — alumnos.js', () => {
  it('getAlumnos retorna la lista de comidas', async () => {
    const { data } = await getAlumnos()
    expect(data).toHaveLength(3)
    expect(data[0]).toMatchObject({ id: 1, nombre: 'Pizza Margherita', precio: 8990 })
  })

  it('createAlumno envía POST y retorna la comida creada', async () => {
    const { data } = await createAlumno({ nombre: 'Tacos', precio: 5990 })
    expect(data).toMatchObject({ id: 99, nombre: 'Tacos', precio: 5990 })
  })

  it('updateAlumno envía PUT con el id correcto', async () => {
    const { data } = await updateAlumno(1, { nombre: 'Pizza Margherita', precio: 9990 })
    expect(data).toMatchObject({ id: 1, nombre: 'Pizza Margherita', precio: 9990 })
  })

  it('deleteAlumno envía DELETE y retorna 200', async () => {
    const res = await deleteAlumno(1)
    expect(res.status).toBe(200)
  })

  it('exportCSV retorna texto CSV', async () => {
    const { data } = await exportCSV()
    expect(data).toContain('Pizza Margherita,8990')
  })

  it('importCSV envía POST con texto plano', async () => {
    const res = await importCSV('Pizza Margherita,8990\nHamburguesa,6990')
    expect(res.status).toBe(200)
  })
})
