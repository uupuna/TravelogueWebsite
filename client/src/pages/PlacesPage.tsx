import { Link } from 'react-router';
import { useEffect, useState } from 'react';
import { PlaceCard } from '../components/PlaceCard';
import type {Place} from '../types';



export function PlacesPage() {
  const [places, setPlaces] = useState<Place[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [query, setQuery] = useState('');

  useEffect(() => {
    async function loadPlaces() {
      try {
        const res = await fetch('/api/places');
        if (!res.ok) {
          throw new Error('Request failed: ${res.status}');
        }
        const data: Place[] = await res.json();
        setPlaces(data);
      } catch {
        setError('Could not load places. Is the backend running?');
      } finally {
        setLoading(false);
      }
    }

    loadPlaces();
  }, []);
  const filtered = places.filter((place) =>
    place.title.toLowerCase().includes(query.toLowerCase())
  );
  return (
    <main>
      <h1>Travelogue</h1>
      <Link to="/places/new">Add a place</Link>
      <input
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search places..."
      />
      {loading && <p>Loading places...</p>}
      {error && <p>{error}</p>}
      {!loading && !error && filtered.length === 0 && <p>No places found.</p>}
      {filtered.map((place) => (
        <Link key={place._id} to={`/places/${place._id}`}>
            <PlaceCard place={place} />
        </Link> 
      ))}
    </main>
  );
}