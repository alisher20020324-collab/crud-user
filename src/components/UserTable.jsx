import { FIELDS } from '../config/fields'

function SkeletonRows({ rows = 6 }) {
  return Array.from({ length: rows }).map((_, i) => (
    <tr key={i} aria-hidden="true">
      <td><span className="skeleton" style={{ width: 28 }} /></td>
      {FIELDS.map((f) => (
        <td key={f.key}>
          <span className="skeleton" style={{ width: f.type === 'url' ? 44 : '70%', height: f.type === 'url' ? 44 : 14, borderRadius: f.type === 'url' ? '50%' : 6 }} />
        </td>
      ))}
      <td><span className="skeleton" style={{ width: 120 }} /></td>
    </tr>
  ))
}

function Cell({ field, value }) {
  if (field.type === 'url') {
    return value ? <img className="avatar" src={value} alt="" loading="lazy" /> : <span className="muted">—</span>
  }
  return value ?? <span className="muted">—</span>
}

export default function UserTable({ users, loading, onEdit, onDelete }) {
  return (
    <div className="table-wrap">
      <table>
        <thead>
          <tr>
            <th>ID</th>
            {FIELDS.map((f) => <th key={f.key}>{f.label}</th>)}
            <th>Amallar</th>
          </tr>
        </thead>
        <tbody>
          {loading ? (
            <SkeletonRows />
          ) : users.length === 0 ? (
            <tr><td colSpan={FIELDS.length + 2} className="empty">Hozircha foydalanuvchi yo'q. "Qo'shish" tugmasi bilan birinchisini yarating.</td></tr>
          ) : (
            users.map((u) => (
              <tr key={u.id}>
                <td className="muted">{u.id}</td>
                {FIELDS.map((f) => <td key={f.key}><Cell field={f} value={u[f.key]} /></td>)}
                <td>
                  <div className="actions">
                    <button className="btn btn-ghost" onClick={() => onEdit(u)}>Tahrirlash</button>
                    <button className="btn btn-danger" onClick={() => onDelete(u)}>O'chirish</button>
                  </div>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  )
}
