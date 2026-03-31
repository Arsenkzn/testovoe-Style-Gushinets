import type { AppToast } from '../../shared/types';
import { AlertIcon, CheckIcon, CloseIcon } from './Icons';

type ToastItem = AppToast & {
  onAction?: () => void;
};

type ToastViewportProps = {
  toasts: ToastItem[];
  onDismiss: (id: string) => void;
};

export function ToastViewport({ toasts, onDismiss }: ToastViewportProps) {
  if (toasts.length === 0) {
    return null;
  }

  return (
    <div className="toast-viewport" aria-live="polite">
      {toasts.map((toast) => {
        const isSuccess = toast.tone === 'success';

        return (
          <div key={toast.id} className={`toast toast--${toast.tone}`}>
            <div className="toast__icon">
              {isSuccess ? <CheckIcon /> : <AlertIcon />}
            </div>
            <div className="toast__content">
              <div className="toast__title">{toast.title}</div>
              <div className="toast__description">{toast.description}</div>
            </div>
            {toast.onAction ? (
              <button type="button" className="toast__action" onClick={toast.onAction}>
                {toast.actionLabel ?? 'Retry'}
              </button>
            ) : null}
            <button type="button" className="toast__dismiss" onClick={() => onDismiss(toast.id)} aria-label="Dismiss notification">
              <CloseIcon />
            </button>
          </div>
        );
      })}
    </div>
  );
}
