import { useState } from 'react'
import { today, dateText } from '../data/mockData'

export default function Medications({ data, role, update }) {
  const [searchQuery, setSearchQuery] = useState('')
  const [showInteractionWarning, setShowInteractionWarning] = useState(false)
  return (
    <>
      <section className="panel stack">
        <h2>Legemidler</h2>
        <label>
          Søk
          <input
            value={searchQuery}
            onChange={(event) => setSearchQuery(event.target.value)}
          />
        </label>
        {[false, true].map((isEnded) => (
          <div key={String(isEnded)} className="stack">
            <h3>{isEnded ? 'Tidligere' : 'Aktive'} legemidler</h3>
            {data.medications
              .filter(
                (medication) =>
                  Boolean(medication.endDate) === isEnded &&
                  medication.name.toLowerCase().includes(searchQuery.toLowerCase())
              )
              .map((medication) => (
                <div key={medication.id} className="border-b border-slate-200 pb-3">
                  <strong>{medication.name}</strong>
                  <p>
                    {medication.dosage} · {medication.administration}
                  </p>
                  <p className="muted">
                    {dateText(medication.startDate)} ·{' '}
                    {data.problems.find(
                      (problem) => problem.id === medication.problemId
                    )?.title}
                  </p>
                  {role === 'doctor' && !isEnded && (
                    <button
                      className="secondary mt-2"
                      onClick={() =>
                        update('medications', (previousMedications) =>
                          previousMedications.map((existingMedication) =>
                            existingMedication.id === medication.id
                              ? { ...existingMedication, endDate: today() }
                              : existingMedication
                          )
                        )
                      }
                    >
                      Avslutt
                    </button>
                  )}
                </div>
              ))}
          </div>
        ))}
      </section>
      <section className="panel stack">
        <h2>Resepter</h2>
        {data.prescriptions.map((prescription) => (
          <p key={prescription.id}>
            {prescription.name} - {dateText(prescription.date)}
          </p>
        ))}
        {!data.prescriptions.length && <p className="muted">Ingen resepter.</p>}
      </section>
      {role === 'doctor' && (
        <section className="panel stack">
          <h2>Interaksjonsvarsel - demo</h2>
          <button
            className="secondary"
            onClick={() => setShowInteractionWarning(!showInteractionWarning)}
          >
            {showInteractionWarning ? 'Skjul' : 'Vis'} eksempelvarsel
          </button>
          {showInteractionWarning && (
            <p className="bg-amber-50 text-amber-900 p-4 rounded-lg">
              Simulert interaksjon mellom testlegemiddel A og B. Ingen reell
              medisinsk kontroll er utført.
            </p>
          )}
        </section>
      )}
    </>
  )
}
