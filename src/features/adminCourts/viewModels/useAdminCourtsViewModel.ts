import { useState } from 'react';
import { errorMessage, useAsync } from '../../../shared/hooks/useAsync';
import { apiService } from '../../../shared/models/apiService';
import type { Court, CourtInput, SlotRange } from '../../../shared/models/types';
import { compressImage } from '../../../shared/utils/image';

export const emptyCourt: CourtInput = { name: '', description: '', surface: '', indoor: false, rateDay: 200, rateEvening: 300, active: true };

type CourtDialog = { kind: 'add' } | { kind: 'edit' | 'block'; courtId: string };

export const useAdminCourtsViewModel = () => {
  const list = useAsync(() => apiService.getAllCourts(), []);
  const [dialog, setDialog] = useState<CourtDialog | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const [actionError, setActionError] = useState<string | null>(null);

  const run = async (success: string, action: () => Promise<unknown>) => {
    setMessage(null);
    setActionError(null);
    try {
      await action();
      setMessage(success);
      list.reload();
      return true;
    } catch (e) {
      setActionError(errorMessage(e));
      return false;
    }
  };

  const runAndClose = async (success: string, action: () => Promise<unknown>) => {
    const done = await run(success, action);
    if (done) setDialog(null);
    return done;
  };

  return {
    dialog,
    dialogCourt: dialog && dialog.kind !== 'add' ? list.data?.find((c) => c.id === dialog.courtId) : undefined,
    open: (next: CourtDialog) => { setMessage(null); setActionError(null); setDialog(next); },
    close: () => { setActionError(null); setDialog(null); },
    courts: list.data ?? [],
    isLoading: list.isLoading && !list.data,
    error: list.error,
    message,
    actionError,
    save: (input: CourtInput, court?: Court) => runAndClose(court ? `${input.name} saved.` : `${input.name} added.`, () => apiService.saveCourt(input, court?.id)),
    setPhoto: (court: Court, file: File) => run('Photo saved.', async () => apiService.setCourtPhoto(court.id, await compressImage(file))),
    block: (range: SlotRange, note: string) => {
      if (range.startHour >= range.endHour) {
        setMessage(null);
        setActionError('The end time must be after the start time.');
        return Promise.resolve(false);
      }
      return runAndClose('Time blocked. Unblock it from Bookings.', () => apiService.blockTime(range, note));
    },
  };
};
