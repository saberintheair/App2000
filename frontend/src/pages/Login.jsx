import { HeartPulse } from 'lucide-react'

export default function Login({ login }) {
  return (
    <div className="min-h-screen grid place-items-center p-5">
      <section className="panel w-full max-w-md stack text-center">
        <HeartPulse size={48} className="mx-auto text-blue-600" />
        <h1 className="text-2xl font-bold">Pasientjournal</h1>
        <p className="muted">APP2000 prosjekt ved USN Hønefoss - Gruppe 9</p>
        <h2>Velg brukerrolle</h2>
        {[
          ['doctor', 'Lege'],
          ['patient', 'Pasient']
        ].map(([roleValue, roleLabel]) => (
          <button key={roleValue} className="btn w-full" onClick={() => login(roleValue)}>
            Logg inn som {roleLabel.toLowerCase()}
          </button>
        ))}
        <p className="muted">Demoinnlogging - ingen ekte autentisering.</p>
      </section>
    </div>
  )
}
