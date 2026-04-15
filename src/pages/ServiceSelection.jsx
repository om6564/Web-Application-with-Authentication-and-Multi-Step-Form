import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useFormState } from '../context/FormContext';
import { useAuth } from '../context/AuthContext';
import { Briefcase, ArrowRight, LogOut } from 'lucide-react';

const ServiceSelection = () => {
  const navigate = useNavigate();
  const { setService, formData } = useFormState();
  const { logout, user } = useAuth();
  
  const [selectedService, setSelectedService] = useState(formData.service || '');
  const [error, setError] = useState('');

  const services = [
    "Visa Application",
    "Citizenship Request",
    "Permanent Residency",
    "Passport Renewal"
  ];

  const handleContinue = () => {
    if (!selectedService) {
      setError('Please select a service before continuing.');
      return;
    }
    setService(selectedService);
    navigate('/form');
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <div className="page-container">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <p style={{ color: 'var(--text-secondary)' }}>Welcome, {user?.email}</p>
        <button onClick={handleLogout} className="btn btn-secondary" style={{ width: 'auto', padding: '0.5rem 1rem' }}>
          <LogOut size={16} style={{ marginRight: '0.5rem' }} /> Logout
        </button>
      </div>

      <div className="glass-panel">
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <Briefcase size={48} color="var(--accent-primary)" style={{ marginBottom: '1rem' }} />
          <h2>Select a Service</h2>
          <p style={{ color: 'var(--text-secondary)' }}>Choose the intended application type to proceed.</p>
        </div>

        <div className="form-group">
          <label className="form-label">Service Type</label>
          <select 
            className="form-input" 
            value={selectedService} 
            onChange={(e) => setSelectedService(e.target.value)}
            style={{ WebkitAppearance: 'none', appearance: 'none', cursor: 'pointer' }}
          >
            <option value="" disabled>-- Choose a service --</option>
            {services.map((service, idx) => (
              <option key={idx} value={service} style={{ color: '#000' }}>{service}</option>
            ))}
          </select>
        </div>

        {error && <p className="error-text mb-4 mt-4">{error}</p>}

        <div className="btn-group">
          <button onClick={handleContinue} className="btn btn-primary" style={{ marginTop: '1rem' }}>
            Continue to Application <ArrowRight size={18} style={{ marginLeft: '0.5rem' }} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ServiceSelection;
