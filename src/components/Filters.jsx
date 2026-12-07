const unique = (items, key) => [...new Set(items.map(i => i[key]).filter(Boolean))].sort();

export default function Filters({ items, filters, onChange, onClear }) {
  const set = (key, value) => onChange({ ...filters, [key]: value });
  return (
    <form className="filters" role="search" onSubmit={e => e.preventDefault()}>
      <label>Search
        <input id="search" type="search" value={filters.query} onChange={e => set('query', e.target.value)} />
      </label>
      {['type', 'location'].map(key => (
        <label key={key}>{key === 'type' ? 'Type' : 'Location'}
          <select id={key} value={filters[key]} onChange={e => set(key, e.target.value)}>
            <option value="">All</option>
            {unique(items, key).map(v => <option key={v}>{v}</option>)}
          </select>
        </label>
      ))}
      <label className="check">
        <input id="savedOnly" type="checkbox" checked={filters.savedOnly} onChange={e => set('savedOnly', e.target.checked)} />
        Saved only
      </label>
      <button type="button" onClick={onClear}>Clear filters</button>
    </form>
  );
}
