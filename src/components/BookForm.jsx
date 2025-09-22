import { useState } from 'react'

function BookForm({ onAdd }) {
  const [title, setTitle] = useState('')
  const [author, setAuthor] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!title || !author) {
      alert('Vul alle velden in!')
      return
    }
    onAdd({ title, author })
    setTitle('')
    setAuthor('')
  }

  return (
    <div>
      <h2>Nieuw boek toevoegen</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Titel"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />
        <input
          type="text"
          placeholder="Auteur"
          value={author}
          onChange={(e) => setAuthor(e.target.value)}
          required
        />
        <button type="submit">Toevoegen</button>
      </form>
    </div>
  )
}

export default BookForm
