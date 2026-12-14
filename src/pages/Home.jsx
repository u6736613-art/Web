import { Link } from "react-router-dom";

function Home() {
  return (
    <div>
      <h1>Welcome to the Book Library</h1>
      <p>Browse our collection of books.</p>
      <Link to="/books">Go to Catalog</Link>
    </div>
  );
}

export default Home;
