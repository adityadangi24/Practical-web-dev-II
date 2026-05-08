import { useState } from 'react';

export default function App() {
  const [name, setName] = useState('');

  return (
    <main className="page">
      <section className="card">
        <h1>Form Handling</h1>
        <p className="subtitle">Type your name to see it update live below.</p>

        <label htmlFor="name">Enter your name</label>
        <input
          id="name"
          type="text"
          value={name}
          onChange={(event) => setName(event.target.value)}
          placeholder="Your name"
        />

        <div className="preview">
          <span>Live preview:</span>
          <strong>{name || 'Your name will appear here'}</strong>
        </div>
      </section>
    </main>
  );
}
