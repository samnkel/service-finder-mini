function AdminPage({ suggestions, onApprove, onReject }) {
  const pendingSuggestions = suggestions.filter((item) => item.status === 'pending');

  return (
    <section className="dashboard-page">
      <div className="card">
        <h2>🔍 Pending Suggestions ({pendingSuggestions.length})</h2>
        <p>Review service submissions before publishing them to the map.</p>
        {pendingSuggestions.length ? pendingSuggestions.map((item) => (
          <div key={item.id} className="suggestion-item">
            <strong>{item.name}</strong>
            <p>Type: {item.type} • Address: {item.address}</p>
            <p>Suggested by: {item.submittedBy}</p>
            <div className="actions">
              <button className="pill primary" onClick={() => onApprove(item.id)}>Approve</button>
              <button className="pill secondary" onClick={() => onReject(item.id)}>Reject</button>
            </div>
          </div>
        )) : <p>No pending suggestions right now.</p>}
      </div>
    </section>
  );
}

export default AdminPage;
