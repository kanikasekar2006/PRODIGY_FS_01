import React from 'react';
import { useAuth } from '../context/AuthContext';

const Home = () => {
    const { user, logout } = useAuth();

    return (
        <div className="dashboard-container">
            <div className="auth-card" style={{ maxWidth: '800px', margin: '50px auto' }}>
                <h1>Dashboard</h1>
                <p style={{ fontSize: '1.2rem', marginBottom: '2rem' }}>
                    Hello, <span style={{ color: 'var(--secondary-color)', fontWeight: 'bold' }}>{user?.username}</span>!
                </p>
                <div style={{ textAlign: 'left', background: 'rgba(0,0,0,0.2)', padding: '1rem', borderRadius: '8px', marginBottom: '2rem' }}>
                    <p><strong>ID:</strong> {user?.id}</p>
                    <p><strong>Email:</strong> {user?.email}</p>
                    <p><strong>Role:</strong> {user?.role}</p>
                </div>
                <button onClick={logout} style={{ width: 'auto', padding: '10px 30px' }}>
                    Logout
                </button>
            </div>
        </div>
    );
};

export default Home;
