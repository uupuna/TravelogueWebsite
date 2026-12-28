import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router';
import type { Place } from '../types';

export function PlaceDetailPage() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [actionError, setActionError] = useState('');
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

    const token = localStorage.getItem('token');
    let currentUserId = '';
    if (token) {
        try {
            currentUserId = JSON.parse(atob(token.split('.')[1])).sub;
        } catch {
            currentUserId = '';
        }
    }
    const isAuthor = !!place && !!currentUserId && place.author === currentUserId;

    async function handleDelete() {
        if (!window.confirm('Delete this place?')) return;
        try {
            const res = await fetch(`/api/places/${id}`, {
                method: 'DELETE',
                headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
            });
            if (!res.ok) {
                const data = await res.json().catch(() => null);
                throw new Error(data?.error ?? 'Delete failed.');
            }
            navigate('/');
        } catch (err) {
            setActionError(err instanceof Error ? err.message : 'Delete failed.');
        }
    }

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
            {actionError && <p>{actionError}</p>}
            {isAuthor && (
                <div className="place-actions">
                    <Link to={`/places/${place._id}/edit`}>Edit</Link>
                    <button onClick={handleDelete}>Delete</button>
                </div>
            )}
        </main>
    );
}