import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";

export type ToastVariant = "success" | "danger" | "info";

export type ToastMessage = {
  id: number;
  title: string;
  message: string;
  variant: ToastVariant;
  delay: number;
};

type ShowToastInput = {
  title: string;
  message: string;
  variant?: ToastVariant;
  delay?: number;
};

type ToastContextType = {
  toasts: ToastMessage[];
  showToast: (input: ShowToastInput) => void;
  dismissToast: (id: number) => void;
};

const ToastContext = createContext<ToastContextType | undefined>(undefined);

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  const nextToastId = useRef(1);

  // Remove a toast by ID when it expires or is manually dismissed.
  const dismissToast = useCallback((id: number) => {
    setToasts((prev) => prev.filter((toast) => toast.id !== id));
  }, []);

  // Enqueue a new toast with defaults for variant and delay.
  const showToast = useCallback(
    ({ title, message, variant = "success", delay = 3000 }: ShowToastInput) => {
      const id = nextToastId.current;
      nextToastId.current += 1;

      setToasts((prev) => [
        ...prev,
        {
          id,
          title,
          message,
          variant,
          delay,
        },
      ]);
    },
    []
  );

  // Memoize provider value to avoid unnecessary consumer re-renders.
  const value = useMemo(
    () => ({
      toasts,
      showToast,
      dismissToast,
    }),
    [toasts, showToast, dismissToast]
  );

  return <ToastContext.Provider value={value}>{children}</ToastContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useToast() {
  const context = useContext(ToastContext);

  if (!context) {
    throw new Error("useToast must be used within a ToastProvider");
  }

  return context;
}
