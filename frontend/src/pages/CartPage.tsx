import { useLocation, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import type { CartItem } from "../types/CartItem";
import { useToast } from "../context/ToastContext";

type CartLocationState = {
  returnTo?: string;
};

function CartPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { cart, removeFromCart } = useCart();
  const { showToast } = useToast();
  const totalAmount = cart.reduce((sum, item) => sum + item.subtotal, 0);
  // Restore users to the previous browsing route when continuing shopping.
  const returnTo =
    (location.state as CartLocationState | undefined)?.returnTo || "/books";

  // Remove an item and surface confirmation feedback.
  const handleRemoveItem = (item: CartItem) => {
    removeFromCart(item.bookID);
    showToast({
      title: "Item removed",
      message: `${item.bookTitle} was removed from your cart.`,
      variant: "danger",
    });
  };

  return (
    <div className="container py-4">
      <div className="row mb-4">
        <div className="col-12 text-start">
          <h2 className="mb-0">Your cart</h2>
        </div>
      </div>

      <div className="row g-4 align-items-start">
        <div className="col-12 col-lg-8">
          <div className="card shadow-sm">
            <div className="card-body text-start">
              {cart.length === 0 ? (
                <p className="mb-0">Your cart is empty.</p>
              ) : (
                <ul className="list-group list-group-flush">
                  {cart.map((item: CartItem) => (
                    <li
                      key={item.bookID}
                      className="list-group-item d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-2 px-0"
                    >
                      <div>
                        <div className="fw-semibold">{item.bookTitle}</div>
                        <small className="text-body-secondary">
                          {item.bookQuantity} x ${item.bookPrice.toFixed(2)}
                        </small>
                      </div>
                      <div className="d-flex align-items-center gap-3">
                        <span className="fw-semibold">${item.subtotal.toFixed(2)}</span>
                        <button
                          type="button"
                          className="btn btn-sm btn-outline-danger"
                          onClick={() => handleRemoveItem(item)}
                        >
                          Remove
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>

        <div className="col-12 col-lg-4">
          <div className="card shadow-sm">
            <div className="card-body text-start">
              <h3 className="h5">Order summary</h3>
              <p className="d-flex justify-content-between mb-4">
                <span>Total</span>
                <strong>${totalAmount.toFixed(2)}</strong>
              </p>
              <div className="d-grid gap-2">
                <button type="button" className="btn btn-primary" disabled={cart.length === 0}>
                  Checkout
                </button>
                <button
                  type="button"
                  className="btn btn-outline-secondary"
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
  );
}

export default CartPage;