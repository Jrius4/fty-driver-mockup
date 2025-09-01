import React, { useState } from 'react';
import axios from 'axios';

const RegisterTab = ({ apiConfig }) => {
  const [formData, setFormData] = useState({
    firstName: '',
    surname: '',
    businessAddress: '',
    district: '',
    country: 'Ghana',
    phoneNumber: '',
    vehicleType: '',
    vehicleNumber: '',
    driversLicenseNumber: '',
    licenseExpiryDate: ''
  });
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    console.log('Submitting driver registration...');
    e.preventDefault();
    setLoading(true);
    setResult(null);

    try {
      const response = await axios.post(`${apiConfig.baseUrl}/drivers/register`, formData);
      setResult({ 
        type: 'success', 
        message: `Driver registered successfully! Registration ID: ${response.data.data.registrationId}` 
      });
      setFormData({
        firstName: '',
        surname: '',
        businessAddress: '',
        district: '',
        country: 'Ghana',
        phoneNumber: '',
        vehicleType: '',
        vehicleNumber: '',
        driversLicenseNumber: '',
        licenseExpiryDate: ''
      });
    } catch (error) {
      setResult({ type: 'error', message: error.response?.data?.message || error.message });
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <div className="grid grid-2">
          <div className="form-group">
            <label>First Name *</label>
            <input
              type="text"
              name="firstName"
              value={formData.firstName}
              onChange={handleChange}
              required
            />
          </div>
          <div className="form-group">
            <label>Surname *</label>
            <input
              type="text"
              name="surname"
              value={formData.surname}
              onChange={handleChange}
              required
            />
          </div>
        </div>

        <div className="form-group">
          <label>Business Address *</label>
          <textarea
            name="businessAddress"
            rows="2"
            value={formData.businessAddress}
            onChange={handleChange}
            required
          />
        </div>

        <div className="grid grid-3">
          <div className="form-group">
            <label>District *</label>
            <input
              type="text"
              name="district"
              value={formData.district}
              onChange={handleChange}
              required
            />
          </div>
          <div className="form-group">
            <label>Country *</label>
            <input
              type="text"
              name="country"
              value={formData.country}
              onChange={handleChange}
              required
            />
          </div>
          <div className="form-group">
            <label>Phone Number *</label>
            <input
              type="text"
              name="phoneNumber"
              placeholder="+233123456789"
              value={formData.phoneNumber}
              onChange={handleChange}
              required
            />
          </div>
        </div>

        <div className="grid grid-2">
          <div className="form-group">
            <label>Vehicle Type *</label>
            <select
              name="vehicleType"
              value={formData.vehicleType}
              onChange={handleChange}
              required
            >
              <option value="">Select Vehicle Type</option>
              <option value="car">Car</option>
              <option value="motorcycle">Motorcycle</option>
              <option value="truck">Truck</option>
              <option value="van">Van</option>
              <option value="bus">Bus</option>
              <option value="other">Other</option>
            </select>
          </div>
          <div className="form-group">
            <label>Vehicle Number *</label>
            <input
              type="text"
              name="vehicleNumber"
              placeholder="GT-1234-20"
              value={formData.vehicleNumber}
              onChange={handleChange}
              required
            />
          </div>
        </div>

        <div className="grid grid-2">
          <div className="form-group">
            <label>Driver's License Number *</label>
            <input
              type="text"
              name="driversLicenseNumber"
              value={formData.driversLicenseNumber}
              onChange={handleChange}
              required
            />
          </div>
          <div className="form-group">
            <label>License Expiry Date *</label>
            <input
              type="date"
              name="licenseExpiryDate"
              value={formData.licenseExpiryDate}
              onChange={handleChange}
              min={new Date().toISOString().split('T')[0]}
              required
            />
          </div>
        </div>

        <button type="submit" className="btn btn-primary" disabled={loading}>
          {loading ? 'Registering...' : 'Register Driver'}
        </button>
      </form>

      {result && (
        <div className={`alert alert-${result.type}`}>
          {result.message}
        </div>
      )}
    </div>
  );
};

export default RegisterTab;