import React from 'react';
import { useNavigate } from 'react-router-dom';
import { CheckCircle, Home } from 'lucide-react';

const ThankYouPage = () => {
  const navigate = useNavigate();

  return (
    <div className="page-container" style={{ textAlign: 'center' }}>
      <div className="glass-panel fade-in">
        <CheckCircle size={80} color="var(--success)" style={{ margin: '0 auto 1.5rem' }} />
        <h1>Application Submitted</h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '1.125rem', marginTop: '1rem', marginBottom: '2rem' }}>
          We have received your application. We will be in touch with you shortly via email.
        </p>
        
        <button onClick={() => navigate('/services')} className="btn btn-primary" style={{ maxWidth: '300px' }}>
          <Home size={18} style={{ marginRight: '0.5rem' }} /> Return to Dashboard
        </button>
      </div>
    </div>
  );
};

export default ThankYouPage;
