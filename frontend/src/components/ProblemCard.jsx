import { Link } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'
import { dateText } from '../data/mockData'

export default function ProblemCard({ problem, role }) {
  const isActive = problem.status === 'active'
  const statusClasses = isActive
    ? 'bg-green-100 text-green-800'
    : 'bg-slate-100'

  return (
    <Link
      to={`/${role}/problem/${problem.id}`}
      className="panel flex items-center justify-between gap-3 hover:border-blue-400"
    >
      <div>
        <h3>{problem.title}</h3>
        <p className="muted">
          {problem.diagnosisCode} · Start: {dateText(problem.startDate)}{' '}
          {problem.endDate && `· Avsluttet: ${dateText(problem.endDate)}`}
        </p>
      </div>
      <span
        className={`rounded-full px-3 py-1 text-xs ${statusClasses}`}
      >
        {isActive ? 'Aktiv' : 'Inaktiv'}
      </span>
      <ChevronRight size={20} />
    </Link>
  )
}
