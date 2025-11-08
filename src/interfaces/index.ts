export interface Bus {
  id: string;
  meters_distance: number;
  min_arrival_time: number;
  max_arrival_time: number;
}

export interface Service {
  id: string;
  valid: boolean;
  status_description: string;
  buses: Bus[];
}

export interface BusStop {
  id: string;
  name: string;
  status_code: number;
  status_description: string;
  services: Service[];
}

export interface FavoritesContextType {
  favorites: string[];
  addFavorite: (stopCode: string) => void;
  removeFavorite: (stopCode: string) => void;
  isFavorite: (stopCode: string) => boolean;
}