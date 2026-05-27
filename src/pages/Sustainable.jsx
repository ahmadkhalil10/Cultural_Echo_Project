import { Link } from 'react-router-dom';

const tips = [
  { icon: '✈️', title: 'Choose Eco-Friendly Transport',  text: 'Opt for trains over short flights. Use public transit, rent bikes, or walk to explore cities. Small choices dramatically reduce your carbon footprint.' },
  { icon: '🏨', title: 'Stay at Local Guesthouses',      text: 'Choose locally-owned accommodations over international chains. Your money stays in the community and you get a more authentic cultural experience.' },
  { icon: '🍽️', title: 'Eat Local Food',                 text: 'Support local restaurants and street vendors. Eating locally reduces emissions and lets you experience authentic culinary traditions firsthand.' },
  { icon: '🗑️', title: 'Leave No Trace',                 text: 'Pack out your waste, avoid single-use plastics, and never disturb wildlife or natural habitats. Treat every destination as if it is your home.' },
  { icon: '🤝', title: 'Respect Local Cultures',         text: 'Learn basic phrases in the local language, follow dress codes at religious sites, and ask permission before photographing people.' },
  { icon: '🛍️', title: 'Buy Ethical Souvenirs',          text: 'Purchase handmade goods from local artisans. Avoid items made from endangered species or those that damage cultural heritage sites.' },
];

const stats = [
  { value: '1.4B', label: 'International tourist arrivals per year' },
  { value: '8%',   label: 'Of global CO₂ emissions from tourism' },
  { value: '10%',  label: 'Of the world\'s workforce employed by tourism' },
  { value: '72%',  label: 'Of travelers want sustainable options' },
];

export default function Sustainable() {
  return (
    <>
      <div className="page-header sustain-bg">
        <h1>🌱 Sustainable Tourism</h1>
        <p>Travel responsibly. Protect what you love for future generations.</p>
      </div>

      <div className="container py-5">
        <div className="row justify-content-center mb-5">
          <div className="col-lg-7 text-center">
            <h2 className="section-title mb-4">Why It Matters</h2>
            <p className="text-muted" style={{ lineHeight: 1.8 }}>
              Tourism is one of the world's largest industries, but it carries a significant
              responsibility. Sustainable travel means minimizing your environmental impact,
              respecting local cultures, and supporting the communities you visit — so the
              world remains beautiful for everyone who comes after you.
            </p>
          </div>
        </div>

        <div className="row g-3 mb-5 justify-content-center">
          {stats.map(s => (
            <div key={s.value} className="col-6 col-md-3">
              <div className="text-center p-4 bg-white rounded-3 shadow-sm h-100">
                <div style={{ fontSize: '2rem', fontWeight: 900, color: '#1a7a00' }}>{s.value}</div>
                <div className="text-muted small mt-1" style={{ lineHeight: 1.4 }}>{s.label}</div>
              </div>
            </div>
          ))}
        </div>

        <h2 className="section-title mb-5">How to Travel Sustainably</h2>
        <div className="row g-4 mb-2">
          {tips.map(t => (
            <div key={t.title} className="col-sm-6 col-lg-4">
              <div className="tip-card">
                <div className="tip-icon">{t.icon}</div>
                <h3>{t.title}</h3>
                <p>{t.text}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="cta-box">
          <h2>Ready to explore responsibly?</h2>
          <p className="text-muted mb-4">
            Discover amazing cultures around the world while leaving a positive impact.
          </p>
          <Link to="/explore" className="btn-gold me-3">Explore Cultures</Link>
          <Link to="/memories" className="btn-gold">Share Your Story</Link>
        </div>
      </div>
    </>
  );
}
