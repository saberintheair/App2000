// AI-generert utgangspunkt. Fiktive data, ikke kliniske anbefalinger.
export const initialData = {
  patient: {
    id: 1,
    firstName: 'Kari',
    lastName: 'Hansen',
    birthDate: '1972-05-14',
    email: 'kari@example.com',
    allergies: ['Penicillin']
  },
  problems: [
    {
      id: 1,
      title: 'Diabetes type 2',
      diagnosisCode: 'E11',
      status: 'active',
      startDate: '2024-03-12',
      endDate: null
    },
    {
      id: 2,
      title: 'Hypertensjon',
      diagnosisCode: 'I10',
      status: 'active',
      startDate: '2023-09-08',
      endDate: null
    },
    {
      id: 3,
      title: 'Akutt bronkitt',
      diagnosisCode: 'J20',
      status: 'inactive',
      startDate: '2025-01-10',
      endDate: '2025-01-24'
    }
  ],
  notes: [
    {
      id: 1,
      problemId: 1,
      date: '2026-10-12',
      author: 'Testlege',
      text: 'Pasienten møtte til planlagt kontroll.'
    },
    {
      id: 2,
      problemId: 2,
      date: '2026-10-20',
      author: 'Testlege',
      text: 'Gjennomført blodtrykkskontroll.'
    }
  ],
  medications: [
    {
      id: 1,
      problemId: 1,
      name: 'Metformin',
      dosage: '500 mg',
      administration: 'Tablett',
      startDate: '2024-03-12',
      endDate: null
    },
    {
      id: 2,
      problemId: 2,
      name: 'Amlodipin',
      dosage: '5 mg',
      administration: 'Tablett',
      startDate: '2023-09-08',
      endDate: null
    }
  ],
  documents: [
    {
      id: 1,
      problemId: 1,
      title: 'Epikrise fra kontroll',
      date: '2026-10-12',
      summary: 'Oppsummering av gjennomført diabeteskontroll.'
    }
  ],
  prescriptions: [],
  appointments: [],
  messages: []
}
export const today = () => new Date().toISOString().slice(0, 10)
export const uid = () => crypto.randomUUID()
export const dateText = (value) =>
  value ? new Date(value + 'T00:00:00').toLocaleDateString('nb-NO') : '-'
