import { test, expect } from '@playwright/test';

const reserva = {
  firstname: 'Ana',
  lastname: 'Pérez',
  totalprice: 150,
  depositpaid: true,
  bookingdates: { checkin: '2027-02-01', checkout: '2027-02-05' },
  additionalneeds: 'Breakfast',
};

test('ciclo completo: crear, leer, actualizar y borrar', async ({ request }) => {
  const auth = await request.post('/auth', { data: { username: 'admin', password: 'password123' } });
  const { token } = await auth.json();
  expect(token).toBeTruthy();
  const headers = { Cookie: `token=${token}` };

  const creada = await request.post('/booking', { data: reserva });
  expect(creada.status()).toBe(200);
  const { bookingid } = await creada.json();
  const url = `/booking/${bookingid}`;

  expect(await (await request.get(url)).json()).toEqual(reserva);

  const cambio = await request.put(url, { headers, data: { ...reserva, totalprice: 200 } });
  expect(cambio.status()).toBe(200);
  expect((await cambio.json()).totalprice).toBe(200);

  expect((await request.delete(url, { headers })).status()).toBe(201);
  expect((await request.get(url)).status()).toBe(404);
});

test('rechaza credenciales inválidas', async ({ request }) => {
  const res = await request.post('/auth', { data: { username: 'admin', password: 'mala' } });
  expect(await res.json()).toEqual({ reason: 'Bad credentials' });
});

test('no permite borrar sin token', async ({ request }) => {
  const creada = await request.post('/booking', { data: reserva });
  const { bookingid } = await creada.json();
  const res = await request.delete(`/booking/${bookingid}`);
  expect(res.status()).toBe(403);
});
