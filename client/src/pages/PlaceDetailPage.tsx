import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router';
import type { Place } from '../types';

export function PlaceDetailPage() {
    const { id } = useParams();
    const [place, setPlace] = useState<Place | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        async function loadPlace() {
            try {
                const res = await fetch(`/api/places/${id}`);
                if (res.status === 404) {
                    setError('Place not found.');
                    return;
                }
                if (!res.ok) {
                    throw new Error(`Request failed: ${res.status}`);
                }
                const data: Place = await res.json()
                setPlace(data);
            } catch {
                setError('Could not load this Place. Is the backend running?');
            } finally {
                setLoading(false);
            }
        }

        loadPlace();
    }, [id]);

    if (loading) {
        return (
            <main className="page">
                <p>Loading place...</p>
            </main>
        );
    }

    if (error || !place) {
        return (
            <main className="page">
                <p>{error || 'Place not found.'}</p>
                <Link to="/">Back to Places</Link>
            </main>
        );
    }

    return (
        <main className="page">
            <Link to="/">Back to places</Link>
            <h1>{place.title}</h1>
            {place.images[0] && (
                <img src={place.images[0].url} alt={place.title} />
            )}
            <p>{place.location}</p>
            <p>{place.description}</p>
        </main>
    );
}