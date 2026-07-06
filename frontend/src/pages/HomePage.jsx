import { useEffect, useMemo, useRef, useState } from 'react';
import ServiceMap from '../components/ServiceMap';

function HomePage({ user, services, savedServiceIds, onSaveService }) {
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState('All');
  const [userLocation, setUserLocation] = useState(null);
  const [locationError, setLocationError] = useState(null);
  const [transportMode, setTransportMode] = useState('drive');
  const [speedKmh, setSpeedKmh] = useState(40);
  const [cacheResetMessage, setCacheResetMessage] = useState('');
  const [routeDetails, setRouteDetails] = useState(null);
  const [routeCoordinates, setRouteCoordinates] = useState([]);
  const [routeInstructions, setRouteInstructions] = useState([]);
  const [routeLoading, setRouteLoading] = useState(false);
  const [routeError, setRouteError] = useState('');
  const [mapLayer, setMapLayer] = useState('street');
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [voiceStatus, setVoiceStatus] = useState('');
  const serviceCount = services.length;

  const modeSpeeds = {
    walk: 5,
    bike: 15,
    drive: 40,
  };

  const lastPosRef = useRef(null);
  const lastTsRef = useRef(null);
  const speedHistoryRef = useRef([]);

  useEffect(() => {
    // initialize from transport mode
    setSpeedKmh(modeSpeeds[transportMode] ?? 40);
  }, []);

  useEffect(() => {
    return () => {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  useEffect(() => {
    if (!navigator.geolocation) {
      setLocationError('Geolocation not supported');
      return;
    }

    const haversineMeters = (a, b) => {
      const toRad = (v) => (v * Math.PI) / 180;
      const R = 6371000;
      const dLat = toRad(b.lat - a.lat);
      const dLon = toRad(b.lng - a.lng);
      const lat1 = toRad(a.lat);
      const lat2 = toRad(b.lat);
      const x = Math.sin(dLat / 2) ** 2 + Math.cos(lat1) * Math.cos(lat2) * Math.sin(dLon / 2) ** 2;
      const c = 2 * Math.atan2(Math.sqrt(x), Math.sqrt(1 - x));
      return R * c;
    };

    const watchId = navigator.geolocation.watchPosition(
      (pos) => {
        const { latitude, longitude, speed } = pos.coords;
        const ts = pos.timestamp || Date.now();
        const current = { lat: latitude, lng: longitude };
        setUserLocation(current);

        let speedMs = null;
        if (typeof speed === 'number' && !isNaN(speed) && speed >= 0) {
          speedMs = speed; // meters/sec
        } else if (lastPosRef.current && lastTsRef.current) {
          const dt = (ts - lastTsRef.current) / 1000;
          if (dt > 0) {
            const meters = haversineMeters(lastPosRef.current, current);
            speedMs = meters / dt;
          }
        }

        if (speedMs != null) {
          // keep short history and compute a simple moving average to smooth noisy GPS
          const history = speedHistoryRef.current || [];
          history.push(speedMs);
          if (history.length > 5) history.shift();
          speedHistoryRef.current = history;
          const avgMs = history.reduce((a, b) => a + b, 0) / history.length;
          setSpeedKmh(Math.round(avgMs * 3.6));
        } else {
          // no measured speed available yet
          setSpeedKmh(modeSpeeds[transportMode] ?? 40);
        }

        lastPosRef.current = current;
        lastTsRef.current = ts;
        setLocationError(null);
      },
      (err) => {
        setLocationError(err.message || 'Unable to determine location');
      },
      { enableHighAccuracy: true, maximumAge: 5000, timeout: 10000 }
    );

    return () => {
      if (navigator.geolocation.clearWatch) navigator.geolocation.clearWatch(watchId);
    };
  }, [transportMode]);

  const changeTransportMode = (mode) => {
    setTransportMode(mode);
    // if there's no GPS-derived speed yet, fallback will come from mode
    if (!lastPosRef.current) setSpeedKmh(modeSpeeds[mode] ?? 40);
  };

  const getDistanceKm = (from, to) => {
    if (!from || !to) return 0;
    const toRad = (value) => (value * Math.PI) / 180;
    const lat1 = from.lat;
    const lon1 = from.lng;
    const lat2 = to.lat;
    const lon2 = to.lng;
    const R = 6371;
    const dLat = toRad(lat2 - lat1);
    const dLon = toRad(lon2 - lon1);
    const a = Math.sin(dLat / 2) ** 2 + Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) ** 2;
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c;
  };

  const validTypes = [
    'clinic',
    'library',
    'shelter',
    'food bank',
    'hospital',
    'police station',
    'fire station',
    'health centre',
    'social development office',
  ];
  const visibleServices = useMemo(() => {
    const queryLower = query.trim().toLowerCase();
    const isTypeOnlySearch = validTypes.includes(queryLower);

    return services.filter((service) => {
      const matchesQuery = isTypeOnlySearch
        ? service.type.toLowerCase() === queryLower
        : service.name.toLowerCase().includes(queryLower) || service.address.toLowerCase().includes(queryLower);
      const matchesFilter = filter === 'All' || service.type === filter;
      return matchesQuery && matchesFilter;
    });
  }, [query, filter, services]);

  const serviceDistances = useMemo(() => {
    return visibleServices.map((service) => {
      const distance = userLocation ? getDistanceKm(userLocation, service) : 0;
      const effectiveSpeed = speedKmh > 0.5 ? speedKmh : (modeSpeeds[transportMode] ?? 40);
      const timeMinutes = effectiveSpeed > 0 ? Math.round((distance / effectiveSpeed) * 60) : 0;
      return { ...service, distance, timeMinutes };
    });
  }, [visibleServices, userLocation, speedKmh]);

  const nearestService = serviceDistances.length ? [...serviceDistances].sort((a, b) => a.distance - b.distance)[0] : null;
  const highlightClinics = filter === 'Clinic' || query.toLowerCase().includes('clinic');
  const [selectedService, setSelectedService] = useState(null);
  const [routeService, setRouteService] = useState(null);

  const handleSelectService = (service) => {
    setSelectedService(service);
    // center map will be handled by ServiceMap when selectedService prop changes
  };

  const getRouteInstruction = (step, index) => {
    const modifier = step.maneuver?.modifier;
    const type = step.maneuver?.type;
    const road = step.name ? ` onto ${step.name}` : '';
    if (type === 'arrive') return 'Arrive at your destination';
    if (type === 'depart') return `Start ${modifier || 'ahead'}${road}`;
    if (type === 'roundabout') return `Take the roundabout${road}`;
    if (modifier) return `${modifier.charAt(0).toUpperCase()}${modifier.slice(1)}${road}`;
    return index === 0 ? `Start${road}` : `Continue${road}`;
  };

  const speakDirectionSteps = (service, details, instructions) => {
    if (!service || !details || !instructions.length) return;
    if (!('speechSynthesis' in window)) {
      setRouteError('Voice directions are not supported in this browser.');
      return;
    }

    window.speechSynthesis.cancel();
    const messages = [
      `Starting route to ${service.name}.`,
      `The road distance is ${details.distance.toFixed(1)} kilometers.`,
      `Estimated time is about ${details.timeMinutes} minutes by ${transportMode}.`,
      ...instructions.map((instruction) => `${instruction.text}. Continue for ${instruction.distance.toFixed(1)} kilometers.`),
    ];

    setIsSpeaking(true);
    setVoiceStatus('Voice guidance is playing.');

    messages.forEach((message, index) => {
      const utterance = new SpeechSynthesisUtterance(message);
      utterance.rate = 0.95;
      utterance.pitch = 1;
      if (index === messages.length - 1) {
        utterance.onend = () => {
          setIsSpeaking(false);
          setVoiceStatus('Voice guidance finished.');
        };
        utterance.onerror = () => {
          setIsSpeaking(false);
          setVoiceStatus('Voice guidance stopped.');
        };
      }
      window.speechSynthesis.speak(utterance);
    });
  };

  const handleRouteService = async (service) => {
    if (!userLocation) {
      setLocationError('Allow location access to show directions to this service.');
      return;
    }

    setRouteLoading(true);
    setRouteError('');
    setRouteDetails(null);
    setRouteCoordinates([]);
    setRouteInstructions([]);
    setVoiceStatus('');
    setSelectedService(service);
    setRouteService(service);

    try {
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
        window.speechSynthesis.speak(new SpeechSynthesisUtterance('Loading voice directions.'));
      }

      const coords = `${userLocation.lng},${userLocation.lat};${service.lng},${service.lat}`;
      const response = await fetch(`https://router.project-osrm.org/route/v1/driving/${coords}?overview=full&geometries=geojson&steps=true`);
      const data = await response.json();

      if (!response.ok || data.code !== 'Ok' || !data.routes?.length) {
        throw new Error(data.message || 'No road route found for this destination.');
      }

      const route = data.routes[0];
      const roadCoordinates = route.geometry.coordinates.map(([lng, lat]) => [lat, lng]);
      const steps = route.legs?.[0]?.steps || [];
      const effectiveSpeed = speedKmh > 0.5 ? speedKmh : (modeSpeeds[transportMode] ?? 40);
      const roadDistanceKm = route.distance / 1000;
      const estimatedMinutes = effectiveSpeed > 0
        ? Math.round((roadDistanceKm / effectiveSpeed) * 60)
        : Math.round(route.duration / 60);

      const nextRouteDetails = {
        distance: roadDistanceKm,
        timeMinutes: estimatedMinutes,
      };
      const nextRouteInstructions = steps.map((step, index) => ({
        id: `${index}-${step.distance}`,
        text: getRouteInstruction(step, index),
        distance: step.distance / 1000,
      }));

      setRouteCoordinates(roadCoordinates);
      setRouteDetails(nextRouteDetails);
      setRouteInstructions(nextRouteInstructions);
      speakDirectionSteps(service, nextRouteDetails, nextRouteInstructions);
    } catch (error) {
      setRouteError(error.message || 'Unable to load road directions right now.');
    } finally {
      setRouteLoading(false);
    }
  };

  const handleSpeakDirections = () => {
    speakDirectionSteps(routeService, routeDetails, routeInstructions);
  };

  const handleStopVoice = () => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setIsSpeaking(false);
    setVoiceStatus('Voice guidance stopped.');
  };

  const NEARBY_RADIUS_KM = 2; // 2 km
  const nearbyServices = useMemo(() => {
    if (!selectedService) return [];
    return services.filter((s) => s.id !== selectedService.id && getDistanceKm(selectedService, s) <= NEARBY_RADIUS_KM);
  }, [selectedService, services]);

  const [showAllServices, setShowAllServices] = useState(false);
  const PROXIMITY_LIMIT_KM = 200; // show services within 200 km by default when location available
  const displayedServices = useMemo(() => {
    if (!userLocation || showAllServices) return [...serviceDistances].sort((a, b) => a.distance - b.distance);
    const nearby = serviceDistances.filter((s) => s.distance <= PROXIMITY_LIMIT_KM);
    if (nearby.length) return nearby.sort((a, b) => a.distance - b.distance);
    // if none nearby, still return closest ones but show option to expand
    return [...serviceDistances].sort((a, b) => a.distance - b.distance);
  }, [serviceDistances, userLocation, showAllServices]);

  const handleSearch = () => {
    const q = query.trim().toLowerCase();
    if (!q) return;
    // try exact name match first
    const byName = services.find((s) => s.name.toLowerCase() === q);
    if (byName) {
      handleSelectService(byName);
      return;
    }
    // try partial name/address match
    const byPartial = services.find((s) => s.name.toLowerCase().includes(q) || s.address.toLowerCase().includes(q));
    if (byPartial) {
      handleSelectService(byPartial);
      return;
    }

    const typeMatch = validTypes.find((type) => q === type || q.includes(type) || type.includes(q));
    if (typeMatch) {
      const typeLabel = typeMatch.charAt(0).toUpperCase() + typeMatch.slice(1);
      setFilter(typeLabel);
      // show all services of this type and just highlight the nearest one
      const candidates = services.filter((s) => s.type.toLowerCase() === typeMatch);
      if (candidates.length > 0) {
        const nearest = userLocation
          ? candidates
              .map((service) => ({ service, distance: getDistanceKm(userLocation, service) }))
              .sort((a, b) => a.distance - b.distance)[0].service
          : candidates[0];
        handleSelectService(nearest);
      }
      return;
    }
  };

  const handleResetServiceCache = () => {
    if (typeof window !== 'undefined') {
      window.localStorage.removeItem('service-finder:services');
      window.localStorage.removeItem('service-finder:services-version');
      setCacheResetMessage('Service cache reset. Reloading page to refresh service data.');
      window.location.reload();
    }
  };

  return (
    <section className="card-grid">
      <div className="hero-card">
        <h1>Find Nearby Public Services</h1>
        <p>Discover clinics, libraries, shelters, and food banks in your area in seconds.</p>
        <div className="search-box">
          <input type="text" placeholder="Search for services..." value={query} onChange={(event) => setQuery(event.target.value)} onKeyDown={(e) => { if (e.key === 'Enter') handleSearch(); }} />
          <button onClick={handleSearch}>🔍</button>
        </div>
        <div className="chip-row">
          {['All', 'Clinic', 'Library', 'Shelter', 'Food Bank', 'Hospital', 'Police Station', 'Fire Station', 'Health Centre', 'Social Development Office'].map((value) => (
            <button key={value} className={`chip ${filter === value ? 'active' : ''}`} onClick={() => setFilter(value)}>
              {value === 'All' ? 'All Services' : value}
            </button>
          ))}
        </div>
      </div>

      <div className="map-card">
        <div className="map-controls">
          <div>
            <div className="control-label">Transport mode</div>
            <div className="transport-row">
              <button className={`chip ${transportMode === 'walk' ? 'active' : ''}`} onClick={() => changeTransportMode('walk')}>
                🚶 Walk
              </button>
              <button className={`chip ${transportMode === 'bike' ? 'active' : ''}`} onClick={() => changeTransportMode('bike')}>
                🚴 Bike
              </button>
              <button className={`chip ${transportMode === 'drive' ? 'active' : ''}`} onClick={() => changeTransportMode('drive')}>
                🚗 Drive
              </button>
            </div>
          </div>
          <div>
            <div className="control-label">Map view</div>
            <div className="transport-row">
              <button className={`chip ${mapLayer === 'street' ? 'active' : ''}`} onClick={() => setMapLayer('street')}>
                Street
              </button>
              <button className={`chip ${mapLayer === 'satellite' ? 'active' : ''}`} onClick={() => setMapLayer('satellite')}>
                Satellite
              </button>
            </div>
          </div>
          <div style={{ marginTop: 12, padding: '12px', background: '#f8fafc', borderRadius: '16px', border: '1px solid #e2e8f0' }}>
            <div className="control-label">Diagnostics</div>
            <p style={{ margin: '8px 0 0', color: '#475569' }}>Loaded services: <strong>{serviceCount}</strong></p>
            <p style={{ margin: '6px 0 0', color: '#475569' }}>Detected location: <strong>{userLocation ? `${userLocation.lat.toFixed(5)}, ${userLocation.lng.toFixed(5)}` : 'unknown'}</strong></p>
            <p style={{ margin: '6px 0 0', color: '#475569' }}>Cache status: <strong>{cacheResetMessage ? 'needs refresh' : 'active'}</strong></p>
            <button className="pill secondary" style={{ marginTop: 10 }} onClick={handleResetServiceCache}>Reset service cache</button>
            {cacheResetMessage ? <p style={{ marginTop: 8, color: '#1d4ed8' }}>{cacheResetMessage}</p> : null}
          </div>
          <div className="speed-panel">
            <div className="control-label">Detected speed: {speedKmh} km/h</div>
            <div className="muted">Speed auto-detected from device GPS. If your device reports 0 km/h, ETA falls back to typical transport speed.</div>
          </div>
          <div className="travel-summary">
            {routeLoading ? (
              <div>Loading road directions...</div>
            ) : routeError ? (
              <div>{routeError}</div>
            ) : routeService && routeDetails ? (
              <>
                <div>Route to: <strong>{routeService.name}</strong></div>
                <div>{routeDetails.distance.toFixed(1)} km by road - about {routeDetails.timeMinutes} min by {transportMode}</div>
                {voiceStatus ? <div className="muted">{voiceStatus}</div> : null}
                <div className="actions">
                  <button className="pill primary" onClick={handleSpeakDirections}>
                    {isSpeaking ? 'Replay Voice Directions' : 'Play Voice Directions'}
                  </button>
                  {isSpeaking ? (
                    <button className="pill secondary" onClick={handleStopVoice}>Stop Voice</button>
                  ) : null}
                </div>
              </>
            ) : userLocation ? (
              nearestService ? (
                <>
                  <div>Nearest destination: <strong>{nearestService.name}</strong></div>
                    <div>{nearestService.distance.toFixed(1)} km away • {nearestService.timeMinutes} min estimated</div>
                </>
              ) : (
                <div>Search for a service to see travel time and distance.</div>
              )
            ) : (
              <div>{locationError || 'Allow location access to center the map on your position.'}</div>
            )}
          </div>
        </div>
          <ServiceMap
            services={displayedServices}
            userLocation={userLocation}
            highlightClinics={highlightClinics}
            selectedService={selectedService}
            nearbyServices={nearbyServices}
            routeService={routeService}
            routeCoordinates={routeCoordinates}
            mapLayer={mapLayer}
          />
      </div>

      <div className="services-list">
        {displayedServices.map((service) => (
          <article key={service.id} className="service-card" onClick={() => handleSelectService(service)} style={{ cursor: 'pointer' }}>
            <h3>{service.name}</h3>
            <p>{service.address}</p>
            <p>{service.hours}</p>
            <p>{service.phone}</p>
            <div className="actions">
              <button className="pill primary" disabled={routeLoading} onClick={(e) => { e.stopPropagation(); handleRouteService(service); }}>
                {routeLoading && routeService?.id === service.id ? 'Loading...' : routeService?.id === service.id && routeCoordinates.length ? 'Route Shown' : 'Get Directions'}
              </button>
              <button className="pill secondary" onClick={(e) => { e.stopPropagation(); onSaveService(service.id); }}>
                {savedServiceIds.includes(service.id) ? 'Saved' : 'Save'}
              </button>
            </div>
          </article>
        ))}
        {!showAllServices && userLocation && displayedServices.length && displayedServices[0] && displayedServices[0].distance > PROXIMITY_LIMIT_KM && (
          <div style={{ marginTop: 12 }}>
            <button className="pill" onClick={() => setShowAllServices(true)}>Show all services (including far-away)</button>
          </div>
        )}
      </div>
    </section>
  );
}

export default HomePage;
