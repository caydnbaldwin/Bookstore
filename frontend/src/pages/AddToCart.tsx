import { useLocation, useNavigate, useParams } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useState } from "react";
import Header from "../components/Header";
import type { CartItem } from "../types/CartItem";
import { useToast } from "../context/ToastContext";

type AddToCartLocationState = {
  returnTo?: string;
};

function AddToCart() {
  const navigate = useNavigate();
  const location = useLocation();
  const { bookTitle, bookID, bookPrice } = useParams();
  const { addToCart } = useCart();
  const { showToast } = useToast();
  const [bookQuantity, setQuantity] = useState<number>(1);
  // Preserve the previous list route so users can continue browsing.
  const returnTo =
    (location.state as AddToCartLocationState | undefined)?.returnTo ||
    "/books";
  // Decode route params into a readable title for display and cart data.
  const parsedTitle = bookTitle ? decodeURIComponent(bookTitle) : "No book found";

  // Validate route inputs, add the item, and redirect to the cart page.
  const handleAddToCart = () => {
    if (!bookID || !bookPrice || bookQuantity < 1) {
      return;
    }

    const newItem: CartItem = {
      bookID: Number(bookID),
      bookTitle: parsedTitle,
      bookPrice: Number(bookPrice),
      bookQuantity,
      subtotal: Number(bookPrice) * bookQuantity,
    };

    addToCart(newItem);
    showToast({
      title: "Added to cart",
      message: `${bookQuantity} x ${parsedTitle} added to your cart.`,
      variant: "success",
    });
    navigate("/cart", { state: { returnTo } });
  };

  return (
    <div className="container py-4">
      <div className="row mb-4">
        <div className="col-12">
          <Header />
        </div>
      </div>

      <div className="row justify-content-center">
        <div className="col-12 col-md-10 col-lg-7">
          <div className="card shadow-sm">
            <div className="card-body text-start">
              <h2 className="h4 mb-3">Add {parsedTitle} to your cart</h2>
              <div className="row g-3 align-items-end">
                <div className="col-12 col-sm-6">
                  <label htmlFor="quantity" className="form-label">
                    Quantity
                  </label>
                  <input
                    id="quantity"
                    type="number"
                    min={1}
                    className="form-control"
                    value={bookQuantity}
                    onChange={(event) => setQuantity(Number(event.target.value))}
                  />
                </div>
                <div className="col-12 col-sm-6 d-grid">
                  <button
                    type="button"
                    className="btn btn-primary"
                    onClick={handleAddToCart}
                    disabled={!bookID || !bookPrice || bookQuantity < 1}
                  >
                    Add to cart
                  </button>
                </div>
                <div className="col-12">
                  <button
                    type="button"
                    className="btn btn-link px-0"
                    onClick={() => navigate(returnTo)}
                  >
                    Continue Shopping
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AddToCart;