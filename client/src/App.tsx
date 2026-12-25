import { Link, Route, Routes} from 'react-router';
import { PlacesPage } from './pages/PlacesPage';
import { PlaceDetailPage } from './pages/PlaceDetailPage';
import { NewPlacePage } from './pages/NewPlacePage';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<PlacesPage />} />
      <Route path="/places/:id" element={<PlaceDetailPage />} />
      <Route path="/places/new" element={<NewPlacePage />} />
      <Route 
        path="*"
        element={
          <main>
            <p>Page not found.</p>
            <Link to="/">Back to places</Link>
          </main>
        }
      />
    </Routes>
  );
}