/*
  # Food Delivery Platform Schema

  ## Overview
  Complete database schema for a Swiggy-like food delivery platform with user authentication,
  restaurant management, ordering system, offers, and feedback.

  ## New Tables

  ### 1. profiles
  - Extends auth.users with additional user information
  - `id` (uuid, FK to auth.users)
  - `full_name` (text)
  - `phone` (text)
  - `avatar_url` (text)
  - `created_at` (timestamptz)
  - `updated_at` (timestamptz)

  ### 2. restaurants
  - Stores restaurant information
  - `id` (uuid, PK)
  - `name` (text)
  - `description` (text)
  - `image_url` (text)
  - `rating` (decimal)
  - `delivery_time` (text) - e.g., "30-40 mins"
  - `cuisine_type` (text) - e.g., "Indian, Chinese"
  - `is_active` (boolean)
  - `address` (text)
  - `created_at` (timestamptz)

  ### 3. food_items
  - Stores menu items for restaurants
  - `id` (uuid, PK)
  - `restaurant_id` (uuid, FK)
  - `name` (text)
  - `description` (text)
  - `price` (decimal)
  - `image_url` (text)
  - `category` (text) - e.g., "Starters", "Main Course"
  - `is_vegetarian` (boolean)
  - `rating` (decimal)
  - `is_available` (boolean)
  - `created_at` (timestamptz)

  ### 4. user_addresses
  - Stores delivery addresses for users
  - `id` (uuid, PK)
  - `user_id` (uuid, FK)
  - `address_line` (text)
  - `city` (text)
  - `state` (text)
  - `pincode` (text)
  - `latitude` (decimal, nullable)
  - `longitude` (decimal, nullable)
  - `is_default` (boolean)
  - `created_at` (timestamptz)

  ### 5. orders
  - Stores order information
  - `id` (uuid, PK)
  - `user_id` (uuid, FK)
  - `restaurant_id` (uuid, FK)
  - `total_amount` (decimal)
  - `delivery_address_id` (uuid, FK)
  - `status` (text) - "pending", "confirmed", "preparing", "out_for_delivery", "delivered", "cancelled"
  - `estimated_delivery_time` (text)
  - `created_at` (timestamptz)
  - `updated_at` (timestamptz)

  ### 6. order_items
  - Stores items in each order
  - `id` (uuid, PK)
  - `order_id` (uuid, FK)
  - `food_item_id` (uuid, FK)
  - `quantity` (integer)
  - `price` (decimal)
  - `created_at` (timestamptz)

  ### 7. offers
  - Stores promotional offers
  - `id` (uuid, PK)
  - `title` (text)
  - `description` (text)
  - `discount_percentage` (integer)
  - `code` (text)
  - `image_url` (text)
  - `valid_until` (timestamptz)
  - `is_active` (boolean)
  - `min_order_amount` (decimal)
  - `created_at` (timestamptz)

  ### 8. feedback
  - Stores user feedback and ratings
  - `id` (uuid, PK)
  - `user_id` (uuid, FK)
  - `restaurant_id` (uuid, FK)
  - `order_id` (uuid, FK, nullable)
  - `rating` (integer) - 1 to 5
  - `comment` (text)
  - `created_at` (timestamptz)

  ## Security
  - RLS enabled on all tables
  - Users can read their own data
  - Public read access for restaurants, food_items, and offers
  - Secure write policies for orders and feedback
*/

-- Create profiles table
CREATE TABLE IF NOT EXISTS profiles (
  id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name text NOT NULL,
  -- role: 'user' or 'admin'
  role text NOT NULL DEFAULT 'user',
  phone text,
  avatar_url text,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own profile"
  ON profiles FOR SELECT
  TO authenticated
  USING (auth.uid() = id);

CREATE POLICY "Users can update own profile"
  ON profiles FOR UPDATE
  TO authenticated
  USING (auth.uid() = id)
  WITH CHECK (auth.uid() = id);

CREATE POLICY "Users can insert own profile"
  ON profiles FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = id);

-- Create restaurants table
CREATE TABLE IF NOT EXISTS restaurants (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  description text,
  image_url text,
  rating decimal(2,1) DEFAULT 0.0,
  delivery_time text DEFAULT '30-40 mins',
  cuisine_type text,
  is_active boolean DEFAULT true,
  address text,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE restaurants ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view active restaurants"
  ON restaurants FOR SELECT
  TO authenticated, anon
  USING (is_active = true);

-- Create food_items table
CREATE TABLE IF NOT EXISTS food_items (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  restaurant_id uuid REFERENCES restaurants(id) ON DELETE CASCADE,
  name text NOT NULL,
  description text,
  price decimal(10,2) NOT NULL,
  image_url text,
  category text,
  is_vegetarian boolean DEFAULT false,
  rating decimal(2,1) DEFAULT 0.0,
  is_available boolean DEFAULT true,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE food_items ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view available food items"
  ON food_items FOR SELECT
  TO authenticated, anon
  USING (is_available = true);

-- Create user_addresses table
CREATE TABLE IF NOT EXISTS user_addresses (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE,
  address_line text NOT NULL,
  city text NOT NULL,
  state text NOT NULL,
  pincode text NOT NULL,
  latitude decimal(10,8),
  longitude decimal(11,8),
  is_default boolean DEFAULT false,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE user_addresses ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own addresses"
  ON user_addresses FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own addresses"
  ON user_addresses FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own addresses"
  ON user_addresses FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own addresses"
  ON user_addresses FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);

-- Create orders table
CREATE TABLE IF NOT EXISTS orders (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE,
  restaurant_id uuid REFERENCES restaurants(id),
  total_amount decimal(10,2) NOT NULL,
  delivery_address_id uuid REFERENCES user_addresses(id),
  status text DEFAULT 'pending',
  estimated_delivery_time text DEFAULT '30 mins',
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE orders ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own orders"
  ON orders FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can create own orders"
  ON orders FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

-- Create order_items table
CREATE TABLE IF NOT EXISTS order_items (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  order_id uuid REFERENCES orders(id) ON DELETE CASCADE,
  food_item_id uuid REFERENCES food_items(id),
  quantity integer NOT NULL DEFAULT 1,
  price decimal(10,2) NOT NULL,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE order_items ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own order items"
  ON order_items FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM orders
      WHERE orders.id = order_items.order_id
      AND orders.user_id = auth.uid()
    )
  );

CREATE POLICY "Users can create order items"
  ON order_items FOR INSERT
  TO authenticated
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM orders
      WHERE orders.id = order_items.order_id
      AND orders.user_id = auth.uid()
    )
  );

-- Create offers table
CREATE TABLE IF NOT EXISTS offers (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  description text,
  discount_percentage integer NOT NULL,
  code text UNIQUE NOT NULL,
  image_url text,
  valid_until timestamptz,
  is_active boolean DEFAULT true,
  min_order_amount decimal(10,2) DEFAULT 0,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE offers ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view active offers"
  ON offers FOR SELECT
  TO authenticated, anon
  USING (is_active = true AND valid_until > now());

-- Create feedback table
CREATE TABLE IF NOT EXISTS feedback (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE,
  restaurant_id uuid REFERENCES restaurants(id) ON DELETE CASCADE,
  order_id uuid REFERENCES orders(id) ON DELETE SET NULL,
  rating integer NOT NULL CHECK (rating >= 1 AND rating <= 5),
  comment text,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE feedback ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view all feedback"
  ON feedback FOR SELECT
  TO authenticated, anon
  USING (true);

CREATE POLICY "Users can create own feedback"
  ON feedback FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own feedback"
  ON feedback FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_food_items_restaurant ON food_items(restaurant_id);
CREATE INDEX IF NOT EXISTS idx_orders_user ON orders(user_id);
CREATE INDEX IF NOT EXISTS idx_order_items_order ON order_items(order_id);
CREATE INDEX IF NOT EXISTS idx_feedback_restaurant ON feedback(restaurant_id);
CREATE INDEX IF NOT EXISTS idx_user_addresses_user ON user_addresses(user_id);
