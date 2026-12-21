import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import {
  adminCredentials,
  initialBlockedSlots,
  initialBookings,
  services,
  workingDays as initialWorkingDays,
  business,
  specialist,
  gallery,
  testimonials,
} from '@/data/mockData';
import { minutesToTime, timeToMinutes } from '@/lib/booking';
import { makeBookingId } from '@/lib/utils';
import type {
  BlockedSlot,
  Booking,
  BookingStatus,
  BusinessSettings,
  GalleryItem,
  Service,
  Specialist,
  Testimonial,
  ToastMessage,
  WorkingDay,
} from '@/types';

interface NewBookingInput {
  customerName: string;
  customerPhone: string;
  service: Service;
  bookingDate: string;
  startTime: string;
  endTime?: string;
  notes?: string;
}

interface AppContextValue {
  services: Service[];
  bookings: Booking[];
  workingDays: WorkingDay[];
  blockedSlots: BlockedSlot[];
  business: BusinessSettings;
  specialist: Specialist;
  gallery: GalleryItem[];
  testimonials: Testimonial[];
  isAdmin: boolean;
  toasts: ToastMessage[];
  login: (email: string, password: string) => boolean;
  logout: () => void;
  addBooking: (input: NewBookingInput) => Booking;
  updateBookingStatus: (id: string, status: BookingStatus) => void;
  deleteBooking: (id: string) => void;
  updateWorkingDay: (weekday: number, changes: Partial<WorkingDay>) => void;
  addBlockedSlot: (slot: Omit<BlockedSlot, 'id'>) => void;
  deleteBlockedSlot: (id: string) => void;
  resetDemo: () => void;
  showToast: (message: string, type?: ToastMessage['type']) => void;
  dismissToast: (id: number) => void;
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [bookings, setBookings] = useState<Booking[]>(() => [...initialBookings]);
  const [workingDays, setWorkingDays] = useState<WorkingDay[]>(() =>
    initialWorkingDays.map((d) => ({ ...d })),
  );
  const [blockedSlots, setBlockedSlots] = useState<BlockedSlot[]>(() => [...initialBlockedSlots]);
  const [isAdmin, setIsAdmin] = useState(false);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  const toastId = useRef(0);

  const dismissToast = useCallback((id: number) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const showToast = useCallback(
    (message: string, type: ToastMessage['type'] = 'success') => {
      toastId.current += 1;
      const id = toastId.current;
      setToasts((prev) => [...prev, { id, message, type }]);
      window.setTimeout(() => dismissToast(id), 3800);
    },
    [dismissToast],
  );

  const login = useCallback(
    (email: string, password: string) => {
      const ok =
        email.trim().toLowerCase() === adminCredentials.email &&
        password === adminCredentials.password;
      if (ok) setIsAdmin(true);
      return ok;
    },
    [],
  );

  const logout = useCallback(() => setIsAdmin(false), []);

  const addBooking = useCallback((input: NewBookingInput) => {
    const booking: Booking = {
      id: makeBookingId(),
      customerName: input.customerName.trim(),
      customerPhone: input.customerPhone.trim(),
      serviceId: input.service.id,
      bookingDate: input.bookingDate,
      startTime: input.startTime,
      endTime:
        input.endTime ||
        minutesToTime(timeToMinutes(input.startTime) + input.service.durationMinutes),
      status: 'pending',
      createdAt: new Date().toISOString(),
      notes: input.notes,
    };
    setBookings((prev) => [...prev, booking]);
    return booking;
  }, []);

  const updateBookingStatus = useCallback((id: string, status: BookingStatus) => {
    setBookings((prev) => prev.map((b) => (b.id === id ? { ...b, status } : b)));
  }, []);

  const deleteBooking = useCallback((id: string) => {
    setBookings((prev) => prev.filter((b) => b.id !== id));
  }, []);

  const updateWorkingDay = useCallback((weekday: number, changes: Partial<WorkingDay>) => {
    setWorkingDays((prev) =>
      prev.map((d) => (d.weekday === weekday ? { ...d, ...changes } : d)),
    );
  }, []);

  const addBlockedSlot = useCallback((slot: Omit<BlockedSlot, 'id'>) => {
    setBlockedSlots((prev) => [...prev, { ...slot, id: `bs-${Date.now()}` }]);
  }, []);

  const deleteBlockedSlot = useCallback((id: string) => {
    setBlockedSlots((prev) => prev.filter((s) => s.id !== id));
  }, []);

  const resetDemo = useCallback(() => {
    setBookings([...initialBookings]);
    setWorkingDays(initialWorkingDays.map((d) => ({ ...d })));
    setBlockedSlots([...initialBlockedSlots]);
    setIsAdmin(false);
  }, []);

  const value = useMemo<AppContextValue>(
    () => ({
      services,
      bookings,
      workingDays,
      blockedSlots,
      business,
      specialist,
      gallery,
      testimonials,
      isAdmin,
      toasts,
      login,
      logout,
      addBooking,
      updateBookingStatus,
      deleteBooking,
      updateWorkingDay,
      addBlockedSlot,
      deleteBlockedSlot,
      resetDemo,
      showToast,
      dismissToast,
    }),
    [
      bookings,
      workingDays,
      blockedSlots,
      isAdmin,
      toasts,
      login,
      logout,
      addBooking,
      updateBookingStatus,
      deleteBooking,
      updateWorkingDay,
      addBlockedSlot,
      deleteBlockedSlot,
      resetDemo,
      showToast,
      dismissToast,
    ],
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}
