import React, { createContext, useReducer, useEffect } from 'react';
import reducer, { initialState } from './reducer';
import { useLocalStorage } from './useLocalStorage';

export const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [stored, setStored] = useLocalStorage('appState', initialState);
  const [state, dispatch] = useReducer(reducer, stored);

  // keep localStorage in sync when state changes
  useEffect(() => {
    setStored(state);
  }, [state, setStored]);

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  );
};
