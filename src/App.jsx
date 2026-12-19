import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { ScrollToTop } from './components/ScrollToTop';
import { useToolPrefs } from './hooks/useToolPrefs';
import { useTheme } from './hooks/useTheme';

import { HomePage } from './pages/HomePage';
import { AllToolsPage } from './pages/AllToolsPage';
import { ToolDetailPage } from './pages/ToolDetailPage';
import { AboutPage } from './pages/AboutPage';
import { PrivacyPage } from './pages/PrivacyPage';
import { TermsPage } from './pages/TermsPage';
import { ContactPage } from './pages/ContactPage';
import { NotFoundPage } from './pages/NotFoundPage';

export default function App() {
  const { favorites, recentIds, isFavorite, toggleFavorite, recordRecent, clearRecent } =
    useToolPrefs();
  const { isDark, toggleTheme } = useTheme();

  return (
    <div className="min-h-screen bg-page text-ink transition-colors duration-150">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      <ScrollToTop />
      <Header isDark={isDark} onToggleTheme={toggleTheme} />
      <main id="main-content">
        <Routes>
          <Route
            path="/"
            element={
              <HomePage
                favorites={favorites}
                recentIds={recentIds}
                isFavorite={isFavorite}
                onToggleFavorite={toggleFavorite}
                onClearRecent={clearRecent}
              />
            }
          />
          <Route
            path="/tools"
            element={
              <AllToolsPage
                isFavorite={isFavorite}
                onToggleFavorite={toggleFavorite}
              />
            }
          />
          <Route
            path="/tools/:slug"
            element={
              <ToolDetailPage
                isFavorite={isFavorite}
                onToggleFavorite={toggleFavorite}
                onRecordRecent={recordRecent}
              />
            }
          />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/privacy" element={<PrivacyPage />} />
          <Route path="/terms" element={<TermsPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}
