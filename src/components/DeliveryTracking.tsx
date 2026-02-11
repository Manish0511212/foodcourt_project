import { useEffect, useState } from 'react';
import { MapPin, Navigation, Phone, AlertCircle } from 'lucide-react';
import { UserAddress } from '../types';

interface DeliveryTrackingProps {
  address: UserAddress | null;
  deliveryPersonLocation?: { latitude: number; longitude: number } | null;
  estimatedTime?: string;
  onContactDeliveryPerson?: () => void;
}

export default function DeliveryTracking({
  address,
  deliveryPersonLocation,
  estimatedTime = 'Calculating',
  onContactDeliveryPerson,
}: DeliveryTrackingProps) {
  const [distance, setDistance] = useState<string | null>(null);
  const [eta, setEta] = useState(estimatedTime);

  // Calculate distance between two coordinates using Haversine formula
  const calculateDistance = (lat1: number, lon1: number, lat2: number, lon2: number) => {
    const R = 6371; // Earth's radius in km
    const dLat = ((lat2 - lat1) * Math.PI) / 180;
    const dLon = ((lon2 - lon1) * Math.PI) / 180;
    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos((lat1 * Math.PI) / 180) *
        Math.cos((lat2 * Math.PI) / 180) *
        Math.sin(dLon / 2) *
        Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return (R * c).toFixed(2);
  };

  useEffect(() => {
    if (address && deliveryPersonLocation) {
      const dist = calculateDistance(
        deliveryPersonLocation.latitude,
        deliveryPersonLocation.longitude,
        address.latitude || 0,
        address.longitude || 0
      );
      setDistance(dist);

      // Estimate time: roughly 2 minutes per km + 5 minutes buffer
      const timeMinutes = Math.ceil(parseFloat(dist) * 2 + 5);
      setEta(`${timeMinutes} mins`);
    }
  }, [address, deliveryPersonLocation]);

  if (!address) {
    return (
      <div className="bg-white rounded-xl shadow-md p-6">
        <div className="flex items-center gap-2 text-yellow-600 bg-yellow-50 p-3 rounded-lg">
          <AlertCircle className="w-5 h-5" />
          <span>No delivery address selected</span>
        </div>
      </div>
    );
  }

  const getFullAddress = () => {
    const parts = [
      address.house_no,
      address.street,
      address.area,
      address.city,
      address.state,
      address.pincode,
    ].filter(Boolean);
    return parts.join(', ') || address.address_line || 'Address not available';
  };

  return (
    <div className="bg-white rounded-2xl shadow-md overflow-hidden border border-orange-100">
      <div className="bg-gradient-to-r from-gray-900 to-gray-800 text-white p-6">
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-orange-200">
              <span className="inline-flex h-2 w-2 rounded-full bg-green-400 animate-pulse" />
              Live Delivery
            </div>
            <h3 className="text-lg font-bold mt-2">{address.full_name}</h3>
            <div className="flex items-center gap-2 mt-1 text-sm text-gray-300">
              <MapPin className="w-4 h-4" />
              <span>{address.address_type || 'Home'}</span>
            </div>
            <p className="text-sm text-gray-200 mt-2 line-clamp-2">{getFullAddress()}</p>
          </div>
          {address.phone && (
            <button
              onClick={onContactDeliveryPerson}
              className="bg-white/10 hover:bg-white/20 text-white p-2 rounded-full transition"
            >
              <Phone className="w-5 h-5" />
            </button>
          )}
        </div>
      </div>

      <div className="p-6 space-y-4">
        {address.landmark && (
          <div className="flex gap-3 p-3 bg-gray-50 rounded-lg">
            <Navigation className="w-5 h-5 text-orange-500 flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-xs text-gray-500 font-medium">Landmark</p>
              <p className="text-sm font-medium text-gray-700">{address.landmark}</p>
            </div>
          </div>
        )}

        <div className="grid grid-cols-2 gap-4">
          <div className="p-4 bg-blue-50 rounded-xl border border-blue-100">
            <p className="text-xs text-gray-500 font-medium mb-1">Distance</p>
            <p className="text-lg font-bold text-blue-600">
              {distance ? `${distance} km` : '—'}
            </p>
          </div>
          <div className="p-4 bg-green-50 rounded-xl border border-green-100">
            <p className="text-xs text-gray-500 font-medium mb-1">ETA</p>
            <p className="text-lg font-bold text-green-600">{eta || estimatedTime}</p>
          </div>
        </div>

        {deliveryPersonLocation && address.latitude && address.longitude ? (
          <div className="p-4 bg-orange-50 rounded-xl border border-orange-200">
            <p className="text-xs text-gray-500 font-medium mb-2">Live Location</p>
            <div className="text-sm space-y-1">
              <p className="text-gray-700">
                <span className="font-medium">Lat:</span> {deliveryPersonLocation.latitude.toFixed(4)}
              </p>
              <p className="text-gray-700">
                <span className="font-medium">Lon:</span> {deliveryPersonLocation.longitude.toFixed(4)}
              </p>
            </div>
            <a
              href={`https://maps.google.com/?q=${deliveryPersonLocation.latitude},${deliveryPersonLocation.longitude}`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-gray-900 text-white py-2 text-sm font-medium hover:bg-gray-800 transition"
            >
              <MapPin className="w-4 h-4" />
              Open Live Map
            </a>
          </div>
        ) : (
          <div className="p-4 bg-yellow-50 rounded-xl border border-yellow-200 text-sm text-yellow-700">
            Live tracking starts after location is available.
          </div>
        )}

        {address.phone && (
          <div className="flex items-center gap-2 p-3 bg-gray-50 rounded-lg">
            <Phone className="w-5 h-5 text-gray-600" />
            <div>
              <p className="text-xs text-gray-500">Contact</p>
              <a
                href={`tel:${address.phone}`}
                className="font-medium text-orange-600 hover:text-orange-700"
              >
                {address.phone}
              </a>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
