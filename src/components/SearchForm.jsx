import { useState, useEffect } from 'react';

const LINKEDIN_JOB_TYPES = [
  { value: '', label: 'Any' },
  { value: 'full-time', label: 'Full Time' },
  { value: 'part-time', label: 'Part Time' },
  { value: 'contract', label: 'Contract' },
  { value: 'temporary', label: 'Temporary' },
  { value: 'internship', label: 'Internship' },
];

const LINKEDIN_EXP_LEVELS = [
  { value: '', label: 'Any' },
  { value: '1', label: 'Internship' },
  { value: '2', label: 'Entry Level' },
  { value: '3', label: 'Associate' },
  { value: '4', label: 'Mid-Senior' },
  { value: '5', label: 'Director' },
];

const LINKEDIN_PUBLISHED = [
  { value: '', label: 'Any Time' },
  { value: 'r86400', label: 'Past 24 Hours' },
  { value: 'r604800', label: 'Past Week' },
  { value: 'r2592000', label: 'Past Month' },
];

const NAUKRI_EXP_LEVELS = [
  { value: 'all', label: 'All Experience' },
  { value: '0', label: 'Fresher (0 yr)' },
  { value: '1', label: '1 Year' },
  { value: '2', label: '2 Years' },
  { value: '3', label: '3 Years' },
  { value: '5', label: '5 Years' },
  { value: '7', label: '7 Years' },
  { value: '10', label: '10 Years' },
  { value: '15', label: '15 Years' },
  { value: '20', label: '20+ Years' },
];

const NAUKRI_FRESHNESS = [
  { value: 'all', label: 'All Time' },
  { value: '1', label: 'Last 1 Day' },
  { value: '3', label: 'Last 3 Days' },
  { value: '7', label: 'Last Week' },
  { value: '15', label: 'Last 2 Weeks' },
  { value: '30', label: 'Last Month' },
];

const NAUKRI_SORT_BY = [
  { value: 'relevance', label: 'Relevance' },
  { value: 'date', label: 'Date' },
];

const NAUKRI_WORK_MODES = [
  { value: 'office', label: 'Work from Office' },
  { value: 'remote', label: 'Remote' },
  { value: 'hybrid', label: 'Hybrid' },
  { value: 'temporary_wfh', label: 'Temporary WFH' },
];

const NAUKRI_SALARY_RANGES = [
  { value: '0to3', label: '0–3 LPA' },
  { value: '3to6', label: '3–6 LPA' },
  { value: '6to10', label: '6–10 LPA' },
  { value: '10to15', label: '10–15 LPA' },
  { value: '15to25', label: '15–25 LPA' },
  { value: '25to50', label: '25–50 LPA' },
  { value: '50to75', label: '50–75 LPA' },
  { value: '75to100', label: '75L–1 Cr' },
];

const NAUKRI_COMPANY_TYPES = [
  { value: 'Foreign MNC', label: 'Foreign MNC' },
  { value: 'Indian MNC', label: 'Indian MNC' },
  { value: 'Startup', label: 'Startup' },
  { value: 'Mid-Sized Company', label: 'Mid-Sized' },
  { value: 'Large Indian Company', label: 'Large Indian' },
];

const NAUKRI_POSTED_BY = [
  { value: '', label: 'All' },
  { value: 'Company Jobs', label: 'Company' },
  { value: 'Consultant Jobs', label: 'Consultant' },
];

const DEFAULTS = {
  linkedin: {
    keyword: 'FMCG BEVERAGES Head of Sales',
    location: 'Mumbai, Maharashtra, India',
    maxJobs: 100,
    remote: false,
    jobType: 'full-time',
    experienceLevel: '5',
    publishedAt: 'r86400',
  },
  naukri: {
    keyword: 'Head of Sales FMCG',
    location: 'Mumbai',
    maxJobs: 100,
    freshness: 'all',
    sortBy: 'relevance',
    experience: 'all',
    workMode: [],
    salaryRange: [],
    companyType: [],
    postedBy: '',
    fetchDetails: false,
  },
};

function CheckGroup({ options, selected = [], onToggle }) {
  return (
    <div className="check-group">
      {options.map((o) => (
        <label key={o.value} className="check-item">
          <input
            type="checkbox"
            checked={selected.includes(o.value)}
            onChange={() => onToggle(o.value)}
          />
          {o.label}
        </label>
      ))}
    </div>
  );
}

export default function SearchForm({ platform, onScrape, loading }) {
  const [form, setForm] = useState(DEFAULTS[platform]);

  useEffect(() => { setForm(DEFAULTS[platform]); }, [platform]);

  const set = (key, val) => setForm((f) => ({ ...f, [key]: val }));

  const toggleArr = (key, val) =>
    setForm((f) => {
      const arr = f[key] || [];
      return {
        ...f,
        [key]: arr.includes(val) ? arr.filter((v) => v !== val) : [...arr, val],
      };
    });

  const handleSubmit = (e) => {
    e.preventDefault();
    onScrape(form);
  };

  return (
    <form className="search-form" onSubmit={handleSubmit}>
      {/* ── Row 1: Basic ── */}
      <div className="form-row">
        <div className="form-group">
          <label>Keyword / Job Title</label>
          <input
            type="text"
            value={form.keyword}
            onChange={(e) => set('keyword', e.target.value)}
            placeholder="e.g. Head of Sales"
            required
          />
        </div>
        <div className="form-group">
          <label>Location</label>
          <input
            type="text"
            value={form.location}
            onChange={(e) => set('location', e.target.value)}
            placeholder="e.g. Mumbai, India"
            required
          />
        </div>
        <div className="form-group form-group--sm">
          <label>Max Jobs</label>
          <input
            type="number"
            min={50}
            max={500}
            value={form.maxJobs}
            onChange={(e) => set('maxJobs', e.target.value)}
          />
        </div>
      </div>

      {/* ── Row 2: Sort / Date / Experience ── */}
      <div className="form-row">
        <div className="form-group">
          <label>Experience Level</label>
          <select
            value={platform === 'linkedin' ? form.experienceLevel : form.experience}
            onChange={(e) =>
              set(platform === 'linkedin' ? 'experienceLevel' : 'experience', e.target.value)
            }
          >
            {(platform === 'linkedin' ? LINKEDIN_EXP_LEVELS : NAUKRI_EXP_LEVELS).map((o) => (
              <option key={o.value} value={o.value}>{o.label}</option>
            ))}
          </select>
        </div>

        {platform === 'linkedin' && (
          <>
            <div className="form-group">
              <label>Job Type</label>
              <select value={form.jobType} onChange={(e) => set('jobType', e.target.value)}>
                {LINKEDIN_JOB_TYPES.map((o) => (
                  <option key={o.value} value={o.value}>{o.label}</option>
                ))}
              </select>
            </div>
            <div className="form-group">
              <label>Published</label>
              <select value={form.publishedAt} onChange={(e) => set('publishedAt', e.target.value)}>
                {LINKEDIN_PUBLISHED.map((o) => (
                  <option key={o.value} value={o.value}>{o.label}</option>
                ))}
              </select>
            </div>
            <div className="form-group form-group--checkbox">
              <label>
                <input
                  type="checkbox"
                  checked={form.remote}
                  onChange={(e) => set('remote', e.target.checked)}
                />
                Remote Only
              </label>
            </div>
          </>
        )}

        {platform === 'naukri' && (
          <>
            <div className="form-group">
              <label>Freshness</label>
              <select value={form.freshness} onChange={(e) => set('freshness', e.target.value)}>
                {NAUKRI_FRESHNESS.map((o) => (
                  <option key={o.value} value={o.value}>{o.label}</option>
                ))}
              </select>
            </div>
            <div className="form-group">
              <label>Sort By</label>
              <select value={form.sortBy} onChange={(e) => set('sortBy', e.target.value)}>
                {NAUKRI_SORT_BY.map((o) => (
                  <option key={o.value} value={o.value}>{o.label}</option>
                ))}
              </select>
            </div>
            <div className="form-group">
              <label>Posted By</label>
              <select value={form.postedBy} onChange={(e) => set('postedBy', e.target.value)}>
                {NAUKRI_POSTED_BY.map((o) => (
                  <option key={o.value} value={o.value}>{o.label}</option>
                ))}
              </select>
            </div>
          </>
        )}
      </div>

      {/* ── Naukri-only rows ── */}
      {platform === 'naukri' && (
        <>
          <div className="form-section-label">Work Mode</div>
          <div className="form-row form-row--checks">
            <CheckGroup
              options={NAUKRI_WORK_MODES}
              selected={form.workMode}
              onToggle={(v) => toggleArr('workMode', v)}
            />
          </div>

          <div className="form-section-label">Salary Range</div>
          <div className="form-row form-row--checks">
            <CheckGroup
              options={NAUKRI_SALARY_RANGES}
              selected={form.salaryRange}
              onToggle={(v) => toggleArr('salaryRange', v)}
            />
          </div>

          <div className="form-section-label">Company Type</div>
          <div className="form-row form-row--checks">
            <CheckGroup
              options={NAUKRI_COMPANY_TYPES}
              selected={form.companyType}
              onToggle={(v) => toggleArr('companyType', v)}
            />
            <div className="form-group form-group--checkbox" style={{ marginLeft: 'auto' }}>
              <label>
                <input
                  type="checkbox"
                  checked={form.fetchDetails}
                  onChange={(e) => set('fetchDetails', e.target.checked)}
                />
                Fetch Full Details
              </label>
            </div>
          </div>
        </>
      )}

      <button type="submit" className="btn-scrape" disabled={loading}>
        {loading ? 'Scraping...' : `Scrape ${platform === 'linkedin' ? 'LinkedIn' : 'Naukri'}`}
      </button>
    </form>
  );
}
