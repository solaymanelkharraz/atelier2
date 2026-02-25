import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css';
import MembersList from './components/MembersList';
import MemberForm from './components/MemberForm';

function App() {
    const [members, setMembers] = useState([]);
    const API_URL = "https://my-cloud-api.vercel.app/api/v1/members";

    const fetchMembers = () => {
        axios.get(API_URL)
            .then(response => {
                // Only update the list IF the backend says "success"
                if (response.data.status === 'success') {
                    // We add || [] to guarantee it's always an array, never undefined
                    setMembers(response.data.result || []);
                } else {
                    // If the backend sends an error, log it, but don't crash the app
                    console.error("API Error:", response.data.message);
                    setMembers([]);
                }
            })
            .catch(error => {
                console.error("Network Error:", error);
                setMembers([]);
            });
    };

    // Load members when the app starts
    useEffect(() => {
        fetchMembers();
    }, []);

    return (
        <div style={{ maxWidth: '600px', margin: '50px auto', fontFamily: 'Arial' }}>
            <h1>Members Manager</h1>
            <MemberForm onMemberAdded={fetchMembers} apiUrl={API_URL} />
            <MembersList members={members} onRefresh={fetchMembers} apiUrl={API_URL} />
        </div>
    );
}

export default App;