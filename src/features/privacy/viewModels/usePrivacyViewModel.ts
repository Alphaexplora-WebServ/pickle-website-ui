import { useAsync } from '../../../shared/hooks/useAsync';
import { apiService } from '../../../shared/models/apiService';

export const usePrivacyViewModel = () => {
  const { data } = useAsync(() => apiService.getSettings(), []);
  return { settings: data };
};
