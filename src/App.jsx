import { useState, useEffect } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar.jsx'
import SearchBar from './components/SearchBar.jsx'
import BookList from './components/BookList.jsx'
import BookForm from './components/BookForm.jsx'
import About from './components/About.jsx'

function App() {
  const [books, setBooks] = useState(() => {
    const savedBooks = localStorage.getItem('books')
    return savedBooks
      ? JSON.parse(savedBooks)
      : [
          { id: 1, title: 'De ontdekking van de hemel', author: 'Harry Mulisch' },
          { id: 2, title: 'Het gouden ei', author: 'Tim Krabbé' },
          { id: 3, title: 'Joe Speedboot', author: 'Tommy Wieringa' }
        ]
  })

  const [search, setSearch] = useState('')

  useEffect(() => {
    localStorage.setItem('books', JSON.stringify(books))
  }, [books])

  const addBook = (book) => {
    setBooks([...books, { ...book, id: Date.now() }])
  }

  const deleteBook = (id) => {
    setBooks(books.filter((book) => book.id !== id))
  }

  const filteredBooks = books.filter((book) =>
    book.title.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <Router>
      <Navbar />
      <Routes>
        <Route
          path="/"
          element={
            <div className="container">
              <h1 id="home">📚 Boekenbibliotheek</h1>
              <SearchBar search={search} setSearch={setSearch} />
              <BookList books={filteredBooks} onDelete={deleteBook} />
              <div id="add">
                <BookForm onAdd={addBook} />
              </div>
            </div>
          }
        />
        <Route path="/about" element={<About />} />
      </Routes>
    </Router>
  )
}

export default App
