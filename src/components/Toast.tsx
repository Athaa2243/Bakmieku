import { CheckCircle2 } from 'lucide-react';

interface ToastProps {
  message: string | null;
}

export function Toast({ message }: ToastProps) {
  if (!message) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[60] max-w-[calc(100vw-2rem)] bg-inverse-surface text-inverse-on-surface px-5 py-3 rounded-full shadow-lg flex items-center gap-2.5 text-sm font-medium animate-modal-pop"
    >
      <CheckCircle2 className="w-4 h-4 text-inverse-primary shrink-0" />
      <span>{message}</span>
    </div>
  );
}
