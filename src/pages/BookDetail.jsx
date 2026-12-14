import { Link, useParams } from "react-router-dom";
import { BOOKS } from "../data/books";

function BookDetail() {
  const { id } = useParams();
  const book = BOOKS.find((item) => item.id === id);

  return (
    <div>
      <h2>Book Details</h2>
      <p>Book ID: {id}</p>
      {book && (
        <div>
          <p>
            <strong>Title:</strong> {book.title}
          </p>
          <p>
            <strong>Author:</strong> {book.author}
          </p>
          <p>
            <strong>Genre:</strong> {book.genre}
          </p>
          <p>
            <strong>Availability:</strong> {book.availability}
          </p>
        </div>
      )}
      <Link to="/books">Back to Catalog</Link>
    </div>
  );
}

export default BookDetail;
