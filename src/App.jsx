import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { FormProvider } from './context/FormContext';
import AuthPage from './pages/AuthPage';
import ServiceSelection from './pages/ServiceSelection';
import FormFlow from './pages/FormFlow';
import SummaryPage from './pages/SummaryPage';
import ThankYouPage from './pages/ThankYouPage';

// Protected Route Component
const ProtectedRoute = ({ children }) => {
  const { user } = useAuth();
  if (!user) return <Navigate to="/" replace />;
  return children;
};

function App() {
  return (
    <AuthProvider>
      <FormProvider>
        <Router>
          <div className="app-layout">
            <Routes>
              <Route path="/" element={<AuthPage />} />
              <Route path="/services" element={
                <ProtectedRoute>
                  <ServiceSelection />
                </ProtectedRoute>
              } />
              <Route path="/form" element={
                <ProtectedRoute>
                  <FormFlow />
                </ProtectedRoute>
              } />
              <Route path="/summary" element={
                <ProtectedRoute>
                  <SummaryPage />
                </ProtectedRoute>
              } />
              <Route path="/success" element={
                <ProtectedRoute>
                  <ThankYouPage />
                </ProtectedRoute>
              } />
            </Routes>
          </div>
        </Router>
      </FormProvider>
    </AuthProvider>
  );
}

export default App;
