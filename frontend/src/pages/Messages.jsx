import EntryForm from '../components/EntryForm'
import { uid, today, dateText } from '../data/mockData'

export default function Messages({ data, role, update }) {
  return (
    <section className="panel stack">
      <h2>Meldinger mellom lege og pasient</h2>
      {data.messages.map((message) => (
        <div key={message.id} className="bg-slate-50 p-3 rounded-lg">
          <strong>{message.author}</strong>
          <p className="muted">{dateText(message.date)}</p>
          <p className="whitespace-pre-wrap">{message.text}</p>
        </div>
      ))}
      <EntryForm
        fields={[['text', 'Ny melding', 'textarea']]}
        onSave={(formValues) =>
          update('messages', (previousMessages) => [
            ...previousMessages,
            {
              ...formValues,
              id: uid(),
              date: today(),
              author: role === 'doctor' ? 'Testlege' : 'Pasient'
            }
          ])
        }
        label="Send demomelding"
      />
    </section>
  )
}
