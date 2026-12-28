import { useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router';

export function LoginPage() {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [submitting, setSubmitting] = useState(false);
    const navigate = useNavigate();

    async function handleSubmit(e: FormEvent) {
        e.preventDefault();
        setSubmitting(true);
        setError('');

        try {
            const res = await fetch('/api/auth/login', {
                method: 'POST',
                headers: {'Content-Type': 'application/json'},
                body: JSON.stringify({ email, password }),
            });
        const data = await res.json().catch(() => null);

        if (!res.ok) {
            setError(data?.error ?? 'Login failed.');
            return;
        }
        localStorage.setItem('token', data.token);
        navigate('/');
        } catch {
          setError('Network error. Is the backend running?');
        } finally {
            setSubmitting(false);
        }
    }

    return (
        <main className="page auth-page">
          <h1>Log in</h1>
          <form onSubmit={handleSubmit}>
            <label>
              Email
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </label>
            <label>
              Password
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </label>
            {error && <p>{error}</p>}
            <button type="submit" disabled={submitting}>
              {submitting ? 'Logging in...' : 'Log in'}
            </button>
          </form>
          <p>
            <Link to="/">Back to places</Link>
          </p>
        </main>
      );
}