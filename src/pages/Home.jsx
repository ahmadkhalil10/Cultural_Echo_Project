import { Link } from 'react-router-dom';
import CultureCard from '../components/CultureCard';
import destinations from '../data/destinations';

const features = [
  { icon: '🗺️', title: 'Explore Destinations', text: 'Dive into curated cultural guides for cities and countries around the world.' },
  { icon: '📸', title: 'Share Memories',       text: 'Upload your travel stories and inspire millions of future explorers.' },
  { icon: '🌱', title: 'Travel Sustainably',   text: 'Learn how to experience the world responsibly and protect what you love.' },
  { icon: '⭐', title: 'Rated Experiences',    text: 'Community-rated cultural spots so you always find the best experiences.' },
];

const featured = destinations.slice(0, 4);

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="container">
          <h1 className="hero-title">
            Discover the World's <span>Living Cultures</span>
          </h1>
          <p className="hero-sub">
            Travel beyond borders. Experience traditions, food, art, and stories
            from every corner of the globe.
          </p>
          <div className="d-flex gap-3 justify-content-center flex-wrap">
            <Link to="/explore" className="btn-gold">Explore Cultures</Link>
            <Link to="/memories" className="btn-outline-ce">Share Your Story</Link>
          </div>
        </div>
      </section>

      <section className="features-section">
        <div className="container">
          <h2 className="section-title mb-5">Why Cultural Echo?</h2>
          <div className="row g-4 justify-content-center">
            {features.map(f => (
              <div key={f.title} className="col-sm-6 col-lg-3">
                <div className="feature-card">
                  <div className="feature-icon">{f.icon}</div>
                  <h3 className="h6 fw-semibold mb-2">{f.title}</h3>
                  <p className="text-muted small mb-0">{f.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="cultures-section">
        <div className="container">
          <h2 className="section-title mb-5">Featured Cultures</h2>
          <div className="row g-4">
            {featured.map(dest => (
              <div key={dest.id} className="col-sm-6 col-lg-3">
                <CultureCard destination={dest} />
              </div>
            ))}
          </div>
          <div className="text-center mt-5">
            <Link to="/explore" className="btn-gold">View All Destinations</Link>
          </div>
        </div>
      </section>
    </>
  );
}
