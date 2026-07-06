import { useEffect, useMemo } from 'react';
import { MapContainer, TileLayer, Marker, Popup, Circle, Polyline, LayersControl, useMap } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

const containerStyle = {
  width: '100%',
  height: '360px',
  borderRadius: '18px',
};

const markerIcon = new L.Icon({
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png',
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
});

const selectedMarkerIcon = new L.Icon({
  iconUrl: 'https://cdn.jsdelivr.net/gh/pointhi/leaflet-color-markers@1.0.4/img/marker-icon-red.png',
  iconRetinaUrl: 'https://cdn.jsdelivr.net/gh/pointhi/leaflet-color-markers@1.0.4/img/marker-icon-red.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
});

const nearbyMarkerIcon = new L.Icon({
  iconUrl: 'https://cdn.jsdelivr.net/gh/pointhi/leaflet-color-markers@1.0.4/img/marker-icon-green.png',
  iconRetinaUrl: 'https://cdn.jsdelivr.net/gh/pointhi/leaflet-color-markers@1.0.4/img/marker-icon-green.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
});

function ServiceMap({ services, userLocation, highlightClinics, selectedService, nearbyServices, routeService, routeCoordinates, mapLayer }) {
  const center = useMemo(() => {
    if (userLocation) return [userLocation.lat, userLocation.lng];
    const first = services[0];
    return first ? [first.lat, first.lng] : [-26.204103, 28.047305];
  }, [services, userLocation]);

  return (
    <MapContainer center={center} zoom={13} style={containerStyle} scrollWheelZoom={false}>
      <LayersControl position="topright">
        <LayersControl.BaseLayer checked={mapLayer !== 'satellite'} name="Street">
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
        </LayersControl.BaseLayer>
        <LayersControl.BaseLayer checked={mapLayer === 'satellite'} name="Satellite">
          <TileLayer
            attribution="Tiles &copy; Esri"
            url="https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}"
          />
        </LayersControl.BaseLayer>
      </LayersControl>
      {/* show controller if parent passes selectedService via React context/props - parent will render separately */}
      {userLocation ? (
        <Marker position={[userLocation.lat, userLocation.lng]} icon={markerIcon}>
          <Popup>
            <div>
              <strong>Your location</strong>
            </div>
          </Popup>
        </Marker>
      ) : null}

      {services.map((service) => {
        const isSelected = selectedService && selectedService.id === service.id;
        const isNearby = nearbyServices && nearbyServices.some((nearby) => nearby.id === service.id);
        const icon = isSelected ? selectedMarkerIcon : isNearby ? nearbyMarkerIcon : markerIcon;

        return (
          <Marker key={service.id} position={[service.lat, service.lng]} icon={icon}>
            <Popup>
              <div>
                <h4>{service.name}</h4>
                <p>{service.address}</p>
                <p>{service.hours}</p>
                {isNearby ? <p style={{ color: '#047857', margin: '6px 0 0' }}>Nearby service</p> : null}
              </div>
            </Popup>
          </Marker>
        );
      })}

      {highlightClinics
        ? services.filter((service) => service.type === 'Clinic').map((service) => (
            <Circle
              key={`highlight-${service.id}`}
              center={[service.lat, service.lng]}
              radius={700}
              pathOptions={{ color: '#2563eb', fillColor: '#93c5fd', fillOpacity: 0.2 }}
            />
          ))
        : null}
      {/* nearby services highlights */}
      {nearbyServices && nearbyServices.map((s) => (
        <Circle
          key={`nearby-${s.id}`}
          center={[s.lat, s.lng]}
          radius={500}
          pathOptions={{ color: '#ef4444', fillColor: '#fecaca', fillOpacity: 0.15 }}
        />
      ))}

      {routeCoordinates?.length ? (
        <Polyline
          positions={routeCoordinates}
          pathOptions={{ color: '#f97316', weight: 6, opacity: 0.9 }}
        />
      ) : null}

      <MapController selectedService={selectedService} userLocation={userLocation} routeService={routeService} routeCoordinates={routeCoordinates} />
    </MapContainer>
  );
}

function MapController({ selectedService, userLocation, routeService, routeCoordinates }) {
  const map = useMap();

  useEffect(() => {
    if (!map) return;
    if (routeCoordinates?.length) {
      const bounds = L.latLngBounds(routeCoordinates);
      map.fitBounds(bounds, { padding: [40, 40], maxZoom: 15 });
      return;
    }
    if (selectedService) {
      const latlng = [selectedService.lat, selectedService.lng];
      map.flyTo(latlng, 15, { duration: 0.8 });
      return;
    }
    if (userLocation) {
      const latlng = [userLocation.lat, userLocation.lng];
      map.flyTo(latlng, 13, { duration: 0.8 });
    }
  }, [selectedService, userLocation, routeService, routeCoordinates, map]);

  return null;
}

export default ServiceMap;
