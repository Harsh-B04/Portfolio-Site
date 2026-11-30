import { useEffect, useState } from 'react';
import { person } from '../data/site.js';
import useFocusTrap from '../hooks/useFocusTrap.js';
import { buttonClass } from './ui/index.jsx';

export default function CvModal({ open, onClose }) {
  const ref = useFocusTrap(open, onClose);
  const [missing, setMissing] = useState(false);
  useEffect(() => {
    if (!open) return;
    fetch(person.cvPath, { method: 'HEAD' })
      .then((r) => setMissing(!r.ok || !(r.headers.get('content-type') || '').includes('pdf')))
      .catch(() => {});
  }, [open]);
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[rgba(2,3,7,.82)] p-4" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div ref={ref} role="dialog" aria-modal="true" aria-labelledby="cv-title" className="panel flex max-h-[92vh] w-full max-w-[760px] flex-col !bg-panel-solid">
        <div className="flex items-center justify-between border-b border-line px-[18px] py-3.5">
          <h2 id="cv-title" className="label">CV · {person.name} · PDF</h2>
          <button type="button" className={buttonClass('ghost', '!min-h-touch px-3.5')} onClick={onClose} aria-label="Close CV">Close</button>
        </div>
        {missing ? <p className="px-[18px] py-10 text-muted">The CV couldn't be loaded. Email {person.email} for a copy.</p> : <iframe src={`${person.cvPath}#view=FitH`} title={`${person.name} CV preview`} tabIndex={-1} className="h-[70vh] w-full border-0 bg-white" />}
        <div className="flex justify-end gap-2.5 border-t border-line px-[18px] py-4">
          <a className={buttonClass('ghost')} href={person.cvPath} target="_blank" rel="noopener noreferrer">Open in new tab ↗</a>
          <a className={buttonClass('primary')} href={person.cvPath} download>Download PDF</a>
        </div>
      </div>
    </div>
  );
}
