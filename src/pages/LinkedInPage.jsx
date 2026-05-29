import SearchForm from '../components/SearchForm.jsx';
import JobTable from '../components/JobTable.jsx';
import { useScraper } from '../hooks/useScraper.js';

export default function LinkedInPage({ onBack }) {
  const { jobs, statusMsg, loading, error, handleScrape, exportCSV } = useScraper('linkedin');

  return (
    <div className="scraper-page">
      <div className="page-header">
        <button className="btn-back" onClick={onBack}>← Back</button>
        <div className="page-header__title">
          <span className="page-badge page-badge--linkedin">in</span>
          <h2>LinkedIn Job Scraper</h2>
        </div>
      </div>

      <SearchForm platform="linkedin" onScrape={handleScrape} loading={loading} />

      {statusMsg && (
        <div className={`status-bar ${loading ? 'loading' : 'done'}`}>
          {loading && <span className="spinner" />}
          {statusMsg}
        </div>
      )}

      {error && <div className="error-bar">{error}</div>}

      {jobs.length > 0 && (
        <div className="results-header">
          <span className="results-count">{jobs.length} jobs found</span>
          <button className="btn-export" onClick={exportCSV}>Export CSV</button>
        </div>
      )}

      {jobs.length > 0 && <JobTable jobs={jobs} platform="linkedin" />}
    </div>
  );
}
