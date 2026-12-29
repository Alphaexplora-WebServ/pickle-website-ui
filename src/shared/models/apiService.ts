import type { Api } from './types';
import { createHttpApi } from './httpApi';
import { mockApi } from './mock/mockApi';

const baseUrl = import.meta.env.VITE_API_URL as string | undefined;

export const isSampleData = !baseUrl;
export const apiService: Api = baseUrl ? createHttpApi(baseUrl) : mockApi;
