import { useState } from 'react';
import Home from './pages/Home.jsx';
import LinkedInPage from './pages/LinkedInPage.jsx';
import NaukriPage from './pages/NaukriPage.jsx';

export default function App() {
  const [page, setPage] = useState('home');

  return (
    <div className="app">
      <header className="app-header">
        <button className="app-header__logo" onClick={() => setPage('home')}>
          Job Scraper
        </button>
        <nav className="app-header__nav">
          <button
            className={`nav-link ${page === 'linkedin' ? 'active' : ''}`}
            onClick={() => setPage('linkedin')}
          >
            LinkedIn
          </button>
          <button
            className={`nav-link ${page === 'naukri' ? 'active' : ''}`}
            onClick={() => setPage('naukri')}
          >
            Naukri
          </button>
        </nav>
      </header>

      <main className="app-main">
        {page === 'home' && <Home onNavigate={setPage} />}
        {page === 'linkedin' && <LinkedInPage onBack={() => setPage('home')} />}
        {page === 'naukri' && <NaukriPage onBack={() => setPage('home')} />}
      </main>
    </div>
  );
}
