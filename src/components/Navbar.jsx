import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import { Home, User, LogOut, PlusSquare, Search } from 'lucide-react';

const Navbar = () => {
    const { currentUser, logout } = useAppContext();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    if (!currentUser) return null;

    return (
        <nav className="glass" style={{
            position: 'fixed',
            top: 0,
            width: '100%',
            zIndex: 1000,
            padding: '0.75rem 0',
            borderBottom: '1px solid var(--border)'
        }}>
            <div className="container" style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center'
            }}>
                <Link to="/" style={{
                    fontSize: '1.5rem',
                    fontWeight: 'bold',
                    color: 'var(--primary)',
                    textDecoration: 'none',
                    background: 'linear-gradient(to right, var(--primary), var(--secondary))',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent'
                }}>
                    AlphaSocial
                </Link>

                <div style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
                    <Link to="/" title="Home" style={{ color: 'var(--text)' }}><Home size={24} /></Link>
                    <Link to="/profile" title="Profile" style={{ color: 'var(--text)' }}><User size={24} /></Link>
                    <button onClick={handleLogout} title="Logout" style={{
                        background: 'transparent',
                        color: 'var(--text)',
                        padding: '4px'
                    }}>
                        <LogOut size={24} />
                    </button>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
