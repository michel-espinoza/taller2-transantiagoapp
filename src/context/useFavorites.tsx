import React, { useState, useEffect } from 'react';
import type { FavoritesContextType } from '../interfaces';
import { FavoritesContext } from './FavoritesContext';

export function useFavoritesLogic() {
  const [favorites, setFavorites] = useState<string[]>([]);

  useEffect(() => {
    const stored = localStorage.getItem('favoriteStops');
    if (stored) {
      try {
        setFavorites(JSON.parse(stored));
      } catch (error) {
        console.error('Error parsing favorites from localStorage:', error);
      }
    }
  }, []);


  useEffect(() => {
    localStorage.setItem('favoriteStops', JSON.stringify(favorites));
  }, [favorites]);

  const addFavorite = (stopCode: string) => {
    setFavorites((prev) => {
      if (!prev.includes(stopCode)) {
        return [...prev, stopCode];
      }
      return prev;
    });
  };

  const removeFavorite = (stopCode: string) => {
    setFavorites((prev) => prev.filter((code) => code !== stopCode));
  };

  const isFavorite = (stopCode: string) => favorites.includes(stopCode);

  return { favorites, addFavorite, removeFavorite, isFavorite };
}

export function useFavorites(): FavoritesContextType {
  const context = React.useContext(FavoritesContext);
  if (context === undefined) {
    throw new Error('useFavorites must be used within a FavoritesProvider');
  }
  return context;
}