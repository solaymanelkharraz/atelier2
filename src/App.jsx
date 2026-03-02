import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css';
import MembersList from './components/MembersList';
import MemberForm from './components/MemberForm';

function App() {
    // 1. State for authentication
    const [token, setToken] = useState(localStorage.getItem('token') || '');
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [loginError, setLoginError] = useState('');

    // State for members
    const [members, setMembers] = useState([]);
    
    // Replace with your Vercel Backend URL
    const API_URL = "https://my-cloud-api.vercel.app/api/v1"; 

    // --- LOGIN LOGIC ---
    const handleLogin = (e) => {
        e.preventDefault();
        axios.post(`${API_URL}/login`, { username, password })
            .then(res => {
                if (res.data.status === 'success') {
                    const receivedToken = res.data.result.token;
                    setToken(receivedToken); // Update React state
                    localStorage.setItem('token', receivedToken); // Save to browser memory
                    setLoginError('');
                } else {
                    setLoginError('Identifiants invalides !');
                }
            })
            .catch(err => setLoginError('Server error'));
    };

    const handleLogout = () => {
        setToken('');
        localStorage.removeItem('token');
        setMembers([]); // Clear the list for security
    };

    // --- FETCH MEMBERS LOGIC ---
    const fetchMembers = () => {
        if (!token) return; // Stop if no token

        axios.get(`${API_URL}/members`, {
            headers: { Authorization: `Bearer ${token}` } // <-- THE VIP PASS!
        })
        .then(res => {
            if (res.data.status === 'success') {
                setMembers(res.data.result || []);
            }
        })
        .catch(err => {
            if (err.response && err.response.status === 403) {
                handleLogout(); // If token is expired or fake, kick them out
            }
        });
    };

    // Load members automatically if we have a token
    useEffect(() => {
        if (token) {
            fetchMembers();
        }
    }, [token]);

    // --- RENDER ---
    // If no token, show the Login screen
    if (!token) {
        return (
            <div className="container">
                <h1>Login</h1>
                <form onSubmit={handleLogin} className="form-group" style={{ flexDirection: 'column' }}>
                    <input 
                        type="text" 
                        placeholder="Username (admin)" 
                        value={username} 
                        onChange={e => setUsername(e.target.value)} 
                        style={{ marginBottom: '10px' }}
                    />
                    <input 
                        type="password" 
                        placeholder="Password (123456)" 
                        value={password} 
                        onChange={e => setPassword(e.target.value)} 
                        style={{ marginBottom: '10px' }}
                    />
                    <button type="submit">Se connecter</button>
                    {loginError && <p style={{ color: 'red', marginTop: '10px' }}>{loginError}</p>}
                </form>
            </div>
        );
    }

    // If token exists, show the Members screen
    return (
        <div className="container">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h1>Member Management</h1>
                <button onClick={handleLogout} style={{ background: '#64748b' }}>Logout</button>
            </div>
            
            {/* We pass the token down as a prop so the form and list can use it */}
            <MemberForm onMemberAdded={fetchMembers} apiUrl={`${API_URL}/members`} token={token} />
            <MembersList members={members} onRefresh={fetchMembers} apiUrl={`${API_URL}/members`} token={token} />
        </div>
    );
}

export default App;