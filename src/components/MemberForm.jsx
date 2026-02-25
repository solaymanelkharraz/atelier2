import React, { useState } from 'react';
import axios from 'axios';

function MemberForm({ onMemberAdded, apiUrl }) {
    const [name, setName] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        
        axios.post(apiUrl, { name: name })
            .then(response => {
                if (response.data.status === 'success') {
                    setName(''); // Clear the input
                    onMemberAdded(); // Refresh the list in parent
                } else {
                    alert(response.data.message); // e.g., "name already taken"
                }
            })
            .catch(error => console.error("Error adding member:", error));
    };

    return (
        <form onSubmit={handleSubmit} style={{ marginBottom: '20px' }} className="form-group" >
            <input 
                type="text" 
                placeholder="New member name" 
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                style={{ padding: '8px', marginRight: '10px' }}
            />
            <button type="submit" style={{ padding: '8px 15px', cursor: 'pointer' }}>
                Add Member
            </button>
        </form>
    );
}

export default MemberForm;