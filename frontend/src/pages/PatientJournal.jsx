import { useState } from 'react'
import PatientInfo from '../components/PatientInfo'
import ProblemCard from '../components/ProblemCard'
import EntryForm from '../components/EntryForm'
import { uid, today } from '../data/mockData'

export default function PatientJournal({ data, role, update }) {
  const [searchQuery, setSearchQuery] = useState('')
  const [filter, setFilter] = useState('all')
  const [isAddingProblem, setIsAddingProblem] = useState(false)
  const filteredProblems = data.problems.filter(
    (problem) =>
      `${problem.title} ${problem.diagnosisCode}`
        .toLowerCase()
        .includes(searchQuery.toLowerCase()) &&
      (filter === 'all' || problem.status === filter)
  )
  return (
    <>
      <PatientInfo patient={data.patient} />
      <section className="panel stack">
        <div className="flex justify-between items-center">
          <h2>Problemoversikt</h2>
          {role === 'doctor' && (
            <button className="btn" onClick={() => setIsAddingProblem(!isAddingProblem)}>
              {isAddingProblem ? 'Lukk' : 'Ny diagnose'}
            </button>
          )}
        </div>
        {isAddingProblem && (
          <EntryForm
            fields={[
              ['title', 'Diagnose'],
              ['diagnosisCode', 'ICD-10-kode']
            ]}
            onSave={(formValues) => {
              update('problems', (previousProblems) => [
                ...previousProblems,
                {
                  ...formValues,
                  id: uid(),
                  status: 'active',
                  startDate: today(),
                  endDate: null
                }
              ])
              setIsAddingProblem(false)
            }}
          />
        )}
        <div className="grid sm:grid-cols-2 gap-3">
          <label>
            Søk
            <input
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              placeholder="Diagnose eller kode"
            />
          </label>
          <label>
            Status
            <select value={filter} onChange={(event) => setFilter(event.target.value)}>
              <option value="all">Alle</option>
              <option value="active">Aktive</option>
              <option value="inactive">Inaktive</option>
            </select>
          </label>
        </div>
      </section>
      {['active', 'inactive']
        .filter((problemStatus) => filter === 'all' || filter === problemStatus)
        .map((problemStatus) => (
          <section key={problemStatus} className="stack">
            <h2>
              {problemStatus === 'active' ? 'Aktive diagnoser' : 'Inaktive diagnoser'}
            </h2>
            {filteredProblems
              .filter((problem) => problem.status === problemStatus)
              .map((problem) => (
                <ProblemCard key={problem.id} problem={problem} role={role} />
              ))}
            {!filteredProblems.some((problem) => problem.status === problemStatus) && (
              <p className="muted">Ingen treff.</p>
            )}
          </section>
        ))}
    </>
  )
}
