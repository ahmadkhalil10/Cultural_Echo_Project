import { useState } from 'react';
import CultureCard from '../components/CultureCard';
import destinations from '../data/destinations';

export default function Explore() {
  const [selected, setSelected] = useState('');
  const [filter, setFilter]     = useState('all');

  const info = destinations.find(d => d.id === selected);

  const starOptions = [
    { label: 'All', value: 'all' },
    { label: '5 Stars', value: '5' },
    { label: '4 Stars', value: '4' },
  ];

  const visible = filter === 'all'
    ? destinations
    : destinations.filter(d => d.stars === Number(filter));

  return (
    <>
      <div className="page-header explore-bg">
        <h1>Explore World Cultures</h1>
        <p>Select a destination to discover its culture, history, and traditions.</p>
      </div>

      <div className="container py-5">
        <h2 className="section-title mb-4">Choose a Destination</h2>

        <select
          className="explore-select"
          value={selected}
          onChange={e => setSelected(e.target.value)}
        >
          <option value="">-- Select a Destination --</option>
          {destinations.map(d => (
            <option key={d.id} value={d.id}>
              {d.flag} {d.name}
            </option>
          ))}
        </select>

        {info && (
          <div className="info-box mb-2">
            <h3>{info.name} {info.flag}</h3>
            <p className="mb-0" style={{ color: '#444', lineHeight: 1.75 }}>{info.full}</p>
          </div>
        )}
      </div>

      <section className="cultures-section pt-0">
        <div className="container">
          <div className="d-flex align-items-center justify-content-between flex-wrap gap-3 mb-5">
            <h2 className="section-title mb-0">All Destinations</h2>
            <div className="d-flex gap-2 flex-wrap justify-content-center">
              {starOptions.map(opt => (
                <button
                  key={opt.value}
                  onClick={() => setFilter(opt.value)}
                  className={filter === opt.value ? 'btn-gold' : 'btn btn-outline-secondary btn-sm px-3'}
                  style={{ borderRadius: 8, fontWeight: 600, fontSize: 13 }}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          {visible.length === 0 ? (
            <p className="text-center text-muted py-5">No destinations match this filter.</p>
          ) : (
            <div className="row g-4">
              {visible.map(dest => (
                <div key={dest.id} className="col-sm-6 col-lg-3">
                  <CultureCard destination={dest} />
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
