import { useEffect, useState } from 'react';
import { parseCSV } from './csv.js';
import { useSaved } from './useSaved.js';
import Filters from './components/Filters.jsx';
import OpportunityCard from './components/OpportunityCard.jsx';
import Detail from './components/Detail.jsx';

const EMPTY = { query: '', type: '', location: '', savedOnly: false };

export default function App() {
  const [items, setItems] = useState([]);
  const [status, setStatus] = useState('loading');
  const [filters, setFilters] = useState(EMPTY);
  const [selectedId, setSelectedId] = useState(null);
  const [saved, toggleSaved] = useSaved();
  const [message, setMessage] = useState('');

  useEffect(() => {
    fetch(`${import.meta.env.BASE_URL}opportunities.csv`)
      .then(r => { if (!r.ok) throw new Error(r.status); return r.text(); })
      .then(t => { setItems(parseCSV(t)); setStatus('ready'); })
      .catch(() => setStatus('error'));
  }, []);

  const q = filters.query.trim().toLowerCase();
  const visible = items.filter(o =>
    (!q || `${o.title} ${o.organisation} ${o.description}`.toLowerCase().includes(q)) &&
    (!filters.type || o.type === filters.type) &&
    (!filters.location || o.location === filters.location) &&
    (!filters.savedOnly || saved.includes(o.id)));
  const selected = items.find(o => o.id === selectedId);

  useEffect(() => {
    if (!message) return;
    const timer = setTimeout(() => setMessage(''), 4000);
    return () => clearTimeout(timer);
  }, [message]);

  function handleSave(item) {
    setMessage(`${saved.includes(item.id) ? 'Removed' : 'Saved'}: ${item.title}`);
    toggleSaved(item.id);
  }
  function closeDetail() {
    const id = selectedId;
    setSelectedId(null);
    requestAnimationFrame(() =>
      (document.getElementById(`open-${id}`) || document.getElementById('search'))?.focus());
  }

  return (
    <main>
      <h1>Opportunity Dashboard</h1>
      <Filters items={items} filters={filters} onChange={setFilters} onClear={() => setFilters(EMPTY)} />
      <p role="status" className="count">{status === 'ready' && `${visible.length} of ${items.length} shown`}</p>
      <p role="status" className="toast">{message}</p>
      {status === 'loading' && <p>Loading opportunities…</p>}
      {status === 'error' && <p role="alert">Could not load opportunities.csv. Reload to try again.</p>}
      <div className={selected ? 'layout open' : 'layout'}>
        <section aria-label="Results">
          {status === 'ready' && visible.length === 0 ? (
            <div className="empty">
              <p>{items.length === 0 ? 'The data file has no opportunities.'
                : filters.savedOnly && saved.length === 0 ? 'You have not saved anything yet.'
                : 'No opportunities match these filters.'}</p>
              <button onClick={() => { setFilters(EMPTY); document.getElementById('search').focus(); }}>Clear filters</button>
            </div>
          ) : (
            <ul className="cards">
              {visible.map(o => (
                <OpportunityCard key={o.id} item={o} saved={saved.includes(o.id)}
                  selected={o.id === selectedId} onOpen={() => setSelectedId(o.id)} onSave={() => handleSave(o)} />
              ))}
            </ul>
          )}
        </section>
        {selected && <Detail item={selected} saved={saved.includes(selected.id)} onSave={() => handleSave(selected)} onClose={closeDetail} />}
      </div>
    </main>
  );
}
