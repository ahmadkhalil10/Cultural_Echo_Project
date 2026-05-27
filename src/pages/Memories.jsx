import { useState } from 'react';
import destinations from '../data/destinations';

export default function Memories() {
  const [form, setForm]       = useState({ name: '', email: '', destination: '', story: '' });
  const [memories, setMemories] = useState([]);
  const [error, setError]     = useState('');
  const [submitted, setSubmitted] = useState(false);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError('');
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!form.name || !form.destination || !form.story) {
      setError('Please fill in all required fields.');
      return;
    }
    setMemories([{ ...form, id: Date.now() }, ...memories]);
    setForm({ name: '', email: '', destination: '', story: '' });
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  }

  return (
    <>
      <div className="page-header memory-bg">
        <h1>Share Your Memory ✨</h1>
        <p>Your experiences inspire the next generation of travelers.</p>
      </div>

      <div className="container py-5">
        <div className="row justify-content-center mb-5">
          <div className="col-lg-7 text-center">
            <p className="text-muted" style={{ lineHeight: 1.8 }}>
              Every trip leaves a mark. Share your story, your tips, and the moments that
              moved you — and help others discover the world through your eyes.
            </p>
          </div>
        </div>

        <div className="row justify-content-center">
          <div className="col-lg-7">

            <div className="memory-wrap">
              {submitted && (
                <div className="alert alert-success mb-4">
                  🎉 Thank you for sharing your memory, {form.name || 'traveler'}!
                </div>
              )}
              {error && <div className="alert alert-danger mb-4">{error}</div>}

              <form onSubmit={handleSubmit} noValidate>
                <div className="mb-3">
                  <label className="ce-label">Your Name *</label>
                  <input
                    className="ce-input"
                    type="text"
                    name="name"
                    placeholder="e.g. Sarah M."
                    value={form.name}
                    onChange={handleChange}
                  />
                </div>

                <div className="mb-3">
                  <label className="ce-label">Email Address</label>
                  <input
                    className="ce-input"
                    type="email"
                    name="email"
                    placeholder="your@email.com"
                    value={form.email}
                    onChange={handleChange}
                  />
                </div>

                <div className="mb-3">
                  <label className="ce-label">Destination *</label>
                  <select
                    className="ce-select"
                    name="destination"
                    value={form.destination}
                    onChange={handleChange}
                  >
                    <option value="">-- Select a Destination --</option>
                    {destinations.map(d => (
                      <option key={d.id} value={d.name}>{d.flag} {d.name}</option>
                    ))}
                    <option value="Other">🌍 Other</option>
                  </select>
                </div>

                <div className="mb-4">
                  <label className="ce-label">Your Story *</label>
                  <textarea
                    className="ce-textarea"
                    name="story"
                    rows="5"
                    placeholder="Share your experience, tips, and memories..."
                    value={form.story}
                    onChange={handleChange}
                  />
                </div>

                <button type="submit" className="btn-submit">Share My Memory</button>
              </form>
            </div>

            {memories.length > 0 && (
              <div className="mt-5">
                <h2 className="section-title mb-4">Community Memories</h2>
                {memories.map(m => (
                  <div key={m.id} className="memory-item">
                    <div className="memory-author">👤 {m.name}</div>
                    <div className="memory-dest">📍 {m.destination}</div>
                    <div className="memory-text">{m.story}</div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
