import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer>
      <div className="container text-center">
        <div className="footer-brand">🌍 Cultural Echo</div>
        <p className="small mb-3">Celebrating the world's rich cultural heritage — one story at a time.</p>
        <div className="mb-3">
          <Link className="footer-link" to="/">Home</Link>
          <Link className="footer-link" to="/explore">Explore</Link>
          <Link className="footer-link" to="/memories">Share Memory</Link>
          <Link className="footer-link" to="/sustainable">Sustainable</Link>
          <Link className="footer-link" to="/contact">Contact</Link>
        </div>
        <div className="mb-2">
          <a className="footer-link" href="https://facebook.com" target="_blank" rel="noreferrer">📘 Facebook</a>
          <a className="footer-link" href="https://twitter.com" target="_blank" rel="noreferrer">🐦 Twitter</a>
          <a className="footer-link" href="https://instagram.com" target="_blank" rel="noreferrer">📸 Instagram</a>
        </div>
        <p className="footer-copy mb-0">&copy; {new Date().getFullYear()} Cultural Echo. All rights reserved.</p>
      </div>
    </footer>
  );
}
