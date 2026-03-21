import { useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useToast } from "../context/ToastContext";
import type { CartItem } from "../types/CartItem";

type MiniCartDrawerProps = {
  isOpen: boolean;
  onClose: () => void;
};

function MiniCartDrawer({ isOpen, onClose }: MiniCartDrawerProps) {
  const navigate = useNavigate();
  const location = useLocation();
  const { cart, removeFromCart } = useCart();
  const { showToast } = useToast();
  const totalAmount = cart.reduce((sum, item) => sum + item.subtotal, 0);

  // Close on Escape and lock page scrolling while the drawer is open.
  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    document.body.classList.add("overflow-hidden");
    window.addEventListener("keydown", handleEscape);

    return () => {
      document.body.classList.remove("overflow-hidden");
      window.removeEventListener("keydown", handleEscape);
    };
  }, [isOpen, onClose]);

  // Remove an item and show immediate feedback in a toast.
  const handleRemoveItem = (item: CartItem) => {
    removeFromCart(item.bookID);
    showToast({
      title: "Item removed",
      message: `${item.bookTitle} was removed from your cart.`,
      variant: "danger",
    });
  };

  const returnTo = `${location.pathname}${location.search}`;

  return (
    <>
      <div
        className={`offcanvas offcanvas-end${isOpen ? " show" : ""}`}
        style={{ visibility: isOpen ? "visible" : "hidden" }}
        tabIndex={-1}
        aria-labelledby="mini-cart-title"
        aria-modal={isOpen}
        role="dialog"
      >
        <div className="offcanvas-header">
          <h2 id="mini-cart-title" className="offcanvas-title h5 mb-0">
            Mini Cart
          </h2>
          <button
            type="button"
            className="btn-close"
            aria-label="Close"
            onClick={onClose}
          />
        </div>
        <div className="offcanvas-body d-flex flex-column gap-3">
          {cart.length === 0 ? (
            <p className="text-body-secondary mb-0">Your cart is empty.</p>
          ) : (
            <ul className="list-group list-group-flush">
              {cart.map((item) => (
                <li
                  key={item.bookID}
                  className="list-group-item px-0 d-flex justify-content-between align-items-start gap-2"
                >
                  <div>
                    <div className="fw-semibold">{item.bookTitle}</div>
                    <small className="text-body-secondary">
                      {item.bookQuantity} x ${item.bookPrice.toFixed(2)}
                    </small>
                  </div>
                  <div className="text-end">
                    <div className="fw-semibold">${item.subtotal.toFixed(2)}</div>
                    <button
                      type="button"
                      className="btn btn-sm btn-outline-danger mt-1"
                      onClick={() => handleRemoveItem(item)}
                    >
                      Remove
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}

          {/* Render total and cart actions at the bottom of the drawer. */}
          <div className="mt-auto border-top pt-3">
            <p className="d-flex justify-content-between mb-3">
              <span>Total</span>
              <strong>${totalAmount.toFixed(2)}</strong>
            </p>
            <div className="d-grid gap-2">
              <button type="button" className="btn btn-outline-secondary" onClick={onClose}>
                Continue Shopping
              </button>
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => {
                  onClose();
                  navigate("/cart", { state: { returnTo } });
                }}
              >
                Go to Cart Page
              </button>
            </div>
          </div>
        </div>
      </div>

      {isOpen ? <div className="offcanvas-backdrop fade show" onClick={onClose} /> : null}
    </>
  );
}

export default MiniCartDrawer;
