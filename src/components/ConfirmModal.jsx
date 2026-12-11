import { useState } from 'react'
import Modal from './Modal'

export default function ConfirmModal({ message, onConfirm, onClose }) {
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')

  const handleConfirm = async () => {
    setBusy(true)
    setError('')
    try {
      await onConfirm()
      onClose()
    } catch (e) {
      setError(e.message)
      setBusy(false)
    }
  }

  return (
    <Modal title="Haqiqatdan ham o'chirilsinmi?" onClose={onClose}>
      <p className="confirm-text">{message}</p>
      {error && <p className="error">{error}</p>}
      <div className="modal-actions">
        <button className="btn btn-ghost" onClick={onClose} disabled={busy}>Yo'q, qolsin</button>
        <button className="btn btn-danger-solid" onClick={handleConfirm} disabled={busy}>
          {busy ? "O'chirilmoqda..." : "Ha, o'chirilsin"}
        </button>
      </div>
    </Modal>
  )
}
