import { Link, Route, Routes} from 'react-router';
import { PlacesPage } from './pages/PlacesPage';
import { PlaceDetailPage } from './pages/PlaceDetailPage';
import { NewPlacePage } from './pages/NewPlacePage';
import { LoginPage } from './pages/LoginPage';
import { RegisterPage } from './pages/RegisterPage';
import { NavBar } from './components/NavBar';
import { EditPlacePage } from './pages/EditPlacePage';

export default function App() {
  return (
    <>
      <NavBar />
      <Routes>
        <Route path="/" element={<PlacesPage />} />
        <Route path="/places/:id" element={<PlaceDetailPage />} />
        <Route path="/places/:id/edit" element={<EditPlacePage />} />
        <Route path="/places/new" element={<NewPlacePage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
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
      <footer className="site-footer">
        Travelogue — places worth remembering.
      </footer>
    </>
  );
}