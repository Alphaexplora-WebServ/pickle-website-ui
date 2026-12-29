const KEY = 'admin-session';
let memory: string | null = null;

export const getToken = (): string | null => {
  try { return sessionStorage.getItem(KEY) ?? memory; } catch { return memory; }
};
export const setToken = (token: string | null) => {
  memory = token;
  try {
    if (token) sessionStorage.setItem(KEY, token);
    else sessionStorage.removeItem(KEY);
  } catch { /* storage blocked: memory still holds it */ }
};
