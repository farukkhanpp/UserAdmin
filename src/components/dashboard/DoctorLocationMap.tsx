"use client";

import "leaflet/dist/leaflet.css";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import L from "leaflet";

const clinicIcon = new L.DivIcon({
  className: "",
  html: `<div style="width:18px;height:18px;border-radius:50%;background:#EB5127;border:3px solid white;box-shadow:0 0 0 2px #EB5127;"></div>`,
  iconSize: [18, 18],
  iconAnchor: [9, 9],
});

export default function DoctorLocationMap({
  position,
  label,
}: {
  position: { lat: number; lng: number };
  label: string;
}) {
  return (
    <MapContainer
      center={[position.lat, position.lng]}
      zoom={14}
      scrollWheelZoom
      style={{ height: "100%", width: "100%", minHeight: 320 }}
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      <Marker position={[position.lat, position.lng]} icon={clinicIcon}>
        <Popup>{label}</Popup>
      </Marker>
    </MapContainer>
  );
}
