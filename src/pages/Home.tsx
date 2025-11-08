import { BusStopForm } from '../components/BusStopForm';
import { FavoritesList } from '../components/FavoritesList';
import '../styles/pages.css';

export function Home() {
  return (
    <div className="home-page">
      <BusStopForm />
      <FavoritesList />
    </div>
  );
}