import { useEffect } from 'react';
import { Link } from 'react-router-dom';

export default function DestinationModal({ destination, show, onClose }) {
  useEffect(() => {
    document.body.style.overflow = show ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [show]);

  if (!show) return null;

  const { name, flag, full } = destination;

  return (
    <div
      className="modal fade show d-block"
      style={{ background: 'rgba(0,0,0,0.5)' }}
      onClick={onClose}
    >
      <div
        className="modal-dialog modal-dialog-centered"
        onClick={e => e.stopPropagation()}
      >
        <div className="modal-content border-0 rounded-3 overflow-hidden">
          <div className="modal-header modal-dark-header">
            <h5 className="modal-title modal-title-ce">
              {name} {flag}
            </h5>
            <button type="button" className="btn-close" onClick={onClose} />
          </div>
          <div className="modal-body py-4">
            <p className="mb-0" style={{ lineHeight: 1.75, color: '#444' }}>{full}</p>
          </div>
          <div className="modal-footer border-0 pt-0">
            <Link to="/explore" className="btn-gold" onClick={onClose}>
              Explore More
            </Link>
            <button
              type="button"
              className="btn btn-light"
              onClick={onClose}
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
