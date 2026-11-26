import { BrowserRouter as Router, Route, Routes, useLocation } from 'react-router-dom';
import React, { Suspense, useEffect } from 'react';
import Home from './pages/Home';
import './i18n';
import { AuthProvider } from './services/authContext';
import { ThemeProvider } from './services/themeContext';
import Header from './components/Header';
import Footer from './components/Footer';

const Projects = React.lazy(() => import('./pages/Projects'));
const Resume = React.lazy(() => import('./pages/Resume'));

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [pathname]);
  return null;
}

function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <Router>
          <ScrollToTop />
          <Header />
          <main style={{ flex: 1, backgroundColor: 'var(--bg-canvas)' }}>
            <Suspense
              fallback={
                <div
                  style={{
                    maxWidth: 1120,
                    margin: '60px auto',
                    padding: '0 20px',
                    fontFamily: 'var(--font-mono)',
                    color: 'var(--text-muted)',
                  }}
                >
                  Loading...
                </div>
              }
            >
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/projects" element={<Projects />} />
                <Route path="/resume" element={<Resume />} />
              </Routes>
            </Suspense>
          </main>
          <Footer />
        </Router>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;
