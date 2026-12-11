import { useState } from 'react'
import { useUsers } from './hooks/useUsers'
import UserTable from './components/UserTable'
import UserFormModal from './components/UserFormModal'
import ConfirmModal from './components/ConfirmModal'

export default function App() {
  const { users, loading, error, reload, createUser, updateUser, deleteUser } = useUsers()
  const [formState, setFormState] = useState(null) // null | { user: obj | null }
  const [toDelete, setToDelete] = useState(null)

  return (
    <main className="page">
      <header className="top">
        <div>
          <h1>Foydalanuvchilar</h1>
          <p className="muted">{loading ? 'Yuklanmoqda...' : `Jami: ${users.length} ta`}</p>
        </div>
        <button className="btn btn-primary" onClick={() => setFormState({ user: null })}>+ Qo'shish</button>
      </header>

      {error ? (
        <div className="notice">
          <p>Ma'lumotni yuklab bo'lmadi. {error}</p>
          <button className="btn btn-ghost" onClick={reload}>Qayta urinish</button>
        </div>
      ) : (
        <UserTable
          users={users}
          loading={loading}
          onEdit={(user) => setFormState({ user })}
          onDelete={setToDelete}
        />
      )}

      {formState && (
        <UserFormModal
          user={formState.user}
          onClose={() => setFormState(null)}
          onSubmit={(data) => (formState.user ? updateUser(formState.user.id, data) : createUser(data))}
        />
      )}

      {toDelete && (
        <ConfirmModal
          message={`"${toDelete.name ?? 'Foydalanuvchi #' + toDelete.id}" butunlay o'chiriladi. Buni qaytarib bo'lmaydi.`}
          onClose={() => setToDelete(null)}
          onConfirm={() => deleteUser(toDelete.id)}
        />
      )}
    </main>
  )
}
