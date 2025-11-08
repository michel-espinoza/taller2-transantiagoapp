import { useParams, useNavigate } from 'react-router-dom';
import { BusRoutesList } from '../components/BusRoutesList';
import '../styles/pages.css';

export function StopDetail() {
  const { stopCode } = useParams<{ stopCode: string }>();
  const navigate = useNavigate();

  if (!stopCode) {
    return <div className="error">Código de paradero no válido</div>;
  }

  return (
    <div className="stop-detail-page">
      <button className="btn-back" onClick={() => navigate('/')}>
        ← Volver
      </button>
      <BusRoutesList stopCode={stopCode.toUpperCase()} />
    </div>
  );
}