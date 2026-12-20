import { useState } from 'react';
import { PlaceCard } from './components/PlaceCard';
import type {Place} from './types';

const mockPlaces: Place[] = [
  {
    _id: '1',
    title: 'Banff',
    description: 'Rocky Mountains and turquoise lakes.',
    location: 'Alberta, Canada',
    images: [],
  },
  {
    _id: '2',
    title: 'Kyoto',
    description: 'Temples and quiet streets.',
    location: 'Kansai, Japan',
    images: [],
  }
];

export default function App() {
  const [query, setQuery] = useState('');

  const filtered = mockPlaces.filter((place) =>
    place.title.toLowerCase().includes(query.toLowerCase())
  );
  return (
    <main>
      <h1>Travelogue</h1>
      <input
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search places..."
      />
      {filtered.map((place) =>(
        <PlaceCard key={place._id} place={place} />
      ))}
    </main>
  );
}