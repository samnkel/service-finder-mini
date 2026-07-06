import { Link } from 'react-router-dom';

function DashboardPage({ user, services, suggestions, savedServiceIds }) {
  const mySuggestions = suggestions.filter((item) => item.submittedBy === user?.email);
  const savedServices = services.filter((service) => savedServiceIds.includes(service.id));

  return (
    <section className="dashboard-page">
      <div className="hero-card">
        <h2>Welcome back, {user?.name || 'there'}! 👋</h2>
        <div className="stats-grid">
          <div className="stat-card"><h3>{services.length}</h3><p>Services</p></div>
          <div className="stat-card"><h3>{suggestions.length}</h3><p>Suggestions</p></div>
          <div className="stat-card"><h3>{savedServices.length}</h3><p>Saved</p></div>
          <div className="stat-card"><h3>{mySuggestions.length}</h3><p>My Posts</p></div>
        </div>
      </div>

      <div className="card">
        <h3>📋 My Suggested Services</h3>
        {mySuggestions.length ? (
          <ul className="list">
            {mySuggestions.map((item) => (
              <li key={item.id}>{item.status === 'pending' ? '⏳' : item.status === 'approved' ? '✅' : '❌'} {item.name} — {item.type}</li>
            ))}
          </ul>
        ) : (
          <p>No suggestions yet.</p>
        )}
        <Link className="pill primary" to="/suggest">Suggest New Service</Link>
      </div>

      <div className="card">
        <h3>⭐ My Saved Places</h3>
        {savedServices.length ? (
          <ul className="list">
            {savedServices.map((service) => (
              <li key={service.id}>{service.name} — {service.address}</li>
            ))}
          </ul>
        ) : (
          <p>Save services from the home page to see them here.</p>
        )}
      </div>
    </section>
  );
}

export default DashboardPage;
