import { Link } from "react-router-dom";

function BookCard({ title, author, genre, availability, url }) {
  return (
    <div className="book-card">
      <h3>{title}</h3>
      <p>
        <strong>Author:</strong> {author}
      </p>
      <p>
        <strong>Genre:</strong> {genre}
      </p>
      <p>
        <strong>Availability:</strong> {availability}
      </p>
      <Link to={url}>View book</Link>
    </div>
  );
}

export default BookCard;
