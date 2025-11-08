
import { useNavigate } from 'react-router-dom';
import '../styles/FavoritesList.css';
import { useFavorites } from '../context/useFavorites';

export function FavoritesList() {
  const { favorites } = useFavorites();
  const navigate = useNavigate();

  if (favorites.length === 0) {
    return (
      <div className="favorites-empty">
        <p>📍 No hay paraderos favoritos</p>
        <p className="subtitle">Agrega un paradero a favoritos para verlo aquí</p>
      </div>
    );
  }

  return (
    <div className="favorites-container">
      <h3>⭐ Mis Paraderos Favoritos</h3>
      <div className="favorites-list">
        {favorites.map((stopCode) => (
          <button
            key={stopCode}
            className="favorite-item"
            onClick={() => navigate(`/${stopCode}`)}
          >
            {stopCode}
          </button>
        ))}
      </div>
    </div>
  );
}