import { useNavigate } from 'react-router-dom';
import '../styles/Header.css';

export function Header() {
  const navigate = useNavigate();

  return (
    <header className="app-header">
      <button className="logo-button" onClick={() => navigate('/')}>
        <h1>🚌 ¿Cuándo llega mi Transantiago?</h1>
      </button>
    </header>
  );
}