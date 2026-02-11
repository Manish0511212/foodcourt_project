# 📍 Location-Based Delivery Tracking Setup

## Overview
This guide explains how the location-based delivery tracking system works in your Food Court application.

## Database Schema

### `user_addresses` Table
Stores user delivery addresses with GPS coordinates for location tracking.

```sql
CREATE TABLE user_addresses (
  id UUID PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES auth.users(id),
  full_name VARCHAR(100),
  phone VARCHAR(15),
  house_no VARCHAR(80),
  street VARCHAR(150),
  area VARCHAR(120),
  city VARCHAR(60),
  state VARCHAR(60),
  pincode VARCHAR(6),
  landmark VARCHAR(150),
  address_type ENUM('Home','Work','Other'),
  latitude DECIMAL(10,8),
  longitude DECIMAL(11,8),
  is_default BOOLEAN,
  created_at TIMESTAMP,
  updated_at TIMESTAMP
);
```

## Features

### 1. **Address Management**
- Users can add multiple addresses (Home, Work, Other)
- Landmark information for easier delivery
- Default address selection
- Phone number for delivery person contact

### 2. **Location Tracking**
The `DeliveryTracking` component (`src/components/DeliveryTracking.tsx`) displays:

- **Delivery Address Details**
  - Full address with street, area, city, state
  - Landmark information
  - Contact phone number

- **Real-time Distance Calculation**
  - Uses Haversine formula to calculate distance between delivery person and destination
  - Distance displayed in kilometers

- **ETA (Estimated Time of Arrival)**
  - Automatically calculated based on distance
  - Formula: `(distance * 2 + 5) minutes`
  - Updates as delivery person moves

- **Google Maps Integration**
  - One-click access to delivery location on Google Maps
  - GPS coordinates displayed (latitude, longitude)

- **Contact Options**
  - Direct phone call to delivery person
  - Phone number display for reference

### 3. **Cart Integration**
The Cart page (`src/pages/Cart.tsx`) now includes:

- Address selection from saved addresses
- Address form with enhanced fields:
  - Full name
  - Phone number
  - House number
  - Street
  - Area
  - City, State, Pincode
  - Landmark
  - Address type (Home/Work/Other)

- Live delivery tracking display
- Address validation before order placement

## How to Use

### For Users

1. **Add a Delivery Address**
   - Go to Cart page
   - Click "+ Add New Address"
   - Fill in all address details
   - Select address type (Home/Work/Other)
   - Add landmark for easier delivery
   - Save address

2. **Select Address for Order**
   - Click on desired address radio button
   - View tracking information
   - See distance and ETA if delivery is in progress
   - Click "Open in Google Maps" to see location

3. **Track Delivery**
   - Delivery tracking panel shows:
     - Distance from delivery person
     - Estimated arrival time
     - Direct call button for driver contact

### For Developers

#### Adding Location to Address

When saving an address, you can also store GPS coordinates:

```typescript
const { error } = await supabase.from('user_addresses').insert({
  user_id: user.id,
  full_name: 'John Doe',
  phone: '9876543210',
  city: 'Mumbai',
  state: 'Maharashtra',
  latitude: 19.0760,
  longitude: 72.8777,
  is_default: true,
});
```

#### Using DeliveryTracking Component

```tsx
import DeliveryTracking from '../components/DeliveryTracking';

<DeliveryTracking
  address={selectedAddress}
  deliveryPersonLocation={{
    latitude: 19.0750,
    longitude: 72.8800
  }}
  estimatedTime="15 mins"
  onContactDeliveryPerson={() => {
    // Handle contact logic
  }}
/>
```

#### Distance Calculation Formula

The component uses the Haversine formula:

```typescript
const R = 6371; // Earth's radius in km
const dLat = ((lat2 - lat1) * Math.PI) / 180;
const dLon = ((lon2 - lon1) * Math.PI) / 180;
const a = Math.sin(dLat/2) * Math.sin(dLat/2) + 
          Math.cos((lat1 * Math.PI)/180) * 
          Math.cos((lat2 * Math.PI)/180) * 
          Math.sin(dLon/2) * Math.sin(dLon/2);
const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
const distance = R * c;
```

## Sample Addresses

The migration includes 20 sample addresses across Indian cities with GPS coordinates:

- **Mumbai**: Andheri East, Taltala
- **Bangalore**: Indiranagar, Ashok Nagar
- **Delhi**: Model Town, Lajpat Nagar
- **Pune**: Shivaji Nagar, Erandwane
- **Hyderabad**: Toli Chowki, Kukatpally
- **Kolkata**: Sector V, Ballygunge
- ... and more

## Migration Setup

Run the migration to create the enhanced schema:

```bash
supabase migration up
# Or manually execute the SQL in:
# supabase/migrations/20260117_update_user_addresses_with_location.sql
```

## Frontend Components

### DeliveryTracking Component
- **Location**: `src/components/DeliveryTracking.tsx`
- **Props**: 
  - `address: UserAddress` - Delivery address with coordinates
  - `deliveryPersonLocation?: { latitude, longitude }` - Current delivery person location
  - `estimatedTime?: string` - ETA display
  - `onContactDeliveryPerson?: () => void` - Contact callback

### Cart Component Updates
- **Location**: `src/pages/Cart.tsx`
- **New Features**:
  - Enhanced address form with all fields
  - Address type selection
  - Landmark support
  - Integrated DeliveryTracking display

## Types

Updated `UserAddress` interface in `src/types/index.ts`:

```typescript
export interface UserAddress {
  id: string;
  user_id: string;
  full_name: string;
  phone: string;
  house_no?: string;
  street?: string;
  area?: string;
  city: string;
  state: string;
  pincode: string;
  landmark?: string;
  address_type?: 'Home' | 'Work' | 'Other';
  latitude?: number;
  longitude?: number;
  is_default: boolean;
  created_at: string;
  updated_at?: string;
}
```

## Future Enhancements

1. **Real-time Location Updates**
   - Socket.io integration for live delivery person location
   - Real-time ETA updates

2. **Route Optimization**
   - Google Maps Routes API integration
   - Optimized delivery routes

3. **Geofencing**
   - Notify user when delivery person is near
   - Automatic gate unlock integration

4. **Multiple Delivery Options**
   - Standard vs Express delivery
   - Scheduled delivery

5. **Analytics**
   - Delivery time tracking
   - Driver performance metrics
   - Coverage area analysis

## Troubleshooting

### Addresses not showing?
- Ensure user is logged in
- Check database connection
- Verify user_id matches in addresses table

### Location not displaying?
- Ensure latitude/longitude are set (not null)
- Verify GPS coordinates are valid (lat: -90 to 90, lon: -180 to 180)

### Distance calculation error?
- Check for null coordinates
- Verify coordinate precision (8 decimals for precision)

## API Endpoints Used

- `supabase.from('user_addresses').select('*')` - Fetch addresses
- `supabase.from('user_addresses').insert()` - Create address
- `supabase.from('user_addresses').update()` - Update address
- `supabase.from('user_addresses').delete()` - Delete address
