import { useState } from 'react'
import Modal from './Modal'
import { FIELDS } from '../config/fields'

const emptyForm = () => Object.fromEntries(FIELDS.map((f) => [f.key, '']))

export default function UserFormModal({ user, onSubmit, onClose }) {
  const isEdit = Boolean(user)
  const [form, setForm] = useState(() => (isEdit ? Object.fromEntries(FIELDS.map((f) => [f.key, user[f.key] ?? ''])) : emptyForm()))
  const [errors, setErrors] = useState({})
  const [saving, setSaving] = useState(false)
  const [serverError, setServerError] = useState('')

  const validate = () => {
    const next = {}
    FIELDS.forEach((f) => {
      const v = String(form[f.key]).trim()
      if (!v) next[f.key] = `"${f.label}" to'ldirilishi shart`
      else if (f.type === 'url' && !/^https?:\/\/\S+$/i.test(v)) next[f.key] = "To'g'ri havola kiriting (https://...)"
      else if (f.type === 'email' && !/^\S+@\S+\.\S+$/.test(v)) next[f.key] = "To'g'ri email kiriting"
    })
    setErrors(next)
    return Object.keys(next).length === 0
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!validate()) return // bo'sh qiymat bo'lsa so'rov yuborilmaydi
    setSaving(true)
    setServerError('')
    try {
      const payload = Object.fromEntries(FIELDS.map((f) => [f.key, String(form[f.key]).trim()]))
      await onSubmit(payload)
      onClose()
    } catch (err) {
      setServerError(err.message)
      setSaving(false)
    }
  }

  return (
    <Modal title={isEdit ? 'Foydalanuvchini tahrirlash' : "Yangi foydalanuvchi qo'shish"} onClose={onClose}>
      <form onSubmit={handleSubmit} noValidate>
        {FIELDS.map((f) => (
          <label key={f.key} className="field">
            <span>{f.label}</span>
            <input
              type={f.type === 'url' ? 'text' : f.type}
              value={form[f.key]}
              placeholder={f.placeholder}
              className={errors[f.key] ? 'invalid' : ''}
              onChange={(e) => setForm({ ...form, [f.key]: e.target.value })}
            />
            {errors[f.key] && <small className="error">{errors[f.key]}</small>}
          </label>
        ))}
        {serverError && <p className="error">{serverError}</p>}
        <div className="modal-actions">
          <button type="button" className="btn btn-ghost" onClick={onClose}>Bekor qilish</button>
          <button type="submit" className="btn btn-primary" disabled={saving}>
            {saving ? 'Saqlanmoqda...' : isEdit ? 'Saqlash' : "Qo'shish"}
          </button>
        </div>
      </form>
    </Modal>
  )
}
