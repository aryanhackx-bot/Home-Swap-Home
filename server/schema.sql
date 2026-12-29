-- Home-Swap-Home Relational Database Schema
-- Designed following /backend-database-engineer standards

CREATE TABLE IF NOT EXISTS users (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT UNIQUE NOT NULL,
  phone TEXT NOT NULL,
  role TEXT,
  avatar TEXT,
  city TEXT NOT NULL,
  verified_seal INTEGER DEFAULT 1,
  iris_confidence TEXT DEFAULT '99.4%',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS properties (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL,
  title TEXT NOT NULL,
  city TEXT NOT NULL,
  locality TEXT NOT NULL,
  sub_locality TEXT,
  address TEXT,
  rent INTEGER NOT NULL,
  deposit INTEGER NOT NULL,
  bhk TEXT NOT NULL,
  sqft INTEGER NOT NULL,
  furnishing TEXT NOT NULL,
  floor TEXT,
  society_name TEXT,
  photos_json TEXT NOT NULL,       -- JSON array of high-res image URLs
  vibe_json TEXT NOT NULL,         -- JSON: petFriendly, foodPreference, parking, etc.
  furniture_json TEXT NOT NULL,    -- JSON array: furniture available for swap
  amenities_json TEXT NOT NULL,    -- JSON array of society amenities
  verified INTEGER DEFAULT 1,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id)
);

CREATE TABLE IF NOT EXISTS preferences (
  id TEXT PRIMARY KEY,
  user_id TEXT UNIQUE NOT NULL,
  target_city TEXT NOT NULL,
  preferred_localities_json TEXT, -- JSON array
  bhk TEXT NOT NULL,
  min_rent INTEGER DEFAULT 0,
  max_rent INTEGER NOT NULL,
  rent_tolerance INTEGER DEFAULT 3500,
  pet_friendly INTEGER DEFAULT 1,
  food_preference TEXT DEFAULT 'All Welcome',
  parking_needed TEXT DEFAULT 'Covered Car Parking',
  willing_to_swap_furniture INTEGER DEFAULT 1,
  move_in_date TEXT DEFAULT '2026-11-01',
  standard_requirements_json TEXT DEFAULT '{}', -- Standardized key-value pairs from NLP
  custom_criteria_json TEXT DEFAULT '[]',       -- Raw NLP notes
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id)
);

CREATE TABLE IF NOT EXISTS swaps (
  id TEXT PRIMARY KEY,
  user_a_id TEXT NOT NULL,
  user_b_id TEXT NOT NULL,
  prop_a_id TEXT NOT NULL,
  prop_b_id TEXT NOT NULL,
  bilateral_score INTEGER NOT NULL,
  forward_score INTEGER NOT NULL,
  reverse_score INTEGER NOT NULL,
  stage INTEGER DEFAULT 1, -- 1: Matched, 2: Video Tour, 3: Landlord NOC, 4: Furniture Handover, 5: Keys
  status TEXT DEFAULT 'Mutual Match',
  match_date TEXT DEFAULT 'Today',
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_a_id) REFERENCES users(id),
  FOREIGN KEY (user_b_id) REFERENCES users(id),
  FOREIGN KEY (prop_a_id) REFERENCES properties(id),
  FOREIGN KEY (prop_b_id) REFERENCES properties(id)
);

CREATE TABLE IF NOT EXISTS event_logs (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  event_type TEXT NOT NULL, -- 'ui_interaction', 'ml_inference', 'db_mutation', 'nlp_standardize'
  source TEXT NOT NULL,
  payload_json TEXT NOT NULL,
  timestamp TEXT DEFAULT (strftime('%Y-%m-%d %H:%M:%f', 'now'))
);

CREATE TABLE IF NOT EXISTS messages (
  id TEXT PRIMARY KEY,
  swap_id TEXT NOT NULL,
  sender_id TEXT NOT NULL,
  text TEXT NOT NULL,
  timestamp TEXT DEFAULT (strftime('%H:%M', 'now')),
  FOREIGN KEY (swap_id) REFERENCES swaps(id)
);

-- Performance Indexes (Optimized for bilateral matching and event streams)
CREATE INDEX IF NOT EXISTS idx_properties_city_bhk ON properties(city, bhk, rent);
CREATE INDEX IF NOT EXISTS idx_preferences_user ON preferences(user_id);
CREATE INDEX IF NOT EXISTS idx_swaps_users ON swaps(user_a_id, user_b_id);
CREATE INDEX IF NOT EXISTS idx_event_logs_timestamp ON event_logs(id DESC);
