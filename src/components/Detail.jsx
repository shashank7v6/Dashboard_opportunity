import { useEffect, useRef } from 'react';
import SaveButton from './SaveButton.jsx';

export default function Detail({ item, saved, onSave, onClose }) {
  const heading = useRef(null);
  useEffect(() => { heading.current.focus(); }, [item.id]);
  return (
    <aside className="detail" aria-labelledby="detail-title" onKeyDown={e => e.key === 'Escape' && onClose()}>
      <h2 id="detail-title" tabIndex={-1} ref={heading}>{item.title}</h2>
      <dl>
        <dt>Organisation</dt><dd>{item.organisation}</dd>
        <dt>Type</dt><dd>{item.type}</dd>
        <dt>Location</dt><dd>{item.location}</dd>
        <dt>Deadline</dt><dd>{item.deadline}</dd>
      </dl>
      <p>{item.description}</p>
      <div className="actions">
        <SaveButton title={item.title} saved={saved} onSave={onSave} />
        <button type="button" onClick={onClose}>Close details</button>
      </div>
    </aside>
  );
}
