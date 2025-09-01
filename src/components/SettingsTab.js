import React, { useState } from 'react';
import axios from 'axios';

const SettingsTab = ({ apiConfig, saveConfig, checkApiStatus }) => {
  const [config, setConfig] = useState(apiConfig);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSave = (e) => {
    e.preventDefault();
    saveConfig(config);
    setResult({ type: 'success', message: 'Configuration saved successfully!' });
  };

  const testConnection = async () => {
    setLoading(true);
    setResult(null);

    try {
      await axios.get(`${config.baseUrl}/health`);
      setResult({ type: 'success', message: 'API connection successful!' });
    } catch (error) {
      setResult({ type: 'error', message: `API connection failed: ${error.message}` });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <div className="card">
        <h3>API Configuration</h3>
        <form onSubmit={handleSave}>
          <div className="form-group">
            <label>API Base URL</label>
            <input
              type="url"
              value={config.baseUrl}
              onChange={(e) => setConfig({ ...config, baseUrl: e.target.value })}
              required
            />
          </div>
          <div className="form-group">
            <label>JWT Token (for authenticated requests)</label>
            <textarea
              rows="3"
              placeholder="Paste JWT token here"
              value={config.jwtToken}
              onChange={(e) => setConfig({ ...config, jwtToken: e.target.value })}
            />
          </div>
          <button type="submit" className="btn btn-primary">
            Save Configuration
          </button>
        </form>
      </div>

      <div className="card" style={{ marginTop: '1.5rem' }}>
        <h3>API Status</h3>
        <button onClick={testConnection} className="btn btn-info" disabled={loading}>
          {loading ? 'Testing...' : 'Test Connection'}
        </button>
        {result && (
          <div className={`alert alert-${result.type}`} style={{ marginTop: '1rem' }}>
            {result.message}
          </div>
        )}
      </div>
    </div>
  );
};

export default SettingsTab;