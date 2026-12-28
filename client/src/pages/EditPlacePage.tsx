import { useEffect, useState } from 'react';
import type { FormEvent } from 'react';
import { Link, useNavigate, useParams } from 'react-router';
import type { Place } from '../types';

export function EditPlacePage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [title, setTitle] = useState('');
  const [location, setLocation] = useState('');
  const [description, setDescription] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    async function loadPlace() {
        try {
            const res = await fetch(`/api/places/${id}`);
            if (!res.ok) {
                throw new Error('Place not found.');
            }
            const data: Place = await res.json();
            setTitle(data.title);
            setLocation(data.location);
            setDescription(data.description);
            setImageUrl(data.images[0]?.url ?? '');
        } catch{
            setError('Could not load this place.');
        } finally {
            setLoading(false);
        }
    }
    loadPlace();
  }, [id]);
    async function handleSubmit(e: FormEvent) {
        e.preventDefault();
        setSubmitting(true);
        setError('');
        try {
            const res = await fetch(`/api/places/${id}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${localStorage.getItem('token')}`,
                },
                body: JSON.stringify({ title, location, description, imageUrl }),
            });
            const data = await res.json().catch(() => null);
            if (!res.ok) {
                throw new Error(data?.error ?? 'Update failed.');
            }
            navigate(`/places/${id}`);
        }   catch (err) {
            setError(err instanceof Error ? err.message : 'Update failed.');
        }   finally {
            setSubmitting(false);
        }
    }

    if (loading) {
        return (
            <main className="page">
                <p>Loading place...</p>
            </main>
        );
    }

    return (
        <main className="page">
            <h1>Edit place</h1>
        <form onSubmit={handleSubmit}>
            <label>
            Title
            <input value={title} onChange={(e) => setTitle(e.target.value)} required />
            </label>
            <label>
            Location
            <input value={location} onChange={(e) => setLocation(e.target.value)} required />
            </label>
            <label>
            Description
            <textarea value={description} onChange={(e) => setDescription(e.target.value)} required />
            </label>
            <label>
            Image URL
            <input value={imageUrl} onChange={(e) => setImageUrl(e.target.value)} />
            </label>
            {error && <p>{error}</p>}
            <button disabled={submitting}>{submitting ? 'Saving...' : 'Save changes'}</button>
        </form>
        <p>
            <Link to={`/places/${id}`}>Back to place</Link>
        </p>
        </main>
    );
}
