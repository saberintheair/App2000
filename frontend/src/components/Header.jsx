import { UserCircle } from 'lucide-react'

export default function Header({ title, userName, role }) {
  return (
    <header className="bg-white border-b border-slate-200 p-5 flex justify-between items-center gap-4">
      <h2>{title}</h2>
      <div className="flex items-center gap-2">
        <UserCircle size={32} />
        <div>
          <strong className="text-sm">{userName}</strong>
          <p className="muted">{role}</p>
        </div>
      </div>
    </header>
  )
}
