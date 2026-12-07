import SaveButton from './SaveButton.jsx';

export default function OpportunityCard({ item, saved, selected, onOpen, onSave }) {
  return (
    <li>
      <article className={selected ? 'card selected' : 'card'}>
        <h2>{item.title}</h2>
        <p>{item.organisation}</p>
        <p className="meta">{item.type} · {item.location}</p>
        <div className="actions">
          <button type="button" id={`open-${item.id}`} onClick={onOpen} aria-label={`View details for ${item.title}`}>View details</button>
          <SaveButton title={item.title} saved={saved} onSave={onSave} />
        </div>
      </article>
    </li>
  );
}
