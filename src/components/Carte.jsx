export default function Carte({ titre, description, categorie }) {
  return (
    <article style={{
      border: '1px solid #cbd5e1',
      borderRadius: '10px',
      padding: '1.25rem',
      backgroundColor: '#f8fafc',
      boxShadow: '0 2px 6px rgba(0, 0, 0, 0.06)'
    }}>
      <span style={{ fontSize: '0.8rem', fontWeight: 'bold', color: '#2563eb', textTransform: 'uppercase' }}>
        {categorie}
      </span>
      <h2 style={{ margin: '0.5rem 0', fontSize: '1.25rem' }}>{titre}</h2>
      <p style={{ margin: 0, color: '#475569' }}>{description}</p>
    </article>
  );
}