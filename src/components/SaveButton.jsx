export default function SaveButton({ title, saved, onSave }) {
  return (
    <button type="button" className={saved ? 'save is-saved' : 'save'} onClick={onSave} aria-label={`${saved ? 'Unsave' : 'Save'} ${title}`}>
      {saved ? '★ Unsave' : '☆ Save'}
    </button>
  );
}
