import { useState, useRef } from 'react';
import { LINKEDIN_COLS, NAUKRI_COLS } from '../columns.js';

const APIFY_BASE = 'https://api.apify.com/v2';

const ACTOR_IDS = {
  linkedin: 'BHzefUZlZRKWxkTck',
  naukri: 'alpcnRV9YI9lYVPWk',
};

function naukriSlug(s) {
  return s.toLowerCase().trim().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '');
}

function buildPayload(platform, form) {
  const base = { proxy: { useApifyProxy: true } };
  if (platform === 'linkedin') {
    return {
      ...base,
      title: form.keyword,
      location: form.location,
      rows: Number(form.maxJobs) || 20,
      ...(form.remote && { remote: true }),
      ...(form.jobType && { jobType: form.jobType }),
      ...(form.experienceLevel && { experienceLevel: form.experienceLevel }),
      ...(form.publishedAt && { publishedAt: form.publishedAt }),
    };
  }

  const kw = form.keyword?.trim();
  const loc = form.location?.trim();
  let searchUrl;
  if (kw && loc) {
    searchUrl = `https://www.naukri.com/${naukriSlug(kw)}-jobs-in-${naukriSlug(loc)}`;
  } else if (loc) {
    searchUrl = `https://www.naukri.com/jobs-in-${naukriSlug(loc)}`;
  } else if (kw) {
    searchUrl = `https://www.naukri.com/${naukriSlug(kw)}-jobs`;
  }

  return {
    ...(searchUrl ? { searchUrl } : { keyword: kw }),
    fetchDetails: form.fetchDetails || false,
    maxJobs: Number(form.maxJobs) || 100,
    freshness: form.freshness || 'all',
    sortBy: form.sortBy || 'relevance',
    experience: form.experience || 'all',
    ...(form.workMode?.length && { workMode: form.workMode }),
    ...(form.salaryRange?.length && { salaryRange: form.salaryRange }),
    ...(form.companyType?.length && { companyType: form.companyType }),
    ...(form.postedBy && { postedBy: [form.postedBy] }),
  };
}

function stripHtml(str) {
  return str ? str.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim() : '';
}

export function useScraper(platform) {
  const [jobs, setJobs] = useState([]);
  const [statusMsg, setStatusMsg] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const apiKey = import.meta.env.VITE_APIFY_API_KEY || '';
  const pollRef = useRef(null);

  const headers = {
    Authorization: `Bearer ${apiKey}`,
    'Content-Type': 'application/json',
  };

  const stopPolling = () => {
    if (pollRef.current) clearInterval(pollRef.current);
  };

  const fetchResults = async (datasetId) => {
    try {
      setStatusMsg('Fetching results...');
      const res = await fetch(
        `${APIFY_BASE}/datasets/${datasetId}/items?clean=true&format=json`,
        { headers }
      );
      const data = await res.json();
      setJobs(data);
      setStatusMsg(`Done — ${data.length} jobs found.`);
    } catch {
      setError('Failed to fetch results.');
    } finally {
      setLoading(false);
    }
  };

  const pollStatus = (runId) => {
    pollRef.current = setInterval(async () => {
      try {
        const res = await fetch(`${APIFY_BASE}/actor-runs/${runId}`, { headers });
        const data = await res.json();
        const status = data.data.status;
        setStatusMsg(`Status: ${status}`);

        if (status === 'SUCCEEDED') {
          stopPolling();
          fetchResults(data.data.defaultDatasetId);
        } else if (['FAILED', 'ABORTED', 'TIMED-OUT'].includes(status)) {
          stopPolling();
          setLoading(false);
          setError(`Run ${status.toLowerCase()}.`);
        }
      } catch {
        stopPolling();
        setLoading(false);
        setError('Failed to check run status.');
      }
    }, 10000);
  };

  const handleScrape = async (form) => {
    if (!apiKey) {
      setError('VITE_APIFY_API_KEY is not set in your .env file.');
      return;
    }
    stopPolling();
    setError('');
    setJobs([]);
    setLoading(true);
    setStatusMsg('Starting scrape...');

    try {
      const payload = buildPayload(platform, form);
      const res = await fetch(`${APIFY_BASE}/acts/${ACTOR_IDS[platform]}/runs`, {
        method: 'POST',
        headers,
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        const err = await res.json();
        throw new Error(err?.error?.message || `HTTP ${res.status}`);
      }

      const data = await res.json();
      setStatusMsg(`Run started (${data.data.id}). Waiting for completion...`);
      pollStatus(data.data.id);
    } catch (e) {
      setLoading(false);
      setError(`Scrape failed: ${e.message}`);
    }
  };

  const exportCSV = () => {
    if (!jobs.length) return;
    const cols = platform === 'linkedin' ? LINKEDIN_COLS : NAUKRI_COLS;
    const escape = (v) => {
      const str = String(v ?? '');
      const clean = str.startsWith('<') ? stripHtml(str) : str;
      return `"${clean.replace(/"/g, '""')}"`;
    };
    const csv = [
      cols.map((c) => `"${c.label}"`).join(','),
      ...jobs.map((j) => cols.map((c) => escape(j[c.key])).join(',')),
    ].join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${platform}_jobs_${Date.now()}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return { jobs, statusMsg, loading, error, handleScrape, exportCSV };
}
