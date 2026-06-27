import { useState } from 'react';

export default function PetitionModal({ minister, onClose }) {
  const [form, setForm] = useState({
    authorName: '',
    authorEmail: '',
    title: '',
    body: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setSubmitting(true);
    setError('');

    try {
      const res = await fetch('/api/petitions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ministerId: minister.id,
          ...form,
        }),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || 'Failed to submit petition');
      }

      setSubmitted(true);
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <img
            className="modal-minister-photo"
            src={minister.image}
            alt={minister.name}
            onError={(e) => {
              e.target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(minister.name)}&size=144&background=1a1f36&color=fff`;
            }}
          />
          <div className="modal-header-text">
            <h2>Petition to {minister.name}</h2>
            <p>{minister.title}</p>
          </div>
          <button type="button" className="close-btn" onClick={onClose} aria-label="Close">
            &times;
          </button>
        </div>

        {submitted ? (
          <div className="success-message">
            <h3>Petition Submitted!</h3>
            <p>
              Your petition to {minister.name} ({minister.category}) has been recorded.
            </p>
            <button type="button" className="submit-btn" onClick={onClose}>
              Close
            </button>
          </div>
        ) : (
          <form className="petition-form" onSubmit={handleSubmit}>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="authorName">Your Name *</label>
                <input
                  id="authorName"
                  name="authorName"
                  type="text"
                  required
                  value={form.authorName}
                  onChange={handleChange}
                  placeholder="Enter your full name"
                />
              </div>
              <div className="form-group">
                <label htmlFor="authorEmail">Email (optional)</label>
                <input
                  id="authorEmail"
                  name="authorEmail"
                  type="email"
                  value={form.authorEmail}
                  onChange={handleChange}
                  placeholder="you@example.com"
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="title">Petition Title *</label>
              <input
                id="title"
                name="title"
                type="text"
                required
                value={form.title}
                onChange={handleChange}
                placeholder="Brief title for your petition"
              />
            </div>

            <div className="form-group">
              <label htmlFor="body">Petition Details *</label>
              <textarea
                id="body"
                name="body"
                required
                value={form.body}
                onChange={handleChange}
                placeholder="Describe your concern, request, or demand in detail…"
              />
            </div>

            {error && <p className="error">{error}</p>}

            <button type="submit" className="submit-btn" disabled={submitting}>
              {submitting ? 'Submitting…' : 'Submit Petition'}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
