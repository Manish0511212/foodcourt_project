  import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { supabase } from '../lib/supabase';
import { Restaurant, FoodItem, Offer, Dish } from '../types';
import { Star, Clock, MapPin, Plus, Leaf, Linkedin, Instagram, Facebook, Twitter, Pin } from 'lucide-react';

export default function Home() {
  const [restaurants, setRestaurants] = useState<Restaurant[]>([]);
  const [foodItems, setFoodItems] = useState<Dish[]>([]);
  const [offers, setOffers] = useState<Offer[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedLocation, setSelectedLocation] = useState('Select location');

  useEffect(() => {
    fetchData();
  }, []);

  // Fallback demo data so UI works even without Supabase
  const fallbackImg = 'https://images.unsplash.com/photo-1559050019-2014b0f7bfc5?w=800&auto=format&fit=crop&q=80';

  const demoRestaurants: Restaurant[] = [
    {
      id: 'demo-1',
      name: 'Meghana Foods',
      description: 'Legendary biryanis and Andhra meals',
      image_url: 'https://images.unsplash.com/photo-1552566626-52f8b828add9?w=800',
      rating: 4.5,
      delivery_time: '25-30 min',
      cuisine_type: 'Andhra, Biryani',
      is_active: true,
      address: 'Bangalore',
      is_top: true,
      discount: '40% OFF',
      created_at: new Date().toISOString(),
    },
    {
      id: 'demo-2',
      name: 'Haldiram’s',
      description: 'North Indian thalis and snacks',
      image_url: 'https://images.unsplash.com/photo-1529042410759-befb1204b468?w=800',
      rating: 4.3,
      delivery_time: '20-25 min',
      cuisine_type: 'North Indian, Sweets',
      is_active: true,
      address: 'Mumbai',
      is_top: true,
      discount: '20% OFF',
      created_at: new Date().toISOString(),
    },
    {
      id: 'demo-3',
      name: 'Biryani Blues',
      description: 'Hyderabadi biryani specialists',
      image_url: 'https://vismaifood.com/storage/app/uploads/public/980/eb9/ed6/thumb__1200_0_0_0_auto.jpg',
      rating: 4.4,
      delivery_time: '30-35 min',
      cuisine_type: 'Biryani, Kebabs',
      is_active: true,
      address: 'Delhi',
      is_top: true,
      discount: '30% OFF',
      created_at: new Date().toISOString(),
    },
    {
      id: 'demo-4',
      name: 'Wow! Momo',
      description: 'Momos, baos and bowls',
      image_url: 'https://images.unsplash.com/photo-1604908177097-0285ddc17af3?w=800',
      rating: 4.2,
      delivery_time: '22-28 min',
      cuisine_type: 'Tibetan, Fast Food',
      is_active: true,
      address: 'Kolkata',
      is_top: false,
      created_at: new Date().toISOString(),
    },
    {
      id: 'demo-5',
      name: 'Spice Garden',
      description: 'Classic curries and tandoor specials',
      image_url: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=1200&auto=format&fit=crop&q=80',
      rating: 4.5,
      delivery_time: '28-35 min',
      cuisine_type: 'North Indian, Tandoor',
      is_active: true,
      address: 'Pune',
      is_top: true,
      discount: '25% OFF',
      created_at: new Date().toISOString(),
    },
    {
      id: 'demo-6',
      name: 'Green Leaf',
      description: 'Fresh vegetarian bowls and curries',
      image_url: 'https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=1200&auto=format&fit=crop&q=80',
      rating: 4.6,
      delivery_time: '24-30 min',
      cuisine_type: 'Veg, Healthy',
      is_active: true,
      address: 'Hyderabad',
      is_top: true,
      discount: '15% OFF',
      created_at: new Date().toISOString(),
    },
  ];

  const demoDishes: Dish[] = [
    { id: 'd1', restaurant_id: 'demo-1', name: 'Paneer Butter Masala', description: 'Creamy tomato gravy with soft paneer.', price: 260, image_url: 'https://myfoodstory.com/wp-content/uploads/2021/07/restaurant-style-paneer-butter-masala-2-500x500.jpg', category: 'North Indian', is_vegetarian: true, rating: 4.6, is_available: true, is_popular: true, discount: 20, created_at: new Date().toISOString(), restaurant: demoRestaurants[0] },
    { id: 'd2', restaurant_id: 'demo-1', name: 'Butter Naan', description: 'Soft tandoor-baked naan with butter.', price: 120, image_url: 'https://fullofplants.com/wp-content/uploads/2023/05/Homemade-Naan-Bread-Restaurant-Style-Vegan-thumb-1-500x375.jpg', category: 'Bread', is_vegetarian: true, rating: 4.5, is_available: true, is_popular: false, discount: 0, created_at: new Date().toISOString(), restaurant: demoRestaurants[0] },
    { id: 'd3', restaurant_id: 'demo-3', name: 'Chicken Biryani', description: 'Fragrant basmati rice with tender chicken.', price: 320, image_url: 'https://authenticroyal.com/wp-content/uploads/2024/05/How-to-Make-Chicken-Biryani-Video.jpg', category: 'Biryani', is_vegetarian: false, rating: 4.7, is_available: true, is_popular: true, discount: 15, created_at: new Date().toISOString(), restaurant: demoRestaurants[2] },
    { id: 'd5', restaurant_id: 'demo-2', name: 'Chole Bhature', description: 'Punjabi chole served with fluffy bhature.', price: 210, image_url: 'https://images.squarespace-cdn.com/content/v1/578753d7d482e9c3a909de40/6ac175fa-114a-4d12-bfe5-646c50e9b646/4832483B-A5AA-43E3-9350-EB38158550A8.jpg', category: 'North Indian', is_vegetarian: true, rating: 4.5, is_available: true, is_popular: true, discount: 10, created_at: new Date().toISOString(), restaurant: demoRestaurants[1] },
    { id: 'd6', restaurant_id: 'demo-2', name: 'Masala Dosa', description: 'Crispy dosa with spiced potato filling.', price: 180, image_url: 'https://www.indianhealthyrecipes.com/wp-content/uploads/2021/06/masala-dosa-recipe-500x375.jpg', category: 'South Indian', is_vegetarian: true, rating: 4.6, is_available: true, is_popular: true, discount: 0, created_at: new Date().toISOString(), restaurant: demoRestaurants[1] },
    { id: 'd7', restaurant_id: 'demo-4', name: 'Momos', description: 'Steamed dumplings with spicy chutney.', price: 150, image_url: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQIoMnBO76q1NksqdClX-p8hK0slNILDO5yEQ&s', category: 'Snacks', is_vegetarian: true, rating: 4.3, is_available: true, is_popular: true, discount: 0, created_at: new Date().toISOString(), restaurant: demoRestaurants[3] },
    { id: 'd8', restaurant_id: 'demo-4', name: 'Hakka Noodles', description: 'Stir-fried noodles with veggies.', price: 210, image_url: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQKWNzCMbBicBmkhrcx9JL-YKRNUuDrUtuYzw&s', category: 'Chinese', is_vegetarian: true, rating: 4.2, is_available: true, is_popular: false, discount: 0, created_at: new Date().toISOString(), restaurant: demoRestaurants[3] },
    { id: 'd9', restaurant_id: 'demo-1', name: 'Gulab Jamun', description: 'Warm syrup-soaked dumplings.', price: 120, image_url: 'https://aartimadan.com/wp-content/uploads/2020/11/milk-powder-gulab-jamuns.jpg', category: 'Dessert', is_vegetarian: true, rating: 4.8, is_available: true, is_popular: true, discount: 0, created_at: new Date().toISOString(), restaurant: demoRestaurants[0] },
    { id: 'd10', restaurant_id: 'demo-3', name: 'Chicken Tikka', description: 'Smoky grilled chicken chunks with spices.', price: 340, image_url: 'https://images.unsplash.com/photo-1604908177085-233a3e8b3a6c?w=900&auto=format&fit=crop&q=80', category: 'Grill', is_vegetarian: false, rating: 4.7, is_available: true, is_popular: true, discount: 12, created_at: new Date().toISOString(), restaurant: demoRestaurants[2] },
    { id: 'd11', restaurant_id: 'demo-1', name: 'Palak Paneer', description: 'Spinach and cottage cheese curry.', price: 260, image_url: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=900&auto=format&fit=crop&q=80', category: 'North Indian', is_vegetarian: true, rating: 4.6, is_available: true, is_popular: true, discount: 8, created_at: new Date().toISOString(), restaurant: demoRestaurants[0] },
    { id: 'd12', restaurant_id: 'demo-2', name: 'Dal Makhani', description: 'Slow-cooked rich lentils with butter.', price: 230, image_url: 'https://images.unsplash.com/photo-1626078292307-53282f0e37e2?w=900&auto=format&fit=crop&q=80', category: 'North Indian', is_vegetarian: true, rating: 4.7, is_available: true, is_popular: true, discount: 10, created_at: new Date().toISOString(), restaurant: demoRestaurants[1] },
    { id: 'd13', restaurant_id: 'demo-2', name: 'Dal Tadka', description: 'Tempered lentils with aromatic spices.', price: 210, image_url: 'https://images.unsplash.com/photo-1626078292307-53282f0e37e2?w=900&auto=format&fit=crop&q=80', category: 'North Indian', is_vegetarian: true, rating: 4.5, is_available: true, is_popular: true, discount: 6, created_at: new Date().toISOString(), restaurant: demoRestaurants[1] },
    { id: 'd14', restaurant_id: 'demo-1', name: 'Aloo Gobi', description: 'Potato and cauliflower curry.', price: 190, image_url: 'https://images.unsplash.com/photo-1626078292307-53282f0e37e2?w=900&auto=format&fit=crop&q=80', category: 'North Indian', is_vegetarian: true, rating: 4.4, is_available: true, is_popular: true, discount: 5, created_at: new Date().toISOString(), restaurant: demoRestaurants[0] },
    { id: 'd15', restaurant_id: 'demo-1', name: 'Aloo Matar', description: 'Potato and peas curry.', price: 190, image_url: 'https://images.unsplash.com/photo-1596797038530-2c107229654b?w=900&auto=format&fit=crop&q=80', category: 'North Indian', is_vegetarian: true, rating: 4.4, is_available: true, is_popular: true, discount: 5, created_at: new Date().toISOString(), restaurant: demoRestaurants[0] },
    { id: 'd16', restaurant_id: 'demo-4', name: 'Vegetable Biryani', description: 'Aromatic rice with mixed vegetables.', price: 240, image_url: 'https://images.unsplash.com/photo-1604908177085-233a3e8b3a6c?w=900&auto=format&fit=crop&q=80', category: 'Biryani', is_vegetarian: true, rating: 4.6, is_available: true, is_popular: true, discount: 10, created_at: new Date().toISOString(), restaurant: demoRestaurants[3] },
    { id: 'd17', restaurant_id: 'demo-4', name: 'Vegetable Pulao', description: 'Fragrant rice with seasonal veggies.', price: 210, image_url: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=900&auto=format&fit=crop&q=80', category: 'Rice', is_vegetarian: true, rating: 4.3, is_available: true, is_popular: true, discount: 0, created_at: new Date().toISOString(), restaurant: demoRestaurants[3] },
    { id: 'd18', restaurant_id: 'demo-2', name: 'Pav Bhaji', description: 'Mashed vegetable curry with buttered buns.', price: 220, image_url: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=900&auto=format&fit=crop&q=80', category: 'Street Food', is_vegetarian: true, rating: 4.7, is_available: true, is_popular: true, discount: 12, created_at: new Date().toISOString(), restaurant: demoRestaurants[1] },
    { id: 'd19', restaurant_id: 'demo-4', name: 'Gobi Manchurian', description: 'Indo-Chinese cauliflower in spicy sauce.', price: 230, image_url: 'https://images.unsplash.com/photo-1551782450-a2132b4ba21d?w=900&auto=format&fit=crop&q=80', category: 'Indo-Chinese', is_vegetarian: true, rating: 4.5, is_available: true, is_popular: true, discount: 8, created_at: new Date().toISOString(), restaurant: demoRestaurants[3] },
    { id: 'd20', restaurant_id: 'demo-1', name: 'Malai Kofta', description: 'Creamy curry with paneer-potato dumplings.', price: 280, image_url: 'https://images.unsplash.com/photo-1529042410759-befb1204b468?w=900&auto=format&fit=crop&q=80', category: 'North Indian', is_vegetarian: true, rating: 4.6, is_available: true, is_popular: true, discount: 10, created_at: new Date().toISOString(), restaurant: demoRestaurants[0] },
    { id: 'd21', restaurant_id: 'demo-5', name: 'Tandoori Paneer', description: 'Char-grilled paneer with spices.', price: 260, image_url: 'https://images.unsplash.com/photo-1604908177085-233a3e8b3a6c?w=900&auto=format&fit=crop&q=80', category: 'Tandoor', is_vegetarian: true, rating: 4.6, is_available: true, is_popular: true, discount: 10, created_at: new Date().toISOString(), restaurant: demoRestaurants[4] },
    { id: 'd22', restaurant_id: 'demo-5', name: 'Kadai Chicken', description: 'Spicy chicken tossed with peppers.', price: 360, image_url: 'https://images.unsplash.com/photo-1625944525653-7051f5d7b1cf?w=900&auto=format&fit=crop&q=80', category: 'North Indian', is_vegetarian: false, rating: 4.5, is_available: true, is_popular: true, discount: 12, created_at: new Date().toISOString(), restaurant: demoRestaurants[4] },
    { id: 'd23', restaurant_id: 'demo-6', name: 'Quinoa Veg Bowl', description: 'Healthy bowl with quinoa and veggies.', price: 240, image_url: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=900&auto=format&fit=crop&q=80', category: 'Healthy', is_vegetarian: true, rating: 4.4, is_available: true, is_popular: true, discount: 0, created_at: new Date().toISOString(), restaurant: demoRestaurants[5] },
    { id: 'd24', restaurant_id: 'demo-6', name: 'Paneer Salad', description: 'Fresh greens with grilled paneer.', price: 220, image_url: 'https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=1200&auto=format&fit=crop&q=80', category: 'Salad', is_vegetarian: true, rating: 4.3, is_available: true, is_popular: true, discount: 5, created_at: new Date().toISOString(), restaurant: demoRestaurants[5] },
  ];

  const fetchData = async () => {
    setLoading(true);

    try {
      const [restaurantsRes, dishesRes, offersRes] = await Promise.all([
        supabase.from('restaurants').select('*').limit(12),
        supabase.from('dishes').select('*, restaurant:restaurants(*)').limit(24),
        supabase.from('offers').select('*').eq('is_active', true).limit(6),
      ]);

      if (restaurantsRes.data && restaurantsRes.data.length > 0) {
        setRestaurants(restaurantsRes.data as Restaurant[]);
      } else {
        setRestaurants(demoRestaurants);
      }

      if (dishesRes.data && dishesRes.data.length > 0) {
        setFoodItems(dishesRes.data as Dish[]);
      } else {
        // backward compatibility: try old food_items table
        const legacy = await supabase.from('food_items').select('*, restaurant:restaurants(*)').limit(24);
        if (legacy.data && legacy.data.length > 0) {
          setFoodItems(legacy.data as Dish[]);
        } else {
          setFoodItems(demoDishes);
        }
      }

      if (offersRes.data) setOffers(offersRes.data);
    } catch (error) {
      console.error('Error loading data, using demo content:', error);
      setRestaurants(demoRestaurants);
      setFoodItems(demoDishes);
    } finally {
      setLoading(false);
    }
  };

  const addToCart = (foodItem: FoodItem) => {
    const cart = JSON.parse(localStorage.getItem('cart') || '[]');
    const existingItem = cart.find((item: { foodItem: FoodItem; quantity: number }) => item.foodItem.id === foodItem.id);

    if (existingItem) {
      existingItem.quantity += 1;
    } else {
      cart.push({ foodItem, quantity: 1 });
    }

    localStorage.setItem('cart', JSON.stringify(cart));
    alert('Added to cart!');
  };

  const detectLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setSelectedLocation(`Location detected: ${position.coords.latitude.toFixed(2)}, ${position.coords.longitude.toFixed(2)}`);
        },
        () => {
          alert('Unable to detect location. Please enter manually.');
        }
      );
    }
  };

  const foodCities = [
    'Bangalore',
    'Gurgaon',
    'Hyderabad',
    'Delhi',
    'Mumbai',
    'Pune',
    'Kolkata',
    'Chennai',
    'Ahmedabad',
    'Chandigarh',
    'Jaipur',
  ];

  const groceryCities = [
    'Bangalore',
    'Mumbai',
    'Delhi',
    'Hyderabad',
    'Chennai',
    'Pune',
    'Kolkata',
    'Ahmedabad',
    'Lucknow',
    'Surat',
    'Nagpur',
  ];

  const [showAllFood, setShowAllFood] = useState(false);
  const [showAllGrocery, setShowAllGrocery] = useState(false);

  const indianCities = [
    'Mumbai','Delhi','Bangalore','Hyderabad','Ahmedabad','Chennai','Kolkata','Surat','Pune','Lucknow',
    'Kanpur','Nagpur','Jaipur','Indore','Thane','Bhopal','Visakhapatnam','Pimpri-Chinchwad','Patna','Vadodara',
    'Ghaziabad','Ludhiana','Agra','Nashik','Faridabad','Meerut','Rajkot','Kalyan-Dombivli','Vasai-Virar','Varanasi',
    'Srinagar','Dhanbad','Jodhpur','Amritsar','Raipur','Prayagraj','Howrah','Coimbatore','Jabalpur','Gwalior'
  ];

  const rates = [100, 150, 200, 100, 350, 400];
  const rateForIndex = (i: number) => rates[i % rates.length];
  const finalPrice = (item: Dish) => {
    if (!item.discount || item.discount <= 0) return item.price;
    return Math.round(item.price - (item.price * item.discount) / 100);
  };
  const popularDishes = foodItems.filter((d) => d.is_popular);
  const topRestaurants = restaurants.filter((r) => (r as any).is_top);
  const restaurantList = topRestaurants.length > 0 ? topRestaurants : restaurants;

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-orange-500 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading delicious food...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-gradient-to-r from-orange-500 to-red-500 text-white py-8 px-4">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-6">
          <div className="flex-1">
            <h1 className="text-4xl font-bold mb-2">Order food online</h1>
            <p className="text-lg mb-6">Delicious food delivered to your doorstep</p>

            <div className="flex flex-col sm:flex-row gap-3 max-w-2xl">
              <div className="flex-1 bg-white rounded-lg flex items-center px-4 py-3">
                <MapPin className="w-5 h-5 text-orange-500 mr-2" />
                <input
                  type="text"
                  placeholder="Enter your delivery location"
                  value={selectedLocation}
                  onChange={(e) => setSelectedLocation(e.target.value)}
                  className="flex-1 outline-none text-gray-700"
                />
              </div>
              <button
                onClick={detectLocation}
                className="bg-white text-orange-500 px-6 py-3 rounded-lg font-semibold hover:bg-gray-50 transition"
              >
                Detect Location
              </button>
            </div>
          </div>

          <div className="flex-1 w-full lg:w-1/2">
            <img
              src="https://images.unsplash.com/photo-1604908177343-73926c44c348?w=1200&q=80&auto=format&fit=crop"
              alt="Delicious food spread"
              className="w-full rounded-2xl shadow-xl object-cover max-h-60"
              onError={(e)=>{(e.currentTarget as HTMLImageElement).src='https://images.unsplash.com/photo-1552566626-52f8b828add9?w=1200&q=80&auto=format&fit=crop';}}
            />
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {offers.length > 0 && (
          <section className="mb-12">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-gray-900">Offers for you</h2>
              <Link to="/offers" className="text-orange-500 hover:text-orange-600 font-semibold">
                View All
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {offers.slice(0, 3).map((offer) => (
                <div key={offer.id} className="bg-gradient-to-r from-orange-400 to-red-400 rounded-xl p-6 text-white shadow-lg">
                  <div className="text-3xl font-bold mb-2">{offer.discount_percentage}% OFF</div>
                  <h3 className="text-xl font-semibold mb-2">{offer.title}</h3>
                  <p className="text-sm mb-3">{offer.description}</p>
                  <div className="bg-white bg-opacity-20 px-3 py-1 rounded-lg inline-block">
                    <span className="font-mono font-bold">CODE: {offer.code}</span>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        <section className="mb-12">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-gray-900">Top Restaurants</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {restaurantList.map((restaurant) => (
              <Link
                key={restaurant.id}
                to={`/restaurant/${restaurant.id}`}
                className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition group cursor-pointer block"
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={restaurant.image_url || fallbackImg}
                    alt={restaurant.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition duration-300"
                    onError={(e)=>{(e.currentTarget as HTMLImageElement).src=fallbackImg;}}
                  />
                  <div className="absolute top-3 right-3 bg-white px-2 py-1 rounded-lg flex items-center gap-1">
                    <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                    <span className="font-semibold text-sm">{restaurant.rating}</span>
                  </div>
                  {restaurant.discount && (
                    <div className="absolute bottom-3 left-3 bg-orange-500 text-white text-xs font-semibold px-2 py-1 rounded">
                      {restaurant.discount}
                    </div>
                  )}
                </div>
                <div className="p-4">
                  <h3 className="font-bold text-lg mb-1">{restaurant.name}</h3>
                  <p className="text-gray-600 text-sm mb-2">{restaurant.cuisine_type}</p>
                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center text-gray-500">
                      <Clock className="w-4 h-4 mr-1" />
                      <span>{restaurant.delivery_time}</span>
                    </div>
                    {(restaurant as any).is_top && (
                      <span className="text-xs font-semibold text-orange-500">TOP</span>
                    )}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* (Moved) city sections will render after Popular Dishes */}

        <section className="mb-12">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-gray-900">🔥 Popular Near You</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {popularDishes.map((item) => (
              <div key={item.id} className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition">
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={item.image_url || fallbackImg}
                    alt={item.name}
                    className="w-full h-full object-cover"
                    onError={(e)=>{(e.currentTarget as HTMLImageElement).src=fallbackImg;}}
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
                  {item.discount && item.discount > 0 && (
                    <div className="absolute bottom-3 left-3 bg-orange-500 text-white text-xs font-semibold px-2 py-1 rounded">
                      {item.discount}% OFF
                    </div>
                  )}
                </div>
                <div className="p-4">
                  <h3 className="font-bold text-lg mb-1">{item.name}</h3>
                  <p className="text-gray-600 text-sm mb-2 line-clamp-2">{item.description}</p>
                  {item.restaurant && (
                    <p className="text-gray-500 text-xs mb-3">{item.restaurant.name}</p>
                  )}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="text-xl font-bold text-gray-900">₹{finalPrice(item)}</span>
                      {item.discount && item.discount > 0 && (
                        <span className="text-sm text-gray-500 line-through">₹{item.price}</span>
                      )}
                    </div>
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
            {popularDishes.length === 0 && (
              <div className="col-span-full text-center text-gray-600">No popular dishes yet.</div>
            )}
          </div>
        </section>

        <section>
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-gray-900">All Dishes</h2>
          </div>

          {/* Featured Dish - Cheesy Garlic Bread */}
          <div className="mb-8 bg-gradient-to-r from-orange-400 to-red-400 rounded-xl overflow-hidden shadow-lg">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-6 text-white">
              <div className="flex flex-col justify-center">
                <h3 className="text-3xl font-bold mb-3">Cheesy Garlic Bread</h3>
                <p className="text-lg mb-4">Crispy bread loaded with melted cheese and aromatic garlic. A perfect appetizer!</p>
                <div className="flex items-center gap-4">
                  <span className="text-2xl font-bold">₹149</span>
                  <div className="flex items-center gap-1 bg-white bg-opacity-20 px-3 py-1 rounded-lg">
                    <Star className="w-5 h-5 text-yellow-300 fill-yellow-300" />
                    <span className="font-semibold">4.8</span>
                  </div>
                </div>
                <button
                  onClick={() => {
                    const garlicBread: FoodItem = {
                      id: 'featured-garlic-bread',
                      name: 'Cheesy Garlic Bread',
                      price: 149,
                      image_url: 'https://img.freepik.com/free-photo/pizza-pizza-filled-with-tomatoes-salami-olives_140725-1200.jpg?semt=ais_hybrid&w=740&q=80',
                      is_vegetarian: true,
                      rating: 4.8,
                      description: 'Crispy bread loaded with melted cheese and aromatic garlic',
                    } as FoodItem;
                    addToCart(garlicBread);
                  }}
                  className="mt-4 bg-white text-orange-500 px-6 py-2 rounded-lg font-semibold hover:bg-gray-50 transition w-fit"
                >
                  Add to Cart
                </button>
              </div>
              <div>
                <img
                  src="https://img.freepik.com/free-photo/pizza-pizza-filled-with-tomatoes-salami-olives_140725-1200.jpg?semt=ais_hybrid&w=740&q=80"
                  alt="Cheesy Garlic Bread"
                  className="w-full h-64 object-cover rounded-lg shadow-lg"
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {foodItems.map((item) => (
              <div key={item.id} className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition">
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={item.image_url || fallbackImg}
                    alt={item.name}
                    className="w-full h-full object-cover"
                    onError={(e)=>{(e.currentTarget as HTMLImageElement).src=fallbackImg;}}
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
                  {item.discount && item.discount > 0 && (
                    <div className="absolute bottom-3 left-3 bg-orange-500 text-white text-xs font-semibold px-2 py-1 rounded">
                      {item.discount}% OFF
                    </div>
                  )}
                </div>
                <div className="p-4">
                  <h3 className="font-bold text-lg mb-1">{item.name}</h3>
                  <p className="text-gray-600 text-sm mb-2 line-clamp-2">{item.description}</p>
                  {item.restaurant && (
                    <p className="text-gray-500 text-xs mb-3">{item.restaurant.name}</p>
                  )}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="text-xl font-bold text-gray-900">₹{finalPrice(item)}</span>
                      {item.discount && item.discount > 0 && (
                        <span className="text-sm text-gray-500 line-through">₹{item.price}</span>
                      )}
                    </div>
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
            {foodItems.length === 0 && (
              <div className="col-span-full text-center text-gray-600">No dishes available.</div>
            )}
          </div>
        </section>
        {/* Cities with food delivery - moved to bottom */}
        <section className="mb-12">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-gray-900">Cities with food delivery</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {foodCities.map((city) => (
              <div
                key={city}
                className="border border-gray-200 rounded-2xl p-6 text-center text-gray-700 hover:shadow-md transition flex items-center justify-center h-24"
              >
                <span className="font-semibold">Order food online in {city}</span>
              </div>
            ))}
            <button
              onClick={() => setShowAllFood(true)}
              className="border border-gray-200 rounded-2xl p-6 text-center text-orange-500 font-semibold flex items-center justify-center h-24"
            >
              Show More
            </button>
          </div>
        </section>

        {/* Cities with grocery delivery - moved to bottom */}
        <section className="mb-12">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-gray-900">Cities with grocery delivery</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {groceryCities.map((city) => (
              <div
                key={city}
                className="border border-gray-200 rounded-2xl p-6 text-center text-gray-700 hover:shadow-md transition flex items-center justify-center h-24"
              >
                <span className="font-semibold">Order groceries in {city}</span>
              </div>
            ))}
            <button
              onClick={() => setShowAllGrocery(true)}
              className="border border-gray-200 rounded-2xl p-6 text-center text-orange-500 font-semibold flex items-center justify-center h-24"
            >
              Show More
            </button>
          </div>
        </section>

        <footer className="bg-gray-100 border-t border-gray-200 mt-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-10">
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-orange-500 text-white flex items-center justify-center text-xl font-bold">
                    FD
                  </div>
                  <div>
                    <p className="text-lg font-bold text-gray-900">The Food District</p>
                    <p className="text-sm text-gray-500">Delivering delight daily</p>
                  </div>
                </div>
                <p className="text-sm text-gray-500">© {new Date().getFullYear()} The Food District Limited</p>
              </div>

              <div>
                <h4 className="text-sm font-semibold text-gray-900 mb-4">Company</h4>
                <ul className="space-y-2 text-gray-600 text-sm">
                  <li>About Us</li>
                  <li>Corporate</li>
                  <li>Careers</li>
                  <li>Team</li>
                  <li>One Membership</li>
                  <li>Instamart</li>
                  <li>Dineout</li>
                  <li>Minis</li>
                  <li>Pyng</li>
                </ul>
              </div>

              <div>
                <h4 className="text-sm font-semibold text-gray-900 mb-4">Contact us</h4>
                <ul className="space-y-2 text-gray-600 text-sm">
                  <li>Help & Support</li>
                  <li>Partner With Us</li>
                  <li>Ride With Us</li>
                </ul>

                <h4 className="text-sm font-semibold text-gray-900 mt-8 mb-4">Legal</h4>
                <ul className="space-y-2 text-gray-600 text-sm">
                  <li>Terms & Conditions</li>
                  <li>Cookie Policy</li>
                  <li>Privacy Policy</li>
                </ul>
              </div>

              <div>
                <h4 className="text-sm font-semibold text-gray-900 mb-4">Available in:</h4>
                <ul className="space-y-2 text-gray-600 text-sm">
                  <li>Bangalore</li>
                  <li>Gurgaon</li>
                  <li>Hyderabad</li>
                  <li>Delhi</li>
                  <li>Mumbai</li>
                  <li>Pune</li>
                </ul>
                <div className="mt-4">
                  <select
                    className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-600"
                    defaultValue="685"
                  >
                    <option value="685">685 cities</option>
                    <option value="500">500+ cities</option>
                    <option value="300">300+ cities</option>
                  </select>
                </div>
              </div>

              <div>
                <h4 className="text-sm font-semibold text-gray-900 mb-4">Life at Food District</h4>
                <ul className="space-y-2 text-gray-600 text-sm">
                  <li>Explore With Us</li>
                  <li>Food District News</li>
                  <li>Snackables</li>
                </ul>

                <h4 className="text-sm font-semibold text-gray-900 mt-8 mb-4">Social Links</h4>
                <div className="flex items-center gap-3 text-gray-600">
                  <a className="hover:text-gray-900" href="#" aria-label="LinkedIn">
                    <Linkedin className="w-5 h-5" />
                  </a>
                  <a className="hover:text-gray-900" href="#" aria-label="Instagram">
                    <Instagram className="w-5 h-5" />
                  </a>
                  <a className="hover:text-gray-900" href="#" aria-label="Facebook">
                    <Facebook className="w-5 h-5" />
                  </a>
                  <a className="hover:text-gray-900" href="#" aria-label="Pin">
                    <Pin className="w-5 h-5" />
                  </a>
                  <a className="hover:text-gray-900" href="#" aria-label="Twitter">
                    <Twitter className="w-5 h-5" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </footer>

        {/* Show More modals */}
        {showAllFood && (
          <div className="fixed inset-0 z-50 flex items-center justify-center">
            <div className="absolute inset-0 bg-black opacity-40" onClick={() => setShowAllFood(false)} />
            <div className="relative bg-white rounded-xl w-11/12 max-w-4xl p-6 overflow-auto max-h-[80vh]">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-xl font-bold">All cities with food delivery</h3>
                <button className="text-gray-600" onClick={() => setShowAllFood(false)}>Close</button>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                {indianCities.map((city, i) => (
                  <div key={city} className="border p-3 rounded-lg flex justify-between items-center">
                    <span>{city}</span>
                    <span className="font-semibold">₹{rateForIndex(i)}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {showAllGrocery && (
          <div className="fixed inset-0 z-50 flex items-center justify-center">
            <div className="absolute inset-0 bg-black opacity-40" onClick={() => setShowAllGrocery(false)} />
            <div className="relative bg-white rounded-xl w-11/12 max-w-4xl p-6 overflow-auto max-h-[80vh]">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-xl font-bold">All cities with grocery delivery</h3>
                <button className="text-gray-600" onClick={() => setShowAllGrocery(false)}>Close</button>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                {indianCities.map((city, i) => (
                  <div key={city} className="border p-3 rounded-lg flex justify-between items-center">
                    <span>{city}</span>
                    <span className="font-semibold">₹{rateForIndex(i)}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
