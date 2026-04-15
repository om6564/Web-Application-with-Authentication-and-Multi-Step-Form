import React, { createContext, useState, useEffect, useContext } from 'react';

const FormContext = createContext();

export const useFormState = () => useContext(FormContext);

export const FormProvider = ({ children }) => {
  const [formData, setFormData] = useState(() => {
    const savedData = localStorage.getItem('multiStepFormData');
    return savedData ? JSON.parse(savedData) : {
      service: '',
      contact: {
        name: '',
        email: '',
        phone: '',
        dob: '',
        gender: '',
        bornInAustralia: ''
      },
      conditional: {
        occupation: '',
        startedLiving: '',
        address: ''
      },
      caseDetails: {
        livesIndefinitely: '',
        document: null
      },
      marriage: {
        date: '',
        city: '',
        document: null
      }
    };
  });

  useEffect(() => {
    localStorage.setItem('multiStepFormData', JSON.stringify(formData));
  }, [formData]);

  const updateFormData = (section, data) => {
    setFormData(prev => ({
      ...prev,
      [section]: { ...prev[section], ...data }
    }));
  };

  const setService = (service) => {
    setFormData(prev => ({ ...prev, service }));
  };

  const clearForm = () => {
    localStorage.removeItem('multiStepFormData');
    setFormData({
      service: '',
      contact: {
        name: '', email: '', phone: '', dob: '', gender: '', bornInAustralia: ''
      },
      conditional: {
        occupation: '', startedLiving: '', address: ''
      },
      caseDetails: {
        livesIndefinitely: '', document: null
      },
      marriage: {
        date: '', city: '', document: null
      }
    });
  };

  return (
    <FormContext.Provider value={{ formData, updateFormData, setService, clearForm }}>
      {children}
    </FormContext.Provider>
  );
};
