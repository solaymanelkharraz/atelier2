import React from 'react';
import axios from 'axios';

function MembersList({ members, onRefresh, apiUrl }) {
    
    const deleteMember = (id) => {
        axios.delete(`${apiUrl}/${id}`)
            .then(() => onRefresh()) // Refresh list after deletion
            .catch(error => console.error("Error deleting:", error));
    };

    return (
        <div>
            <h3>Current Members</h3>
            <ul style={{ listStyle: 'none', padding: 0 }}>
                {members.map(member => (
                    <li key={member.id} style={{ borderBottom: '1px solid #ccc', padding: '10px', display: 'flex', justifyContent: 'space-between' }}>
                        <span>{member.name} (ID: {member.id})</span>
                        <button onClick={() => deleteMember(member.id)} style={{ color: 'red', cursor: 'pointer' }}>
                            Delete
                        </button>
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default MembersList;