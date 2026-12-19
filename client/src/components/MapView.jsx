import React from "react";
import { MapContainer, TileLayer, Marker, Popup, useMapEvents } from "react-leaflet";
import L from "leaflet";

// Default Leaflet marker icon fix (Vite doesn't resolve marker assets automatically)
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
});

function ClickHandler({ onSelect }) {
  useMapEvents({
    click(e) {
      onSelect?.(e.latlng);
    },
  });
  return null;
}

export default function MapView({ lat, lng, onChange, height = 300, markers }) {
  const tileUrl =
    import.meta.env.VITE_MAP_TILE_URL || "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png";

  if (markers) {
    return (
      <div className="rounded-2xl overflow-hidden border border-sage-200/80 shadow-inner">
        <MapContainer
          center={[markers[0]?.lat || 21.15, markers[0]?.lng || 79.09]}
          zoom={12}
          style={{ height, width: "100%" }}
        >
          <TileLayer url={tileUrl} attribution="&copy; OpenStreetMap contributors" />
          {markers.map((m, i) => (
            <Marker key={i} position={[m.lat, m.lng]}>
              <Popup>{m.label}</Popup>
            </Marker>
          ))}
        </MapContainer>
      </div>
    );
  }

  return (
    <div className="rounded-2xl overflow-hidden border border-sage-200/80 shadow-inner">
      <MapContainer
        center={[lat || 21.1458, lng || 79.0882]}
        zoom={15}
        style={{ height, width: "100%" }}
      >
        <TileLayer url={tileUrl} attribution="&copy; OpenStreetMap contributors" />
        {onChange && <ClickHandler onSelect={(latlng) => onChange(latlng.lat, latlng.lng)} />}
        {lat && lng && (
          <Marker
            position={[lat, lng]}
            draggable={!!onChange}
            eventHandlers={
              onChange
                ? {
                    dragend: (e) => {
                      const p = e.target.getLatLng();
                      onChange(p.lat, p.lng);
                    },
                  }
                : {}
            }
          />
        )}
      </MapContainer>
    </div>
  );
}
