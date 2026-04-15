import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useFormState } from '../context/FormContext';
import { CheckCircle, FileText, ArrowLeft } from 'lucide-react';

const SummaryPage = () => {
  const navigate = useNavigate();
  const { formData, clearForm } = useFormState();

  const handleSubmit = () => {
    // API request mock
    console.log("Submitting formData:", formData);
    clearForm();
    navigate('/success');
  };

  const handleBack = () => {
    navigate('/form');
  };

  return (
    <div className="page-container" style={{ maxWidth: '900px' }}>
      <div className="glass-panel">
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <FileText size={48} color="var(--accent-primary)" style={{ marginBottom: '1rem' }} />
          <h2>Application Summary</h2>
          <p style={{ color: 'var(--text-secondary)' }}>Please review your information before final submission.</p>
        </div>

        <div style={{ background: 'rgba(0,0,0,0.2)', borderRadius: '12px', padding: '1.5rem', marginBottom: '1.5rem' }}>
          <h3 style={{ color: 'var(--accent-primary)', marginBottom: '1rem' }}>Selected Service</h3>
          <p><strong>Service:</strong> {formData.service}</p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginBottom: '1.5rem' }}>
          <div style={{ background: 'rgba(0,0,0,0.2)', borderRadius: '12px', padding: '1.5rem' }}>
            <h3 style={{ color: 'var(--accent-primary)', marginBottom: '1rem' }}>Contact Information</h3>
            <p><strong>Name:</strong> {formData.contact.name}</p>
            <p><strong>Email:</strong> {formData.contact.email}</p>
            <p><strong>Phone:</strong> {formData.contact.phone}</p>
            <p><strong>DOB:</strong> {formData.contact.dob}</p>
            <p><strong>Gender:</strong> {formData.contact.gender}</p>
            <p><strong>Born in Australia:</strong> {formData.contact.bornInAustralia}</p>
            
            {formData.contact.bornInAustralia === 'Yes' && (
              <p><strong>Occupation:</strong> {formData.conditional.occupation}</p>
            )}
            
            {formData.contact.bornInAustralia === 'No' && (
              <>
                <p><strong>Started Living in Aus:</strong> {formData.conditional.startedLiving}</p>
                <p><strong>Address:</strong> {formData.conditional.address}</p>
              </>
            )}
          </div>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <div style={{ background: 'rgba(0,0,0,0.2)', borderRadius: '12px', padding: '1.5rem', flex: 1 }}>
              <h3 style={{ color: 'var(--accent-primary)', marginBottom: '1rem' }}>Case Details</h3>
              <p style={{ marginBottom: '0.5rem' }}><strong>Regards Aus as permanent home:</strong> {formData.caseDetails.livesIndefinitely}</p>
              <p><strong>Document:</strong> {formData.caseDetails.document || 'None'}</p>
            </div>

            <div style={{ background: 'rgba(0,0,0,0.2)', borderRadius: '12px', padding: '1.5rem', flex: 1 }}>
              <h3 style={{ color: 'var(--accent-primary)', marginBottom: '1rem' }}>Marriage Information</h3>
              <p><strong>Date:</strong> {formData.marriage.date}</p>
              <p><strong>City:</strong> {formData.marriage.city}</p>
              <p><strong>Document:</strong> {formData.marriage.document || 'None'}</p>
            </div>
          </div>
        </div>

        <div className="btn-group" style={{ marginTop: '2rem' }}>
          <button onClick={handleBack} className="btn btn-secondary">
            <ArrowLeft size={18} style={{ marginRight: '0.5rem' }} /> Edit Details
          </button>
          
          <button onClick={handleSubmit} className="btn btn-primary" style={{ background: 'var(--success)' }}>
            Submit Application <CheckCircle size={18} style={{ marginLeft: '0.5rem' }} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default SummaryPage;
