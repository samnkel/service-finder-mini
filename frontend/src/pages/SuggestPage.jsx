import { useState } from 'react';

function SuggestPage({ onSubmitSuggestion }) {
  const [form, setForm] = useState({
    name: '',
    type: 'Clinic',
    address: '',
    hours: '',
    notes: '',
  });
  const [message, setMessage] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!form.name || !form.address) {
      setMessage('Please fill in the service name and address.');
      return;
    }

    onSubmitSuggestion({
      name: form.name,
      type: form.type,
      address: form.address,
      hours: form.hours,
      notes: form.notes,
    });
    setMessage('Suggestion submitted successfully and is pending review.');
    setForm({ name: '', type: 'Clinic', address: '', hours: '', notes: '' });
  };

  return (
    <section className="auth-card wide">
      <h2>✏️ Suggest New Service</h2>
      <p>Help others find important services in your community.</p>
      <form className="auth-form" onSubmit={handleSubmit}>
        <label>Service Name</label>
        <input type="text" placeholder="Community Health Center" value={form.name} onChange={(event) => setForm((prev) => ({ ...prev, name: event.target.value }))} />

        <label>Service Type</label>
        <select value={form.type} onChange={(event) => setForm((prev) => ({ ...prev, type: event.target.value }))}>
          <option>Clinic</option>
          <option>Library</option>
          <option>Shelter</option>
          <option>Food Bank</option>
        </select>

        <label>Address</label>
        <input type="text" placeholder="789 Pine Street, Metropolis, NY 10001" value={form.address} onChange={(event) => setForm((prev) => ({ ...prev, address: event.target.value }))} />

        <label>Operating Hours (Optional)</label>
        <input type="text" placeholder="Mon-Fri: 8:00 AM - 6:00 PM" value={form.hours} onChange={(event) => setForm((prev) => ({ ...prev, hours: event.target.value }))} />

        <label>Additional Notes (Optional)</label>
        <textarea rows="4" placeholder="This clinic offers free checkups on Wednesdays" value={form.notes} onChange={(event) => setForm((prev) => ({ ...prev, notes: event.target.value }))}></textarea>

        <button className="pill primary wide" type="submit">Submit Suggestion</button>
      </form>
      {message ? <p className="muted">{message}</p> : null}
    </section>
  );
}

export default SuggestPage;
