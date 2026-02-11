import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { supabase } from '../lib/supabase';
import { CartItem, UserAddress } from '../types';
import { ShoppingCart, Plus, Minus, Trash2, MapPin } from 'lucide-react';
import DeliveryTracking from '../components/DeliveryTracking';

export default function Cart() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [addresses, setAddresses] = useState<UserAddress[]>([]);
  const [selectedAddress, setSelectedAddress] = useState<string>('');
  const [selectedAddressData, setSelectedAddressData] = useState<UserAddress | null>(null);
  const [showAddressForm, setShowAddressForm] = useState(false);
  const [loading, setLoading] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [autoOrderStatus, setAutoOrderStatus] = useState<'idle' | 'placing' | 'placed' | 'failed'>(
    'idle'
  );
  const [addressError, setAddressError] = useState('');
  const [deliveryPersonLocation, setDeliveryPersonLocation] = useState<{
    latitude: number;
    longitude: number;
  } | null>(null);
  const [orderSummary, setOrderSummary] = useState({
    subtotal: 0,
    tax: 0,
    deliveryFee: 40,
    total: 0,
  });
  const { user } = useAuth();
  const navigate = useNavigate();
  const autoOrderTriggeredRef = useRef(false);

  const getLocalAddressKey = (userId: string) => `local_addresses_${userId}`;

  const loadLocalAddresses = (userId: string) => {
    const stored = localStorage.getItem(getLocalAddressKey(userId));
    return stored ? (JSON.parse(stored) as UserAddress[]) : [];
  };

  const saveLocalAddresses = (userId: string, next: UserAddress[]) => {
    localStorage.setItem(getLocalAddressKey(userId), JSON.stringify(next));
  };

  const [newAddress, setNewAddress] = useState({
    full_name: '',
    phone: '',
    house_no: '',
    street: '',
    area: '',
    city: '',
    state: '',
    pincode: '',
    landmark: '',
    address_type: 'Home' as 'Home' | 'Work' | 'Other',
  });

  useEffect(() => {
    loadCart();
    if (user) {
      fetchAddresses();
    }
  }, [user]);

  const loadCart = () => {
    const savedCart = JSON.parse(localStorage.getItem('cart') || '[]');
    setCart(savedCart);
  };

  const fetchAddresses = async () => {
    if (!user) return;

    if (user.id.startsWith('offline-')) {
      const localAddresses = loadLocalAddresses(user.id);
      setAddresses(localAddresses);
      const defaultAddr = localAddresses.find((addr) => addr.is_default);
      if (defaultAddr) {
        setSelectedAddress(defaultAddr.id);
        setSelectedAddressData(defaultAddr);
      }
      return;
    }

    const { data, error } = await supabase
      .from('user_addresses')
      .select('*')
      .eq('user_id', user.id)
      .order('is_default', { ascending: false });

    if (error) {
      if (error.message === 'Failed to fetch') {
        const localAddresses = loadLocalAddresses(user.id);
        setAddresses(localAddresses);
        const defaultAddr = localAddresses.find((addr) => addr.is_default);
        if (defaultAddr) {
          setSelectedAddress(defaultAddr.id);
          setSelectedAddressData(defaultAddr);
        }
      }
      return;
    }

    if (data) {
      setAddresses(data);
      const defaultAddr = data.find((addr) => addr.is_default);
      if (defaultAddr) {
        setSelectedAddress(defaultAddr.id);
        setSelectedAddressData(defaultAddr);
      }
    }
  };

  const updateQuantity = (index: number, change: number) => {
    const newCart = [...cart];
    newCart[index].quantity += change;

    if (newCart[index].quantity <= 0) {
      newCart.splice(index, 1);
    }

    setCart(newCart);
    localStorage.setItem('cart', JSON.stringify(newCart));
  };

  const removeItem = (index: number) => {
    const newCart = cart.filter((_, i) => i !== index);
    setCart(newCart);
    localStorage.setItem('cart', JSON.stringify(newCart));
  };

  const calculateTotal = () => {
    return cart.reduce((sum, item) => sum + item.foodItem.price * item.quantity, 0);
  };

  const getSummary = () => {
    const subtotal = calculateTotal();
    const tax = subtotal * 0.05;
    const deliveryFee = 40;
    return {
      subtotal,
      tax,
      deliveryFee,
      total: subtotal + tax + deliveryFee,
    };
  };

  const handleAddAddress = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    setAddressError('');

    if (user.id.startsWith('offline-')) {
      const localAddresses = loadLocalAddresses(user.id);
      const nextAddress: UserAddress = {
        id: globalThis.crypto?.randomUUID?.() || `local-${Date.now()}`,
        user_id: user.id,
        ...newAddress,
        is_default: localAddresses.length === 0,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      };
      const next = [...localAddresses, nextAddress];
      saveLocalAddresses(user.id, next);
      setAddresses(next);
      setSelectedAddress(nextAddress.id);
      setSelectedAddressData(nextAddress);
      setShowAddressForm(false);
      setNewAddress({
        full_name: '',
        phone: '',
        house_no: '',
        street: '',
        area: '',
        city: '',
        state: '',
        pincode: '',
        landmark: '',
        address_type: 'Home',
      });
      return;
    }

    const { error } = await supabase.from('user_addresses').insert({
      user_id: user.id,
      ...newAddress,
      is_default: addresses.length === 0,
    });

    if (!error) {
      await fetchAddresses();
      setShowAddressForm(false);
      setNewAddress({
        full_name: '',
        phone: '',
        house_no: '',
        street: '',
        area: '',
        city: '',
        state: '',
        pincode: '',
        landmark: '',
        address_type: 'Home',
      });
      return;
    }

    const errorMessage = error?.message || 'Failed to save address';
    const isLegacySchemaError =
      errorMessage.includes('schema cache') ||
      errorMessage.includes('full_name') ||
      errorMessage.includes('phone') ||
      errorMessage.includes('house_no') ||
      errorMessage.includes('street') ||
      errorMessage.includes('area') ||
      errorMessage.includes('landmark') ||
      errorMessage.includes('address_type') ||
      errorMessage.includes('address_line');

    if (errorMessage === 'Failed to fetch') {
      const localAddresses = loadLocalAddresses(user.id);
      const nextAddress: UserAddress = {
        id: globalThis.crypto?.randomUUID?.() || `local-${Date.now()}`,
        user_id: user.id,
        ...newAddress,
        is_default: localAddresses.length === 0,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      };
      const next = [...localAddresses, nextAddress];
      saveLocalAddresses(user.id, next);
      setAddresses(next);
      setSelectedAddress(nextAddress.id);
      setSelectedAddressData(nextAddress);
      setShowAddressForm(false);
      setNewAddress({
        full_name: '',
        phone: '',
        house_no: '',
        street: '',
        area: '',
        city: '',
        state: '',
        pincode: '',
        landmark: '',
        address_type: 'Home',
      });
      return;
    }

    if (isLegacySchemaError) {
      const addressLine =
        [newAddress.house_no, newAddress.street, newAddress.area, newAddress.landmark]
          .filter(Boolean)
          .join(', ') || `${newAddress.city}, ${newAddress.state}`;

      const { error: legacyError } = await supabase.from('user_addresses').insert({
        user_id: user.id,
        address_line: addressLine,
        city: newAddress.city,
        state: newAddress.state,
        pincode: newAddress.pincode,
        is_default: addresses.length === 0,
      });

      if (!legacyError) {
        await fetchAddresses();
        setShowAddressForm(false);
        setNewAddress({
          full_name: '',
          phone: '',
          house_no: '',
          street: '',
          area: '',
          city: '',
          state: '',
          pincode: '',
          landmark: '',
          address_type: 'Home',
        });
        return;
      }

      setAddressError(legacyError.message || 'Failed to save address');
      return;
    }

    setAddressError(errorMessage);
  };

  const placeOrder = async (isAuto = false) => {
    if (!user) {
      navigate('/login');
      return;
    }

    if (!selectedAddress) {
      if (!isAuto) {
        alert('Please select a delivery address');
      }
      return;
    }

    if (cart.length === 0) {
      if (!isAuto) {
        alert('Your cart is empty');
      }
      return;
    }

    setLoading(true);

    const restaurantId = cart[0].foodItem.restaurant_id;

    const summary = getSummary();

    const { data: order, error: orderError } = await supabase
      .from('orders')
      .insert({
        user_id: user.id,
        restaurant_id: restaurantId,
        total_amount: summary.total,
        delivery_address_id: selectedAddress,
        status: 'pending',
        estimated_delivery_time: 'Calculating',
      })
      .select()
      .single();

    if (orderError || !order) {
      if (!isAuto) {
        alert('Failed to place order');
      }
      setAutoOrderStatus('failed');
      if (isAuto) {
        autoOrderTriggeredRef.current = false;
      }
      setLoading(false);
      return;
    }

    const orderItems = cart.map((item) => ({
      order_id: order.id,
      food_item_id: item.foodItem.id,
      quantity: item.quantity,
      price: item.foodItem.price,
    }));

    const { error: itemsError } = await supabase.from('order_items').insert(orderItems);

    if (itemsError) {
      if (!isAuto) {
        alert('Failed to place order');
      }
      setAutoOrderStatus('failed');
      if (isAuto) {
        autoOrderTriggeredRef.current = false;
      }
      setLoading(false);
      return;
    }

    localStorage.removeItem('cart');
    setCart([]);
    setOrderSummary(summary);
    setOrderPlaced(true);
    setAutoOrderStatus('placed');
    setLoading(false);
  };

  useEffect(() => {
    if (!user || orderPlaced || loading) return;
    if (cart.length === 0 || !selectedAddress) return;
    if (autoOrderTriggeredRef.current) return;

    autoOrderTriggeredRef.current = true;
    setAutoOrderStatus('placing');
    placeOrder(true);
  }, [user, cart.length, selectedAddress, orderPlaced, loading]);

  useEffect(() => {
    if (!orderPlaced || !selectedAddressData?.latitude || !selectedAddressData?.longitude) {
      setDeliveryPersonLocation(null);
      return;
    }

    const targetLat = selectedAddressData.latitude;
    const targetLon = selectedAddressData.longitude;
    let current = {
      latitude: targetLat + 0.02,
      longitude: targetLon + 0.02,
    };

    setDeliveryPersonLocation(current);

    const interval = setInterval(() => {
      current = {
        latitude: current.latitude - (current.latitude - targetLat) * 0.25,
        longitude: current.longitude - (current.longitude - targetLon) * 0.25,
      };
      setDeliveryPersonLocation({ ...current });
    }, 5000);

    return () => clearInterval(interval);
  }, [orderPlaced, selectedAddressData?.latitude, selectedAddressData?.longitude]);

  if (cart.length === 0 && !orderPlaced) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <ShoppingCart className="w-24 h-24 text-gray-300 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-700 mb-2">Your cart is empty</h2>
          <p className="text-gray-500 mb-6">Add items to get started</p>
          <button
            onClick={() => navigate('/')}
            className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-lg font-semibold transition"
          >
            Browse Menu
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Your Cart</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-4">
            {!orderPlaced &&
              cart.map((item, index) => (
                <div key={index} className="bg-white rounded-xl shadow-md p-6 flex gap-4">
                  <img
                    src={item.foodItem.image_url}
                    alt={item.foodItem.name}
                    className="w-24 h-24 object-cover rounded-lg"
                  />
                  <div className="flex-1">
                    <h3 className="font-bold text-lg mb-1">{item.foodItem.name}</h3>
                    <p className="text-gray-600 text-sm mb-2">{item.foodItem.description}</p>
                    <p className="text-xl font-bold text-gray-900">₹{item.foodItem.price}</p>
                  </div>
                  <div className="flex flex-col items-end justify-between">
                    <button
                      onClick={() => removeItem(index)}
                      className="text-red-500 hover:text-red-600 transition"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                    <div className="flex items-center gap-2 bg-gray-100 rounded-lg px-2 py-1">
                      <button
                        onClick={() => updateQuantity(index, -1)}
                        className="text-orange-500 hover:text-orange-600"
                      >
                        <Minus className="w-5 h-5" />
                      </button>
                      <span className="font-semibold w-8 text-center">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(index, 1)}
                        className="text-orange-500 hover:text-orange-600"
                      >
                        <Plus className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}

            {orderPlaced && (
              <div className="bg-white rounded-2xl shadow-md p-6 border border-green-100">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-green-700 font-semibold">Order placed automatically</p>
                    <h2 className="text-2xl font-bold text-gray-900 mt-1">We’re preparing your food</h2>
                    <p className="text-sm text-gray-500 mt-2">
                      Live tracking is active. ETA updates as the rider moves.
                    </p>
                  </div>
                  <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center">
                    <span className="w-3 h-3 bg-green-500 rounded-full animate-pulse" />
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="space-y-6">
            {selectedAddressData && (
              <DeliveryTracking
                address={selectedAddressData}
                deliveryPersonLocation={deliveryPersonLocation}
                onContactDeliveryPerson={() => {
                  if (selectedAddressData.phone) {
                    window.location.href = `tel:${selectedAddressData.phone}`;
                  }
                }}
              />
            )}

            <div className="bg-white rounded-xl shadow-md p-6">
              <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
                <MapPin className="w-5 h-5 text-orange-500" />
                Delivery Address
              </h2>

              {addresses.length > 0 ? (
                <div className="space-y-3 mb-4">
                  {addresses.map((addr) => (
                    <label
                      key={addr.id}
                      className="flex items-start gap-3 p-3 border rounded-lg cursor-pointer hover:border-orange-500 transition"
                    >
                      <input
                        type="radio"
                        name="address"
                        value={addr.id}
                        checked={selectedAddress === addr.id}
                        onChange={(e) => {
                          setSelectedAddress(e.target.value);
                          const selected = addresses.find((a) => a.id === e.target.value);
                          setSelectedAddressData(selected || null);
                        }}
                        className="mt-1"
                      />
                      <div className="flex-1">
                        <p className="font-medium">{addr.full_name || 'Address'}</p>
                        <p className="text-sm text-gray-600">
                          {addr.house_no && `${addr.house_no}, `}
                          {addr.street && `${addr.street}, `}
                          {addr.area && `${addr.area}, `}
                          {addr.city}, {addr.state} - {addr.pincode}
                        </p>
                        {addr.landmark && (
                          <p className="text-xs text-gray-500 mt-1">📍 {addr.landmark}</p>
                        )}
                      </div>
                      <span className="text-xs bg-orange-100 text-orange-700 px-2 py-1 rounded">
                        {addr.address_type || 'Home'}
                      </span>
                    </label>
                  ))}
                </div>
              ) : (
                <p className="text-gray-500 mb-4">No saved addresses</p>
              )}

              {!showAddressForm ? (
                <button
                  onClick={() => setShowAddressForm(true)}
                  className="w-full text-orange-500 hover:text-orange-600 font-semibold py-2 border border-orange-500 rounded-lg transition"
                >
                  + Add New Address
                </button>
              ) : (
                <form onSubmit={handleAddAddress} className="space-y-3">
                  {addressError && (
                    <div className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
                      {addressError}
                    </div>
                  )}
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      type="text"
                      placeholder="Full Name"
                      value={newAddress.full_name}
                      onChange={(e) => setNewAddress({ ...newAddress, full_name: e.target.value })}
                      className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-orange-500 outline-none text-sm"
                      required
                    />
                    <input
                      type="tel"
                      placeholder="Phone"
                      value={newAddress.phone}
                      onChange={(e) => setNewAddress({ ...newAddress, phone: e.target.value })}
                      className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-orange-500 outline-none text-sm"
                      required
                    />
                  </div>
                  <input
                    type="text"
                    placeholder="House No."
                    value={newAddress.house_no}
                    onChange={(e) => setNewAddress({ ...newAddress, house_no: e.target.value })}
                    className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-orange-500 outline-none text-sm"
                  />
                  <input
                    type="text"
                    placeholder="Street"
                    value={newAddress.street}
                    onChange={(e) => setNewAddress({ ...newAddress, street: e.target.value })}
                    className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-orange-500 outline-none text-sm"
                  />
                  <input
                    type="text"
                    placeholder="Area"
                    value={newAddress.area}
                    onChange={(e) => setNewAddress({ ...newAddress, area: e.target.value })}
                    className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-orange-500 outline-none text-sm"
                  />
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      type="text"
                      placeholder="City"
                      value={newAddress.city}
                      onChange={(e) => setNewAddress({ ...newAddress, city: e.target.value })}
                      className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-orange-500 outline-none text-sm"
                      required
                    />
                    <input
                      type="text"
                      placeholder="State"
                      value={newAddress.state}
                      onChange={(e) => setNewAddress({ ...newAddress, state: e.target.value })}
                      className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-orange-500 outline-none text-sm"
                      required
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      type="text"
                      placeholder="Pincode"
                      value={newAddress.pincode}
                      onChange={(e) => setNewAddress({ ...newAddress, pincode: e.target.value })}
                      className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-orange-500 outline-none text-sm"
                      required
                    />
                    <select
                      value={newAddress.address_type}
                      onChange={(e) => setNewAddress({ ...newAddress, address_type: e.target.value as 'Home' | 'Work' | 'Other' })}
                      className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-orange-500 outline-none text-sm"
                    >
                      <option value="Home">Home</option>
                      <option value="Work">Work</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>
                  <input
                    type="text"
                    placeholder="Landmark (Optional)"
                    value={newAddress.landmark}
                    onChange={(e) => setNewAddress({ ...newAddress, landmark: e.target.value })}
                    className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-orange-500 outline-none text-sm"
                  />
                  <div className="flex gap-2">
                    <button type="submit" className="flex-1 bg-orange-500 text-white py-2 rounded-lg hover:bg-orange-600 transition font-medium">
                      Save Address
                    </button>
                    <button
                      type="button"
                      onClick={() => setShowAddressForm(false)}
                      className="flex-1 border border-gray-300 py-2 rounded-lg hover:bg-gray-50 transition"
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              )}
            </div>

            <div className="bg-white rounded-2xl shadow-md p-6 border border-orange-100">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-bold text-gray-900">Order Summary</h2>
                <span className="text-xs font-semibold uppercase tracking-wide text-orange-600 bg-orange-50 px-2 py-1 rounded-full">
                  Auto Place
                </span>
              </div>

              <div className="space-y-3 mb-4">
                <div className="flex justify-between text-gray-600">
                  <span>Subtotal</span>
                  <span>
                    ₹{(orderPlaced ? orderSummary.subtotal : getSummary().subtotal).toFixed(2)}
                  </span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Delivery Fee</span>
                  <span>₹{(orderPlaced ? orderSummary.deliveryFee : getSummary().deliveryFee).toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Tax</span>
                  <span>₹{(orderPlaced ? orderSummary.tax : getSummary().tax).toFixed(2)}</span>
                </div>
                <div className="border-t pt-3 flex justify-between text-xl font-bold">
                  <span>Total</span>
                  <span>₹{(orderPlaced ? orderSummary.total : getSummary().total).toFixed(2)}</span>
                </div>
              </div>

              <div className="rounded-xl border border-dashed border-orange-200 bg-orange-50 p-4 text-sm text-orange-700">
                {autoOrderStatus === 'placing' && 'Placing your order automatically…'}
                {autoOrderStatus === 'placed' && 'Order placed. Live tracking is running.'}
                {autoOrderStatus === 'failed' && 'Auto order failed. Please try again.'}
                {autoOrderStatus === 'idle' && 'Select an address to auto place your order.'}
              </div>

              {!orderPlaced && (
                <button
                  onClick={() => placeOrder(false)}
                  disabled={loading || !selectedAddress}
                  className="mt-4 w-full bg-gray-900 hover:bg-gray-800 text-white font-semibold py-3 rounded-lg transition disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {loading ? 'Placing Order…' : 'Place Order Now'}
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
