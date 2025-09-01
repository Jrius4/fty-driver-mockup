import React, { useState } from 'react';
import axios from 'axios';
import AdminUsersList from './AdminUsersList';
import TestForm from './testForm';

const AdminTab = ({ apiConfig, user, updateUser, logout }) => {
  const [loginData, setLoginData] = useState({ email: '', password: '' });
  const [registerData, setRegisterData] = useState({
    email: '',
    password: '',
    firstName: '',
    lastName: '',
    role: 'viewer'
  });
  const [activeForm, setActiveForm] = useState('login');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    
    e.preventDefault();
    setLoading(true);
    setResult(null);

    try {
      const response = await axios.post(`${apiConfig.baseUrl}/auth/admin/login`, loginData);
      updateUser(response.data.data.user);
      setResult({ type: 'success', message: 'Login successful!' });
    } catch (error) {
      setResult({ type: 'error', message: error.response?.data?.message || error.message });
    } finally {
      setLoading(false);
    }
  };

  const handleRegister = async (e) => {
    console.log('Registering admin user...');
    e.preventDefault();
    setLoading(true);
    setResult(null);
    console.log({registerData});

    try {
      const response = await axios.post(`${apiConfig.baseUrl}/auth/admin/register`, registerData, {
        headers: {
          'Authorization': `Bearer ${apiConfig.jwtToken}`
        }
      });
      setResult({ type: 'success', message: 'Admin user created successfully!' });
      setRegisterData({
        email: '',
        password: '',
        firstName: '',
        lastName: '',
        role: 'viewer'
      });
    } catch (error) {
      setResult({ type: 'error', message: error.response?.data?.message || error.message });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <div className="grid grid-2">
        <div className="card">
          <div className="form-tabs" style={{ marginBottom: '1rem' }}>
            <button 
              className={`tab ${activeForm === 'login' ? 'active' : ''}`}
              onClick={() => setActiveForm('login')}
              style={{ padding: '0.5rem 1rem', marginRight: '0.5rem' }}
            >
              Login
            </button>
            <button 
              className={`tab ${activeForm === 'register' ? 'active' : ''}`}
              onClick={() => setActiveForm('register')}
              style={{ padding: '0.5rem 1rem' }}
            >
              Register
            </button>
          </div>

          {activeForm === 'login' ? (
            <div>
              <h3>Admin Login</h3>
              <form onSubmit={handleLogin}>
                <div className="form-group">
                  <label>Email</label>
                  <input
                    type="email"
                    placeholder="admin@fty.com"
                    value={loginData.email}
                    onChange={(e) => setLoginData({ ...loginData, email: e.target.value })}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Password</label>
                  <input
                    type="password"
                    value={loginData.password}
                    onChange={(e) => setLoginData({ ...loginData, password: e.target.value })}
                    required
                  />
                </div>
                <button type="submit" className="btn btn-primary" disabled={loading}>
                  {loading ? 'Logging in...' : 'Login'}
                </button>
              </form>
            </div>
          ) : (
            <div>
              <h3>Register Admin User</h3>
              <form onSubmit={handleRegister}>
                <div className="grid grid-2">
                  <div className="form-group">
                    <label>First Name *</label>
                    <input
                      type="text"
                      placeholder="John"
                      value={registerData.firstName}
                      onChange={(e) => setRegisterData({ ...registerData, firstName: e.target.value })}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label>Last Name *</label>
                    <input
                      type="text"
                      placeholder="Doe"
                      value={registerData.lastName}
                      onChange={(e) => setRegisterData({ ...registerData, lastName: e.target.value })}
                      required
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label>Email *</label>
                  <input
                    type="email"
                    placeholder="admin@fty.com"
                    value={registerData.email}
                    onChange={(e) => setRegisterData({ ...registerData, email: e.target.value })}
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Password *</label>
                  <input
                    type="password"
                    placeholder="Minimum 6 characters"
                    value={registerData.password}
                    onChange={(e) => setRegisterData({ ...registerData, password: e.target.value })}
                    minLength="6"
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Role *</label>
                  <select
                    value={registerData.role}
                    onChange={(e) => setRegisterData({ ...registerData, role: e.target.value })}
                    required
                  >
                    <option value="viewer">Viewer</option>
                    <option value="moderator">Moderator</option>
                    <option value="admin">Admin</option>
                  </select>
                </div>

                <button 
                  type="submit" 
                  className="btn btn-success" 
                  disabled={loading || !apiConfig.jwtToken}
                >
                  {loading ? 'Registering...' : 'Register Admin'}
                </button>

                {!apiConfig.jwtToken && (
                  <div className="alert alert-info" style={{ marginTop: '1rem' }}>
                    You need to be logged in to register new admin users.
                  </div>
                )}
              </form>
            </div>
          )}
        </div>

        <div className="card">
          <h3>Current Session</h3>
          {user ? (
            <div>
              <p><strong>Logged in as:</strong> {user.email}</p>
              <p><strong>Role:</strong> {user.role}</p>
              <p><strong>Name:</strong> {user.firstName} {user.lastName}</p>
              <button onClick={logout} className="btn btn-danger" style={{ marginTop: '1rem' }}>
                Logout
              </button>
            </div>
          ) : (
            <div>
              <p>Not logged in</p>
              <div className="alert alert-info" style={{ marginTop: '1rem' }}>
                <strong>Demo Credentials:</strong><br />
                Email: admin@fty.com<br />
                Password: admin123
              </div>
            </div>
          )}
        </div>
      </div>

      {result && (
        <div className={`alert alert-${result.type}`}>
          {result.message}
        </div>
      )}

      {/* Admin Users List */}
      {user && user.role === 'admin' && (
        <div className="card" style={{ marginTop: '2rem' }}>
          <h3>Admin Users Management</h3>
          <button 
            className="btn btn-info"
            onClick={() => setActiveForm('register')}
            style={{ marginBottom: '1rem' }}
          >
            Add New Admin User
          </button>
          <p>Use the register form above to create new admin users.</p>
        </div>
      )}

      {user && user.role === 'admin' && (
        <div className="card" style={{ marginTop: '2rem' }}>
          <h3>Admin Users Management</h3>
          <AdminUsersList apiConfig={apiConfig} />
        </div>
      )}
      
    </div>
  );
};

export default AdminTab;