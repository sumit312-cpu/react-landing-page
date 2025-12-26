
import React from 'react';

const features = [
  { title: 'Fast Performance', text: 'Optimized pages with modern tooling.' },
  { title: 'Responsive Design', text: 'Looks great on mobile, tablet and desktop.' },
  { title: 'Clean Code', text: 'Well‑structured React components for easy scaling.' }
];

export default function Features() {
  return (
    <section id="features">
      <h2>Features</h2>
      <div className="features">
        {features.map((f,i)=>(
          <div key={i} className="card">
            <h3>{f.title}</h3>
            <p>{f.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
