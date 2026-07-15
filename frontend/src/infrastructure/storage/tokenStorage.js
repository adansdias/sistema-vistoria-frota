const TOKEN_KEY = 'vistoria_frota_token';

export const tokenStorage = {
  get() {
    if (typeof window === 'undefined') {
      return null;
    }

    return window.localStorage.getItem(TOKEN_KEY);
  },

  set(token) {
    window.localStorage.setItem(TOKEN_KEY, token);
  },

  remove() {
    window.localStorage.removeItem(TOKEN_KEY);
  },
};
