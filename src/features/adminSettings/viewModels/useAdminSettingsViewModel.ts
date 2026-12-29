import { useEffect, useState } from 'react';
import { errorMessage, useAsync } from '../../../shared/hooks/useAsync';
import { apiService } from '../../../shared/models/apiService';
import type { Settings } from '../../../shared/models/types';

export const useAdminSettingsViewModel = () => {
  const loaded = useAsync(() => apiService.getSettings(), []);
  const [draft, setDraft] = useState<Settings | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const [actionError, setActionError] = useState<string | null>(null);
  useEffect(() => { if (loaded.data) setDraft(loaded.data); }, [loaded.data]);

  return {
    draft,
    error: loaded.error,
    message,
    actionError,
    update: (patch: Partial<Settings>) => { setMessage(null); setDraft((d) => (d ? { ...d, ...patch } : d)); },
    save: async () => {
      if (!draft) return;
      setActionError(null);
      if (draft.openHour >= draft.closeHour) return setActionError('Closing time must be after opening time.');
      try {
        setDraft(await apiService.saveSettings(draft));
        setMessage('Settings saved.');
      } catch (e) {
        setActionError(errorMessage(e));
      }
    },
  };
};
