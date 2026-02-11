-- Drop existing user_addresses table if it exists and recreate with enhanced fields
DROP TABLE IF EXISTS user_addresses CASCADE;

CREATE TABLE user_addresses (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name VARCHAR(100) NOT NULL,
  phone VARCHAR(15) NOT NULL,
  house_no VARCHAR(80),
  street VARCHAR(150),
  area VARCHAR(120),
  city VARCHAR(60) NOT NULL,
  state VARCHAR(60) NOT NULL,
  pincode VARCHAR(6) NOT NULL,
  landmark VARCHAR(150),
  address_type VARCHAR(20) DEFAULT 'Home' CHECK (address_type IN ('Home', 'Work', 'Other')),
  latitude DECIMAL(10,8),
  longitude DECIMAL(11,8),
  is_default BOOLEAN DEFAULT false,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create index for faster queries
CREATE INDEX idx_user_addresses_user_id ON user_addresses(user_id);
CREATE INDEX idx_user_addresses_is_default ON user_addresses(user_id, is_default);

-- Insert sample data
INSERT INTO user_addresses (full_name, phone, house_no, street, area, city, state, pincode, landmark, address_type, latitude, longitude) VALUES
('Amit Sharma','9876543210','H.No 12','Shivaji Nagar','Andheri East','Mumbai','Maharashtra','400069','Near Metro Gate 2', 'Home', 19.1136, 72.8697),
('Rohit Verma','9876501234','Flat 203','MG Road','Indiranagar','Bengaluru','Karnataka','560038','Near CCD', 'Work', 12.9716, 77.6412),
('Neha Singh','9123456780','House 55','Boring Road','Sri Krishna Puri','Patna','Bihar','800001','Near Govt School', 'Home', 25.5941, 85.1376),
('Pooja Gupta','9988776655','H.No 77','Model Town','Model Town','Delhi','Delhi','110009','Near Gurudwara', 'Work', 28.7441, 77.1221),
('Arjun Patel','9090909090','Flat 4A','CG Road','Navrangpura','Ahmedabad','Gujarat','380009','Opp City Mall', 'Home', 23.0225, 72.5714),
('Suresh Yadav','9898989898','H.No 19','Gomti Nagar Rd','Gomti Nagar','Lucknow','Uttar Pradesh','226010','Near Petrol Pump', 'Home', 26.8467, 80.9618),
('Karan Mehta','9765432109','Flat 101','FC Road','Shivaji Nagar','Pune','Maharashtra','411005','Behind Starbucks', 'Work', 18.5204, 73.8567),
('Ritu Malhotra','9811122233','H.No 88','Sector 15','Sector 15','Gurugram','Haryana','122001','Near Community Park', 'Home', 28.4089, 77.0784),
('Vikram Rao','9845012345','Flat 302','Brigade Road','Ashok Nagar','Bengaluru','Karnataka','560025','Near MG Mall', 'Work', 12.9352, 77.6245),
('Anjali Das','9830011223','H.No 10','Park Street','Taltala','Kolkata','West Bengal','700016','Opp St. Xavier''s', 'Home', 22.5726, 88.3639),
('Deepak Mishra','9000011111','H.No 61','Alambagh Road','Alambagh','Lucknow','Uttar Pradesh','226005','Near Bus Stand', 'Home', 26.8366, 80.9419),
('Nitin Joshi','9091234567','Flat 9B','Law College Rd','Erandwane','Pune','Maharashtra','411004','Near Coffee House', 'Work', 18.5119, 73.8278),
('Kavita Nair','9895012345','H.No 44','MG Road','Ernakulam','Kochi','Kerala','682016','Near South Railway', 'Home', 9.9312, 76.2673),
('Rahul Choudhary','9356789012','H.No 7','Vaishali Nagar','Vaishali Nagar','Jaipur','Rajasthan','302021','Near Central Mall', 'Work', 26.8124, 75.8863),
('Imran Khan','9898981212','Flat 11C','Toli Chowki Rd','Toli Chowki','Hyderabad','Telangana','500008','Near Seven Tombs', 'Home', 17.3850, 78.4867),
('Sneha Roy','9900990099','H.No 21','Salt Lake Rd','Sector V','Kolkata','West Bengal','700091','Near Tech Park', 'Work', 22.5729, 88.4079),
('Abhishek Tiwari','8888777766','Flat 505','Arera Colony','Arera Colony','Bhopal','Madhya Pradesh','462016','Near D-Mart', 'Home', 23.1815, 77.4994),
('Nisha Kapoor','9810001112','H.No 90','Lajpat Nagar','Lajpat Nagar','Delhi','Delhi','110024','Near Central Market', 'Work', 28.5674, 77.2367),
('Harshit Jain','9022113344','Flat 14','Vijay Nagar','Vijay Nagar','Indore','Madhya Pradesh','452010','Near Apollo Hospital', 'Home', 22.7196, 75.8577),
('Meena Reddy','9700011223','H.No 5','Kukatpally Rd','Kukatpally','Hyderabad','Telangana','500072','Near Metro', 'Home', 17.4065, 78.4504);
