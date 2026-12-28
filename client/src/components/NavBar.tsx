import { Link, useLocation, useNavigate } from 'react-router';

export function NavBar() {
    const navigate = useNavigate();
    useLocation();
    const token = localStorage.getItem('token');

    function handleLogout() {
        localStorage.removeItem('token');
        navigate('/login');
    }

    return (
        <header className="site-header">
            <nav className="site-nav">
                <Link to="/" className="brand">Places</Link>{' '}
                {token ? (
                    <>
                        <Link to ="/places/new">Add a place</Link>{' '}
                        <button type="button" onClick={handleLogout}>
                            Log out
                        </button>
                    </>
                ) : (
                    <>
                        <Link to="/login">Login</Link>{' '}
                        <Link to="/register">Create account</Link>
                    </>
                )}
            </nav>
        </header>
    );
}