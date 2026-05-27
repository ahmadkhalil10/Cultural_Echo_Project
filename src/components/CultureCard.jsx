import { useState } from 'react';
import DestinationModal from './DestinationModal';

export default function CultureCard({ destination }) {
  const [show, setShow] = useState(false);
  const { name, image, short, stars } = destination;

  return (
    <>
      <div className="culture-card">
        <img src={image} alt={name} />
        <div className="card-body-inner">
          <h3>{name}</h3>
          <p className="card-desc">{short}</p>
          <div className="stars">
            {Array.from({ length: 5 }, (_, i) => (
              <span key={i}>{i < stars ? '★' : '☆'}</span>
            ))}
          </div>
          <button className="show-btn" onClick={() => setShow(true)}>
            Learn More
          </button>
        </div>
      </div>

      <DestinationModal
        destination={destination}
        show={show}
        onClose={() => setShow(false)}
      />
    </>
  );
}
