
import axios from 'axios';
import '../styles/BusRoutesList.css';
import { useEffect, useState } from 'react';
import type { BusStop } from '../interfaces';
import { useFavorites } from '../context/useFavorites';

interface BusRoutesListProps {
  stopCode?: string;
}

export function BusRoutesList({ stopCode }: BusRoutesListProps) {
  const [stopData, setStopData] = useState<BusStop | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const { addFavorite, removeFavorite, isFavorite } = useFavorites();

  useEffect(() => {
    if (!stopCode) return;

    const fetchStopData = async () => {
      setLoading(true);
      setError(null);
      setStopData(null);

      try {
        const response = await axios.get<BusStop>(
          `https://api.xor.cl/red/bus-stop/${stopCode}`
        );
        setStopData(response.data);
      } catch (err) {
        setError('No pudimos obtener información en estos momentos');
        console.error('Error fetching stop data:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchStopData();
  }, [stopCode]);

  if (loading) return <div className="loading">Cargando...</div>;
  if (error) return <div className="error">{error}</div>;
  if (!stopData) return null;

  const handleFavoriteToggle = () => {
    if (isFavorite(stopCode!)) {
      removeFavorite(stopCode!);
    } else {
      addFavorite(stopCode!);
    }
  };

  return (
    <div className="bus-routes-container">
      <div className="stop-header">
        <div>
          <h2>{stopData.name}</h2>
          <p className="stop-code">Código: {stopData.id}</p>
        </div>
        <button
          className={`btn-favorite ${isFavorite(stopCode!) ? 'active' : ''}`}
          onClick={handleFavoriteToggle}
          title={isFavorite(stopCode!) ? 'Quitar de favoritos' : 'Agregar a favoritos'}
        >
          ⭐
        </button>
      </div>

      {stopData.services && stopData.services.length > 0 ? (
        <div className="services-list">
          {stopData.services
            .filter((service) => service.valid && service.buses.length > 0)
            .map((service) => (
              <div key={service.id} className="service-card">
                <h3 className="service-id">Recorrido {service.id}</h3>
                <p className="status">{service.status_description}</p>

                {service.buses && service.buses.length > 0 ? (
                  <div className="buses-list">
                    {service.buses.map((bus) => (
                      <div key={bus.id} className="bus-item">
                        <span className="bus-id">{bus.id}</span>
                        <div className="bus-info">
                          <p className="distance">
                            📍 {(bus.meters_distance / 1000).toFixed(2)} km
                          </p>
                          <p className="arrival-time">
                            ⏱️ {bus.min_arrival_time} - {bus.max_arrival_time} min
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="no-buses">No hay buses en camino</p>
                )}
              </div>
            ))}

          {stopData.services.filter(
            (service) => service.valid && service.buses.length > 0
          ).length === 0 && (
            <p className="no-services">
              No hay servicios disponibles en este momento
            </p>
          )}
        </div>
      ) : (
        <p className="no-services">No hay servicios disponibles</p>
      )}
    </div>
  );
}