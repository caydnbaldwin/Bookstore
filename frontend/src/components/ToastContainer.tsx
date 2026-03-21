import { useEffect } from "react";
import { useToast, type ToastMessage } from "../context/ToastContext";

function ToastItem({
  toast,
  onDismiss,
}: {
  toast: ToastMessage;
  onDismiss: (id: number) => void;
}) {
  // Auto-dismiss each toast after its configured delay.
  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      onDismiss(toast.id);
    }, toast.delay);

    return () => {
      window.clearTimeout(timeoutId);
    };
  }, [toast.id, toast.delay, onDismiss]);

  return (
    <div
      className={`toast show align-items-start text-bg-${toast.variant} border-0`}
      role="status"
      aria-live="polite"
      aria-atomic="true"
    >
      <div className="d-flex">
        <div className="toast-body">
          <div className="fw-semibold">{toast.title}</div>
          <div>{toast.message}</div>
        </div>
        <button
          type="button"
          className="btn-close btn-close-white me-2 m-auto"
          aria-label="Close"
          onClick={() => onDismiss(toast.id)}
        />
      </div>
    </div>
  );
}

function ToastContainer() {
  const { toasts, dismissToast } = useToast();

  return (
    // Keep toast notifications pinned above page content.
    <div className="toast-container position-fixed top-0 end-0 p-3" style={{ zIndex: 1080 }}>
      {toasts.map((toast) => (
        <ToastItem key={toast.id} toast={toast} onDismiss={dismissToast} />
      ))}
    </div>
  );
}

export default ToastContainer;
