import type { Api, Booking, BookingReceipt, Court, GalleryPhoto, Settings } from './types';
import { getToken, setToken } from './session';

export const createHttpApi = (baseUrl: string): Api => {
  const request = async <T>(path: string, init: RequestInit & { json?: unknown } = {}): Promise<{ data: T; meta: any }> => {
    const headers: Record<string, string> = {};
    const token = getToken();
    if (token) headers.Authorization = `Bearer ${token}`;
    if (init.json !== undefined) headers['Content-Type'] = 'application/json';
    let response: Response;
    try {
      response = await fetch(baseUrl + path, { ...init, headers, body: init.json !== undefined ? JSON.stringify(init.json) : init.body });
    } catch {
      throw new Error('Could not reach the server. Check your connection and try again.');
    }
    const body = await response.json().catch(() => null);
    if (!response.ok) {
      if (response.status === 401 && path.startsWith('/admin')) {
        setToken(null);
        window.location.assign('/admin/login');
      }
      throw new Error(body?.error?.message ?? 'Too many requests or a server problem. Try again in a few minutes.');
    }
    return body;
  };
  // Page sections each use their ViewModel, so identical requests made together share one call.
  const pending = new Map<string, Promise<unknown>>();
  const get = <T>(path: string): Promise<T> => {
    let call = pending.get(path) as Promise<T> | undefined;
    if (!call) {
      call = request<T>(path).then((r) => r.data).finally(() => pending.delete(path));
      pending.set(path, call);
    }
    return call;
  };
  const upload = (fields: Record<string, string>, fileField: string, file: Blob) => {
    const form = new FormData();
    Object.entries(fields).forEach(([key, value]) => form.append(key, value));
    form.append(fileField, file, 'photo.webp');
    return form;
  };

  return {
    getSettings: () => get<Settings>('/settings'),
    saveSettings: async (value) => (await request<Settings>('/admin/settings', { method: 'PUT', json: value })).data,
    getCourts: () => get<Court[]>('/courts'),
    getAllCourts: () => get<Court[]>('/admin/courts'),
    saveCourt: async (input, id) =>
      (await request<Court>(id ? `/admin/courts/${id}` : '/admin/courts', { method: id ? 'PUT' : 'POST', json: input })).data,
    setCourtPhoto: async (id, photo) =>
      (await request<Court>(`/admin/courts/${id}/photo`, { method: 'POST', body: upload({}, 'photo', photo) })).data,
    getTakenHours: async (courtId, date) => (await get<{ takenHours: number[] }>(`/courts/${courtId}/availability?date=${date}`)).takenHours,
    createBooking: async (input, proof) => {
      const fields = Object.fromEntries(Object.entries(input).map(([k, v]) => [k, String(v)]));
      return (await request<BookingReceipt>('/bookings', { method: 'POST', body: upload(fields, 'proof', proof) })).data;
    },
    getBookings: async (status, page) => {
      const { data, meta } = await request<Booking[]>(`/admin/bookings?status=${status}&page=${page}`);
      return { rows: data, total: meta.total, pages: meta.pages };
    },
    setBookingStatus: async (id, status) => { await request(`/admin/bookings/${id}`, { method: 'PATCH', json: { status } }); },
    getProofUrl: async (id) => (await get<{ url: string }>(`/admin/bookings/${id}/proof`)).url,
    blockTime: async (range, note) => { await request('/admin/blocks', { method: 'POST', json: { ...range, note } }); },
    getGallery: () => get<GalleryPhoto[]>('/gallery'),
    addPhoto: async (photo, caption) => { await request('/admin/gallery', { method: 'POST', body: upload({ caption }, 'photo', photo) }); },
    deletePhoto: async (id) => { await request(`/admin/gallery/${id}`, { method: 'DELETE' }); },
    login: async (email, password) => (await request<{ token: string; email: string }>('/auth/login', { method: 'POST', json: { email, password } })).data,
  };
};
