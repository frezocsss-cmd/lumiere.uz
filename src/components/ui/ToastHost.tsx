import { createPortal } from 'react-dom';
import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { cn } from '@/lib/utils';

const icons = {
  success: CheckCircle2,
  error: AlertCircle,
  info: Info,
};

const styles = {
  success: 'text-emerald-600 bg-emerald-50',
  error: 'text-red-600 bg-red-50',
  info: 'text-gold-dark bg-gold/10',
};

export function ToastHost() {
  const { toasts, dismissToast } = useApp();

  return createPortal(
    <div className="pointer-events-none fixed right-4 top-4 z-[200] flex w-[calc(100%-2rem)] max-w-sm flex-col gap-2 sm:right-6 sm:top-6">
      {toasts.map((toast) => {
        const Icon = icons[toast.type];
        return (
          <div
            key={toast.id}
            className="pointer-events-auto flex animate-slideIn items-start gap-3 rounded-2xl border border-ink/5 bg-white p-4 shadow-lux"
          >
            <span className={cn('flex h-9 w-9 shrink-0 items-center justify-center rounded-full', styles[toast.type])}>
              <Icon size={18} />
            </span>
            <p className="flex-1 pt-1 text-[13px] leading-relaxed text-charcoal">{toast.message}</p>
            <button
              onClick={() => dismissToast(toast.id)}
              className="rounded-full p-1 text-muted transition hover:bg-ink/5 hover:text-ink"
              aria-label="Bildirishni yopish"
            >
              <X size={15} />
            </button>
          </div>
        );
      })}
    </div>,
    document.body,
  );
}
