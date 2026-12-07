import { useEffect, useState } from 'react';
const KEY = 'saved-opportunities';
function read() {
  try {
    const v = JSON.parse(localStorage.getItem(KEY));
    return Array.isArray(v) ? v : [];
  } catch { return []; }
}
export function useSaved() {
  const [saved, setSaved] = useState(read);
  useEffect(() => {
    try { localStorage.setItem(KEY, JSON.stringify(saved)); } catch { /* storage unavailable */ }
  }, [saved]);
  const toggle = id => setSaved(s => s.includes(id) ? s.filter(x => x !== id) : [...s, id]);
  return [saved, toggle];
}
