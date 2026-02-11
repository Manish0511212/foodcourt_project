import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { supabase } from '../lib/supabase';
import { Restaurant, FoodItem } from '../types';
import { Search as SearchIcon, Star, Clock, Plus, Leaf } from 'lucide-react';

export default function Search() {
  const [searchParams] = useSearchParams();
  const [searchQuery, setSearchQuery] = useState('');
  const [restaurants, setRestaurants] = useState<Restaurant[]>([]);
  const [foodItems, setFoodItems] = useState<FoodItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [searchType, setSearchType] = useState<'all' | 'restaurants' | 'food'>('all');

  const demoFoodItems: FoodItem[] = [
    { id: 'nf-1', restaurant_id: 'demo-1', name: 'Hyderabadi Biryani', description: 'Aromatic basmati rice with spices and herbs.', price: 260, image_url: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=800&auto=format&fit=crop&q=80', category: 'North Indian', is_vegetarian: false, rating: 4.7, is_available: true, created_at: new Date().toISOString() },
    { id: 'nf-2', restaurant_id: 'demo-1', name: 'Masala Dosa', description: 'Crispy dosa with spiced potato filling.', price: 150, image_url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/8f/Rameshwaram_Cafe_Dosa.jpg/1200px-Rameshwaram_Cafe_Dosa.jpg', category: 'South Indian', is_vegetarian: true, rating: 4.6, is_available: true, created_at: new Date().toISOString() },
    { id: 'nf-3', restaurant_id: 'demo-1', name: 'Paneer Butter Masala', description: 'Creamy tomato gravy with soft paneer.', price: 220, image_url: 'https://images.unsplash.com/photo-1601050690117-94f5f6fa8bd6?w=800&auto=format&fit=crop&q=80', category: 'North Indian', is_vegetarian: true, rating: 4.6, is_available: true, created_at: new Date().toISOString() },
    { id: 'nf-4', restaurant_id: 'demo-1', name: 'Idli Sambhar', description: 'Steamed rice cakes with sambhar and chutney.', price: 90, image_url: 'https://images.unsplash.com/photo-1604908554265-05db8a949f76?w=800&auto=format&fit=crop&q=80', category: 'South Indian', is_vegetarian: true, rating: 4.4, is_available: true, created_at: new Date().toISOString() },
    { id: 'nf-5', restaurant_id: 'demo-1', name: 'Chole Bhature', description: 'Punjabi chole served with fluffy bhature.', price: 180, image_url: 'https://images.unsplash.com/photo-1617196034796-73dfa7b1fd56?w=800&auto=format&fit=crop&q=80', category: 'North Indian', is_vegetarian: true, rating: 4.5, is_available: true, created_at: new Date().toISOString() },
    { id: 'nf-6', restaurant_id: 'demo-1', name: 'Appam & Stew', description: 'Soft appams with coconut milk stew.', price: 170, image_url: 'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=800&auto=format&fit=crop&q=80', category: 'South Indian', is_vegetarian: true, rating: 4.3, is_available: true, created_at: new Date().toISOString() },
    { id: 'nf-7', restaurant_id: 'demo-1', name: 'Rajma Chawal', description: 'Red kidney beans curry with rice.', price: 160, image_url: 'https://images.unsplash.com/photo-1521389508051-d7ffb5dc8ed5?w=800&auto=format&fit=crop&q=80', category: 'North Indian', is_vegetarian: true, rating: 4.4, is_available: true, created_at: new Date().toISOString() },
    { id: 'nf-8', restaurant_id: 'demo-1', name: 'Fish Curry', description: 'Coastal style fish curry with spices.', price: 280, image_url: 'https://images.unsplash.com/photo-1550547660-d9450f859349?w=800&auto=format&fit=crop&q=80', category: 'South Indian', is_vegetarian: false, rating: 4.5, is_available: true, created_at: new Date().toISOString() },
    { id: 'nf-9', restaurant_id: 'demo-1', name: 'Butter Naan', description: 'Soft tandoor-baked naan with butter.', price: 60, image_url: 'https://images.unsplash.com/photo-1548365328-9e1c3ef6b6b1?w=800&auto=format&fit=crop&q=80', category: 'North Indian', is_vegetarian: true, rating: 4.3, is_available: true, created_at: new Date().toISOString() },
    { id: 'nf-10', restaurant_id: 'demo-1', name: 'Pongal', description: 'Comforting rice and lentil dish.', price: 120, image_url: 'https://images.unsplash.com/photo-1501443762994-82bd5dace89a?w=800&auto=format&fit=crop&q=80', category: 'South Indian', is_vegetarian: true, rating: 4.2, is_available: true, created_at: new Date().toISOString() },
    { id: 'nf-11', restaurant_id: 'demo-1', name: 'Aloo Paratha', description: 'Stuffed paratha with yogurt.', price: 110, image_url: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=800&auto=format&fit=crop&q=80', category: 'North Indian', is_vegetarian: true, rating: 4.4, is_available: true, created_at: new Date().toISOString() },
    { id: 'nf-12', restaurant_id: 'demo-1', name: 'Chettinad Chicken', description: 'Spicy Chettinad-style chicken.', price: 290, image_url: 'https://images.unsplash.com/photo-1604908554265-05db8a949f76?w=800&auto=format&fit=crop&q=80', category: 'South Indian', is_vegetarian: false, rating: 4.6, is_available: true, created_at: new Date().toISOString() },
  ];

  const showAll = searchParams.get('all') === '1';

  useEffect(() => {
    const q = searchParams.get('q') || searchParams.get('category') || '';
    if (q && q !== searchQuery) {
      setSearchQuery(q);
      setSearchType('food');
    }

    if (showAll) {
      fetchAllDishes();
    }
  }, [searchParams]);

  useEffect(() => {
    if (searchQuery.trim().length > 0) {
      handleSearch();
    } else if (!showAll) {
      setRestaurants([]);
      setFoodItems([]);
    }
  }, [searchQuery, searchType, showAll]);

  const fetchAllDishes = async () => {
    setLoading(true);
    try {
      const dishesRes = await supabase
        .from('dishes')
        .select('*, restaurant:restaurants(*)')
        .eq('is_available', true)
        .limit(100);

      if (dishesRes.data && dishesRes.data.length > 0) {
        setFoodItems(dishesRes.data as FoodItem[]);
        setLoading(false);
        return;
      }

      const legacy = await supabase
        .from('food_items')
        .select('*, restaurant:restaurants(*)')
        .eq('is_available', true)
        .limit(100);

      if (legacy.data && legacy.data.length > 0) {
        setFoodItems(legacy.data as FoodItem[]);
      } else {
        setFoodItems(demoFoodItems);
      }
    } catch {
      setFoodItems(demoFoodItems);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async () => {
    setLoading(true);

    if (searchType === 'all' || searchType === 'restaurants') {
      const { data } = await supabase
        .from('restaurants')
        .select('*')
        .ilike('name', `%${searchQuery}%`)
        .eq('is_active', true);

      if (data) setRestaurants(data);
    }

    if (searchType === 'all' || searchType === 'food') {
      const dishesRes = await supabase
        .from('dishes')
        .select('*, restaurant:restaurants(*)')
        .ilike('name', `%${searchQuery}%`)
        .eq('is_available', true);

      if (dishesRes.data && dishesRes.data.length > 0) {
        setFoodItems(dishesRes.data as FoodItem[]);
      } else {
        const { data } = await supabase
          .from('food_items')
          .select('*, restaurant:restaurants(*)')
          .ilike('name', `%${searchQuery}%`)
          .eq('is_available', true);

        if (data) setFoodItems(data);
      }
    }

    setLoading(false);
  };

  const addToCart = (foodItem: FoodItem) => {
    const cart = JSON.parse(localStorage.getItem('cart') || '[]');
    const existingItem = cart.find((item: any) => item.foodItem.id === foodItem.id);

    if (existingItem) {
      existingItem.quantity += 1;
    } else {
      cart.push({ foodItem, quantity: 1 });
    }

    localStorage.setItem('cart', JSON.stringify(cart));
    alert('Added to cart!');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white shadow-sm py-6 px-4">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">Search</h1>

          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1 relative">
              <SearchIcon className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search for restaurants or dishes..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent outline-none"
              />
            </div>
          </div>

          <div className="flex gap-2 mt-4">
            <button
              onClick={() => setSearchType('all')}
              className={`px-4 py-2 rounded-lg font-medium transition ${
                searchType === 'all' ? 'bg-orange-500 text-white' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              All
            </button>
            <button
              onClick={() => setSearchType('restaurants')}
              className={`px-4 py-2 rounded-lg font-medium transition ${
                searchType === 'restaurants' ? 'bg-orange-500 text-white' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              Restaurants
            </button>
            <button
              onClick={() => setSearchType('food')}
              className={`px-4 py-2 rounded-lg font-medium transition ${
                searchType === 'food' ? 'bg-orange-500 text-white' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              Food Items
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {loading ? (
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-500 mx-auto"></div>
            <p className="mt-4 text-gray-600">Searching...</p>
          </div>
        ) : (
          <>
            {searchQuery.trim().length === 0 && !showAll ? (
              <div className="text-center py-12">
                <SearchIcon className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <p className="text-gray-500 text-lg">Start typing to search for restaurants or food items</p>
              </div>
            ) : (
              <>
                {restaurants.length === 0 && foodItems.length === 0 ? (
                  <div className="text-center py-12">
                    <p className="text-gray-500 text-lg">No results found for "{searchQuery}"</p>
                  </div>
                ) : (
                  <>
                    {restaurants.length > 0 && (searchType === 'all' || searchType === 'restaurants') && (
                      <section className="mb-12">
                        <h2 className="text-2xl font-bold text-gray-900 mb-6">Restaurants ({restaurants.length})</h2>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                          {restaurants.map((restaurant) => (
                            <div key={restaurant.id} className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition">
                              <div className="relative h-48 overflow-hidden">
                                <img
                                  src={restaurant.image_url}
                                  alt={restaurant.name}
                                  className="w-full h-full object-cover"
                                />
                                <div className="absolute top-3 right-3 bg-white px-2 py-1 rounded-lg flex items-center gap-1">
                                  <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                                  <span className="font-semibold text-sm">{restaurant.rating}</span>
                                </div>
                              </div>
                              <div className="p-4">
                                <h3 className="font-bold text-lg mb-1">{restaurant.name}</h3>
                                <p className="text-gray-600 text-sm mb-2">{restaurant.cuisine_type}</p>
                                <div className="flex items-center text-gray-500 text-sm">
                                  <Clock className="w-4 h-4 mr-1" />
                                  <span>{restaurant.delivery_time}</span>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </section>
                    )}

                    {foodItems.length > 0 && (searchType === 'all' || searchType === 'food') && (
                      <section>
                        <h2 className="text-2xl font-bold text-gray-900 mb-6">Food Items ({foodItems.length})</h2>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                          {foodItems.map((item) => (
                            <div key={item.id} className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition">
                              <div className="relative h-48 overflow-hidden">
                                <img
                                  src={item.image_url}
                                  alt={item.name}
                                  className="w-full h-full object-cover"
                                />
                                {item.is_vegetarian && (
                                  <div className="absolute top-3 left-3 bg-green-500 p-1 rounded">
                                    <Leaf className="w-4 h-4 text-white" />
                                  </div>
                                )}
                                <div className="absolute top-3 right-3 bg-white px-2 py-1 rounded-lg flex items-center gap-1">
                                  <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                                  <span className="font-semibold text-sm">{item.rating}</span>
                                </div>
                              </div>
                              <div className="p-4">
                                <h3 className="font-bold text-lg mb-1">{item.name}</h3>
                                <p className="text-gray-600 text-sm mb-2 line-clamp-2">{item.description}</p>
                                {item.restaurant && (
                                  <p className="text-gray-500 text-xs mb-3">{item.restaurant.name}</p>
                                )}
                                <div className="flex items-center justify-between">
                                  <span className="text-xl font-bold text-gray-900">₹{item.price}</span>
                                  <button
                                    onClick={() => addToCart(item)}
                                    className="bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded-lg flex items-center gap-1 transition"
                                  >
                                    <Plus className="w-4 h-4" />
                                    <span>Add</span>
                                  </button>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </section>
                    )}
                  </>
                )}
              </>
            )}
          </>
        )}
      </div>
    </div>
  );
}
