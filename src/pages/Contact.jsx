import { useState } from 'react';

const contactInfo = [
  { icon: '📧', title: 'Email Us',       text: 'hello@culturalecho.com' },
  { icon: '📍', title: 'Based In',       text: 'Beirut, Lebanon 🇱🇧' },
  { icon: '📱', title: 'Social Media',   text: '@culturalecho' },
  { icon: '⏰', title: 'Response Time',  text: 'Within 24 hours' },
];

export default function Contact() {
  const [form, setForm]     = useState({ name: '', email: '', subject: '', message: '' });
  const [sent, setSent]     = useState(false);
  const [error, setError]   = useState('');

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError('');
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      setError('Please fill in all required fields.');
      return;
    }
    setSent(true);
    setForm({ name: '', email: '', subject: '', message: '' });
  }

  return (
    <>
      <div className="page-header contact-bg">
        <h1>Get in Touch 💬</h1>
        <p>We'd love to hear from you — questions, feedback, or just saying hello.</p>
      </div>

      <div className="container py-5">
        <div className="row g-4 mb-5 justify-content-center">
          {contactInfo.map(c => (
            <div key={c.title} className="col-6 col-md-3">
              <div className="contact-card">
                <div className="contact-icon">{c.icon}</div>
                <h3>{c.title}</h3>
                <p>{c.text}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="row justify-content-center">
          <div className="col-lg-7">
            <div className="memory-wrap">
              <h2 className="section-title mb-4">Send a Message</h2>

              {sent && (
                <div className="alert alert-success mb-4">
                  ✅ Message sent! We'll get back to you within 24 hours.
                </div>
              )}
              {error && <div className="alert alert-danger mb-4">{error}</div>}

              <form onSubmit={handleSubmit} noValidate>
                <div className="row g-3 mb-0">
                  <div className="col-sm-6">
                    <label className="ce-label">Your Name *</label>
                    <input
                      className="ce-input"
                      type="text"
                      name="name"
                      placeholder="John Doe"
                      value={form.name}
                      onChange={handleChange}
                    />
                  </div>
                  <div className="col-sm-6">
                    <label className="ce-label">Email Address *</label>
                    <input
                      className="ce-input"
                      type="email"
                      name="email"
                      placeholder="you@email.com"
                      value={form.email}
                      onChange={handleChange}
                    />
                  </div>
                </div>

                <div className="mb-3">
                  <label className="ce-label">Subject</label>
                  <input
                    className="ce-input"
                    type="text"
                    name="subject"
                    placeholder="What's this about?"
                    value={form.subject}
                    onChange={handleChange}
                  />
                </div>

                <div className="mb-4">
                  <label className="ce-label">Message *</label>
                  <textarea
                    className="ce-textarea"
                    name="message"
                    rows="5"
                    placeholder="Write your message here..."
                    value={form.message}
                    onChange={handleChange}
                  />
                </div>

                <button type="submit" className="btn-submit">Send Message</button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
