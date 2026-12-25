import { useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router';
import type { Place } from '../types';

export function NewPlacePage() {
    const navigate = useNavigate();
    const [title, setTitle] = useState('');
    const [location, setLocation] = useState('');
    const [description, setDescription] = useState('');
    const [imageUrl, setImageUrl] = useState('');
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState('');

    async function handleSubmit(e: FormEvent) {
        e.preventDefault();
        setSubmitting(true);
        setError('');

        try {
            const res = await fetch('/api/places', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    title,
                    location,
                    description,
                    imageUrl: imageUrl.trim(),
                }),
            });

            const data = await res.json().catch(() => null);

            if (!res.ok) {
                setError(data?.error || 'Could not create this place.');
                return;
            }

            const place = data as Place;
            navigate(`/places/${place._id}`);
        } catch {
            setError('Could not create this place. Is the backend not running?');
        } finally {
            setSubmitting(false);
        }        
    }

    return (
        <main>
            <Link to="/">Back to places</Link>
            <h1>Add a place</h1>

            <form onSubmit={handleSubmit}>
                <div>
                    <label htmlFor="title">Title</label>
                    <input
                        id="title"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        required
                    />
                </div>

                <div>
                    <label htmlFor="location">Location</label>
                    <input
                        id="location"
                        value={location}
                        onChange={(e) => setLocation(e.target.value)}
                        required
                    />
                </div>

                <div>
                    <label htmlFor="description">Description</label>
                    <textarea
                        id="description"
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        required
                    />
                </div>

                <div>
                    <label htmlFor="imageUrl">Image URL (optional)</label>
                    <input
                        id="imageUrl"
                        type="url"
                        value={imageUrl}
                        onChange={(e) => setImageUrl(e.target.value)}
                        placeholder="https://..."
                    />
                    </div>

                    {error && <p>{error}</p>}

                    <button type="submit" disabled={submitting}>
                        {submitting ? 'Creating...' : 'Create place'}
                    </button>
            </form>
        </main>
    );
}