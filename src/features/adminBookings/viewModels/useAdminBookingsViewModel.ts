import { useState } from 'react';
import { errorMessage, useAsync } from '../../../shared/hooks/useAsync';
import { apiService } from '../../../shared/models/apiService';
import type { Booking, BookingStatus } from '../../../shared/models/types';

export const useAdminBookingsViewModel = () => {
  const [status, setStatus] = useState<BookingStatus | 'all'>('all');
  const [page, setPage] = useState(1);
  const [actionError, setActionError] = useState<string | null>(null);
  const [proof, setProof] = useState<{ url: string; reference: string } | null>(null);
  const list = useAsync(() => apiService.getBookings(status, page), [status, page]);

  const run = async (action: () => Promise<void>) => {
    setActionError(null);
    try { await action(); } catch (e) { setActionError(errorMessage(e)); }
  };

  return {
    status, page, proof, actionError,
    rows: list.data?.rows ?? [],
    pages: list.data?.pages ?? 1,
    isLoading: list.isLoading,
    error: list.error,
    reload: list.reload,
    setPage,
    filter: (value: BookingStatus | 'all') => { setStatus(value); setPage(1); },
    change: (booking: Booking, to: 'confirmed' | 'cancelled') =>
      run(async () => { await apiService.setBookingStatus(booking.id, to); list.reload(); }),
    showProof: (booking: Booking) =>
      run(async () => setProof({ url: await apiService.getProofUrl(booking.id), reference: booking.reference })),
    closeProof: () => setProof(null),
  };
};
