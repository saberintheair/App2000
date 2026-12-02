import { useParams, Link } from 'react-router-dom'
import { useState } from 'react'
import EntryForm from '../components/EntryForm'
import { uid, today, dateText } from '../data/mockData'
const sections = [
  ['notes', 'Notater', [['text', 'Notat', 'textarea']]],
  [
    'medications',
    'Legemidler',
    [
      ['name', 'Navn'],
      ['dosage', 'Dose'],
      ['administration', 'Administrasjonsmåte']
    ]
  ],
  [
    'documents',
    'Dokumenter',
    [
      ['title', 'Tittel'],
      ['summary', 'Sammendrag', 'textarea']
    ]
  ],
  ['prescriptions', 'Resepter', [['name', 'Legemiddelnavn']]]
]

export default function ProblemDetails({ data, role, update }) {
  const { id } = useParams()
  const [selectedTab, setSelectedTab] = useState('timeline')
  const problem = data.problems.find((entry) => String(entry.id) === id)
  if (!problem) return <p>Diagnosen finnes ikke.</p>
  // Hent bare registreringer knyttet til den valgte diagnosen.
  const getProblemEntries = (sectionKey) =>
    data[sectionKey].filter((entry) => String(entry.problemId) === id)
  const addProblemEntry = (sectionKey, formValues) =>
    update(sectionKey, (previousEntries) => [
      ...previousEntries,
      {
        ...formValues,
        id: uid(),
        problemId: problem.id,
        date: today(),
        startDate: today(),
        endDate: null,
        author: role === 'doctor' ? 'Testlege' : 'Pasient'
      }
    ])
  // Samle registreringer fra alle faner i én kronologisk oversikt.
  const timeline = [
    { date: problem.startDate, text: 'Diagnose registrert' },
    ...sections.flatMap(([sectionKey, sectionTitle]) =>
      getProblemEntries(sectionKey).map((entry) => ({
        date: entry.date || entry.startDate,
        text: `${sectionTitle}: ${entry.title || entry.name || entry.text}`
      }))
    ),
    ...(problem.endDate ? [{ date: problem.endDate, text: 'Diagnose avsluttet' }] : [])
  ].sort((firstEntry, secondEntry) => secondEntry.date.localeCompare(firstEntry.date))
  return (
    <>
      <Link className="text-blue-700" to={`/${role}/journal`}>
        ← Tilbake til journal
      </Link>
      <section className="panel stack">
        <h2>
          {problem.title} - {problem.diagnosisCode}
        </h2>
        <p>
          {problem.status === 'active' ? 'Aktiv' : 'Inaktiv'} ·{' '}
          {dateText(problem.startDate)}
        </p>
        {role === 'doctor' && (
          <button
            className="secondary"
            onClick={() =>
              update('problems', (previousEntries) =>
                previousEntries.map((entry) =>
                  entry.id === problem.id
                    ? {
                        ...entry,
                        status: problem.status === 'active' ? 'inactive' : 'active',
                        endDate: problem.status === 'active' ? today() : null
                      }
                    : entry
                )
              )
            }
          >
            {problem.status === 'active' ? 'Avslutt diagnose' : 'Gjenåpne diagnose'}
          </button>
        )}
      </section>
      <div className="flex flex-wrap gap-2">
        {[['timeline', 'Tidslinje'], ...sections].map(([sectionKey, sectionTitle]) => (
          <button
            key={sectionKey}
            className={selectedTab === sectionKey ? 'btn' : 'secondary'}
            onClick={() => setSelectedTab(sectionKey)}
          >
            {sectionTitle}
          </button>
        ))}
      </div>
      {selectedTab === 'timeline' ? (
        <section className="panel stack">
          <h2>Tidslinje</h2>
          {timeline.map((entry, entryIndex) => (
            <div key={entryIndex} className="border-l-2 border-blue-300 pl-4">
              <p className="muted">{dateText(entry.date)}</p>
              {entry.text}
            </div>
          ))}
        </section>
      ) : (
        sections
          .filter(([sectionKey]) => sectionKey === selectedTab)
          .map(([sectionKey, sectionTitle, fields]) => (
            <section key={sectionKey} className="panel stack">
              <h2>{sectionTitle}</h2>
              {getProblemEntries(sectionKey)
                .sort((firstEntry, secondEntry) =>
                  (secondEntry.date || secondEntry.startDate).localeCompare(
                    firstEntry.date || firstEntry.startDate
                  )
                )
                .map((entry) => (
                  <article
                    key={entry.id}
                    className="border-b border-slate-200 pb-3"
                  >
                    <p className="muted">
                      {dateText(entry.date || entry.startDate)} {entry.author}
                    </p>
                    <h3>{entry.title || entry.name}</h3>
                    <p>
                      {entry.text ||
                        entry.summary ||
                        [entry.dosage, entry.administration]
                          .filter(Boolean)
                          .join(' · ')}
                    </p>
                  </article>
                ))}
              {!getProblemEntries(sectionKey).length && (
                <p className="muted">Ingen registreringer.</p>
              )}
              {(role === 'doctor' || sectionKey === 'notes') && (
                <EntryForm
                  fields={fields}
                  onSave={(formValues) => addProblemEntry(sectionKey, formValues)}
                  label={
                    role === 'patient' ? 'Legg til eget notat' : 'Legg til'
                  }
                />
              )}
            </section>
          ))
      )}
    </>
  )
}
