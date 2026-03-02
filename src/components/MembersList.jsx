import React from 'react';
import axios from 'axios';

function MembersList({ members, onRefresh, apiUrl, token }) {
    
    const deleteMember = (id) => {
        // We pass the token in the headers so the backend allows the DELETE request
        axios.delete(`${apiUrl}/${id}`, {
            headers: { 
                Authorization: `Bearer ${token}` 
            }
        })
        .then(response => {
            if (response.data.status === 'success') {
                onRefresh(); // Refresh the list to remove the deleted item from the screen
            } else {
                alert(response.data.message);
            }
        })
        .catch(error => {
            console.error("Error deleting:", error);
            alert("Erreur lors de la suppression.");
        });
    };

    return (
        <div>
            <h3>Liste des Membres</h3>
            {members && members.length > 0 ? (
                <ul className="member-list">
                    {members.map(member => (
                        <li key={member.id} className="member-item">
                            <span style={{ fontWeight: '600' }}>{member.name}</span>
                            <button className="delete-btn" onClick={() => deleteMember(member.id)}>
                                Supprimer
                            </button>
                        </li>
                    ))}
                </ul>
            ) : (
                <p style={{ textAlign: 'center', color: '#64748b' }}>Aucun membre trouvé.</p>
            )}
        </div>
    );
}

export default MembersList;