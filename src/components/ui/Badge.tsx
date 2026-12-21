import { cn } from '@/lib/utils';
import type { BookingStatus } from '@/types';

const statusMap: Record<BookingStatus, { label: string; classes: string }> = {
  pending: { label: 'Kutilayotgan', classes: 'bg-amber-50 text-amber-700 border-amber-200' },
  confirmed: { label: 'Tasdiqlangan', classes: 'bg-emerald-50 text-emerald-700 border-emerald-200' },
  cancelled: { label: 'Bekor qilingan', classes: 'bg-red-50 text-red-700 border-red-200' },
};

export function StatusBadge({ status, className }: { status: BookingStatus; className?: string }) {
  const item = statusMap[status];
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[10px] font-bold uppercase tracking-wider',
        item.classes,
        className,
      )}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-current" />
      {item.label}
    </span>
  );
}
