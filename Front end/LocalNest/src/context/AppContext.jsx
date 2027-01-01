import { createContext, useContext, useState } from 'react';
import { DEFAULT_TOWN } from '../data/constants';
import * as authService from '../services/authService';
import { readStorage, writeStorage } from '../services/storage';

const AppContext = createContext(null);
const TOWN_KEY = 'localnest_town_v1';

export function AppProvider({ children }) {
  const [user, setUser] = useState(() => authService.getCurrentUser());
  const [town, setTownState] = useState(() => readStorage(TOWN_KEY, DEFAULT_TOWN));

  const setTown = (nextTown) => {
    setTownState(nextTown);
    writeStorage(TOWN_KEY, nextTown);
  };

  const login = async (credentials) => {
    const signedIn = await authService.login(credentials);
    setUser(signedIn);
    if (signedIn.town) setTown(signedIn.town);
    return signedIn;
  };

  const register = async (payload) => {
    const created = await authService.register(payload);
    setUser(created);
    if (created.town) setTown(created.town);
    return created;
  };

  const logout = () => {
    authService.logout();
    setUser(null);
  };

  const switchDemoRole = (role) => {
    const switched = authService.switchDemoRole(role);
    setUser(switched);
    if (switched.town) setTown(switched.town);
    return switched;
  };

  return (
    <AppContext.Provider
      value={{
        user,
        town,
        setTown,
        login,
        register,
        logout,
        switchDemoRole,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
