import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useFormState } from '../context/FormContext';
import { ArrowRight, ArrowLeft, UploadCloud } from 'lucide-react';

const FormFlow = () => {
  const navigate = useNavigate();
  const { formData, updateFormData } = useFormState();
  const [step, setStep] = useState(1);
  const [validationErrors, setValidationErrors] = useState('');

  // Step state caches
  const [contact, setContact] = useState(formData.contact);
  const [conditional, setConditional] = useState(formData.conditional);
  const [caseDetails, setCaseDetails] = useState(formData.caseDetails);
  const [marriage, setMarriage] = useState(formData.marriage);

  const validateStep1 = () => {
    if (!contact.name || !contact.email || !contact.phone || !contact.dob || !contact.gender || !contact.bornInAustralia) {
      return 'Please fill out all basic contact information.';
    }
    if (contact.bornInAustralia === 'Yes' && !conditional.occupation) {
      return 'Please enter your occupation.';
    }
    if (contact.bornInAustralia === 'No' && (!conditional.startedLiving || !conditional.address)) {
      return 'Please enter when you started living in Australia and your address.';
    }
    return '';
  };

  const validateStep2 = () => {
    if (!caseDetails.livesIndefinitely) {
      return 'Please answer the residency question.';
    }
    if (!caseDetails.document) {
      return 'Please upload a supporting document.';
    }
    return '';
  };

  const validateStep3 = () => {
    if (!marriage.date || !marriage.city || !marriage.document) {
      return 'Please provide date of marriage, city, and upload the supporting document.';
    }
    return '';
  };

  const handleNext = () => {
    setValidationErrors('');
    if (step === 1) {
      const err = validateStep1();
      if (err) return setValidationErrors(err);
      updateFormData('contact', contact);
      updateFormData('conditional', conditional);
      setStep(2);
    } else if (step === 2) {
      const err = validateStep2();
      if (err) return setValidationErrors(err);
      updateFormData('caseDetails', caseDetails);
      setStep(3);
    }
  };

  const handleBack = () => {
    setValidationErrors('');
    if (step === 1) {
      navigate('/services');
    } else {
      setStep(step - 1);
    }
  };

  const handleSubmitFinal = () => {
    setValidationErrors('');
    const err = validateStep3();
    if (err) return setValidationErrors(err);
    updateFormData('marriage', marriage);
    navigate('/summary');
  };

  // Mock File Upload Handler
  const handleFileUpload = (section, file) => {
    if (section === 'case') {
      setCaseDetails({ ...caseDetails, document: file.name });
    } else if (section === 'marriage') {
      setMarriage({ ...marriage, document: file.name });
    }
  };

  return (
    <div className="page-container">
      <div className="glass-panel" style={{ position: 'relative' }}>
        <div style={{ position: 'absolute', top: '1.5rem', right: '2rem', color: 'var(--accent-primary)', fontWeight: 'bold' }}>
          Step {step} of 3
        </div>
        
        <h2 className="mb-4">
          {step === 1 && "Contact Information"}
          {step === 2 && "Case Details"}
          {step === 3 && "Marriage Information"}
        </h2>

        <div className="form-content fade-in" key={step}>
          
          {/* STEP 1 */}
          {step === 1 && (
            <>
              <div className="form-group">
                <label className="form-label">Full Name</label>
                <input type="text" className="form-input" value={contact.name} onChange={e => setContact({...contact, name: e.target.value})} />
              </div>
              <div className="form-group">
                 <label className="form-label">Email Address</label>
                 <input type="email" className="form-input" value={contact.email} onChange={e => setContact({...contact, email: e.target.value})} />
              </div>
              <div className="form-group">
                 <label className="form-label">Phone Number</label>
                 <input type="text" className="form-input" value={contact.phone} onChange={e => setContact({...contact, phone: e.target.value})} />
              </div>
              <div className="form-group">
                 <label className="form-label">Date of Birth</label>
                 <input type="date" className="form-input" value={contact.dob} onChange={e => setContact({...contact, dob: e.target.value})} />
              </div>
              
              <div className="form-group">
                <label className="form-label">Gender</label>
                <div className="radio-group">
                  <label className="radio-label">
                    <input type="radio" name="gender" value="Male" checked={contact.gender === 'Male'} onChange={e => setContact({...contact, gender: e.target.value})} /> Male
                  </label>
                  <label className="radio-label">
                    <input type="radio" name="gender" value="Female" checked={contact.gender === 'Female'} onChange={e => setContact({...contact, gender: e.target.value})} /> Female
                  </label>
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Were you born in Australia?</label>
                <div className="radio-group">
                  <label className="radio-label">
                    <input type="radio" name="bornAus" value="Yes" checked={contact.bornInAustralia === 'Yes'} onChange={e => setContact({...contact, bornInAustralia: e.target.value})} /> Yes
                  </label>
                  <label className="radio-label">
                    <input type="radio" name="bornAus" value="No" checked={contact.bornInAustralia === 'No'} onChange={e => setContact({...contact, bornInAustralia: e.target.value})} /> No
                  </label>
                </div>
              </div>

              {contact.bornInAustralia === 'Yes' && (
                <div className="form-group fade-in">
                  <label className="form-label">Occupation</label>
                  <input type="text" className="form-input" value={conditional.occupation} onChange={e => setConditional({...conditional, occupation: e.target.value})} />
                </div>
              )}

              {contact.bornInAustralia === 'No' && (
                <div className="fade-in">
                  <div className="form-group">
                    <label className="form-label">When did you start living in Australia?</label>
                    <input type="date" className="form-input" value={conditional.startedLiving} onChange={e => setConditional({...conditional, startedLiving: e.target.value})} />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Residential Address</label>
                    <input type="text" className="form-input" value={conditional.address} onChange={e => setConditional({...conditional, address: e.target.value})} />
                  </div>
                </div>
              )}
            </>
          )}

          {/* STEP 2 */}
          {step === 2 && (
            <>
              <div className="form-group">
                <label className="form-label" style={{ whiteSpace: 'normal', lineHeight: '1.5' }}>
                  Do you regard Australia as your home and intend to live indefinitely?
                </label>
                <div className="radio-group">
                  <label className="radio-label">
                    <input type="radio" name="indefinite" value="Yes" checked={caseDetails.livesIndefinitely === 'Yes'} onChange={e => setCaseDetails({...caseDetails, livesIndefinitely: e.target.value})} /> Yes
                  </label>
                  <label className="radio-label">
                    <input type="radio" name="indefinite" value="No" checked={caseDetails.livesIndefinitely === 'No'} onChange={e => setCaseDetails({...caseDetails, livesIndefinitely: e.target.value})} /> No
                  </label>
                </div>
              </div>

              <div className="form-group mt-4">
                <label className="form-label">Upload Supporting Document</label>
                <label className="file-drop-area" style={{ display: 'block', width: '100%' }}>
                  <input type="file" style={{ display: 'none' }} onChange={e => e.target.files[0] && handleFileUpload('case', e.target.files[0])} />
                  <UploadCloud size={32} color="var(--accent-primary)" style={{ marginBottom: '0.5rem' }} />
                  <div style={{ color: 'var(--text-secondary)' }}>
                    {caseDetails.document ? `Selected: ${caseDetails.document}` : 'Click to select a document or drag and drop'}
                  </div>
                </label>
              </div>
            </>
          )}

          {/* STEP 3 */}
          {step === 3 && (
            <>
              <div className="form-group">
                 <label className="form-label">Date of Marriage</label>
                 <input type="date" className="form-input" value={marriage.date} onChange={e => setMarriage({...marriage, date: e.target.value})} />
              </div>
              <div className="form-group">
                 <label className="form-label">City/Town</label>
                 <select className="form-input" value={marriage.city} onChange={e => setMarriage({...marriage, city: e.target.value})} style={{ WebkitAppearance: 'none', appearance: 'none', cursor: 'pointer' }}>
                   <option value="" disabled>-- Select City --</option>
                   <option value="Sydney" style={{ color: '#000' }}>Sydney</option>
                   <option value="Melbourne" style={{ color: '#000' }}>Melbourne</option>
                   <option value="Brisbane" style={{ color: '#000' }}>Brisbane</option>
                   <option value="Perth" style={{ color: '#000' }}>Perth</option>
                   <option value="Adelaide" style={{ color: '#000' }}>Adelaide</option>
                 </select>
              </div>

              <div className="form-group mt-4">
                <label className="form-label">Upload Marriage Certificate</label>
                <label className="file-drop-area" style={{ display: 'block', width: '100%' }}>
                  <input type="file" style={{ display: 'none' }} onChange={e => e.target.files[0] && handleFileUpload('marriage', e.target.files[0])} />
                  <UploadCloud size={32} color="var(--accent-primary)" style={{ marginBottom: '0.5rem' }} />
                  <div style={{ color: 'var(--text-secondary)' }}>
                    {marriage.document ? `Selected: ${marriage.document}` : 'Click to select a document or drag and drop'}
                  </div>
                </label>
              </div>
            </>
          )}

        </div>

        {validationErrors && <p className="error-text mb-4 mt-4">{validationErrors}</p>}

        <div className="btn-group">
          <button onClick={handleBack} className="btn btn-secondary">
            <ArrowLeft size={18} style={{ marginRight: '0.5rem' }} /> Back
          </button>
          
          {step < 3 ? (
            <button onClick={handleNext} className="btn btn-primary">
              Next <ArrowRight size={18} style={{ marginLeft: '0.5rem' }} />
            </button>
          ) : (
            <button onClick={handleSubmitFinal} className="btn btn-primary" style={{ background: 'var(--success)' }}>
              Review Summary <ArrowRight size={18} style={{ marginLeft: '0.5rem' }} />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default FormFlow;
