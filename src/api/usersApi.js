const BASE_URL = 'https://6a7f1f2c3183f5fd884ae656.mockapi.io/api/v1/users'

async function request(url, options) {
  const res = await fetch(url, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  })
  if (!res.ok) throw new Error(`Server xatosi: ${res.status}`)
  return res.json()
}

export const usersApi = {
  getAll: () => request(BASE_URL),
  create: (data) => request(BASE_URL, { method: 'POST', body: JSON.stringify(data) }),
  update: (id, data) => request(`${BASE_URL}/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  remove: (id) => request(`${BASE_URL}/${id}`, { method: 'DELETE' }),
}
