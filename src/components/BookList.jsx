function BookList({ books, onDelete }) {
  return (
    <div>
      <h2>Boekenlijst</h2>
      {books.length === 0 ? (
        <p>Geen boeken gevonden.</p>
      ) : (
        <ul>
          {books.map((book) => (
            <li key={book.id}>
              <strong>{book.title}</strong> - {book.author}{' '}
              <button onClick={() => onDelete(book.id)}>Verwijder</button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export default BookList
