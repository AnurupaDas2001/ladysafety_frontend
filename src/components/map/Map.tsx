"use client";

import "leaflet/dist/leaflet.css";
import L from "leaflet";
import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  Polygon,
} from "react-leaflet";

/* FIX LEAFLET MARKER ICON */
delete (L.Icon.Default.prototype as any)._getIconUrl;

L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  iconUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  shadowUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
});

type Props = {
  zones?: any[];
  crimes?: any[];
};

export default function Map({ zones = [], crimes = [] }: Props) {
  const center: [number, number] = [22.5726, 88.3639]; // Kolkata

  return (
    <div className="h-125 w-full rounded-xl overflow-hidden shadow-lg">
      <MapContainer
        center={center}
        zoom={13}
        className="h-full w-full"
      >
        
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution="&copy; OpenStreetMap contributors"
        />

       
        {crimes.map((c: any) => {
          const lat = c.location?.lat;
          const lng = c.location?.lng;

          if (!lat || !lng) return null;

          return (
            <Marker key={c._id} position={[lat, lng]}>
              <Popup>
                <div className="w-44">
                  <p className="font-bold text-red-600">{c.type}</p>
                  <p className="text-sm">{c.description}</p>

                  {c.image && (
                    <img
                      src={`http://localhost:3003${c.image}`}
                      alt="crime"
                      className="mt-2 rounded"
                    />
                  )}

                  <p className="text-xs mt-1 text-gray-500">
                    Status: {c.status}
                  </p>
                </div>
              </Popup>
            </Marker>
          );
        })}

       
        {zones.map((z: any) => {
          if (!z.geometry?.coordinates) return null;

          const positions = z.geometry.coordinates[0].map(
            ([lng, lat]: [number, number]) => [lat, lng]
          );

          return (
            <Polygon
              key={z._id}
              positions={positions}
              pathOptions={{
                color: z.type === "SAFE" ? "#16a34a" : "#dc2626",
                fillColor: z.type === "SAFE" ? "#22c55e" : "#ef4444",
                fillOpacity: 0.3,
              }}
            >
              <Popup>
                <div>
                  <p className="font-bold">
                    {z.name || "Zone"}
                  </p>
                  <p className="text-sm">
                    Type: {z.type}
                  </p>
                </div>
              </Popup>
            </Polygon>
          );
        })}
      </MapContainer>
    </div>
  );
}