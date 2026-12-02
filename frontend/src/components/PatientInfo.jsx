import { UserRound, AlertTriangle } from 'lucide-react'
import { dateText } from '../data/mockData'

export default function PatientInfo({ patient }) {
  return (
    <section className="panel stack">
      <div className="flex gap-4 items-center">
        <UserRound size={40} className="text-blue-600" />
        <div>
          <h2>
            {patient.firstName} {patient.lastName}
          </h2>
          <p className="muted">Pasient-ID: {patient.id}</p>
        </div>
      </div>
      <div className="grid sm:grid-cols-2 gap-3">
        <div>
          <p className="muted">Fødselsdato</p>
          {dateText(patient.birthDate)}
        </div>
        <div>
          <p className="muted">E-postadresse</p>
          {patient.email}
        </div>
      </div>
      {patient.allergies.length > 0 && (
        <div className="flex gap-3 bg-red-50 text-red-800 rounded-lg p-4">
          <AlertTriangle />
          <div>
            <strong>Registrerte allergier</strong>
            <p>{patient.allergies.join(', ')}</p>
          </div>
        </div>
      )}
    </section>
  )
}
