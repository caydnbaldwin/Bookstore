import './App.css';
import { BrowserRouter as Router, Routes, Route } from "react-router-dom"
import BooksPage from './pages/BooksPage';
import { CartProvider } from './context/CartContext';
import AddToCart from './pages/AddToCart';
import CartPage from './pages/CartPage';
import AdminBooksPage from './pages/AdminBooksPage';

function App() {
  return (
    <>
      {/* Provide shared cart state across all routed pages. */}
      <CartProvider>
        <Router>
          <Routes>
            <Route path="/" element={<BooksPage />} />
            <Route path='/books' element={<BooksPage />} />
            <Route path='/adminbooks' element={<AdminBooksPage />} />
            <Route path='/addToCart/:bookTitle/:bookID/:bookPrice' element={<AddToCart />} />
            <Route path='/cart' element={<CartPage />} />
          </Routes>
        </Router>
      </CartProvider>
    </>
  );
}

export default App;
