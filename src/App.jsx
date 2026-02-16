import React from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import BuildTrack from './components/BuildTrack';
import ProofPage from './pages/ProofPage';
import Navbar from './components/Navbar';
import HomePage from './pages/HomePage';
import BuilderPage from './pages/BuilderPage';
import PreviewPage from './pages/PreviewPage';
import AppProofPage from './pages/AppProofPage';
import './index.css';

// Simple Error Boundary
class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }
  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }
  render() {
    if (this.state.hasError) {
      return (
        <div style={{ padding: '40px', color: '#8B0000', textAlign: 'center' }}>
          <h1>Something went wrong.</h1>
          <pre>{this.state.error?.message}</pre>
          <button onClick={() => window.location.reload()} className="kn-btn kn-btn--primary">Reload Page</button>
        </div>
      );
    }
    return this.props.children;
  }
}

// Helper to wrap app pages with Navbar
const AppWrapper = ({ children }) => {
  const location = useLocation();
  const isBuildTrack = location.pathname.startsWith('/rb/');

  return (
    <div className="kn-app">
      {!isBuildTrack && <Navbar />}
      {children}
    </div>
  );
};

function App() {
  return (
    <ErrorBoundary>
      <BrowserRouter>
        <AppWrapper>
          <Routes>
            {/* Build Track Routes */}
            <Route path="/rb/:stepId" element={<BuildTrack />} />
            <Route path="/rb/proof" element={<ProofPage />} />

            {/* Web App Routes */}
            <Route path="/" element={<HomePage />} />
            <Route path="/builder" element={<BuilderPage />} />
            <Route path="/preview" element={<PreviewPage />} />
            <Route path="/proof" element={<AppProofPage />} />

            {/* Fallback */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </AppWrapper>
      </BrowserRouter>
    </ErrorBoundary>
  );
}

export default App;
