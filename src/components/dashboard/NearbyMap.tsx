"use client";

import "leaflet/dist/leaflet.css";
import { useEffect } from "react";
import { MapContainer, TileLayer, Marker, Popup, Tooltip, Circle, useMap, useMapEvents } from "react-leaflet";
import L from "leaflet";
import { DiagnosticCenter } from "@/types/doctor.types";

const userIcon = new L.DivIcon({
  className: "",
  html: `<div style="width:16px;height:16px;border-radius:50%;background:#EB5127;border:3px solid white;box-shadow:0 0 0 2px #EB5127;"></div>`,
  iconSize: [16, 16],
  iconAnchor: [8, 8],
});

const centerIcon = new L.DivIcon({
  className: "",
  html: `<div style="width:14px;height:14px;border-radius:50%;background:#155956;border:2px solid white;"></div>`,
  iconSize: [14, 14],
  iconAnchor: [7, 7],
});

const searchPinIcon = new L.DivIcon({
  className: "",
  html: `<div style="width:18px;height:18px;border-radius:50% 50% 50% 0;background:#EB5127;border:2px solid white;transform:rotate(-45deg);"></div>`,
  iconSize: [18, 18],
  iconAnchor: [9, 18],
});

const doctorIcon = new L.DivIcon({
  className: "",
  html: `<div style="width:14px;height:14px;border-radius:4px;background:#3F918C;border:2px solid white;transform:rotate(45deg);"></div>`,
  iconSize: [14, 14],
  iconAnchor: [7, 7],
});

const liveIcon = new L.DivIcon({
  className: "",
  html: `<div class="mc-live-marker mc-live-marker-enter"><div class="mc-ring"></div><div class="mc-dot"></div></div>`,
  iconSize: [30, 30],
  iconAnchor: [15, 15],
});

export interface MapDoctorMarker {
  id: string;
  name: string;
  placeLabel: string;
  specialization?: string;
  lat: number;
  lng: number;
}

export interface HighlightedPlace {
  lat: number;
  lng: number;
  label: string;
  sublabel?: string;
}

function FlyToController({ target }: { target: { lat: number; lng: number } | null }) {
  const map = useMap();
  useEffect(() => {
    if (target) {
      map.flyTo([target.lat, target.lng], Math.max(map.getZoom(), 15), { duration: 0.9 });
    }
  }, [target, map]);
  return null;
}

function ClickController({ onMapClick }: { onMapClick?: (lat: number, lng: number) => void }) {
  useMapEvents({
    click(e) {
      onMapClick?.(e.latlng.lat, e.latlng.lng);
    },
  });
  return null;
}

export default function NearbyMap({
  center,
  diagnostics,
  doctors = [],
  focusTarget,
  onMapClick,
  searchPosition,
  searchRadiusKm,
  highlighted,
}: {
  center: { lat: number; lng: number };
  diagnostics: DiagnosticCenter[];
  doctors?: MapDoctorMarker[];
  focusTarget?: { lat: number; lng: number } | null;
  onMapClick?: (lat: number, lng: number) => void;
  searchPosition?: { lat: number; lng: number } | null;
  searchRadiusKm?: number;
  highlighted?: HighlightedPlace | null;
}) {
  const safeDiagnostics = Array.isArray(diagnostics) ? diagnostics : [];
  const safeDoctors = Array.isArray(doctors) ? doctors : [];
  if (!Array.isArray(diagnostics)) {
    console.error("NearbyMap: expected `diagnostics` to be an array, got:", diagnostics);
  }

  return (
    <MapContainer
      center={[center.lat, center.lng]}
      zoom={13}
      scrollWheelZoom
      style={{ height: "100%", width: "100%", minHeight: 460, cursor: onMapClick ? "crosshair" : undefined }}
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />

      <FlyToController target={focusTarget || null} />
      <ClickController onMapClick={onMapClick} />

      <Circle
        center={[center.lat, center.lng]}
        radius={2500}
        pathOptions={{ color: "#1F6F6B", fillColor: "#1F6F6B", fillOpacity: 0.06, weight: 1 }}
      />
      <Marker position={[center.lat, center.lng]} icon={userIcon}>
        <Popup>You are here</Popup>
      </Marker>

      {safeDiagnostics.map((d) => (
        <Marker key={d._id} position={[d.latitude, d.longitude]} icon={centerIcon}>
          <Popup>
            <p className="font-semibold">{d.name}</p>
            {d.address && <p className="text-xs text-ink/60">{d.address}</p>}
            {d.phone && <p className="text-xs text-ink/60">{d.phone}</p>}
          </Popup>
        </Marker>
      ))}

      {searchPosition && (
        <>
          <Circle
            center={[searchPosition.lat, searchPosition.lng]}
            radius={(searchRadiusKm || 5) * 1000}
            pathOptions={{ color: "#EB5127", fillColor: "#EB5127", fillOpacity: 0.05, weight: 1.5, dashArray: "6 6" }}
          />
          <Marker position={[searchPosition.lat, searchPosition.lng]} icon={searchPinIcon}>
            <Popup>Searching within {searchRadiusKm || 5} km of here</Popup>
          </Marker>
        </>
      )}

      {safeDoctors.map((doc) => (
        <Marker key={doc.id} position={[doc.lat, doc.lng]} icon={doctorIcon}>
          <Tooltip direction="top" offset={[0, -6]} opacity={1} className="mc-map-label">
            {doc.placeLabel}
          </Tooltip>
          <Popup>
            <p className="font-semibold">{doc.placeLabel}</p>
            <p className="text-xs text-ink/60">Dr. {doc.name}</p>
            {doc.specialization && <p className="text-xs text-ink/60">{doc.specialization}</p>}
          </Popup>
        </Marker>
      ))}

      {highlighted && (
        <Marker position={[highlighted.lat, highlighted.lng]} icon={liveIcon} zIndexOffset={1000}>
          <Tooltip direction="top" offset={[0, -16]} opacity={1} permanent className="mc-map-label">
            <span className="text-[13px]">{highlighted.label}</span>
            {highlighted.sublabel && (
              <span className="ml-1 font-normal text-ink/50">- {highlighted.sublabel}</span>
            )}
          </Tooltip>
        </Marker>
      )}
    </MapContainer>
  );
}
