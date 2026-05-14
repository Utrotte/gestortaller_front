import { http, HttpResponse } from 'msw'

export const ALUMNOS = [
  { id: 1, nombre: 'Pizza Margherita', precio: 8990  },
  { id: 2, nombre: 'Hamburguesa',      precio: 6990  },
  { id: 3, nombre: 'Sushi Roll',       precio: 12990 },
]

export const handlers = [
  http.get('/comidas',           () => HttpResponse.json(ALUMNOS)),
  http.post('/comidas',          async ({ request }) => {
    const body = await request.json()
    return HttpResponse.json({ id: 99, ...body }, { status: 200 })
  }),
  http.put('/comidas/:id',       async ({ params, request }) => {
    const body = await request.json()
    return HttpResponse.json({ id: Number(params.id), ...body })
  }),
  http.delete('/comidas/:id',    () => new HttpResponse(null, { status: 200 })),
  http.get('/comidas/export',    () =>
    new HttpResponse('Pizza Margherita,8990\nHamburguesa,6990', {
      headers: { 'Content-Type': 'text/plain' }
    })
  ),
  http.post('/comidas/import',   () => new HttpResponse(null, { status: 200 })),
]
