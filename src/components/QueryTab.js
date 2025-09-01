import React, { useState } from 'react';
import axios from 'axios';

const QueryTab = ({ apiConfig }) => {
  const [filters, setFilters] = useState({
    search: '',
    status: '',
    district: ''
  });
  const [drivers, setDrivers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  const searchDrivers = async () => {
    setLoading(true);
    setResult(null);

    try {
      const queryParams = new URLSearchParams();
      if (filters.search) queryParams.append('search', filters.search);
      if (filters.status) queryParams.append('status', filters.status);
      if (filters.district) queryParams.append('district', filters.district);

      const response = await axios.get(`${apiConfig.baseUrl}/drivers?${queryParams}`,{
        headers: {
          'Authorization': `Bearer ${apiConfig.jwtToken}`
        }
      });
      setDrivers(response.data.data);
    } catch (error) {
      setResult({ type: 'error', message: error.response?.data?.message || error.message });
    } finally {
      setLoading(false);
    }
  };

  const handleFilterChange = (e) => {
    setFilters({ ...filters, [e.target.name]: e.target.value });
  };

  return (
    <div>
      <div className="filters">
        <h3>Search Filters</h3>
        <div className="grid grid-3">
          <div className="filter-group">
            <label>Search Term</label>
            <input
              type="text"
              name="search"
              placeholder="Name, phone, vehicle..."
              value={filters.search}
              onChange={handleFilterChange}
            />
          </div>
          <div className="filter-group">
            <label>Status</label>
            <select
              name="status"
              value={filters.status}
              onChange={handleFilterChange}
            >
              <option value="">All Status</option>
              <option value="pending">Pending</option>
              <option value="active">Active</option>
              <option value="deactivated">Deactivated</option>
            </select>
          </div>
          <div className="filter-group">
            <label>District</label>
            <input
              type="text"
              name="district"
              placeholder="Enter district"
              value={filters.district}
              onChange={handleFilterChange}
            />
          </div>
        </div>
        <button onClick={searchDrivers} className="btn btn-primary" disabled={loading}>
          {loading ? 'Searching...' : 'Search Drivers'}
        </button>
      </div>

      {result && (
        <div className={`alert alert-${result.type}`}>
          {result.message}
        </div>
      )}

      <div className="results">
        <h3>Search Results ({drivers.length} drivers found)</h3>
        {drivers.length === 0 ? (
          <div className="alert alert-info">No drivers found</div>
        ) : (
          drivers.map(driver => (
            <div key={driver._id} className="result-item">
              <h4>{driver.firstName} {driver.surname}</h4>
              <p><strong>ID:</strong> {driver.registrationId}</p>
              <p><strong>Phone:</strong> {driver.phoneNumber}</p>
              <p><strong>District:</strong> {driver.district}</p>
              <p><strong>Status:</strong> <span className={`status-${driver.status}`}>{driver.status}</span></p>
              <p><strong>Vehicle:</strong> {driver.vehicleNumber} ({driver.vehicleType})</p>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default QueryTab;