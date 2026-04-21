import React, { Suspense, lazy } from 'react';
import './App.css';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { PortfolioProvider } from './context/PortfolioContext';
import { AuthProvider } from './context/AuthContext';
import { Toaster } from './components/ui/sonner';
import RequireAuth from './components/RequireAuth';

const Landing = lazy(() => import('./pages/Landing'));
const ThemeSelection = lazy(() => import('./pages/ThemeSelection'));
const Editor = lazy(() => import('./pages/Editor'));
const PreviewMode = lazy(() => import('./pages/PreviewMode'));
const PublishedPortfolio = lazy(() => import('./pages/PublishedPortfolio'));
const Dashboard = lazy(() => import('./pages/Dashboard'));
const SignIn = lazy(() => import('./pages/SignIn'));
const Deploy = lazy(() => import('./pages/Deploy'));

const Loader = () => (
  <div className="min-h-screen flex items-center justify-center bg-[#0F0E0C]">
    <div className="flex items-center gap-3 text-[#D4AF7A]">
      <div className="w-2 h-2 rounded-full bg-[#D4AF7A] animate-pulse"></div>
      <span className="font-display italic">Folio</span>
    </div>
  </div>
);

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <AuthProvider>
          <PortfolioProvider>
            <Suspense fallback={<Loader />}>
              <Routes>
                <Route path="/" element={<Landing />} />
                <Route path="/signin" element={<SignIn />} />
                <Route path="/themes" element={<ThemeSelection />} />
                <Route path="/editor" element={<RequireAuth><Editor /></RequireAuth>} />
                <Route path="/preview" element={<RequireAuth><PreviewMode /></RequireAuth>} />
                <Route path="/dashboard" element={<RequireAuth><Dashboard /></RequireAuth>} />
                <Route path="/deploy" element={<RequireAuth><Deploy /></RequireAuth>} />
                <Route path="/p/:slug" element={<PublishedPortfolio />} />
              </Routes>
            </Suspense>
            <Toaster position="bottom-right" theme="dark" />
          </PortfolioProvider>
        </AuthProvider>
      </BrowserRouter>
    </div>
  );
}

export default App;
