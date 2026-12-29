import { useAsync } from '../../../shared/hooks/useAsync';
import { apiService } from '../../../shared/models/apiService';

export const useCourtsViewModel = () => {
  const { data, isLoading, error, reload } = useAsync(
    () => Promise.all([apiService.getCourts(), apiService.getSettings()]), []);
  return { courts: data?.[0] ?? [], settings: data?.[1] ?? null, isLoading, error, reload };
};
