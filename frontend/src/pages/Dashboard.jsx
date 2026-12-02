import { Link } from 'react-router-dom'
import { ClipboardList, CalendarDays, Pill, MessageSquare } from 'lucide-react'

export default function Dashboard({ data, role }) {
  return (
    <>
      <section className="panel">
        <h2>
          Velkommen, {role === 'doctor' ? 'Testlege' : data.patient.firstName}
        </h2>
        <p className="muted">
          {role === 'doctor' ? 'Din arbeidsoversikt' : 'Din helseoversikt'}
        </p>
      </section>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {[
          [
            'journal',
            'Aktive diagnoser',
            data.problems.filter((problem) => problem.status === 'active').length,
            ClipboardList
          ],
          [
            'appointments',
            'Bestilte timer',
            data.appointments.filter((appointment) => appointment.status === 'Bestilt').length,
            CalendarDays
          ],
          [
            'medications',
            'Aktive legemidler',
            data.medications.filter((medication) => !medication.endDate).length,
            Pill
          ],
          ['messages', 'Meldinger', data.messages.length, MessageSquare]
        ].map(([path, cardTitle, itemCount, Icon]) => (
          <Link
            key={path}
            to={`/${role}/${path}`}
            className="panel hover:border-blue-400"
          >
            <Icon className="text-blue-600" />
            <p className="text-3xl font-bold mt-3">{itemCount}</p>
            <p>{cardTitle}</p>
          </Link>
        ))}
      </div>
    </>
  )
}
