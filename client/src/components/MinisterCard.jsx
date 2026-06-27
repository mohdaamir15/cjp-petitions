export default function MinisterCard({ minister, onPetition }) {
  return (
    <article className="minister-card">
      <div className="minister-photo-wrap">
        <img
          className="minister-photo"
          src={minister.image}
          alt={minister.name}
          loading="lazy"
          onError={(e) => {
            e.target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(minister.name)}&size=400&background=1a1f36&color=fff`;
          }}
        />
        <span className="category-tag">{minister.category}</span>
      </div>
      <div className="minister-info">
        <h3>{minister.name}</h3>
        <p className="minister-title">{minister.title}</p>
        <button type="button" className="petition-btn" onClick={onPetition}>
          Write Petition
        </button>
      </div>
    </article>
  );
}
