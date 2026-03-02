import React, { useState } from 'react';
import axios from 'axios';

function MemberForm({ onMemberAdded, apiUrl, token }) {
    const [name, setName] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        
        // We pass the token in the headers so the backend allows the POST request
        axios.post(apiUrl, { name: name }, {
            headers: { 
                Authorization: `Bearer ${token}` 
            }
        })
        .then(response => {
            if (response.data.status === 'success') {
                setName(''); // Clear the input field
                onMemberAdded(); // Tell App.jsx to fetch the updated list
            } else {
                alert(response.data.message); // e.g., "name already taken"
            }
        })
        .catch(error => {
            console.error("Error adding member:", error);
            alert("Erreur lors de l'ajout du membre.");
        });
    };

    return (
        <form onSubmit={handleSubmit} className="form-group">
            <input 
                type="text" 
                placeholder="Nouveau membre..." 
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
            />
            <button type="submit">Ajouter</button>
        </form>
    );
}

export default MemberForm;