// AI-assistert frontend-prototype for APP2000, gruppe 9.
import { useState, useEffect } from 'react'
import { Routes, Route, Navigate, useNavigate } from 'react-router-dom'
import { initialData } from './data/mockData'
import MainLayout from './layouts/MainLayout'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import PatientJournal from './pages/PatientJournal'
import ProblemDetails from './pages/ProblemDetails'
import Appointments from './pages/Appointments'
import Medications from './pages/Medications'
import Messages from './pages/Messages'
const storageKey = 'app2000-demo-v1'
function loadSavedData() {
  try {
    return JSON.parse(localStorage.getItem(storageKey)) || initialData
  } catch {
    return initialData
  }
}

export default function App() {
  const [data, setData] = useState(loadSavedData)
  const [role, setRole] = useState(() => {
    const savedRole = sessionStorage.getItem('app2000-role')
    return ['doctor', 'patient'].includes(savedRole) ? savedRole : null
  })
  const navigate = useNavigate()
  useEffect(() => {
    localStorage.setItem(storageKey, JSON.stringify(data))
  }, [data])
  // Oppdater bare den valgte delen av testdataene.
  const update = (collectionName, updateCollection) => {
    setData((previousData) => ({
      ...previousData,
      [collectionName]: updateCollection(previousData[collectionName])
    }))
  }

  const login = (selectedRole) => {
    sessionStorage.setItem('app2000-role', selectedRole)
    setRole(selectedRole)
    navigate('/' + selectedRole)
  }
  const logout = () => {
    sessionStorage.removeItem('app2000-role')
    setRole(null)
    navigate('/')
  }
  const renderRolePage = (selectedRole, title, Component) =>
    role === selectedRole ? (
      <MainLayout
        title={title}
        role={selectedRole}
        logout={logout}
        patient={data.patient}
      >
        <Component
          data={data}
          role={selectedRole}
          update={update}
        />
      </MainLayout>
    ) : (
      <Navigate to={role ? '/' + role : '/'} replace />
    )
  return (
    <Routes>
      <Route path="/" element={<Login login={login} />} />
      {['doctor', 'patient'].flatMap((selectedRole) =>
        [
          ['', 'Oversikt', Dashboard],
          [
            '/journal',
            selectedRole === 'patient' ? 'Min journal' : 'Pasientjournal',
            PatientJournal
          ],
          ['/problem/:id', 'Diagnosedetaljer', ProblemDetails],
          ['/appointments', 'Timeavtaler', Appointments],
          ['/medications', 'Legemidler', Medications],
          ['/messages', 'Meldinger', Messages]
        ].map(([path, title, Component]) => (
          <Route
            key={selectedRole + path}
            path={'/' + selectedRole + path}
            element={renderRolePage(selectedRole, title, Component)}
          />
        ))
      )}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
