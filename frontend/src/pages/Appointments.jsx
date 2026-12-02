import EntryForm from '../components/EntryForm'
import { uid, today, dateText } from '../data/mockData'
import { useState } from 'react'

export default function Appointments({ data, update, role }) {
  const [bookingError, setBookingError] = useState('')
  return (
    <>
      <section className="panel stack">
        <h2>
          {role === 'doctor' ? 'Kalender - timeoversikt' : 'Mine timeavtaler'}
        </h2>
        {[...data.appointments]
          .sort((firstAppointment, secondAppointment) => {
            const firstDateTime = firstAppointment.date + firstAppointment.time
            const secondDateTime = secondAppointment.date + secondAppointment.time
            return firstDateTime.localeCompare(secondDateTime)
          })
          .map((appointment) => (
            <div
              key={appointment.id}
              className="flex flex-wrap justify-between gap-3 border-b border-slate-200 pb-3"
            >
              <div>
                <strong>
                  {dateText(appointment.date)} kl. {appointment.time}
                </strong>
                <p>
                  {appointment.reason} · {appointment.status}
                </p>
              </div>
              {appointment.status === 'Bestilt' && (
                <button
                  className="secondary"
                  onClick={() =>
                    update('appointments', (previousAppointments) =>
                      previousAppointments.map((existingAppointment) =>
                        existingAppointment.id === appointment.id
                          ? { ...existingAppointment, status: 'Avbestilt' }
                          : existingAppointment
                      )
                    )
                  }
                >
                  Avbestill
                </button>
              )}
            </div>
          ))}
        {!data.appointments.length && (
          <p className="muted">Ingen timeavtaler.</p>
        )}
      </section>
      <section className="panel stack">
        <h2>Bestill time</h2>
        <EntryForm
          fields={[
            ['date', 'Dato', 'date'],
            ['time', 'Klokkeslett', 'time'],
            ['reason', 'Årsak']
          ]}
          onSave={(formValues) => {
            if (
              formValues.date < today() ||
              data.appointments.some(
                (appointment) =>
                  appointment.date === formValues.date &&
                  appointment.time === formValues.time &&
                  appointment.status === 'Bestilt'
              )
            ) {
              setBookingError('Velg en fremtidig, ledig dato og tid.')
              return
            }
            setBookingError('')
            update('appointments', (previousAppointments) => [
              ...previousAppointments,
              { ...formValues, id: uid(), status: 'Bestilt' }
            ])
          }}
          label="Bestill"
        />
        {bookingError && (
          <p role="alert" className="text-red-700">
            {bookingError}
          </p>
        )}
        <p className="muted">
          Simulert kalender, ingen ekstern timebestilling.
        </p>
      </section>
    </>
  )
}
