// Backend SQLite Database Manager & Diverse Property Seeder
// Built according to /backend-database-engineer principles

import { DatabaseSync } from 'node:sqlite';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const DB_PATH = process.env.DB_PATH || path.join(__dirname, 'database.sqlite');
const SCHEMA_PATH = path.join(__dirname, 'schema.sql');

export class DatabaseManager {
  constructor() {
    this.db = new DatabaseSync(DB_PATH);
    this.init();
  }

  init() {
    // Run schema
    const schemaSql = fs.readFileSync(SCHEMA_PATH, 'utf8');
    this.db.exec(schemaSql);
    this.seedInitialData();
    this.migrate();
  }

  // Idempotent additive migrations for databases created before these columns existed
  migrate() {
    // Identifiers cannot be bound as SQL parameters, so only known, hard-coded names are allowed here
    const SAFE_IDENT = /^[a-z_]{1,40}$/;
    const TABLES = new Set(['users', 'properties', 'preferences', 'swaps', 'messages', 'event_logs']);
    const cols = (table) => {
      if (!TABLES.has(table)) throw new Error(`Unknown table ${table}`);
      return this.db.prepare(`PRAGMA table_info(${table})`).all().map(c => c.name);
    };
    if (!cols('users').includes('swap_role')) {
      this.db.exec("ALTER TABLE users ADD COLUMN swap_role TEXT DEFAULT 'tenant'");
      // Some seeded swappers are owners relocating out of their own flat
      this.db.exec("UPDATE users SET swap_role = 'owner' WHERE id IN ('user-cand-003', 'user-cand-006', 'user-cand-010', 'user-cand-013')");
    }
    if (!cols('properties').includes('lat')) {
      this.db.exec('ALTER TABLE properties ADD COLUMN lat REAL');
      this.db.exec('ALTER TABLE properties ADD COLUMN lng REAL');
      const coords = {
        'blr-kora-402': [12.9352, 77.6245], 'pne-kp-101': [18.5362, 73.8930], 'pne-vm-102': [18.5679, 73.9143],
        'mum-bd-105': [19.0596, 72.8295], 'pne-kal-103': [18.5480, 73.9020], 'blr-ind-201': [12.9784, 77.6408],
        'blr-hsr-202': [12.9116, 77.6389], 'pne-kp-104': [18.5395, 73.8980], 'pne-ban-105': [18.5590, 73.7868],
        'mum-and-106': [19.1364, 72.8296], 'mum-pow-107': [19.1176, 72.9060], 'blr-bel-203': [12.9304, 77.6784],
        'blr-whi-204': [12.9698, 77.7500], 'hyd-hit-301': [17.4435, 78.3772], 'hyd-gac-302': [17.4401, 78.3489],
        'del-gur-401': [28.4595, 77.0266]
      };
      const upd = this.db.prepare('UPDATE properties SET lat = ?, lng = ? WHERE id = ?');
      for (const [id, [lat, lng]] of Object.entries(coords)) upd.run(lat, lng, id);
      // Not every listing has finished NoBroker verification
      this.db.exec("UPDATE properties SET verified = 0 WHERE id IN ('pne-ban-105', 'mum-and-106', 'blr-whi-204', 'hyd-gac-302')");
    }

    // Live demo: real sign-ups, likes, matches, chat state and swap confirmation
    const addCol = (table, col, def) => {
      if (!SAFE_IDENT.test(col) || !/^[A-Z ]+( DEFAULT ('[a-z]+'|\d+))?$/.test(def)) throw new Error(`Unsafe migration ${col}`);
      if (!cols(table).includes(col)) this.db.exec(`ALTER TABLE ${table} ADD COLUMN ${col} ${def}`);
    };
    addCol('users', 'plan', "TEXT DEFAULT 'free'");
    addCol('users', 'is_live', 'INTEGER DEFAULT 0');
    addCol('users', 'kyc_json', 'TEXT');
    addCol('properties', 'status', "TEXT DEFAULT 'active'");
    addCol('properties', 'description', 'TEXT');
    addCol('properties', 'section_order_json', 'TEXT');
    addCol('properties', 'available_from', 'TEXT');
    addCol('preferences', 'wants_json', 'TEXT');
    addCol('swaps', 'relationship', "TEXT DEFAULT 'deciding'");
    addCol('swaps', 'draft_created', 'INTEGER DEFAULT 0');
    addCol('swaps', 'agreement_reached', 'INTEGER DEFAULT 0');
    addCol('swaps', 'intent_summary', 'TEXT');
    addCol('swaps', 'created_ms', 'INTEGER');
    addCol('messages', 'created_ms', 'INTEGER');
    this.db.exec(`
      CREATE TABLE IF NOT EXISTS likes (
        user_id TEXT NOT NULL,
        property_id TEXT NOT NULL,
        action TEXT NOT NULL,
        created_ms INTEGER NOT NULL,
        PRIMARY KEY (user_id, property_id)
      );
      CREATE TABLE IF NOT EXISTS swap_otps (
        swap_id TEXT NOT NULL,
        user_id TEXT NOT NULL,
        code TEXT NOT NULL,
        expires_ms INTEGER NOT NULL,
        PRIMARY KEY (swap_id, user_id)
      );
      CREATE INDEX IF NOT EXISTS idx_messages_swap ON messages(swap_id, created_ms);
    `);
  }

  seedInitialData() {
    const userCountStmt = this.db.prepare('SELECT COUNT(*) as count FROM users');
    const userCount = userCountStmt.get().count;

    if (userCount > 0) return; // Already seeded

    console.log(' Seeding diverse NoBroker properties and users into SQLite...');

    // 1. Seed Current User (Aditya Sharma, Koramangala Bangalore)
    this.db.prepare(`
      INSERT INTO users (id, name, email, phone, role, avatar, city, verified_seal, iris_confidence)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    `).run(
      'user-current-001',
      'Aditya Sharma',
      'aditya.sharma@techcorp.in',
      '+91 98765 43210',
      'Staff Software Engineer',
      'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
      'Bangalore',
      1,
      '99.4%'
    );

    // 2. Seed Aditya's Property
    const adityaPhotos = [
      'https://images.nobroker.in/images/ff808181681cb78101681ce5bb8925be/ff808181681cb78101681ce5bb8925be_75956_503526_medium.jpg',
      'https://images.nobroker.in/images/8a9fba82878d629e01878d9b405a1bc9/8a9fba82878d629e01878d9b405a1bc9_856972_575141_medium.jpg'
    ];
    const adityaVibe = {
      petFriendly: true,
      foodPreference: 'All Welcome (Non-Veg OK)',
      alcoholPolicy: 'Allowed',
      noiseLevel: 'Quiet / WFH Haven',
      landlordVibe: 'Super Chill NRI Owner (Singapore, zero intrusion)',
      parking: 'Covered Car + Bike'
    };
    const adityaFurniture = [
      'L-Shaped 5 Seater Linen Sofa',
      'Sheesham Wood 4-Seater Dining Table',
      'LG 260L Inverter Refrigerator',
      'King Size Teak Bed with Ortho Mattress',
      'Dual Monitor Standing Desk'
    ];
    const adityaAmenities = ['100% DG Power Backup', 'Gated 24/7 Security', 'ACT Fiber 300 Mbps', 'Piped Gas', 'Balcony Garden'];

    this.db.prepare(`
      INSERT INTO properties (id, user_id, title, city, locality, sub_locality, address, rent, deposit, bhk, sqft, furnishing, floor, society_name, photos_json, vibe_json, furniture_json, amenities_json)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `).run(
      'blr-kora-402',
      'user-current-001',
      'Sunlit 2BHK with Lush Balcony & Work Pod',
      'Bangalore',
      'Koramangala 4th Block',
      '4th Cross',
      'Tranquil Heights, Koramangala 4th Block, Bengaluru',
      36500,
      100000,
      '2 BHK',
      1200,
      'Fully Furnished',
      '3rd of 4 Floors (Lift available)',
      'Tranquil Heights Koramangala',
      JSON.stringify(adityaPhotos),
      JSON.stringify(adityaVibe),
      JSON.stringify(adityaFurniture),
      JSON.stringify(adityaAmenities)
    );

    // 3. Seed Aditya's Preferences
    const adityaPrefs = {
      target_city: 'Pune',
      preferred_localities: ['Koregaon Park', 'Kalyani Nagar', 'Viman Nagar'],
      bhk: '2 BHK',
      max_rent: 40000,
      min_rent: 30000,
      pet_friendly: 1,
      food_preference: 'Non-Veg Friendly',
      parking_needed: 'Covered Car Parking',
      willing_to_swap_furniture: 1,
      standard_requirements: {
        'Parking': 'Covered Car Parking',
        'Pet Policy': 'Dogs & Cats Allowed',
        'Food Preference': 'Non-Veg Friendly (No Restrictions)',
        'WFH Environment': 'Silent / Night Calls OK'
      },
      custom_criteria: ['Balcony with good natural sunlight', 'Quiet neighborhood for remote calls']
    };

    this.db.prepare(`
      INSERT INTO preferences (id, user_id, target_city, preferred_localities_json, bhk, min_rent, max_rent, pet_friendly, food_preference, parking_needed, willing_to_swap_furniture, standard_requirements_json, custom_criteria_json)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `).run(
      'pref-current-001',
      'user-current-001',
      adityaPrefs.target_city,
      JSON.stringify(adityaPrefs.preferred_localities),
      adityaPrefs.bhk,
      adityaPrefs.min_rent,
      adityaPrefs.max_rent,
      adityaPrefs.pet_friendly,
      adityaPrefs.food_preference,
      adityaPrefs.parking_needed,
      adityaPrefs.willing_to_swap_furniture,
      JSON.stringify(adityaPrefs.standard_requirements),
      JSON.stringify(adityaPrefs.custom_criteria)
    );

    // 4. Seed Diverse Candidates (Pune, Mumbai, Gurgaon, Hyderabad)
    const candidates = [
      {
        id: 'user-cand-001',
        name: 'Priya Deshmukh',
        email: 'priya.deshmukh@payedge.in',
        phone: '+91 98201 11223',
        role: 'Principal Product Manager',
        avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80',
        city: 'Pune',
        iris: '99.2%',
        prop: {
          id: 'pne-kp-101',
          title: 'Designer Sunlit 2BHK in Koregaon Park Lane 5',
          city: 'Pune',
          locality: 'Koregaon Park',
          sub_locality: 'Lane 5 (Near German Bakery)',
          rent: 38000,
          deposit: 90000,
          bhk: '2 BHK',
          sqft: 1260,
          furnishing: 'Fully Furnished',
          floor: '2nd Floor Garden View',
          society: 'Gulmohar Woods Gated Society',
          photos: [
            'https://images.nobroker.in/images/8a9f8203751531ee017516bc6c191bb5/8a9f8203751531ee017516bc6c191bb5_14893_556697_large.jpg',
            'https://images.nobroker.in/images/8a9f82e9715e7a1001715e9e93f7072d/8a9f82e9715e7a1001715e9e93f7072d_60130_387725_medium.jpg',
            'https://images.nobroker.in/images/8a9f8503909cbe7201909cd1bceb04a8/8a9f8503909cbe7201909cd1bceb04a8_18649_494871_large.jpg'
          ],
          vibe: { petFriendly: true, foodPreference: 'All Welcome (Non-Veg OK)', parking: 'Covered Car Parking', landlordVibe: 'Chill Senior Advocate (visits once a year)' },
          furniture: ['Teakwood 5-Seater Sofa', 'Solid Wood 4-Seater Dining Set', 'Bosch 7kg Front-Load Washer', 'Queen Bed with Ortho Mattress'],
          amenities: ['Clubhouse & Gym', '24/7 DG Power Backup', 'Basement Car Park', 'EV Charging Point']
        },
        prefs: {
          target_city: 'Bangalore',
          localities: ['Koramangala', 'HSR Layout', 'Indiranagar'],
          bhk: '2 BHK',
          max_rent: 39000,
          pet_friendly: 1
        }
      },
      {
        id: 'user-cand-002',
        name: 'Rohan & Ananya Kulkarni',
        email: 'rohan.kulkarni@atlassian.com',
        phone: '+91 97402 33445',
        role: 'Engineering Manager & UX Researcher',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
        city: 'Pune',
        iris: '98.9%',
        prop: {
          id: 'pne-vm-102',
          title: 'Lakeside 2BHK with Terrace Lounge in Viman Nagar',
          city: 'Pune',
          locality: 'Viman Nagar',
          sub_locality: 'Near Datta Mandir Chowk',
          rent: 34500,
          deposit: 85000,
          bhk: '2 BHK',
          sqft: 1180,
          furnishing: 'Fully Furnished',
          floor: '5th of 8 Floors',
          society: 'Silver Crest Grand Heights',
          photos: [
            'https://images.nobroker.in/images/8a9f858b98b2203e0198b28f861f3392/8a9f858b98b2203e0198b28f861f3392_77937_623650_medium.jpg',
            'https://images.nobroker.in/images/8a9f8a039071d42a019071ee746c077e/8a9f8a039071d42a019071ee746c077e_54760_475716_medium.jpg'
          ],
          vibe: { petFriendly: true, foodPreference: 'All Welcome', parking: 'Covered Car Parking', landlordVibe: 'Cooperative tech mentor living in London' },
          furniture: ['Sony 55-inch Smart TV', 'Sectional Velvet Sofa', 'Storage Bed', 'Microwave Convection Oven'],
          amenities: ['Swimming Pool', '24/7 Security with MyGate', '100% Generator Backup']
        },
        prefs: {
          target_city: 'Bangalore',
          localities: ['Koramangala', 'HSR Layout', 'BTM Layout'],
          bhk: '2 BHK',
          max_rent: 38000,
          pet_friendly: 1
        }
      },
      {
        id: 'user-cand-003',
        name: 'Kabir Mathur',
        email: 'kabir.mathur@netflix.com',
        phone: '+91 99304 55667',
        role: 'Creative Producer',
        avatar: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=150&auto=format&fit=crop&q=80',
        city: 'Mumbai',
        iris: '99.5%',
        prop: {
          id: 'mum-bd-105',
          title: 'Chic Sea-Breeze 2BHK in Bandra West (Perry Cross)',
          city: 'Mumbai',
          locality: 'Bandra West',
          sub_locality: 'Perry Cross Road',
          rent: 58000,
          deposit: 150000,
          bhk: '2 BHK',
          sqft: 980,
          furnishing: 'Fully Furnished',
          floor: '4th Floor',
          society: 'Ocean Breeze CHS',
          photos: [
            'https://images.nobroker.in/images/8a9f825a7530e3eb0175350c34057fd7/8a9f825a7530e3eb0175350c34057fd7_72338_66115_medium.jpg',
            'https://images.nobroker.in/images/8a9f825a759738a7017597d3dafc5427/8a9f825a759738a7017597d3dafc5427_97987_990721_medium.jpg'
          ],
          vibe: { petFriendly: true, foodPreference: 'All Welcome', parking: 'Open Society Parking', landlordVibe: 'Architect owner, totally hands-off' },
          furniture: ['Scandinavian Style Sofa', 'Bose Surround System', 'Italian Marble Dining Table'],
          amenities: ['Sea View Balcony', 'High Speed Lift', '24/7 Security']
        },
        prefs: {
          target_city: 'Bangalore',
          localities: ['Indiranagar', 'Koramangala'],
          bhk: '2 BHK',
          max_rent: 42000,
          pet_friendly: 1
        }
      },
      {
        id: 'user-cand-004',
        name: 'Tanvi Mehta',
        email: 'tanvi.mehta@designstudio.in',
        phone: '+91 98450 88991',
        role: 'Staff Product Designer',
        avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=80',
        city: 'Pune',
        iris: '99.4%',
        prop: {
          id: 'pne-kal-103',
          title: 'Modern 2BHK in Meera Nagar Garden CHS',
          city: 'Pune',
          locality: 'Kalyani Nagar',
          sub_locality: 'Opposite Jogger Park',
          rent: 35000,
          deposit: 90000,
          bhk: '2 BHK',
          sqft: 1200,
          furnishing: 'Fully Furnished',
          floor: '3rd of 6 Floors',
          society: 'Meera Nagar Garden CHS',
          photos: [
            'https://images.nobroker.in/images/8aa9bb849fa3ff5a019fa5071be7738d/8aa9bb849fa3ff5a019fa5071be7738d_65532_293873_medium.jpg',
            'https://images.nobroker.in/images/8a9f8c039058f05b0190594def1a422c/8a9f8c039058f05b0190594def1a422c_56832_810069_medium.jpg'
          ],
          vibe: { petFriendly: true, foodPreference: 'All Welcome', parking: 'Covered Car Parking', landlordVibe: 'Friendly retired doctor' },
          furniture: ['Solid Wood Dining Set', 'Recliner Sofa', 'King Bed with Mattress', 'Whirlpool Refrigerator'],
          amenities: ['Lush Garden Facing Balcony', 'Clubhouse Gym', '100% Power Backup']
        },
        prefs: {
          target_city: 'Bangalore',
          localities: ['Koramangala', 'Indiranagar'],
          bhk: '2 BHK',
          max_rent: 40000,
          pet_friendly: 1
        }
      },
      {
        id: 'user-cand-005',
        name: 'Vikramaditya Rao',
        email: 'vikram.rao@fintechventures.com',
        phone: '+91 98112 44332',
        role: 'VP Engineering',
        avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80',
        city: 'Bangalore',
        iris: '99.7%',
        prop: {
          id: 'blr-ind-201',
          title: 'Independent 2BHK with Terrace Garden on 100ft Road',
          city: 'Bangalore',
          locality: 'Indiranagar',
          sub_locality: '100ft Road / Near Toit',
          rent: 42000,
          deposit: 120000,
          bhk: '2 BHK',
          sqft: 1350,
          furnishing: 'Fully Furnished',
          floor: '2nd Floor Independent',
          society: 'Indiranagar Palm Enclave',
          photos: [
            'https://images.nobroker.in/images/8a9f8843923c2a1701923c7dd6af215f/8a9f8843923c2a1701923c7dd6af215f_73501_464477_medium.jpg'
          ],
          vibe: { petFriendly: true, foodPreference: 'All Welcome', parking: 'Dedicated Covered Car Parking', landlordVibe: 'Zero intrusion, automated payments' },
          furniture: ['L-Shape Fabric Sofa', 'Workstation Desk', 'Bosch Dishwasher', 'Teak Bed'],
          amenities: ['Private Rooftop Terrace', 'EV Charging Station', '24/7 Security']
        },
        prefs: {
          target_city: 'Pune',
          localities: ['Koregaon Park', 'Kalyani Nagar'],
          bhk: '2 BHK',
          max_rent: 45000,
          pet_friendly: 1
        }
      },
      {
        id: 'user-cand-006',
        name: 'Sneha Patil',
        email: 'sneha.patil@microsoft.com',
        phone: '+91 97654 22110',
        role: 'Senior Data Scientist',
        avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80',
        city: 'Bangalore',
        iris: '99.3%',
        prop: {
          id: 'blr-hsr-202',
          title: 'Quiet 2BHK in Standalone Building near Vandana Lotus',
          city: 'Bangalore',
          locality: 'HSR Layout',
          sub_locality: 'Sector 5 Main Road',
          rent: 32000,
          deposit: 80000,
          bhk: '2 BHK',
          sqft: 1150,
          furnishing: 'Fully Furnished',
          floor: '3rd of 4 Floors (Lift available)',
          society: 'Lotus Residency HSR',
          photos: [
            'https://images.nobroker.in/images/8a9f9379738fe4120173904b437c2a2a/8a9f9379738fe4120173904b437c2a2a_94680_798770_medium.jpg'
          ],
          vibe: { petFriendly: true, foodPreference: 'All Welcome', parking: 'Covered Car + Bike Parking', landlordVibe: 'Super supportive owner' },
          furniture: ['Sheesham Dining Table', 'Comfortable 3-Seater Sofa', 'Double Bed', 'Inverter Battery'],
          amenities: ['100% DG Backup', 'High Speed ACT Fiber', 'Rainwater Harvesting']
        },
        prefs: {
          target_city: 'Pune',
          localities: ['Viman Nagar', 'Baner', 'Koregaon Park'],
          bhk: '2 BHK',
          max_rent: 36000,
          pet_friendly: 1
        }
      },
      {
        id: 'user-cand-007',
        name: 'Arjun Singhania',
        email: 'arjun.singhania@techinvest.in',
        phone: '+91 98220 33990',
        role: 'Senior Investment Analyst',
        avatar: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=150&auto=format&fit=crop&q=80',
        city: 'Pune',
        iris: '99.1%',
        prop: {
          id: 'pne-kp-104',
          title: 'Modern 2BHK in Sudhir Mandke Affinity',
          city: 'Pune',
          locality: 'Koregaon Park',
          sub_locality: 'North Main Road',
          rent: 36000,
          deposit: 90000,
          bhk: '2 BHK',
          sqft: 1100,
          furnishing: 'Fully Furnished',
          floor: '4th of 7 Floors',
          society: 'Sudhir Mandke Affinity',
          photos: [
            'https://images.nobroker.in/images/8a9f95827d1e8c01017d1edf18de2a0e/8a9f95827d1e8c01017d1edf18de2a0e_50811_940244_medium.jpg'
          ],
          vibe: { petFriendly: true, foodPreference: 'All Welcome', parking: 'Covered Car Parking', landlordVibe: 'Tech founder owner living in Singapore' },
          furniture: ['Leatherette Sofa', 'Smart TV 50-inch', 'Modular Wardrobes', 'Microwave'],
          amenities: ['Gymnasium', 'Gated Security', 'Solar Water Heating']
        },
        prefs: {
          target_city: 'Bangalore',
          localities: ['Koramangala', 'HSR Layout'],
          bhk: '2 BHK',
          max_rent: 38000,
          pet_friendly: 1
        }
      },
      {
        id: 'user-cand-008',
        name: 'Siddharth & Meera Joshi',
        email: 'siddharth.joshi@nvidia.com',
        phone: '+91 97660 55441',
        role: 'AI Infrastructure Architect',
        avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
        city: 'Pune',
        iris: '99.6%',
        prop: {
          id: 'pne-ban-105',
          title: 'Luxury 3BHK in Pancard Club Road with Hill View',
          city: 'Pune',
          locality: 'Baner',
          sub_locality: 'Pancard Club Road',
          rent: 41000,
          deposit: 100000,
          bhk: '3 BHK',
          sqft: 1520,
          furnishing: 'Fully Furnished',
          floor: '9th Floor Scenic',
          society: 'Popular Heights Baner',
          photos: [
            'https://images.nobroker.in/images/8a9f8c039058f05b0190594def1a422c/8a9f8c039058f05b0190594def1a422c_56832_810069_medium.jpg'
          ],
          vibe: { petFriendly: true, foodPreference: 'All Welcome', parking: '2 Covered Car Parks', landlordVibe: 'Warm and cordial doctor owner' },
          furniture: ['Italian Leather 6-Seater Sofa', 'King Beds in all rooms', 'Samsung Double Door Refrigerator'],
          amenities: ['Infinity Swimming Pool', 'Badminton Court', 'EV Charger in Basement']
        },
        prefs: {
          target_city: 'Bangalore',
          localities: ['Koramangala', 'Bellandur', 'HSR Layout'],
          bhk: '2 BHK',
          max_rent: 42000,
          pet_friendly: 1
        }
      },
      {
        id: 'user-cand-009',
        name: 'Rhea Kapoor',
        email: 'rhea.kapoor@hotstar.com',
        phone: '+91 98200 44112',
        role: 'Senior Brand Strategist',
        avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&auto=format&fit=crop&q=80',
        city: 'Mumbai',
        iris: '99.2%',
        prop: {
          id: 'mum-and-106',
          title: 'Premium 2BHK in Lokhandwala near Infinity Mall',
          city: 'Mumbai',
          locality: 'Andheri West',
          sub_locality: 'Lokhandwala Complex',
          rent: 52000,
          deposit: 140000,
          bhk: '2 BHK',
          sqft: 950,
          furnishing: 'Fully Furnished',
          floor: '6th Floor City View',
          society: 'Emerald Apartments Andheri',
          photos: [
            'https://images.nobroker.in/images/8a9f8b859675a80a019675b214ee0318/8a9f8b859675a80a019675b214ee0318_69712_450980_medium.jpg'
          ],
          vibe: { petFriendly: true, foodPreference: 'All Welcome', parking: '1 Dedicated Car Park', landlordVibe: 'Producer living in London' },
          furniture: ['Contemporary Velvet Sofa', 'Study Table Pod', 'Fully Equipped Kitchen'],
          amenities: ['Gym & Yoga Deck', 'High Speed Elevators', '24/7 Concierge']
        },
        prefs: {
          target_city: 'Bangalore',
          localities: ['Indiranagar', 'Koramangala'],
          bhk: '2 BHK',
          max_rent: 45000,
          pet_friendly: 1
        }
      },
      {
        id: 'user-cand-010',
        name: 'Aniket Sen',
        email: 'aniket.sen@morganstanley.com',
        phone: '+91 99870 12345',
        role: 'Quantitative Finance Director',
        avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&auto=format&fit=crop&q=80',
        city: 'Mumbai',
        iris: '99.5%',
        prop: {
          id: 'mum-pow-107',
          title: 'High-Floor 2BHK in Hiranandani Gardens Heritage',
          city: 'Mumbai',
          locality: 'Powai',
          sub_locality: 'Hiranandani Gardens',
          rent: 49000,
          deposit: 130000,
          bhk: '2 BHK',
          sqft: 1050,
          furnishing: 'Fully Furnished',
          floor: '14th Floor Lake Breeze',
          society: 'Sai Shraddha Heights Powai',
          photos: [
            'https://images.nobroker.in/images/8a9fb2827af72030017af76153c01ff2/8a9fb2827af72030017af76153c01ff2_74747_214552_medium.jpg'
          ],
          vibe: { petFriendly: true, foodPreference: 'All Welcome', parking: 'Covered Car Park', landlordVibe: 'Retired banker, courteous and peaceful' },
          furniture: ['Solid Wood Study Desk', 'Recliner Sofa Set', 'LG 7kg Washing Machine'],
          amenities: ['Powai Lake Jogging Track', 'Clubhouse & Squash Court', 'Piped Gas']
        },
        prefs: {
          target_city: 'Bangalore',
          localities: ['Koramangala', 'HSR Layout', 'Indiranagar'],
          bhk: '2 BHK',
          max_rent: 40000,
          pet_friendly: 1
        }
      },
      {
        id: 'user-cand-011',
        name: 'Deepak Nambiar',
        email: 'deepak.nambiar@flipkart.com',
        phone: '+91 98440 77665',
        role: 'Staff Systems Engineer',
        avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150&auto=format&fit=crop&q=80',
        city: 'Bangalore',
        iris: '99.3%',
        prop: {
          id: 'blr-bel-203',
          title: 'Tech Corridor 2BHK with EV Charging in Bellandur',
          city: 'Bangalore',
          locality: 'Bellandur',
          sub_locality: 'Green Glen Layout',
          rent: 38500,
          deposit: 95000,
          bhk: '2 BHK',
          sqft: 1220,
          furnishing: 'Fully Furnished',
          floor: '3rd of 5 Floors',
          society: 'Neralu Nelaya Bellandur',
          photos: [
            'https://images.nobroker.in/images/8aa9a70fa043a3f301a0466cd3e70e8c/8aa9a70fa043a3f301a0466cd3e70e8c_98384_617212_medium.jpg'
          ],
          vibe: { petFriendly: true, foodPreference: 'All Welcome', parking: 'Covered Car Parking (EV Ready)', landlordVibe: 'Super easygoing NRI owner' },
          furniture: ['4-Seater Teak Dining Table', 'Comfortable Sectional Sofa', 'Double Bed Ortho'],
          amenities: ['EV Charging Point in Slot', '100% DG Power Backup', 'Gym & Swimming Pool']
        },
        prefs: {
          target_city: 'Pune',
          localities: ['Koregaon Park', 'Viman Nagar'],
          bhk: '2 BHK',
          max_rent: 39000,
          pet_friendly: 1
        }
      },
      {
        id: 'user-cand-012',
        name: 'Pooja Hegde',
        email: 'pooja.hegde@sap.com',
        phone: '+91 98860 33221',
        role: 'Cloud Architect',
        avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
        city: 'Bangalore',
        iris: '99.4%',
        prop: {
          id: 'blr-whi-204',
          title: 'Gated 3BHK with Clubhouse & Metro Connectivity',
          city: 'Bangalore',
          locality: 'Whitefield',
          sub_locality: 'Hope Farm Junction',
          rent: 35000,
          deposit: 85000,
          bhk: '3 BHK',
          sqft: 1450,
          furnishing: 'Fully Furnished',
          floor: '7th Floor Metro View',
          society: 'Prestige Boulevard Whitefield',
          photos: [
            'https://images.nobroker.in/images/ff8081816575843f01657bb6f81c2839/ff8081816575843f01657bb6f81c2839_92154_medium.jpg'
          ],
          vibe: { petFriendly: true, foodPreference: 'All Welcome', parking: '1 Covered Car Park', landlordVibe: 'Senior manager at TCS' },
          furniture: ['Sofa Set 5-Seater', 'Dining Table with Chairs', 'Queen Size Bed', 'Washing Machine'],
          amenities: ['Direct Metro Skywalk', 'Gymnasium', '24/7 Security & CCTV']
        },
        prefs: {
          target_city: 'Pune',
          localities: ['Viman Nagar', 'Koregaon Park', 'Kalyani Nagar'],
          bhk: '2 BHK',
          max_rent: 37000,
          pet_friendly: 1
        }
      },
      {
        id: 'user-cand-013',
        name: 'Karthik Reddy',
        email: 'karthik.reddy@oracle.com',
        phone: '+91 99890 55432',
        role: 'Principal Cloud Infrastructure Engineer',
        avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&auto=format&fit=crop&q=80',
        city: 'Hyderabad',
        iris: '99.6%',
        prop: {
          id: 'hyd-hit-301',
          title: 'High-Rise 2BHK in My Home Bhooja Hitec City',
          city: 'Hyderabad',
          locality: 'Hitec City',
          sub_locality: 'Kondapur / Near Cyber Towers',
          rent: 37000,
          deposit: 90000,
          bhk: '2 BHK',
          sqft: 1300,
          furnishing: 'Fully Furnished',
          floor: '18th Floor Panoramic View',
          society: 'My Home Bhooja Towers',
          photos: [
            'https://images.nobroker.in/images/8aa9b81f9f82bc50019f834d555a4a57/8aa9b81f9f82bc50019f834d555a4a57_72712_577400_medium.jpg'
          ],
          vibe: { petFriendly: true, foodPreference: 'All Welcome', parking: 'Covered Car Parking', landlordVibe: 'Silicon Valley NRI, 100% digital NOC' },
          furniture: ['Italian Leather Sofa', 'Teak Wood Dining', 'Samsung 65-inch OLED', 'Work Pod Desk'],
          amenities: ['Olympic Pool', 'Tennis Court', '100% Power Backup']
        },
        prefs: {
          target_city: 'Bangalore',
          localities: ['Koramangala', 'Indiranagar', 'HSR Layout'],
          bhk: '2 BHK',
          max_rent: 40000,
          pet_friendly: 1
        }
      },
      {
        id: 'user-cand-014',
        name: 'Swati & Rahul Varma',
        email: 'swati.varma@deloitte.com',
        phone: '+91 97011 88776',
        role: 'Management Consultants',
        avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=80',
        city: 'Hyderabad',
        iris: '99.3%',
        prop: {
          id: 'hyd-gac-302',
          title: 'Modern 3BHK in Prestige High Fields Gachibowli',
          city: 'Hyderabad',
          locality: 'Gachibowli',
          sub_locality: 'Financial District',
          rent: 43000,
          deposit: 100000,
          bhk: '3 BHK',
          sqft: 1650,
          furnishing: 'Fully Furnished',
          floor: '12th Floor',
          society: 'Prestige High Fields',
          photos: [
            'https://images.nobroker.in/images/8aa9bc77a09df9b601a09e4bb36d2062/8aa9bc77a09df9b601a09e4bb36d2062_39601_226917_medium.jpg'
          ],
          vibe: { petFriendly: true, foodPreference: 'All Welcome', parking: '2 Covered Car Parks', landlordVibe: 'Senior partner at law firm' },
          furniture: ['Sheesham Dining 6-Seater', 'King Size Ortho Beds', 'LG Front Load Washer'],
          amenities: ['Clubhouse Gym', 'Supermarket on Campus', '24/7 Security']
        },
        prefs: {
          target_city: 'Bangalore',
          localities: ['Koramangala', 'HSR Layout'],
          bhk: '2 BHK',
          max_rent: 42000,
          pet_friendly: 1
        }
      },
      {
        id: 'user-cand-015',
        name: 'Aman Tandon',
        email: 'aman.tandon@google.com',
        phone: '+91 98101 66554',
        role: 'Senior Solutions Architect',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
        city: 'Delhi NCR',
        iris: '99.7%',
        prop: {
          id: 'del-gur-401',
          title: 'Executive 2BHK on Golf Course Road in DLF Phase 5',
          city: 'Delhi NCR',
          locality: 'Gurgaon',
          sub_locality: 'Golf Course Road, DLF Phase 5',
          rent: 46000,
          deposit: 120000,
          bhk: '2 BHK',
          sqft: 1380,
          furnishing: 'Fully Furnished',
          floor: '8th Floor Central Park View',
          society: 'DLF Westend Heights',
          photos: [
            'https://images.nobroker.in/images/8a9fba82878d629e01878d9b405a1bc9/8a9fba82878d629e01878d9b405a1bc9_856972_575141_medium.jpg'
          ],
          vibe: { petFriendly: true, foodPreference: 'All Welcome', parking: 'Covered Stilt Parking', landlordVibe: 'Senior Google Director, very courteous' },
          furniture: ['Minimalist Leather Sofa', 'Standing Desk & Herman Miller Chair', 'Double Door Refrigerator'],
          amenities: ['Rapid Metro Connectivity', 'Olympic Sized Pool', '100% DG Power Backup']
        },
        prefs: {
          target_city: 'Bangalore',
          localities: ['Koramangala', 'Indiranagar'],
          bhk: '2 BHK',
          max_rent: 45000,
          pet_friendly: 1
        }
      }
    ];

    const insertUserStmt = this.db.prepare(`
      INSERT INTO users (id, name, email, phone, role, avatar, city, verified_seal, iris_confidence)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);

    const insertPropStmt = this.db.prepare(`
      INSERT INTO properties (id, user_id, title, city, locality, sub_locality, address, rent, deposit, bhk, sqft, furnishing, floor, society_name, photos_json, vibe_json, furniture_json, amenities_json)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);

    const insertPrefStmt = this.db.prepare(`
      INSERT INTO preferences (id, user_id, target_city, preferred_localities_json, bhk, min_rent, max_rent, pet_friendly, food_preference, parking_needed, willing_to_swap_furniture, standard_requirements_json, custom_criteria_json)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);

    for (const c of candidates) {
      insertUserStmt.run(c.id, c.name, c.email, c.phone, c.role, c.avatar, c.city, 1, c.iris);
      insertPropStmt.run(
        c.prop.id,
        c.id,
        c.prop.title,
        c.prop.city,
        c.prop.locality,
        c.prop.sub_locality,
        `${c.prop.locality}, ${c.prop.city}`,
        c.prop.rent,
        c.prop.deposit,
        c.prop.bhk,
        c.prop.sqft,
        c.prop.furnishing,
        c.prop.floor,
        c.prop.society,
        JSON.stringify(c.prop.photos),
        JSON.stringify(c.prop.vibe),
        JSON.stringify(c.prop.furniture),
        JSON.stringify(c.prop.amenities)
      );
      insertPrefStmt.run(
        `pref-${c.id}`,
        c.id,
        c.prefs.target_city,
        JSON.stringify(c.prefs.localities),
        c.prefs.bhk,
        30000,
        c.prefs.max_rent,
        c.prefs.pet_friendly,
        'All Welcome',
        'Covered Car Parking',
        1,
        JSON.stringify({ 'Parking': 'Covered Car Parking', 'Pet Policy': 'Dogs & Cats Allowed' }),
        JSON.stringify([])
      );
    }

    // Seed Initial Swap Match (Aditya ⇄ Priya)
    this.db.prepare(`
      INSERT INTO swaps (id, user_a_id, user_b_id, prop_a_id, prop_b_id, bilateral_score, forward_score, reverse_score, stage, status, match_date)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `).run(
      'swap-001',
      'user-current-001',
      'user-cand-001',
      'blr-kora-402',
      'pne-kp-101',
      96,
      95,
      97,
      2,
      'Active Discussion',
      'Today'
    );

    // Initial Event Logs
    this.logEvent('db_mutation', 'SystemSeeder', { action: 'INITIAL_DB_SEEDED', totalUsers: 4, totalProperties: 4 });
    this.logEvent('ml_inference', 'BilateralModel', { model: 'BilateralSwapRanker-v2', calculatedPairs: 3, topScore: 96 });

    console.log(' Database seeded successfully!');
  }

  logEvent(eventType, source, payload) {
    try {
      this.db.prepare(`
        INSERT INTO event_logs (event_type, source, payload_json)
        VALUES (?, ?, ?)
      `).run(eventType, source, JSON.stringify(payload));
    } catch (e) {
      console.error('Failed to log event:', e.message);
    }
  }

  getRecentEvents(limit = 40) {
    return this.db.prepare(`
      SELECT id, event_type, source, payload_json, timestamp 
      FROM event_logs 
      ORDER BY id DESC 
      LIMIT ?
    `).all(limit);
  }

  getAdminMetrics() {
    const totalUsers = this.db.prepare('SELECT COUNT(*) as count FROM users').get().count;
    const totalProperties = this.db.prepare('SELECT COUNT(*) as count FROM properties').get().count;
    const totalSwaps = this.db.prepare('SELECT COUNT(*) as count FROM swaps').get().count;
    const avgScoreRow = this.db.prepare('SELECT AVG(bilateral_score) as avg_score FROM swaps').get();
    const activeTransitions = this.db.prepare('SELECT COUNT(*) as count FROM swaps WHERE stage >= 2').get().count;
    // Conversion = mutual matches / likes sent, from the swipe telemetry
    const likes = this.db.prepare(`
      SELECT COUNT(*) as count FROM event_logs
      WHERE source = 'SwipeDeck' AND json_extract(payload_json, '$.action') IN ('like', 'super')
    `).get().count;
    const matchRate = likes > 0 ? `${Math.round((totalSwaps / likes) * 1000) / 10}%` : 'No likes yet';

    return {
      totalUsers,
      totalProperties,
      totalSuccessfulMatches: totalSwaps,
      bilateralMatchRate: matchRate,
      avgBilateralScore: avgScoreRow?.avg_score == null ? null : Math.round(avgScoreRow.avg_score),
      activeTenancyTransitions: activeTransitions,
      zeroVacancyNocCount: totalSwaps
    };
  }

  getAllSwaps() {
    return this.db.prepare(`
      SELECT 
        s.id, s.bilateral_score, s.stage, s.status, s.match_date,
        ua.name as user_a_name, ua.city as user_a_city,
        ub.name as user_b_name, ub.city as user_b_city,
        pa.locality as prop_a_locality, pa.rent as prop_a_rent,
        pb.locality as prop_b_locality, pb.rent as prop_b_rent
      FROM swaps s
      JOIN users ua ON s.user_a_id = ua.id
      JOIN users ub ON s.user_b_id = ub.id
      JOIN properties pa ON s.prop_a_id = pa.id
      JOIN properties pb ON s.prop_b_id = pb.id
      ORDER BY s.bilateral_score DESC
    `).all();
  }

  recordSwapMatch(userAId, userBId, propAId, propBId, score = 95) {
    try {
      const existing = this.db.prepare(
        'SELECT id FROM swaps WHERE (user_a_id = ? AND user_b_id = ?) OR (user_a_id = ? AND user_b_id = ?)'
      ).get(userAId, userBId, userBId, userAId);
      if (existing) return existing.id;

      const swapId = `swap-${Date.now()}`;
      this.db.prepare(`
        INSERT INTO swaps (id, user_a_id, user_b_id, prop_a_id, prop_b_id, bilateral_score, forward_score, reverse_score, stage, status, match_date)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      `).run(
        swapId,
        userAId || 'user-current-001',
        userBId || 'user-cand-001',
        propAId || 'blr-kora-402',
        propBId || 'pne-kp-101',
        score,
        score,
        score,
        2,
        'Active Discussion',
        'Today'
      );
      return swapId;
    } catch (e) {
      console.error('Failed to record swap:', e.message);
      return null;
    }
  }

  getAllProperties() {
    const rows = this.db.prepare(`
      SELECT p.*, u.name as owner_name, u.role as owner_role, u.avatar as owner_avatar, u.city as owner_city, u.swap_role as owner_swap_role,
        pr.target_city as owner_target_city, pr.preferred_localities_json as owner_localities_json,
        pr.bhk as owner_want_bhk, pr.min_rent as owner_min_rent, pr.max_rent as owner_max_rent,
        pr.rent_tolerance as owner_rent_tolerance, pr.pet_friendly as owner_pet_friendly,
        pr.food_preference as owner_food_preference, pr.parking_needed as owner_parking_needed,
        pr.willing_to_swap_furniture as owner_swap_furniture, pr.move_in_date as owner_move_in_date, pr.wants_json as owner_wants_json, u.is_live as owner_is_live
      FROM properties p
      JOIN users u ON p.user_id = u.id
      LEFT JOIN preferences pr ON pr.user_id = p.user_id
    `).all();

    return rows.map(r => ({
      ...r,
      photos: JSON.parse(r.photos_json),
      vibe: JSON.parse(r.vibe_json),
      furniture: JSON.parse(r.furniture_json),
      amenities: JSON.parse(r.amenities_json),
      sectionOrder: r.section_order_json ? JSON.parse(r.section_order_json) : null,
      ownerWants: r.owner_wants_json ? JSON.parse(r.owner_wants_json) : r.owner_target_city ? {
        targetCity: r.owner_target_city,
        preferredLocalities: JSON.parse(r.owner_localities_json || '[]'),
        bhk: r.owner_want_bhk,
        minRent: r.owner_min_rent,
        maxRent: r.owner_max_rent,
        rentParityTolerance: r.owner_rent_tolerance,
        petFriendly: !!r.owner_pet_friendly,
        foodPreference: r.owner_food_preference,
        parkingNeeded: !!r.owner_parking_needed,
        willingToSwapFurniture: !!r.owner_swap_furniture,
        moveInDate: r.owner_move_in_date
      } : null
    }));
  }

  getUserPreferences(userId) {
    const row = this.db.prepare('SELECT * FROM preferences WHERE user_id = ?').get(userId);
    if (!row) return null;
    return {
      ...row,
      preferred_localities: JSON.parse(row.preferred_localities_json || '[]'),
      standard_requirements: JSON.parse(row.standard_requirements_json || '{}'),
      custom_criteria: JSON.parse(row.custom_criteria_json || '[]')
    };
  }

  updateUserPreferences(userId, prefs) {
    this.db.prepare(`
      UPDATE preferences SET
        target_city = COALESCE(?, target_city),
        preferred_localities_json = COALESCE(?, preferred_localities_json),
        bhk = COALESCE(?, bhk),
        max_rent = COALESCE(?, max_rent),
        standard_requirements_json = COALESCE(?, standard_requirements_json),
        custom_criteria_json = COALESCE(?, custom_criteria_json),
        updated_at = CURRENT_TIMESTAMP
      WHERE user_id = ?
    `).run(
      prefs.target_city,
      prefs.preferred_localities ? JSON.stringify(prefs.preferred_localities) : null,
      prefs.bhk,
      prefs.max_rent,
      prefs.standard_requirements ? JSON.stringify(prefs.standard_requirements) : null,
      prefs.custom_criteria ? JSON.stringify(prefs.custom_criteria) : null,
      userId
    );

    this.logEvent('db_mutation', 'PreferencesService', { action: 'UPDATE_PREFERENCES', userId, standardRequirements: prefs.standard_requirements });
  }

  getMlDataset() {
    // Generate feature vectors for ML model training
    const properties = this.getAllProperties();
    const dataset = [];

    for (let i = 0; i < properties.length; i++) {
      for (let j = i + 1; j < properties.length; j++) {
        const p1 = properties[i];
        const p2 = properties[j];

        const rentDelta = Math.abs(p1.rent - p2.rent);
        const cityInverse = (p1.city !== p2.city) ? 1 : 0;
        const bhkMatch = (p1.bhk === p2.bhk) ? 1 : 0;
        const petMatch = (p1.vibe.petFriendly === p2.vibe.petFriendly) ? 1 : 0;
        const parkingMatch = (p1.vibe.parking?.includes('Car') && p2.vibe.parking?.includes('Car')) ? 1 : 0;

        // Simulated bilateral swap probability target
        const score = Math.round(
          (cityInverse * 35) + 
          (Math.max(0, 1 - (rentDelta / 15000)) * 25) + 
          (bhkMatch * 15) + 
          (petMatch * 15) + 
          (parkingMatch * 10)
        );

        dataset.push({
          prop_a_id: p1.id,
          prop_b_id: p2.id,
          city_a: p1.city,
          city_b: p2.city,
          rent_a: p1.rent,
          rent_b: p2.rent,
          features: {
            rentDelta,
            rentRatio: parseFloat((p1.rent / p2.rent).toFixed(2)),
            cityInverse,
            bhkMatch,
            petMatch,
            parkingMatch
          },
          target_bilateral_probability: score
        });
      }
    }

    return dataset;
  }
}
