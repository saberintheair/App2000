import { NavLink } from 'react-router-dom'
import {
  HeartPulse,
  LayoutDashboard,
  ClipboardList,
  CalendarDays,
  Pill,
  MessageSquare,
  LogOut
} from 'lucide-react'

export default function Sidebar({ role, logout }) {
  const navigationItems = [
    ['Oversikt', '', LayoutDashboard],
    [
      role === 'patient' ? 'Min journal' : 'Pasientjournal',
      '/journal',
      ClipboardList
    ],
    ['Timeavtaler', '/appointments', CalendarDays],
    ['Legemidler', '/medications', Pill],
    ['Meldinger', '/messages', MessageSquare]
  ]

  return (
    <aside className="bg-white border-b md:border-r border-slate-200 md:w-64 shrink-0 flex flex-col">
      <div className="flex gap-3 p-5 border-b border-slate-200">
        <HeartPulse className="text-blue-600 shrink-0" size={32} />
        <div>
          <h1 className="font-bold text-lg">Pasientjournal</h1>
          <p className="muted">APP2000 prosjekt ved USN Hønefoss - Gruppe 9</p>
        </div>
      </div>
      <nav className="flex flex-wrap md:flex-col gap-1 p-3 flex-1">
        {navigationItems.map(([name, path, Icon]) => (
          <NavLink
            key={path}
            end={!path}
            to={'/' + role + path}
            className={({ isActive }) => {
              const baseClasses = 'flex gap-3 items-center rounded-lg p-3 text-sm'
              const activeClasses = isActive
                ? 'bg-blue-50 text-blue-700 font-semibold'
                : 'hover:bg-slate-100'

              return `${baseClasses} ${activeClasses}`
            }}
          >
            <Icon size={19} />
            {name}
          </NavLink>
        ))}
      </nav>
      <button onClick={logout} className="flex gap-3 p-5 text-sm">
        <LogOut size={19} />
        Logg ut
      </button>
    </aside>
  )
}
