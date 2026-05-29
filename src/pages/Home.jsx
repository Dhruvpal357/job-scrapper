export default function Home({ onNavigate }) {
  return (
    <div className="home">
      <div className="home-hero">
        <h1 className="home-title">Job Scraper</h1>
        <p className="home-subtitle">
          Scrape job listings from LinkedIn and Naukri in seconds.
          Filter by location, experience, salary, and more — then export to CSV.
        </p>
      </div>

      <div className="home-cards">
        <div className="platform-card platform-card--linkedin">
          <div className="platform-card__icon">in</div>
          <h2>LinkedIn Jobs</h2>
          <p>Search by title, location, job type, experience level, and date posted. Supports remote filter.</p>
          <ul className="platform-card__features">
            <li>Job title &amp; location search</li>
            <li>Experience level filter</li>
            <li>Job type (full-time, contract…)</li>
            <li>Published date filter</li>
            <li>Remote only toggle</li>
          </ul>
          <button className="btn-platform btn-platform--linkedin" onClick={() => onNavigate('linkedin')}>
            Scrape LinkedIn →
          </button>
        </div>

        <div className="platform-card platform-card--naukri">
          <div className="platform-card__icon">N</div>
          <h2>Naukri Jobs</h2>
          <p>Search with smart URL-based location matching. Rich filters for salary, work mode, company type, and more.</p>
          <ul className="platform-card__features">
            <li>Keyword + location search</li>
            <li>Salary range filter (LPA)</li>
            <li>Work mode (remote, hybrid, office)</li>
            <li>Company type filter</li>
            <li>Freshness &amp; sort options</li>
          </ul>
          <button className="btn-platform btn-platform--naukri" onClick={() => onNavigate('naukri')}>
            Scrape Naukri →
          </button>
        </div>
      </div>
    </div>
  );
}
