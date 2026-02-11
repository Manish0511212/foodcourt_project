import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { supabase } from '../lib/supabase';
import { Dish, FoodItem, Restaurant } from '../types';
import { ArrowLeft, Clock, Leaf, MapPin, Plus, Star } from 'lucide-react';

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

export default function RestaurantMenu() {
  const { id } = useParams();
  const [restaurant, setRestaurant] = useState<Restaurant | null>(null);
  const [dishes, setDishes] = useState<Dish[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      if (!id) {
        setLoading(false);
        return;
      }

      setLoading(true);
      try {
        const restaurantRes = await supabase.from('restaurants').select('*').eq('id', id).single();
        if (restaurantRes.data) {
          setRestaurant(restaurantRes.data as Restaurant);
        } else {
          setRestaurant(demoRestaurants.find((item) => item.id === id) || null);
        }

        const dishesRes = await supabase
          .from('dishes')
          .select('*, restaurant:restaurants(*)')
          .eq('restaurant_id', id);

        if (dishesRes.data && dishesRes.data.length > 0) {
          setDishes(dishesRes.data as Dish[]);
        } else {
          setDishes(demoDishes.filter((item) => item.restaurant_id === id));
        }
      } catch (error) {
        console.error('Error loading restaurant menu:', error);
        setRestaurant(demoRestaurants.find((item) => item.id === id) || null);
        setDishes(demoDishes.filter((item) => item.restaurant_id === id));
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, [id]);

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

  const finalPrice = (item: Dish) => {
    if (!item.discount || item.discount <= 0) return item.price;
    return Math.round(item.price - (item.price * item.discount) / 100);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-orange-500 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading menu...</p>
        </div>
      </div>
    );
  }

  if (!restaurant) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-lg font-semibold text-gray-700">Restaurant not found.</p>
          <Link to="/" className="mt-4 inline-flex items-center gap-2 text-orange-500 font-semibold">
            <ArrowLeft className="w-4 h-4" />
            Back to home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 py-8">
          <Link to="/" className="inline-flex items-center gap-2 text-sm text-gray-600 hover:text-gray-900">
            <ArrowLeft className="w-4 h-4" />
            Back to home
          </Link>
          <div className="mt-6 grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <img
              src={restaurant.image_url || fallbackImg}
              alt={restaurant.name}
              className="w-full h-64 object-cover rounded-2xl shadow-lg"
              onError={(e) => {
                (e.currentTarget as HTMLImageElement).src = fallbackImg;
              }}
            />
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">{restaurant.name}</h1>
              <p className="text-gray-600 mb-4">{restaurant.description}</p>
              <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600">
                <span className="inline-flex items-center gap-1">
                  <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                  {restaurant.rating}
                </span>
                <span className="inline-flex items-center gap-1">
                  <Clock className="w-4 h-4" />
                  {restaurant.delivery_time}
                </span>
                <span className="inline-flex items-center gap-1">
                  <MapPin className="w-4 h-4" />
                  {restaurant.address}
                </span>
                <span className="text-gray-500">{restaurant.cuisine_type}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Menu</h2>
        {dishes.length === 0 ? (
          <div className="text-center text-gray-600">No dishes available.</div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {dishes.map((item) => (
              <div key={item.id} className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition">
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={item.image_url || fallbackImg}
                    alt={item.name}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      (e.currentTarget as HTMLImageElement).src = fallbackImg;
                    }}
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
          </div>
        )}
      </div>
    </div>
  );
}
