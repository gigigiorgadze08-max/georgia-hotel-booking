// ===== js/data.js =====
// Real Georgian hotels with detailed data

const HOTELS = [
  {
    id: 1,
    name: "Rooms Hotel Tbilisi",
    city: "Tbilisi",
    address: "14 Merab Kostava Street, Tbilisi",
    stars: 5,
    rating: 9.2,
    reviews: 1847,
    category: "Boutique",
    featured: true,
    weekHotel: true,
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1200&q=80",
      "https://images.unsplash.com/photo-1582719508461-905c673771fd?w=600&q=80",
      "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=600&q=80",
      "https://images.unsplash.com/photo-1540518614846-7eded433c457?w=600&q=80"
    ],
    description: "Nestled in the heart of Tbilisi's Vake district, Rooms Hotel is a design icon housed in a meticulously restored Soviet-era building. The hotel blends Georgian heritage with contemporary art and mid-century modern design, offering an unparalleled cultural immersion.",
    amenities: ["Free WiFi", "Rooftop Pool", "Restaurant", "Spa", "Bar", "Gym", "Concierge", "Valet Parking", "Wine Cellar", "Art Gallery"],
    price_from: 180,
    rooms: [
      { id: "r1-1", name: "Cozy Room", size: "22m²", size_cat: "Small", price: 180, image: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=400&q=80", features: ["King Bed", "City View", "Free WiFi", "Minibar"] },
      { id: "r1-2", name: "Design Room", size: "32m²", size_cat: "Medium", price: 250, image: "https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=400&q=80", features: ["King Bed", "Garden View", "Free WiFi", "Bathtub", "Minibar"] },
      { id: "r1-3", name: "Loft Suite", size: "55m²", size_cat: "Large", price: 380, image: "https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=400&q=80", features: ["King Bed", "City View", "Living Area", "Soaking Tub", "Minibar", "Espresso"] },
      { id: "r1-4", name: "Penthouse Suite", size: "90m²", size_cat: "Penthouse", price: 620, image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=400&q=80", features: ["King Bed", "Panoramic View", "Private Terrace", "Jacuzzi", "Butler", "Full Kitchen"] }
    ]
  },
  {
    id: 2,
    name: "Sheraton Grand Tbilisi Metechi Palace",
    city: "Tbilisi",
    address: "20 Telavi Street, Tbilisi 0103",
    stars: 5,
    rating: 8.8,
    reviews: 2341,
    category: "Luxury",
    featured: true,
    weekHotel: false,
    image: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=1200&q=80",
      "https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=600&q=80",
      "https://images.unsplash.com/photo-1590490360182-c33d57733427?w=600&q=80",
      "https://images.unsplash.com/photo-1594563703937-fdc640497dcd?w=600&q=80"
    ],
    description: "Perched dramatically on the cliffs above the Mtkvari River, Sheraton Grand Tbilisi Metechi Palace delivers breathtaking views of old Tbilisi, the Narikala Fortress, and Metekhi Church. A true landmark of Georgian hospitality since 1991.",
    amenities: ["Free WiFi", "Outdoor Pool", "3 Restaurants", "Full Spa", "Casino", "Business Center", "Gym", "River View Terrace", "Airport Shuttle"],
    price_from: 220,
    rooms: [
      { id: "r2-1", name: "Classic Room", size: "28m²", size_cat: "Small", price: 220, image: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=400&q=80", features: ["King/Twin Bed", "River View", "Free WiFi", "Minibar"] },
      { id: "r2-2", name: "Deluxe River View", size: "36m²", size_cat: "Medium", price: 310, image: "https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=400&q=80", features: ["King Bed", "Panoramic River View", "Lounge Access", "Minibar"] },
      { id: "r2-3", name: "Executive Suite", size: "65m²", size_cat: "Large", price: 490, image: "https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=400&q=80", features: ["King Bed", "Separate Living Room", "Panoramic View", "Club Access", "Nespresso"] },
      { id: "r2-4", name: "Royal Suite", size: "110m²", size_cat: "Penthouse", price: 850, image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=400&q=80", features: ["King Bed", "Dining Area", "Full City View", "Private Butler", "Jacuzzi", "Limousine"] }
    ]
  },
  {
    id: 3,
    name: "Stamba Hotel",
    city: "Tbilisi",
    address: "14 Merab Kostava Street, Tbilisi",
    stars: 5,
    rating: 9.4,
    reviews: 1203,
    category: "Design",
    featured: true,
    weekHotel: false,
    image: "https://images.unsplash.com/photo-1568084680786-a84f91d1153c?w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1568084680786-a84f91d1153c?w=1200&q=80",
      "https://images.unsplash.com/photo-1560200353-ce0a76b1d438?w=600&q=80",
      "https://images.unsplash.com/photo-1559599238-308793637427?w=600&q=80",
      "https://images.unsplash.com/photo-1587985064135-0366536eab42?w=600&q=80"
    ],
    description: "A former Soviet publishing house transformed into one of the Caucasus' most exciting hotels. Stamba retains its original printing presses as art installations, creating a unique industrial-chic atmosphere with stunning greenhouse atriums and a rooftop bar that defines Tbilisi's nightlife.",
    amenities: ["Free WiFi", "Rooftop Bar", "Greenhouse Restaurant", "Spa & Wellness", "Yoga Studio", "Vinyl Library", "Bike Rental", "Wine Tasting"],
    price_from: 210,
    rooms: [
      { id: "r3-1", name: "Studio Room", size: "24m²", size_cat: "Small", price: 210, image: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=400&q=80", features: ["Queen Bed", "Industrial Design", "Free WiFi", "Minibar"] },
      { id: "r3-2", name: "Loft Room", size: "40m²", size_cat: "Medium", price: 295, image: "https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=400&q=80", features: ["King Bed", "Mezzanine Level", "Exposed Brick", "Soaking Tub", "Minibar"] },
      { id: "r3-3", name: "Greenhouse Suite", size: "60m²", size_cat: "Large", price: 420, image: "https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=400&q=80", features: ["King Bed", "Greenhouse Access", "Living Room", "Spa Tub", "Wine Selection"] },
      { id: "r3-4", name: "Atrium Penthouse", size: "100m²", size_cat: "Penthouse", price: 720, image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=400&q=80", features: ["King Bed", "Atrium View", "Private Terrace", "Hot Tub", "Personal Concierge", "All Inclusive Bar"] }
    ]
  },
  {
    id: 4,
    name: "Kazbegi Grand Hotel Rooms",
    city: "Kazbegi",
    address: "1 Kazbegi Street, Stepantsminda, Kazbegi",
    stars: 4,
    rating: 9.1,
    reviews: 876,
    category: "Mountain",
    featured: false,
    weekHotel: false,
    image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&q=80",
      "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=600&q=80",
      "https://images.unsplash.com/photo-1519681393784-d120267933ba?w=600&q=80",
      "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=600&q=80"
    ],
    description: "Wake up to views of the legendary Mt. Kazbek and the Gergeti Trinity Church. This extraordinary mountain retreat offers an immersive experience in the Greater Caucasus, with world-class trekking, horse riding, and traditional Georgian mountain cuisine.",
    amenities: ["Free WiFi", "Mountain Restaurant", "Fireplace Lounge", "Guided Treks", "Horse Riding", "Ski Storage", "Jeep Tours", "Sauna"],
    price_from: 160,
    rooms: [
      { id: "r4-1", name: "Mountain View Room", size: "20m²", size_cat: "Small", price: 160, image: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=400&q=80", features: ["Double Bed", "Mountain View", "Free WiFi", "Fireplace"] },
      { id: "r4-2", name: "Deluxe Kazbek Suite", size: "35m²", size_cat: "Medium", price: 230, image: "https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=400&q=80", features: ["King Bed", "Panoramic Mountain View", "Balcony", "Sauna Access"] },
      { id: "r4-3", name: "Family Mountain Lodge", size: "50m²", size_cat: "Large", price: 320, image: "https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=400&q=80", features: ["2 Bedrooms", "Living Room", "Mountain View", "Private Sauna", "Kitchenette"] },
      { id: "r4-4", name: "Summit Chalet Suite", size: "75m²", size_cat: "Penthouse", price: 480, image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=400&q=80", features: ["King Bed + Sofa Bed", "360° Mountain View", "Private Hot Tub", "Fireplace", "Private Chef"] }
    ]
  },
  {
    id: 5,
    name: "Paragraph Resort & Spa Anaklia",
    city: "Anaklia",
    address: "Anaklia, Zugdidi District",
    stars: 5,
    rating: 8.9,
    reviews: 654,
    category: "Beach",
    featured: false,
    weekHotel: false,
    image: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=1200&q=80",
      "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=600&q=80",
      "https://images.unsplash.com/photo-1615880484746-a134be9a6ecf?w=600&q=80",
      "https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=600&q=80"
    ],
    description: "Where the Caucasus meets the Black Sea. Paragraph Resort & Spa Anaklia offers a breathtaking beachfront experience with a 600-meter private beach, overwater bungalows, and one of Georgia's finest spa centers. A perfect fusion of adventure and luxury.",
    amenities: ["Private Beach", "Infinity Pool", "Full Spa", "Watersports", "4 Restaurants", "Kids Club", "Tennis Courts", "Yoga on Beach"],
    price_from: 190,
    rooms: [
      { id: "r5-1", name: "Garden Room", size: "26m²", size_cat: "Small", price: 190, image: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=400&q=80", features: ["King Bed", "Garden View", "Free WiFi", "Pool Access"] },
      { id: "r5-2", name: "Sea View Deluxe", size: "38m²", size_cat: "Medium", price: 280, image: "https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=400&q=80", features: ["King Bed", "Sea View Balcony", "Beach Access", "Spa Credits"] },
      { id: "r5-3", name: "Beach Villa", size: "70m²", size_cat: "Large", price: 450, image: "https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=400&q=80", features: ["King Bed", "Private Garden", "Direct Beach Access", "Plunge Pool", "Breakfast Included"] },
      { id: "r5-4", name: "Overwater Bungalow", size: "85m²", size_cat: "Penthouse", price: 690, image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=400&q=80", features: ["King Bed", "Over-sea Deck", "Glass Floor", "Private Plunge Pool", "Butler", "All Meals"] }
    ]
  },
  {
    id: 6,
    name: "Lopota Lake Resort",
    city: "Kakheti",
    address: "Lopota Lake, Kakheti Region",
    stars: 5,
    rating: 9.0,
    reviews: 789,
    category: "Wine Country",
    featured: false,
    weekHotel: false,
    image: "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=1200&q=80",
      "https://images.unsplash.com/photo-1575517111839-3a3843ee7f5d?w=600&q=80",
      "https://images.unsplash.com/photo-1584132967334-10e028bd69f7?w=600&q=80",
      "https://images.unsplash.com/photo-1559599238-308793637427?w=600&q=80"
    ],
    description: "Set in Georgia's legendary wine country surrounded by ancient vineyards, Lopota Lake Resort is a sanctuary of refined Georgian hospitality. Experience Kakhetian wine culture at its finest — private wine tastings, vineyard tours, and cellar dinners beneath the Alazani Valley stars.",
    amenities: ["Lake View Pool", "Wine Cave", "Vineyard Tours", "Winery", "Restaurant", "Spa", "Horseback Riding", "Helicopter Pad"],
    price_from: 175,
    rooms: [
      { id: "r6-1", name: "Vineyard Room", size: "25m²", size_cat: "Small", price: 175, image: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=400&q=80", features: ["Queen Bed", "Vineyard View", "Free WiFi", "Wine Welcome"] },
      { id: "r6-2", name: "Lake View Suite", size: "42m²", size_cat: "Medium", price: 260, image: "https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=400&q=80", features: ["King Bed", "Lake View Balcony", "Sitting Area", "Wine Tasting Included"] },
      { id: "r6-3", name: "Chateau Cottage", size: "65m²", size_cat: "Large", price: 390, image: "https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=400&q=80", features: ["King Bed", "Private Garden", "Outdoor Terrace", "Wine Cellar Access", "Breakfast"] },
      { id: "r6-4", name: "Presidential Wine Villa", size: "120m²", size_cat: "Penthouse", price: 750, image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=400&q=80", features: ["2 Bedrooms", "Private Pool", "Lake View", "Personal Sommelier", "Private Cellar", "Full Board"] }
    ]
  },
  {
    id: 7,
    name: "Radisson Blu Batumi",
    city: "Batumi",
    address: "90 Rustaveli Avenue, Batumi",
    stars: 5,
    rating: 8.7,
    reviews: 2108,
    category: "City",
    featured: false,
    weekHotel: false,
    image: "https://images.unsplash.com/photo-1499678329028-101435549a4e?w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1499678329028-101435549a4e?w=1200&q=80",
      "https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?w=600&q=80",
      "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=600&q=80",
      "https://images.unsplash.com/photo-1586611292717-f828b167408c?w=600&q=80"
    ],
    description: "A towering beacon on Batumi's famed boulevard, Radisson Blu offers the pinnacle of Black Sea resort living. With direct beach access, rooftop infinity pool overlooking the sea, and Batumi's most celebrated restaurant, it defines the new Georgia of the 21st century.",
    amenities: ["Private Beach", "Rooftop Infinity Pool", "Beach Bar", "Casino", "Spa", "Gym", "Kids Pool", "5 Restaurants"],
    price_from: 150,
    rooms: [
      { id: "r7-1", name: "Standard Sea View", size: "22m²", size_cat: "Small", price: 150, image: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=400&q=80", features: ["King Bed", "Sea View", "Free WiFi", "Beach Access"] },
      { id: "r7-2", name: "Superior Sea Suite", size: "34m²", size_cat: "Medium", price: 225, image: "https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=400&q=80", features: ["King Bed", "Panoramic Sea View", "Balcony", "Lounge Access"] },
      { id: "r7-3", name: "Boulevard Suite", size: "58m²", size_cat: "Large", price: 360, image: "https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=400&q=80", features: ["King Bed", "Living Room", "Sea View Terrace", "Butler Service", "Spa Access"] },
      { id: "r7-4", name: "Sky Penthouse", size: "95m²", size_cat: "Penthouse", price: 600, image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=400&q=80", features: ["King + Twin Rooms", "360° Sea View", "Private Rooftop", "Jacuzzi", "Chef on Call"] }
    ]
  },
  {
    id: 8,
    name: "Sioni Palace Hotel",
    city: "Tbilisi",
    address: "6 Sioni Street, Old Town, Tbilisi",
    stars: 4,
    rating: 9.3,
    reviews: 445,
    category: "Heritage",
    featured: false,
    weekHotel: false,
    image: "https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=1200&q=80",
      "https://images.unsplash.com/photo-1562790879-94e5eda59741?w=600&q=80",
      "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80",
      "https://images.unsplash.com/photo-1590490360182-c33d57733427?w=600&q=80"
    ],
    description: "Hidden in the labyrinthine streets of Old Tbilisi just meters from the ancient Sioni Cathedral, this meticulously restored 19th-century merchant's mansion offers an intimate window into Georgian heritage. Each room tells a story through handcrafted details and antique furnishings.",
    amenities: ["Free WiFi", "Traditional Restaurant", "Wine Bar", "Rooftop Terrace", "Hammam", "Cooking Classes", "Cultural Tours"],
    price_from: 140,
    rooms: [
      { id: "r8-1", name: "Heritage Room", size: "18m²", size_cat: "Small", price: 140, image: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=400&q=80", features: ["Double Bed", "Courtyard View", "Free WiFi", "Antique Decor"] },
      { id: "r8-2", name: "Merchant's Suite", size: "30m²", size_cat: "Medium", price: 200, image: "https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=400&q=80", features: ["King Bed", "Old Town View", "Sitting Area", "Hammam Access"] },
      { id: "r8-3", name: "Cathedral View Suite", size: "48m²", size_cat: "Large", price: 290, image: "https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=400&q=80", features: ["King Bed", "Sioni Cathedral View", "Private Balcony", "Wine Cellar Access"] },
      { id: "r8-4", name: "Tsarist Manor Suite", size: "70m²", size_cat: "Penthouse", price: 450, image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=400&q=80", features: ["King Bed", "Old City Panorama", "Period Furnishings", "Private Hammam", "Chef's Breakfast"] }
    ]
  },
  {
    id: 9,
    name: "Calido Hotel Kutaisi",
    city: "Kutaisi",
    address: "Rustaveli Street 1, Kutaisi",
    stars: 4,
    rating: 8.5,
    reviews: 321,
    category: "City",
    featured: false,
    weekHotel: false,
    image: "https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?w=1200&q=80",
      "https://images.unsplash.com/photo-1586611292717-f828b167408c?w=600&q=80",
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=600&q=80",
      "https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=600&q=80"
    ],
    description: "The gateway to western Georgia's wonders — the Prometheus Cave, the Sataplia Reserve, and ancient Colchis. Calido Hotel combines modern comfort with warm Imeretian hospitality, making it the perfect base for exploring Georgia's second city and its legendary surroundings.",
    amenities: ["Free WiFi", "Restaurant", "Bar", "Meeting Rooms", "Terrace", "Room Service", "Laundry", "Cave Tours Arranged"],
    price_from: 90,
    rooms: [
      { id: "r9-1", name: "Standard Room", size: "20m²", size_cat: "Small", price: 90, image: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=400&q=80", features: ["Double Bed", "City View", "Free WiFi", "Air Conditioning"] },
      { id: "r9-2", name: "Superior Room", size: "28m²", size_cat: "Medium", price: 130, image: "https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=400&q=80", features: ["King Bed", "River View", "Balcony", "Minibar"] },
      { id: "r9-3", name: "Junior Suite", size: "42m²", size_cat: "Large", price: 180, image: "https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=400&q=80", features: ["King Bed", "Sitting Area", "Panoramic View", "Bathtub"] },
      { id: "r9-4", name: "Executive Suite", size: "60m²", size_cat: "Penthouse", price: 280, image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=400&q=80", features: ["King Bed", "Living Room", "City Panorama", "Jacuzzi", "Breakfast"] }
    ]
  }
];

// Favorite / featured hotels (first 4 visible on home)
const FAVORITES = HOTELS.filter(h => h.featured || h.id <= 4);
const WEEK_HOTEL = HOTELS.find(h => h.weekHotel) || HOTELS[0];
