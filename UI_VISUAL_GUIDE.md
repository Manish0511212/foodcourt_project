# UI Flow & Visual Guide

## Cart Page Layout

```
┌─────────────────────────────────────────────────────────────────┐
│  Your Cart                                                      │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  ┌──────────────────────────────┐  ┌─────────────────────────┐ │
│  │                              │  │                         │ │
│  │  CART ITEMS                  │  │  DELIVERY TRACKING      │ │
│  │  (Left Column)               │  │  (Right Column)         │ │
│  │                              │  │                         │ │
│  │  [Item 1] - ₹200             │  │  ┌────────────────────┐ │ │
│  │  [Item 2] - ₹300             │  │  │ 📍 DELIVERY        │ │ │
│  │  [Item 3] - ₹150             │  │  │    TRACKING        │ │ │
│  │                              │  │  │                    │ │ │
│  │                              │  │  │ Name: John Doe     │ │ │
│  │                              │  │  │ Type: 🏠 Home      │ │ │
│  │                              │  │  │                    │ │ │
│  │                              │  │  │ 📮 123 Main St     │ │ │
│  │                              │  │  │    Downtown        │ │ │
│  │                              │  │  │    Mumbai, 400001  │ │ │
│  │                              │  │  │                    │ │ │
│  │                              │  │  │ 📍 Near Central    │ │ │
│  │                              │  │  │    Station         │ │ │
│  │                              │  │  │                    │ │ │
│  │                              │  │  │ ☎️ [CALL] 98765... │ │ │
│  │                              │  │  │                    │ │ │
│  │                              │  │  │ Km: 2.5  ETA: 10min│ │ │
│  │                              │  │  │                    │ │ │
│  │                              │  │  │ [Open in Maps]     │ │ │
│  │                              │  │  └────────────────────┘ │ │
│  │                              │  │                         │ │
│  │                              │  │  ADDRESS SELECTION      │ │
│  │                              │  │  ┌────────────────────┐ │ │
│  │                              │  │  │ ○ John Doe         │ │ │
│  │                              │  │  │   123 Main St...   │ │ │
│  │                              │  │  │   🏠 Home          │ │ │
│  │                              │  │  │                    │ │ │
│  │                              │  │  │ ○ Jane Doe         │ │ │
│  │                              │  │  │   456 Work Ave...  │ │ │
│  │                              │  │  │   🏢 Work          │ │ │
│  │                              │  │  │                    │ │ │
│  │                              │  │  │ [+ Add New Address]│ │ │
│  │                              │  │  └────────────────────┘ │ │
│  │                              │  │                         │ │
│  │                              │  │  ORDER SUMMARY          │ │
│  │                              │  │  ┌────────────────────┐ │ │
│  │                              │  │  │ Subtotal: ₹650    │ │ │
│  │                              │  │  │ Delivery: ₹40     │ │ │
│  │                              │  │  │ Tax: ₹32.50       │ │ │
│  │                              │  │  │ ─────────────────  │ │ │
│  │                              │  │  │ Total: ₹722.50    │ │ │
│  │                              │  │  │                    │ │ │
│  │                              │  │  │ [PLACE ORDER]      │ │ │
│  │                              │  │  └────────────────────┘ │ │
│  │                              │  │                         │ │
│  └──────────────────────────────┘  └─────────────────────────┘ │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

## Address Add/Edit Form

```
┌────────────────────────────────────────────────┐
│  + ADD NEW ADDRESS                             │
├────────────────────────────────────────────────┤
│                                                │
│  [Full Name         ] [Phone Number     ]     │
│  [House No        ] [Street             ]     │
│  [Area            ]                            │
│  [City            ] [State             ]      │
│  [Pincode         ] [Address Type ▼    ]      │
│                     Home ✓                    │
│                     Work                      │
│                     Other                     │
│  [Landmark (optional)                   ]     │
│                                                │
│  [SAVE ADDRESS]  [CANCEL]                     │
│                                                │
└────────────────────────────────────────────────┘
```

## Address Selection List

```
┌────────────────────────────────────────────────┐
│  DELIVERY ADDRESS                              │
├────────────────────────────────────────────────┤
│                                                │
│  ○ John Doe                                    │
│    123 Main Street, Downtown                  │
│    Mumbai, Maharashtra - 400001                │
│    📍 Near Central Station                     │
│    🏠 Home                                     │
│                                                │
│  ○ Jane Doe                                    │
│    456 Work Avenue, Business District         │
│    Mumbai, Maharashtra - 400002                │
│    📍 Opposite Metro Station                   │
│    🏢 Work                                     │
│                                                │
│  ○ Mobile Number Save                          │
│    789 Temporary Address, Oshiwara            │
│    Mumbai, Maharashtra - 400003                │
│    📍 Red Building                             │
│    📍 Other                                    │
│                                                │
│  [+ ADD NEW ADDRESS]                           │
│                                                │
└────────────────────────────────────────────────┘
```

## Delivery Tracking Panel

### Without Live Location
```
┌────────────────────────────────────────────┐
│ 📍 DELIVERY TRACKING                        │
├────────────────────────────────────────────┤
│                                            │
│ ┌─ HEADER ────────────────────────────┐    │
│ │ John Doe                        ☎️ │    │
│ │ 🏠 Home                             │    │
│ │                                      │    │
│ │ 📍 123 Main Street, Downtown        │    │
│ │    Mumbai, Maharashtra - 400001     │    │
│ └──────────────────────────────────────┘    │
│                                            │
│ ┌─ LANDMARK ──────────────────────────┐    │
│ │ 📍 Landmark                         │    │
│ │    Near Central Station             │    │
│ └──────────────────────────────────────┘    │
│                                            │
│ ┌─ CONTACT ───────────────────────────┐    │
│ │ ☎️ Contact                          │    │
│ │    9876543210                       │    │
│ └──────────────────────────────────────┘    │
│                                            │
└────────────────────────────────────────────┘
```

### With Live Location (Delivery in Progress)
```
┌────────────────────────────────────────────┐
│ 📍 DELIVERY TRACKING                        │
├────────────────────────────────────────────┤
│                                            │
│ ┌─ HEADER ────────────────────────────┐    │
│ │ John Doe                        ☎️ │    │
│ │ 🏠 Home                             │    │
│ │                                      │    │
│ │ 📍 123 Main Street, Downtown        │    │
│ │    Mumbai, Maharashtra - 400001     │    │
│ └──────────────────────────────────────┘    │
│                                            │
│ ┌─ LANDMARK ──────────────────────────┐    │
│ │ 📍 Landmark                         │    │
│ │    Near Central Station             │    │
│ └──────────────────────────────────────┘    │
│                                            │
│ ┌─ LIVE TRACKING ─────────────────────┐    │
│ │                                      │    │
│ │ [Distance Box]     [ETA Box]        │    │
│ │ ┌─────────────┐  ┌──────────────┐  │    │
│ │ │ Km          │  │ ETA          │  │    │
│ │ │ 2.5 km      │  │ 10 mins      │  │    │
│ │ └─────────────┘  └──────────────┘  │    │
│ │                                      │    │
│ │ [Location Info Box]                 │    │
│ │ ┌─────────────────────────────────┐ │    │
│ │ │ Delivery Location               │ │    │
│ │ │ Lat: 19.07601234               │ │    │
│ │ │ Lon: 72.87771234               │ │    │
│ │ │                                 │ │    │
│ │ │ [Open in Google Maps]           │ │    │
│ │ └─────────────────────────────────┘ │    │
│ │                                      │    │
│ └──────────────────────────────────────┘    │
│                                            │
│ ┌─ CONTACT ───────────────────────────┐    │
│ │ ☎️ Contact                          │    │
│ │    9876543210                       │    │
│ └──────────────────────────────────────┘    │
│                                            │
└────────────────────────────────────────────┘
```

## Mobile View

```
┌──────────────────┐
│ Your Cart        │
├──────────────────┤
│                  │
│  CART ITEMS      │
│  ┌────────────┐  │
│  │ Item 1     │  │
│  │ ₹200       │  │
│  │ Qty: 1  🗑 │  │
│  └────────────┘  │
│                  │
│  DELIVERY        │
│  TRACKING        │
│  ┌────────────┐  │
│  │ John Doe   │  │
│  │ 🏠 Home    │  │
│  │ 123 Main..│  │
│  │ ☎️ Contact │  │
│  │ 📍Landmark │  │
│  └────────────┘  │
│                  │
│  ADDRESS         │
│  ┌────────────┐  │
│  │ ○ John     │  │
│  │ ○ Jane     │  │
│  │ [+ Add]    │  │
│  └────────────┘  │
│                  │
│  ORDER SUMMARY   │
│  ┌────────────┐  │
│  │ Total:     │  │
│  │ ₹722.50    │  │
│  │ [PLACE]    │  │
│  └────────────┘  │
│                  │
└──────────────────┘
```

## Color Scheme

```
Primary Colors:
├─ Orange (#f97316) - Buttons, links, primary actions
├─ Red (#dc2626) - Secondary actions
├─ White (#ffffff) - Backgrounds, cards
└─ Gray (#f3f4f6) - Page background

Status Indicators:
├─ Green (#10b981) - Delivery info, positive states
├─ Blue (#3b82f6) - Distance info, secondary info
├─ Orange (#f97316) - Location info, active states
└─ Yellow (#fbbf24) - Warnings

Address Type Badges:
├─ 🏠 Home - Orange (#fed7aa)
├─ 🏢 Work - Blue (#dbeafe)
└─ 📍 Other - Gray (#e5e7eb)
```

## Interactive Elements

```
Buttons:
├─ Primary: Orange background, white text
├─ Secondary: White background, border
├─ Small: Reduced padding for icons
└─ Disabled: Opacity 0.5, no cursor

Forms:
├─ Input fields: Border on focus, ring color
├─ Dropdowns: Smooth transitions
├─ Validation: Error messages below field
└─ Radio buttons: Checked state highlight

Cards:
├─ Regular: Shadow + border radius
├─ Hover: Increased shadow, scale up
└─ Gradient: Orange to red for featured sections
```

## Responsive Breakpoints

```
Mobile (375px):
├─ Single column layout
├─ Stacked address form
├─ Full width buttons
└─ Reduced padding

Tablet (768px):
├─ Two column layout
├─ Wider form inputs
├─ Side-by-side info boxes
└─ Medium padding

Desktop (1920px):
├─ Full grid layout
├─ Optimal column widths
├─ Large cards
└─ ample spacing
```

## Animation & Transitions

```
Fade In: 300ms ease-in-out
Slide: 200ms ease-out
Hover: 150ms ease-in
Toggle: 100ms ease-out

Common Elements:
├─ Button hover → Background change
├─ Address selection → Border highlight
├─ Form submit → Loading spinner
└─ Modal open → Fade + slide
```

## Icon Usage

```
Icons Used:
├─ MapPin (#location) - Delivery address
├─ Navigation (#tracking) - Real-time tracking
├─ Phone (#contact) - Call delivery person
├─ Clock (#time) - ETA display
├─ ShoppingCart (#empty) - Empty cart state
├─ Plus (#add) - Add new item
├─ Minus (#remove) - Remove quantity
├─ Trash2 (#delete) - Remove item
├─ Star (#rating) - Restaurant rating
└─ Leaf (#vegetarian) - Vegetarian marker
```

## Accessibility Features

```
Color Contrast:
├─ Text: WCAG AA compliant (4.5:1)
├─ Buttons: WCAG AAA compliant (7:1)
└─ Info boxes: High contrast maintained

Keyboard Navigation:
├─ Tab order: Logical flow
├─ Focus visible: Rings and highlights
├─ Form inputs: Proper labels
└─ Buttons: Keyboard accessible

Screen Reader:
├─ Aria labels: Descriptive
├─ Alternative text: Images
├─ Semantic HTML: Proper structure
└─ Error messages: Clear and specific
```
