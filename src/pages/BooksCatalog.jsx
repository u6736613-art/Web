import { Link, useSearchParams } from "react-router-dom";
import BookCard from "../components/BookCard";
import { BOOKS } from "../data/books";

function BooksCatalog() {
  const [searchParams] = useSearchParams();
  const genre = searchParams.get("genre");

  return (
    <div>
      <h1>Book Catalog</h1>

      <nav className="genre-nav">
        <Link to="/books">All</Link>
        <Link to="/books?genre=fiction">Fiction</Link>
        <Link to="/books?genre=science">Science</Link>
      </nav>

      {genre && (
        <p>
          <strong>Selected genre:</strong> {genre}
        </p>
      )}

      <div className="book-grid">
        {BOOKS.map((book) => (
          <BookCard
            key={book.id}
            title={book.title}
            author={book.author}
            genre={book.genre}
            availability={book.availability}
            url={`/books/${book.id}`}
          />
        ))}
      </div>
    </div>
  );
}

export default BooksCatalog;
