import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css';
import OTPTab from './components/OTPTab';
import RegisterTab from './components/RegisterTab';
import AdminTab from './components/AdminTab';
import QueryTab from './components/QueryTab';
import SettingsTab from './components/SettingsTab';

function App() {
  const [activeTab, setActiveTab] = useState('otp');
  const [apiConfig, setApiConfig] = useState({
    baseUrl: 'http://localhost:3459/api',
    jwtToken: ''
  });
  const [apiStatus, setApiStatus] = useState('disconnected');
  const [user, setUser] = useState(null);

  useEffect(() => {
    loadConfig();
    checkApiStatus();
  }, []);

  const loadConfig = () => {
    const savedConfig = localStorage.getItem('apiConfig');
    const savedToken = localStorage.getItem('jwtToken');
    
    if (savedConfig) {
      const config = JSON.parse(savedConfig);
      setApiConfig(prev => ({ ...prev, baseUrl: config.baseUrl }));
    }
    
    if (savedToken) {
      setApiConfig(prev => ({ ...prev, jwtToken: savedToken }));
    }
  };

  const saveConfig = (newConfig) => {
    setApiConfig(newConfig);
    localStorage.setItem('apiConfig', JSON.stringify({ baseUrl: newConfig.baseUrl }));
    if (newConfig.jwtToken) {
      localStorage.setItem('jwtToken', newConfig.jwtToken);
    }
    checkApiStatus();
  };

  const checkApiStatus = async () => {
    try {
      const response = await axios.get(`${apiConfig.baseUrl}/health`);
      setApiStatus('connected');
    } catch (error) {
      setApiStatus('disconnected');
    }
  };

  const updateUser = (userData) => {
    setUser(userData);
  };

  const logout = () => {
    setUser(null);
    setApiConfig(prev => ({ ...prev, jwtToken: '' }));
    localStorage.removeItem('jwtToken');
  };

  const tabs = [
    { id: 'otp', label: 'OTP Verification' },
    { id: 'register', label: 'Driver Registration' },
    { id: 'admin', label: 'Admin Login' },
    { id: 'query', label: 'Query Drivers' },
    { id: 'settings', label: 'API Settings' }
  ];

  return (
    <div className="App">
      <header className="App-header">
        <h1>FTY Driver Management System</h1>
        <p>React Mockup Interface for API Testing</p>
      </header>

      <div className="tabs">
        {tabs.map(tab => (
          <button
            key={tab.id}
            className={`tab ${activeTab === tab.id ? 'active' : ''}`}
            onClick={() => setActiveTab(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="tab-content">
        {activeTab === 'otp' && (
          <OTPTab apiConfig={apiConfig} />
        )}
        {activeTab === 'register' && (
          <RegisterTab apiConfig={apiConfig} />
        )}
        {activeTab === 'admin' && (
          <AdminTab 
            apiConfig={apiConfig} 
            user={user} 
            updateUser={updateUser} 
            logout={logout} 
          />
        )}
        {activeTab === 'query' && (
          <QueryTab apiConfig={apiConfig} />
        )}
        {activeTab === 'settings' && (
          <SettingsTab 
            apiConfig={apiConfig} 
            saveConfig={saveConfig} 
            checkApiStatus={checkApiStatus} 
          />
        )}
      </div>

      <div className={`api-status ${apiStatus}`}>
        API: {apiStatus === 'connected' ? 'Connected' : 'Disconnected'}
      </div>
    </div>
  );
}

export default App;