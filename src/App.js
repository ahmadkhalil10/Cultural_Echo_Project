import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Explore from './pages/Explore';
import Memories from './pages/Memories';
import Sustainable from './pages/Sustainable';
import Contact from './pages/Contact';

function NotFound() {
  return (
    <div className="text-center py-5">
      <h1 style={{ fontFamily: 'Playfair Display, serif', fontSize: '4rem', color: '#1a1a2e' }}>404</h1>
      <p className="text-muted mb-4">Page not found.</p>
      <a href="/" className="btn-gold">Back to Home</a>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/"            element={<Home />} />
        <Route path="/explore"     element={<Explore />} />
        <Route path="/memories"    element={<Memories />} />
        <Route path="/sustainable" element={<Sustainable />} />
        <Route path="/contact"     element={<Contact />} />
        <Route path="*"            element={<NotFound />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  );
}

export default App;
