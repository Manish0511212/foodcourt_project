export interface Restaurant {
  id: string;
  name: string;
  description: string;
  image_url: string;
  rating: number;
  delivery_time: string;
  cuisine_type: string;
  is_active: boolean;
  address: string;
  is_top?: boolean;
  discount?: string;
  created_at: string;
}

export interface FoodItem {
  id: string;
  restaurant_id: string;
  name: string;
  description: string;
  price: number;
  image_url: string;
  category: string;
  is_vegetarian: boolean;
  rating: number;
  is_available: boolean;
  created_at: string;
  restaurant?: Restaurant;
}

// New Dish model aligned with dishes table (compatible with FoodItem)
export interface Dish extends FoodItem {
  discount?: number; // percentage
  is_popular?: boolean;
}

export interface Offer {
  id: string;
  title: string;
  description: string;
  discount_percentage: number;
  code: string;
  image_url: string;
  valid_until: string;
  is_active: boolean;
  min_order_amount: number;
  created_at: string;
}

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
  address_line?: string; // for backward compatibility
  created_at: string;
  updated_at?: string;
}

export interface Order {
  id: string;
  user_id: string;
  restaurant_id: string;
  total_amount: number;
  delivery_address_id: string;
  status: string;
  estimated_delivery_time: string;
  created_at: string;
  updated_at: string;
  restaurant?: Restaurant;
  delivery_address?: UserAddress;
  order_items?: OrderItem[];
}

export interface OrderItem {
  id: string;
  order_id: string;
  food_item_id: string;
  quantity: number;
  price: number;
  created_at: string;
  food_item?: FoodItem;
}

export interface Feedback {
  id: string;
  user_id: string;
  restaurant_id: string;
  order_id?: string;
  rating: number;
  comment: string;
  created_at: string;
  restaurant?: Restaurant;
}

export interface Profile {
  id: string;
  full_name: string;
  role?: string;
  phone: string;
  avatar_url?: string;
  created_at: string;
  updated_at: string;
}

export interface CartItem {
  foodItem: FoodItem;
  quantity: number;
}
