import { useState } from 'react';
import { errorMessage, useAsync } from '../../../shared/hooks/useAsync';
import { apiService } from '../../../shared/models/apiService';
import { compressImage } from '../../../shared/utils/image';

export const useAdminGalleryViewModel = () => {
  const list = useAsync(() => apiService.getGallery(), []);
  const [isSaving, setIsSaving] = useState(false);
  const [actionError, setActionError] = useState<string | null>(null);

  const run = async (action: () => Promise<void>) => {
    setIsSaving(true);
    setActionError(null);
    try {
      await action();
      list.reload();
      return true;
    } catch (e) {
      setActionError(errorMessage(e));
      return false;
    } finally {
      setIsSaving(false);
    }
  };

  return {
    photos: list.data ?? [],
    isLoading: list.isLoading,
    error: list.error,
    isSaving,
    actionError,
    add: (file: File, caption: string) => run(async () => apiService.addPhoto(await compressImage(file), caption)),
    remove: (id: string) => run(() => apiService.deletePhoto(id)),
  };
};
