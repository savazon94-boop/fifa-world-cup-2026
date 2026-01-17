const AUTH_KEY = 'fifa_admin_auth';
const ADMIN_PASSWORD = 'FifaIsMoney058';

export const authenticate = (password: string): boolean => {
  if (password === ADMIN_PASSWORD) {
    if (typeof window !== 'undefined') {
      // Store auth token (valid for 24 hours)
      const expiry = Date.now() + (24 * 60 * 60 * 1000);
      sessionStorage.setItem(AUTH_KEY, JSON.stringify({ authenticated: true, expiry }));
      return true;
    }
  }
  return false;
};

export const isAuthenticated = (): boolean => {
  if (typeof window === 'undefined') return false;
  
  const authData = sessionStorage.getItem(AUTH_KEY);
  if (!authData) return false;
  
  try {
    const { authenticated, expiry } = JSON.parse(authData);
    if (!authenticated) return false;
    
    // Check if session has expired
    if (Date.now() > expiry) {
      sessionStorage.removeItem(AUTH_KEY);
      return false;
    }
    
    return true;
  } catch {
    return false;
  }
};

export const logout = (): void => {
  if (typeof window !== 'undefined') {
    sessionStorage.removeItem(AUTH_KEY);
  }
};
