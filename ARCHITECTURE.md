# Location Tracking Architecture

## System Flow

```
┌─────────────────────────────────────────────────────────────┐
│                    USER INTERFACE                           │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  Cart Page (src/pages/Cart.tsx)                           │
│  ├─ Address Selection Form                                │
│  │  ├─ Full Name & Phone                                  │
│  │  ├─ House No, Street, Area                             │
│  │  ├─ City, State, Pincode                               │
│  │  ├─ Landmark                                           │
│  │  └─ Address Type (Home/Work/Other)                     │
│  │                                                         │
│  └─ DeliveryTracking Component                            │
│     ├─ Address Display                                    │
│     ├─ Distance Calculation                               │
│     ├─ ETA Display                                        │
│     ├─ Landmark Info                                      │
│     └─ Google Maps Link                                   │
│                                                             │
└─────────────────────────────────────────────────────────────┘
                            ↓ Data Flow
┌─────────────────────────────────────────────────────────────┐
│                  FRONTEND COMPONENTS                        │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  Types (src/types/index.ts)                               │
│  └─ UserAddress Interface                                 │
│     ├─ id, user_id                                        │
│     ├─ full_name, phone                                   │
│     ├─ house_no, street, area                             │
│     ├─ city, state, pincode                               │
│     ├─ landmark, address_type                             │
│     ├─ latitude, longitude                                │
│     └─ is_default, timestamps                             │
│                                                             │
│  DeliveryTracking (src/components/DeliveryTracking.tsx)   │
│  └─ Props:                                                │
│     ├─ address: UserAddress                               │
│     ├─ deliveryPersonLocation?: {lat, lon}                │
│     ├─ estimatedTime?: string                             │
│     └─ onContactDeliveryPerson?: callback                 │
│                                                             │
└─────────────────────────────────────────────────────────────┘
                            ↓ API Calls
┌─────────────────────────────────────────────────────────────┐
│              SUPABASE (Backend Database)                   │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  user_addresses Table                                     │
│  ┌──────────────────────────────────────────────────────┐ │
│  │ id (UUID)                                            │ │
│  │ user_id (FK → auth.users)                            │ │
│  │ full_name, phone                                     │ │
│  │ house_no, street, area                               │ │
│  │ city, state, pincode                                 │ │
│  │ landmark, address_type                               │ │
│  │ latitude, longitude (GPS Coords)                      │ │
│  │ is_default (BOOLEAN)                                 │ │
│  │ created_at, updated_at                               │ │
│  └──────────────────────────────────────────────────────┘ │
│                                                             │
│  Indexes:                                                  │
│  ├─ idx_user_addresses_user_id (Fast user lookup)         │
│  └─ idx_user_addresses_is_default (Default address)       │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

## Component Hierarchy

```
Cart Page
├── Address Selection Section
│   ├── Address List (Radio Buttons)
│   │   └── Each Address Card
│   │       ├─ Full Name
│   │       ├─ Complete Address
│   │       ├─ Landmark
│   │       └─ Address Type Badge
│   │
│   └── Add New Address Form
│       ├─ Full Name Input
│       ├─ Phone Input
│       ├─ House No Input
│       ├─ Street Input
│       ├─ Area Input
│       ├─ City Input
│       ├─ State Input
│       ├─ Pincode Input
│       ├─ Landmark Input
│       ├─ Address Type Select
│       └─ Save/Cancel Buttons
│
├── DeliveryTracking Component
│   ├── Address Header
│   │   ├─ Full Name
│   │   ├─ Address Type Badge
│   │   └─ Contact Phone Button
│   │
│   ├── Landmark Section
│   │   └─ Landmark Display
│   │
│   └── Tracking Info (If Live)
│       ├─ Distance Card (km)
│       ├─ ETA Card (minutes)
│       ├─ Location Card
│       │   ├─ GPS Coordinates
│       │   └─ Google Maps Link
│       └─ Contact Section
│           └─ Phone Call Link
│
└── Order Summary
    ├─ Subtotal
    ├─ Delivery Fee
    ├─ Tax
    └─ Total
```

## Data Flow Sequence

```
User Interaction → State Update → Database Query → Component Render

1. ADD ADDRESS FLOW:
   User fills form → setState(newAddress) → supabase.insert() 
   → fetchAddresses() → setAddresses(data) → UI Updates

2. SELECT ADDRESS FLOW:
   User clicks radio → setSelectedAddress(id) → setSelectedAddressData(address)
   → DeliveryTracking renders with address → User sees full details

3. DISTANCE CALCULATION FLOW:
   DeliveryTracking mounts → useEffect() → Check lat/lon available
   → calculateDistance(delivery_loc, dest_loc) → setDistance()
   → Update ETA → Render with data

4. GOOGLE MAPS FLOW:
   User clicks "Open in Maps" → Navigate to:
   https://maps.google.com/?q={latitude},{longitude}
   → Google Maps opens in new tab
```

## Distance Calculation (Haversine Formula)

```
Input: 
  - Delivery Person: (lat1, lon1)
  - Destination: (lat2, lon2)

Process:
  R = 6371 km (Earth radius)
  
  Δlat = (lat2 - lat1) × π/180
  Δlon = (lon2 - lon1) × π/180
  
  a = sin²(Δlat/2) + cos(lat1) × cos(lat2) × sin²(Δlon/2)
  c = 2 × atan2(√a, √(1-a))
  
  Distance = R × c

Output:
  Distance in kilometers (2 decimal places)

ETA Calculation:
  Minutes = ceil(distance × 2 + 5)
  Example: 5 km → 15 minutes
```

## Database Query Performance

```
Index: idx_user_addresses_user_id
Query: SELECT * FROM user_addresses WHERE user_id = ?
Speed: O(log n) - Optimized for user lookup

Index: idx_user_addresses_is_default  
Query: SELECT * FROM user_addresses 
       WHERE user_id = ? AND is_default = true
Speed: O(log n) - Optimized for default address
```

## Address Type Icons

```
Home  → 🏠 (House icon in badge)
Work  → 🏢 (Building icon in badge)
Other → 📍 (Location icon in badge)

Badge Colors:
├─ Home  → Orange background (Primary)
├─ Work  → Blue background (Secondary)
└─ Other → Gray background (Neutral)
```

## GPS Coordinate Format

```
Valid Range:
Latitude:  -90.00000000 to +90.00000000 (N/S)
Longitude: -180.00000000 to +180.00000000 (E/W)

Precision: 8 decimal places = ~1.1 mm accuracy

Examples:
Mumbai:        19.0760°N, 72.8777°E
Delhi:         28.7041°N, 77.1025°E
Bangalore:     12.9716°N, 77.5946°E
Hyderabad:     17.3850°N, 78.4867°E
Kolkata:       22.5726°N, 88.3639°E
```

## API Methods Used

```
1. Fetch Addresses
   supabase
   .from('user_addresses')
   .select('*')
   .eq('user_id', user.id)
   .order('is_default', { ascending: false })

2. Add Address
   supabase
   .from('user_addresses')
   .insert({
     user_id, full_name, phone, 
     house_no, street, area, city, state, pincode,
     landmark, address_type, is_default
   })

3. Update Default
   supabase
   .from('user_addresses')
   .update({ is_default: true })
   .eq('id', addressId)
   .eq('user_id', userId)

4. Delete Address
   supabase
   .from('user_addresses')
   .delete()
   .eq('id', addressId)
```

## State Management

```
Cart Component State:
├─ cart: CartItem[] - Shopping items
├─ addresses: UserAddress[] - User's saved addresses
├─ selectedAddress: string - Selected address ID
├─ selectedAddressData: UserAddress | null - Full address object
├─ showAddressForm: boolean - Form visibility
├─ loading: boolean - Request loading state
└─ newAddress: object - New address form data
   ├─ full_name, phone
   ├─ house_no, street, area
   ├─ city, state, pincode
   ├─ landmark
   └─ address_type

DeliveryTracking Component Props:
├─ address: UserAddress - Delivery address
├─ deliveryPersonLocation?: {lat, lon} - Driver location (optional)
├─ estimatedTime?: string - ETA display
└─ onContactDeliveryPerson?: () => void - Contact handler
```
