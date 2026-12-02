// Gjenbrukbart skjema. Feltene defineres av siden som bruker det.

export default function EntryForm({ fields, onSave, label = 'Lagre' }) {
  return (
    <form
      className="stack"
      onSubmit={(event) => {
        event.preventDefault()
        const form = event.currentTarget
        onSave(Object.fromEntries(new FormData(form)))
        form.reset()
      }}
    >
      {fields.map(([name, title, type, options]) => (
        <label key={name}>
          {title}
          {type === 'select' ? (
            <select name={name} required>
              {options.map(([optionValue, optionLabel]) => (
                <option key={optionValue} value={optionValue}>
                  {optionLabel}
                </option>
              ))}
            </select>
          ) : type === 'textarea' ? (
            <textarea name={name} required rows={3} />
          ) : (
            <input name={name} type={type || 'text'} required />
          )}
        </label>
      ))}
      <button className="btn" type="submit">
        {label}
      </button>
    </form>
  )
}
