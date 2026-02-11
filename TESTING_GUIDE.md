# Testing Guide - Location-Based Delivery Tracking

## Pre-Test Checklist

- [ ] Database migration applied
- [ ] npm packages installed
- [ ] Development server running (`npm run dev`)
- [ ] Logged in as a user
- [ ] Cart has items added

## Test Scenarios

### Test 1: Add New Address

**Steps:**
1. Go to Cart page
2. Click "+ Add New Address" button
3. Fill in all required fields:
   - Full Name: "John Doe"
   - Phone: "9876543210"
   - House No: "123"
   - Street: "Main Street"
   - Area: "Downtown"
   - City: "Mumbai"
   - State: "Maharashtra"
   - Pincode: "400001"
   - Landmark: "Near Central Station"
   - Address Type: "Home"

**Expected Result:**
- ✅ Form submits successfully
- ✅ Address appears in address list
- ✅ Address is automatically selected
- ✅ Form closes
- ✅ Delivery tracking panel displays

### Test 2: Address Selection and Display

**Steps:**
1. Add 2-3 different addresses
2. Click different address radio buttons
3. Observe DeliveryTracking component

**Expected Result:**
- ✅ Selected address highlights
- ✅ DeliveryTracking panel updates
- ✅ Full address displays correctly
- ✅ Address type badge shows
- ✅ Landmark displays if provided
- ✅ Phone number shows with contact button

### Test 3: Address Type Categorization

**Steps:**
1. Add address with type "Home" → Observe badge
2. Add address with type "Work" → Observe badge
3. Add address with type "Other" → Observe badge

**Expected Result:**
- ✅ Orange badge for "Home"
- ✅ Blue badge for "Work"
- ✅ Gray badge for "Other"
- ✅ Badge displays correctly in list and tracking panel

### Test 4: Google Maps Integration

**Steps:**
1. Select any address with GPS coordinates
2. Look for "Open in Google Maps" button
3. Click the button

**Expected Result:**
- ✅ Button is clickable
- ✅ Opens Google Maps in new tab
- ✅ Shows correct location
- ✅ GPS coordinates are accurate

### Test 5: Phone Contact

**Steps:**
1. Select any address (must have phone)
2. Click phone contact button in header

**Expected Result:**
- ✅ Phone button is clickable
- ✅ Initiates phone call (or shows dial prompt)
- ✅ Uses correct phone number from address

### Test 6: Distance Calculation (Mock Data)

**Steps:**
1. Edit DeliveryTracking.tsx to test with mock delivery person location
2. Add this code in your test:
   ```tsx
   const mockDeliveryLocation = {
     latitude: 19.0760 + 0.01,  // ~1km away
     longitude: 72.8777 + 0.01
   };
   ```
3. Pass to DeliveryTracking component

**Expected Result:**
- ✅ Distance displays (should be ~1-2 km)
- ✅ ETA calculates correctly (formula: distance × 2 + 5 mins)
- ✅ Values update if location changes

### Test 7: Form Validation

**Steps:**
1. Try submitting address form with empty required fields
2. Submit with invalid pincode format
3. Submit with empty city/state

**Expected Result:**
- ✅ Required fields show validation errors
- ✅ Form doesn't submit with missing data
- ✅ Error messages display clearly

### Test 8: Default Address

**Steps:**
1. Add first address → Should auto-select
2. Add second address
3. Refresh page
4. Check which address is selected

**Expected Result:**
- ✅ First address is marked as default
- ✅ Default address pre-selected on page load
- ✅ Addresses ordered with default first

### Test 9: Order Placement with Address

**Steps:**
1. Add items to cart
2. Select a delivery address
3. Click "Place Order" button

**Expected Result:**
- ✅ Order places successfully
- ✅ Selected address is recorded
- ✅ Cart clears
- ✅ Redirects to profile/orders page

### Test 10: Responsive Design

**Steps:**
1. Test on mobile (375px width)
2. Test on tablet (768px width)
3. Test on desktop (1920px width)
4. Check all sections

**Expected Result:**
- ✅ Form fields stack properly on mobile
- ✅ Delivery tracking displays correctly
- ✅ Address list responsive
- ✅ Buttons accessible on all sizes
- ✅ No horizontal scrolling

## Sample Test Data

### Quick Add Addresses

**Address 1 - Home:**
```
Full Name: Amit Sharma
Phone: 9876543210
House: 12
Street: Shivaji Nagar
Area: Andheri East
City: Mumbai
State: Maharashtra
Pincode: 400069
Landmark: Near Metro Gate 2
Type: Home
```

**Address 2 - Work:**
```
Full Name: Rohit Verma
Phone: 9876501234
House: 203
Street: MG Road
Area: Indiranagar
City: Bengaluru
State: Karnataka
Pincode: 560038
Landmark: Near CCD
Type: Work
```

## Performance Testing

### Check Response Times

1. **Address Fetch:**
   - Open browser DevTools → Network tab
   - Select different addresses
   - Check request time < 200ms

2. **Form Submit:**
   - Fill and submit address form
   - Check submit time < 500ms
   - Verify database entry created

3. **Component Render:**
   - Switch addresses rapidly
   - Verify smooth transitions
   - Check for lag/jank

### Browser Console Checks

```javascript
// Check for console errors
// Should be none related to DeliveryTracking

// Verify state updates
console.log('addresses:', addresses)
console.log('selectedAddress:', selectedAddress)
console.log('selectedAddressData:', selectedAddressData)
```

## Error Scenario Testing

### Scenario 1: Network Error

**Test:** Disconnect internet while adding address

**Expected:**
- ✅ Error message displays
- ✅ Form doesn't close
- ✅ Data preserved for retry

### Scenario 2: Missing Coordinates

**Test:** Add address without GPS coordinates

**Expected:**
- ✅ Address displays normally
- ✅ Distance section hidden
- ✅ Google Maps button disabled
- ✅ No errors in console

### Scenario 3: Null Phone Number

**Test:** Add address without phone

**Expected:**
- ✅ Phone contact button hidden
- ✅ Address displays normally
- ✅ No errors

### Scenario 4: Very Long Address

**Test:** Add address with very long text

**Expected:**
- ✅ Text wraps properly
- ✅ Layout doesn't break
- ✅ Readable on all sizes

## Database Verification

### Check Database Records

```sql
-- In Supabase SQL Editor
SELECT * FROM user_addresses 
WHERE user_id = 'your_user_id' 
ORDER BY created_at DESC;

-- Verify structure:
-- ✓ full_name populated
-- ✓ phone number saved
-- ✓ address components separate
-- ✓ latitude/longitude present
-- ✓ address_type set
-- ✓ is_default flag correct
-- ✓ timestamps accurate
```

## Checklist for Production Readiness

- [ ] All tests pass
- [ ] No console errors
- [ ] Database migration applied
- [ ] Performance acceptable
- [ ] Mobile responsive
- [ ] Error handling works
- [ ] Phone contact functional
- [ ] Google Maps integration works
- [ ] Forms validate correctly
- [ ] Data persists on refresh
- [ ] Address deletion works
- [ ] Default address logic correct
- [ ] GPS coordinates valid
- [ ] Distance calculation accurate
- [ ] ETA formula correct
- [ ] All UI elements accessible
- [ ] Landmark display works
- [ ] Address type badges show
- [ ] Contact button displays
- [ ] Order placement works with address

## Debugging Tips

### If Addresses Not Loading:
1. Check console for errors
2. Verify user is logged in
3. Check Supabase connection
4. Run: `supabase status`

### If DeliveryTracking Not Showing:
1. Verify selectedAddressData is set
2. Check address has latitude/longitude
3. Verify component import statement
4. Check props are passed correctly

### If Distance Calculation Wrong:
1. Verify GPS coordinates are valid
2. Check formula: distance × 2 + 5 = ETA
3. Confirm Haversine implementation
4. Test with known distance

### If Google Maps Not Opening:
1. Check coordinates format
2. Verify URL construction
3. Check browser pop-up blocker
4. Test URL manually: `https://maps.google.com/?q=19.0760,72.8777`

## Performance Benchmarks

Target metrics:
- Page load: < 2 seconds
- Address fetch: < 200ms
- Form submit: < 500ms
- Component re-render: < 100ms
- Distance calculation: < 10ms

Check DevTools Performance tab for actual metrics.
