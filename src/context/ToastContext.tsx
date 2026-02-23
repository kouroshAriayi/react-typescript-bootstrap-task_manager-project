import { createContext, useContext, useState } from "react";

type ToastType = 'success' | 'error' | 'info'

interface Toast {
    id: string;
    message: string;
    type: ToastType
}

const toastStyles: Record<ToastType, string> = {
    success: "text-bg-success",
    error: "text-bg-danger",
    info: "text-bg-info",
};

interface ToastContextType {
    showToast: (message: string, type?: ToastType) => void;
}

const ToastContext = createContext<ToastContextType | undefined>(undefined)

export const ToastProvider = ({ children }: { children: React.ReactNode }) => {
    const [toasts, setToasts] = useState<Toast[]>([])

    const showToast = (message: string, type: ToastType = 'info') => {
        const id = crypto.randomUUID();
        setToasts(prev => [...prev, { id, message, type }]);

        setTimeout(() => {
            setToasts(prev => prev.filter(t => t.id !== id))
        }, 2000);
    }

    return (
        <ToastContext.Provider value={{ showToast }}>
            {children}

            {/* Toast Container */}
            <div className='toast-container position-fixed bottom-0 end-0 p-3'>
                {toasts.map((toast) => (
                    <div
                        key={toast.id}
                        className={`toast show ${toastStyles[toast.type]}`}
                    >
                        <div className="toast-body">{toast.message}</div>
                    </div>
                ))}
            </div>
        </ToastContext.Provider>
    )
}


export const useToast = () => {
    const context = useContext(ToastContext);
    if (!context) {
        throw new Error("useToast must be used within ToastProvider");
    }
    return context;
};