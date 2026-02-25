import React, { useState, useEffect } from 'react';
import axios from 'axios';
import MembersList from './components/MembersList';
import MemberForm from './components/MemberForm';

function App() {
    const [members, setMembers] = useState([]);
    // IMPORTANT: Replace this with your actual Vercel API URL
    const API_URL = "https://my-cloud-api.vercel.app/api/v1/members";

    const fetchMembers = () => {
        axios.get(API_URL)
            .then(response => {
                // We use .result because of your functions.js structure
                setMembers(response.data.result);
            })
            .catch(error => console.error("Error fetching data:", error));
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