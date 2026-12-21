import { Modal } from './Modal';
import { Button } from './Button';

interface Props {
  open: boolean;
  title: string;
  description: string;
  confirmLabel?: string;
  onConfirm: () => void;
  onCancel: () => void;
}

export function ConfirmDialog({ open, title, description, confirmLabel = 'O‘chirish', onConfirm, onCancel }: Props) {
  return (
    <Modal open={open} onClose={onCancel} className="max-w-md p-5 sm:p-8">
      <h3 className="font-serif text-xl leading-tight text-ink sm:text-2xl">{title}</h3>
      <p className="mt-2.5 text-[12px] leading-5 text-muted sm:mt-3 sm:text-sm sm:leading-6">{description}</p>
      <div className="mt-6 flex flex-col gap-2 sm:mt-8 sm:flex-row sm:justify-end sm:gap-3">
        <Button variant="ghost" className="w-full justify-center sm:w-auto" onClick={onCancel}>Bekor qilish</Button>
        <Button variant="danger" className="w-full justify-center sm:w-auto" onClick={onConfirm}>{confirmLabel}</Button>
      </div>
    </Modal>
  );
}
