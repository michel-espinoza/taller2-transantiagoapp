import React, { type ReactNode } from 'react';
import type { FavoritesContextType } from '../interfaces';
import { useFavoritesLogic } from './useFavorites';

export const FavoritesContext = React.createContext<FavoritesContextType | undefined>(undefined);

interface FavoritesProviderProps {
  children: ReactNode;
}

export function FavoritesProvider({ children }: FavoritesProviderProps) {
  const favoritesMethods = useFavoritesLogic();

  return (
    <FavoritesContext.Provider value={favoritesMethods}>
      {children}
    </FavoritesContext.Provider>
  );
}