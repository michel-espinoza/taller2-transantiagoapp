import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/BusStopForm.css';

export function BusStopForm() {
  const [stopCode, setStopCode] = useState<string>('');
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (stopCode.trim()) {
      navigate(`/${stopCode.toUpperCase()}`);
      setStopCode('');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bus-stop-form">
      <input
        type="text"
        placeholder="Ingresa código de paradero (ej: PA10)"
        value={stopCode}
        onChange={(e) => setStopCode(e.target.value)}
        className="input-stop-code"
      />
      <button type="submit" className="btn-search">
        Buscar Paradero
      </button>
    </form>
  );
}