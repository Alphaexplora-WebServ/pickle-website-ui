import { useAsync } from './useAsync';
import { apiService } from '../models/apiService';

/** Used by the shared navbar and footer. */
export const useSettings = () => useAsync(() => apiService.getSettings(), []);
