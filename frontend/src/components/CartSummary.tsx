import { useLocation, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";

type CartSummaryProps = {
  onOpenMiniCart?: () => void;
};

function CartSummary({ onOpenMiniCart }: CartSummaryProps) {
  const navigate = useNavigate();
  const location = useLocation();
  const { cart } = useCart();
  const totalAmount = cart.reduce((sum, item) => sum + item.subtotal, 0);

  const handleCartClick = () => {
    if (onOpenMiniCart) {
      onOpenMiniCart();
      return;
    }

    navigate('/cart', {
      state: { returnTo: `${location.pathname}${location.search}` },
    });
  };

  return (
    <div className="d-flex justify-content-end mb-3">
      <button
        type="button"
        className="btn btn-outline-secondary d-inline-flex align-items-center gap-2"
        onClick={handleCartClick}
      >
        <span aria-hidden="true">🛒</span>
        <span>Cart</span>
        <span className="badge text-bg-dark">${totalAmount.toFixed(2)}</span>
      </button>
    </div>
  );
}

export default CartSummary;