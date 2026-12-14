import { HashRouter, Link, Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import BooksCatalog from "./pages/BooksCatalog";
import BookDetail from "./pages/BookDetail";
import "./App.css";

function App() {
  return (
    <HashRouter>
      <header className="top-nav">
        <Link to="/">Home</Link>
        <Link to="/books">Books</Link>
      </header>

      <main className="container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/books">
            <Route index element={<BooksCatalog />} />
            <Route path=":id" element={<BookDetail />} />
          </Route>
        </Routes>
      </main>
    </HashRouter>
  );
}

export default App;
