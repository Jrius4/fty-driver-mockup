import React, { useState } from 'react';
import axios from 'axios';

const OTPTab = ({ apiConfig }) => {
  const [sendOtpData, setSendOtpData] = useState({ phoneNumber: '' });
  const [verifyOtpData, setVerifyOtpData] = useState({ phoneNumber: '', otp: '' });
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSendOtp = async (e) => {
    e.preventDefault();
    setLoading(true);
    setResult(null);

    try {
      const response = await axios.post(`${apiConfig.baseUrl}/auth/send-otp`, sendOtpData);
      setResult({ type: 'success', message: `OTP sent successfully! ${response.data.debugOtp ? `Debug OTP: ${response.data.debugOtp}` : ''}` });
    } catch (error) {
      setResult({ type: 'error', message: error.response?.data?.message || error.message });
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOtp = async (e) => {
    e.preventDefault();
    setLoading(true);
    setResult(null);

    try {
      const response = await axios.post(`${apiConfig.baseUrl}/auth/verify-otp`, verifyOtpData);
      setResult({ type: 'success', message: 'Phone number verified successfully!' });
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
          <h3>Send OTP</h3>
          <form onSubmit={handleSendOtp}>
            <div className="form-group">
              <label>Phone Number (E.164 format)</label>
              <input
                type="text"
                placeholder="+233123456789"
                value={sendOtpData.phoneNumber}
                onChange={(e) => setSendOtpData({ phoneNumber: e.target.value })}
                required
              />
            </div>
            <button type="submit" className="btn btn-primary" disabled={loading}>
              {loading ? 'Sending...' : 'Send OTP'}
            </button>
          </form>
        </div>

        <div className="card">
          <h3>Verify OTP</h3>
          <form onSubmit={handleVerifyOtp}>
            <div className="form-group">
              <label>Phone Number</label>
              <input
                type="text"
                placeholder="+233123456789"
                value={verifyOtpData.phoneNumber}
                onChange={(e) => setVerifyOtpData({ ...verifyOtpData, phoneNumber: e.target.value })}
                required
              />
            </div>
            <div className="form-group">
              <label>OTP Code</label>
              <input
                type="text"
                placeholder="123456"
                maxLength="6"
                value={verifyOtpData.otp}
                onChange={(e) => setVerifyOtpData({ ...verifyOtpData, otp: e.target.value })}
                required
              />
            </div>
            <button type="submit" className="btn btn-success" disabled={loading}>
              {loading ? 'Verifying...' : 'Verify OTP'}
            </button>
          </form>
        </div>
      </div>

      {result && (
        <div className={`alert alert-${result.type}`}>
          {result.message}
        </div>
      )}
    </div>
  );
};

export default OTPTab;