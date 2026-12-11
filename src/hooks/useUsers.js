import { useCallback, useEffect, useState } from 'react'
import { usersApi } from '../api/usersApi'

export function useUsers() {
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const load = useCallback(async () => {
    setLoading(true)
    setError('')
    try {
      setUsers(await usersApi.getAll())
    } catch (e) {
      setError(e.message)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => { load() }, [load])

  const createUser = async (data) => {
    const created = await usersApi.create(data)
    setUsers((prev) => [...prev, created])
  }
  const updateUser = async (id, data) => {
    const updated = await usersApi.update(id, data)
    setUsers((prev) => prev.map((u) => (u.id === id ? updated : u)))
  }
  const deleteUser = async (id) => {
    await usersApi.remove(id)
    setUsers((prev) => prev.filter((u) => u.id !== id))
  }

  return { users, loading, error, reload: load, createUser, updateUser, deleteUser }
}
