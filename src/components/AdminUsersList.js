import React, { useState, useEffect } from 'react';
import axios from 'axios';


const AdminUsersList = ({ apiConfig }) => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchUsers = async () => {
    setLoading(true);
    setError(null);
    
    try {
      const response = await axios.get(`${apiConfig.baseUrl}/auth/admin/users`, {
        headers: {
          'Authorization': `Bearer ${apiConfig.jwtToken}`
        }
      });
      console.log(response.data);
      setUsers(response.data.data);
    } catch (error) {
      setError(error.response?.data?.message || error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (apiConfig.jwtToken) {
      fetchUsers();
    }
  }, [apiConfig.jwtToken]);

  const deleteUser = async (userId) => {
    if (!window.confirm('Are you sure you want to delete this user?')) return;

    try {
      await axios.delete(`${apiConfig.baseUrl}/auth/admin/users/${userId}`, {
        headers: {
          'Authorization': `Bearer ${apiConfig.jwtToken}`
        }
      });
      fetchUsers(); // Refresh the list
    } catch (error) {
      setError(error.response?.data?.message || error.message);
    }
  };

  if (!apiConfig.jwtToken) {
    return (
      <div className="alert alert-info">
        You need to be logged in to view admin users.
      </div>
    );
  }

  return (
    <div className="user-list">
      <h3>Admin Users</h3>
      
      <button onClick={fetchUsers} className="btn btn-info" disabled={loading}>
        {loading ? 'Loading...' : 'Refresh Users'}
      </button>

      {error && (
        <div className="alert alert-error">
          {error}
        </div>
      )}

      {users.length === 0 ? (
        <div className="alert alert-info">
          No admin users found.
        </div>
      ) : (
        users.map(user => (
          <div key={user._id} className="user-item">
            <h4>
              {user.firstName} {user.lastName}
              <span className={`role-badge role-${user.role}`}>
                {user.role}
              </span>
            </h4>
            <p><strong>Email:</strong> {user.email}</p>
            <p><strong>Status:</strong> {user.isActive ? 'Active' : 'Inactive'}</p>
            <p><strong>Last Login:</strong> {user.lastLogin ? new Date(user.lastLogin).toLocaleString() : 'Never'}</p>
            
            {user.role !== 'admin' && (
              <button 
                onClick={() => deleteUser(user._id)}
                className="btn btn-danger"
                style={{ marginTop: '0.5rem' }}
              >
                Delete User
              </button>
            )}
          </div>
        ))
      )}
    </div>
  );
};

export default AdminUsersList;