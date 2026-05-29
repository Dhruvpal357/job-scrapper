import { LINKEDIN_COLS, NAUKRI_COLS } from '../columns.js';

function stripHtml(str) {
  return str ? str.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim() : '';
}

function CellValue({ colKey, value }) {
  if (!value && value !== 0) return <span className="empty">—</span>;
  if (colKey === 'jobDescription') {
    const text = stripHtml(String(value));
    return <span title={text} className="desc-cell">{text.slice(0, 120)}{text.length > 120 ? '…' : ''}</span>;
  }
  if (Array.isArray(value)) return <span>{value.join(', ')}</span>;
  const str = String(value);
  if (str.startsWith('http')) {
    return (
      <a href={str} target="_blank" rel="noreferrer" className="link">
        View
      </a>
    );
  }
  return <span>{str}</span>;
}

export default function JobTable({ jobs, platform }) {
  const cols = platform === 'linkedin' ? LINKEDIN_COLS : NAUKRI_COLS;

  return (
    <div className="table-wrapper">
      <table className="job-table">
        <thead>
          <tr>
            <th>#</th>
            {cols.map((c) => (
              <th key={c.key}>{c.label}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {jobs.map((job, i) => (
            <tr key={i} className={i % 2 === 0 ? 'row-even' : 'row-odd'}>
              <td>{i + 1}</td>
              {cols.map((c) => (
                <td key={c.key}>
                  <CellValue colKey={c.key} value={job[c.key]} />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
