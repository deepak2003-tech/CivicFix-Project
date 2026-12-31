import { useMemo } from 'react';
import {
  MapContainer,
  TileLayer,
  Marker,
  Popup
} from 'react-leaflet';

import L from 'leaflet';

import 'leaflet/dist/leaflet.css';

// Fix default Leaflet marker icons in Vite
const defaultIcon = new L.Icon({
  iconUrl:
    'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png',
  iconRetinaUrl:
    'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png',
  shadowUrl:
    'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41]
});

const ComplaintMap = ({
  complaints = [],
  height = '450px'
}) => {
  const validComplaints = useMemo(() => {
    return complaints.filter((complaint) => {
      const latitude = Number(complaint.latitude);
      const longitude = Number(complaint.longitude);

      return (
        Number.isFinite(latitude) &&
        Number.isFinite(longitude) &&
        latitude >= -90 &&
        latitude <= 90 &&
        longitude >= -180 &&
        longitude <= 180
      );
    });
  }, [complaints]);

  const center = validComplaints.length > 0
    ? [
        Number(validComplaints[0].latitude),
        Number(validComplaints[0].longitude)
      ]
    : [20.5937, 78.9629];

  return (
    <div
      className="w-full overflow-hidden rounded-xl border border-gray-200"
      style={{ height }}
    >
      <MapContainer
        center={center}
        zoom={validComplaints.length > 0 ? 13 : 5}
        scrollWheelZoom={true}
        className="w-full h-full"
      >

        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {validComplaints.map((complaint) => (

          <Marker
            key={complaint._id}
            position={[
              Number(complaint.latitude),
              Number(complaint.longitude)
            ]}
            icon={defaultIcon}
          >

            <Popup>

              <div className="min-w-40">

                <h3 className="font-bold text-slate-900">
                  {complaint.title}
                </h3>

                <p className="text-sm mt-1">
                  Category: {complaint.category}
                </p>

                <p className="text-sm mt-1">
                  Status: {complaint.status}
                </p>

                <p className="text-xs text-gray-500 mt-2">
                  {complaint.address || 'Address not provided'}
                </p>

              </div>

            </Popup>

          </Marker>

        ))}

      </MapContainer>

      {validComplaints.length === 0 && (
        <p className="text-sm text-gray-500 text-center mt-2">
          No complaint locations available yet.
        </p>
      )}

    </div>
  );
};

export default ComplaintMap;
