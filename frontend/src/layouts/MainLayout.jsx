import Sidebar from '../components/Sidebar'
import Header from '../components/Header'

export default function MainLayout({ children, title, role, logout, patient }) {
  return (
    <div className="min-h-screen flex flex-col md:flex-row">
      <Sidebar role={role} logout={logout} />
      <div className="min-w-0 flex-1">
        <Header
          title={title}
          userName={
            role === 'patient'
              ? `${patient.firstName} ${patient.lastName}`
              : 'Testlege'
          }
          role={role === 'patient' ? 'Pasient' : 'Lege'}
        />
        <main className="p-4 md:p-6 max-w-6xl mx-auto stack">
          {children}
          <p className="muted">
            Studentprototype - kun fiktive data. Ikke til klinisk bruk.
          </p>
        </main>
      </div>
    </div>
  )
}
