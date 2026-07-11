// Mock Database for SMART FISHERMAN Web Application
const MockDatabase = {
  user: {
    name: "Bahlil",
    location: "Aceh, Indonesia",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80",
    boat: {
      name: "Samudra-X1",
      type: "Modern Longliner",
      length: "14 meters",
      engine: "Yamaha Marine 200HP",
      status: "Operational"
    }
  },

  weather: {
    current: {
      temp: 24,
      condition: "Clean/Sunny",
      icon: "cloud-sun-fill",
      humidity: 85,
      waves: 2.0,
      windSpeed: 1.85,
      windDirection: "North-East",
      pressure: "1011 hPa",
      visibility: "9 km",
      uvIndex: "3 (Low)",
      waterTemp: "28.5 °C"
    },
    forecast: [
      { day: "Sun", temp: 24, condition: "Sunny", icon: "sun-fill", waves: 2.0, wind: 1.85 },
      { day: "Mon", temp: 25, condition: "Partly Cloudy", icon: "cloud-sun-fill", waves: 1.8, wind: 2.1 },
      { day: "Tue", temp: 23, condition: "Cloudy", icon: "cloud-fill", waves: 2.2, wind: 3.4 },
      { day: "Wed", temp: 22, condition: "Light Rain", icon: "cloud-rain-fill", waves: 2.5, wind: 4.5 },
      { day: "Thu", temp: 24, condition: "Sunny", icon: "sun-fill", waves: 1.9, wind: 2.3 },
      { day: "Fri", temp: 25, condition: "Sunny", icon: "sun-fill", waves: 1.7, wind: 1.5 },
      { day: "Sat", temp: 26, condition: "Clear", icon: "sun-fill", waves: 1.5, wind: 1.2 }
    ],
    hourly: [
      { time: "06:00", temp: 22, waves: 1.5, wind: 1.2 },
      { time: "09:00", temp: 24, waves: 1.7, wind: 1.5 },
      { time: "12:00", temp: 26, waves: 2.0, wind: 1.85 },
      { time: "15:00", temp: 25, waves: 2.2, wind: 2.0 },
      { time: "18:00", temp: 24, waves: 1.9, wind: 1.7 },
      { time: "21:00", temp: 23, waves: 1.8, wind: 1.4 }
    ]
  },

  hotspots: [
    { id: 1, name: "Sabu Island Trench", lat: 5.58, lng: 95.12, type: "Tuna (Yellowfin)", probability: 92, temp: "28.1°C", depth: "120m" },
    { id: 2, name: "Meulaboh Outer Reef", lat: 4.10, lng: 95.95, type: "Mackerel", probability: 84, temp: "27.8°C", depth: "45m" },
    { id: 3, name: "Aceh Besar Shallows", lat: 5.65, lng: 95.45, type: "Tiger Shrimp", probability: 78, temp: "29.0°C", depth: "15m" },
    { id: 4, name: "Weh Island Deep Blue", lat: 5.92, lng: 95.30, type: "Snapper (Red)", probability: 88, temp: "26.5°C", depth: "80m" }
  ],

  marketplace: {
    catches: [
      { id: 1, name: "Premium Yellowfin Tuna", price: 85000, unit: "kg", image: "https://images.unsplash.com/photo-1534482421-64566f976cfa?w=300&auto=format&fit=crop&q=60", stock: 120, rating: 4.9 },
      { id: 2, name: "Red Snapper (Kakap Merah)", price: 65000, unit: "kg", image: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=300&auto=format&fit=crop&q=60", stock: 85, rating: 4.7 },
      { id: 3, name: "Fresh Tiger Prawns", price: 110000, unit: "kg", image: "https://images.unsplash.com/photo-1559737113-b67439a4c276?w=300&auto=format&fit=crop&q=60", stock: 50, rating: 4.8 },
      { id: 4, name: "Local Squid (Cumi-Cumi)", price: 55000, unit: "kg", image: "https://images.unsplash.com/photo-1534080391025-a7f0e8387b2b?w=300&auto=format&fit=crop&q=60", stock: 200, rating: 4.6 }
    ],
    provisions: [
      { id: 101, name: "Nylon Fishing Net (0.25mm)", price: 320000, unit: "pcs", image: "https://images.unsplash.com/photo-1511993226957-cd166aba52d8?w=300&auto=format&fit=crop&q=60", stock: 15, rating: 4.5 },
      { id: 102, name: "Marine GPS Tracker Nav-50", price: 1750000, unit: "pcs", image: "https://images.unsplash.com/photo-1543269865-cbf427effbad?w=300&auto=format&fit=crop&q=60", stock: 4, rating: 4.9 },
      { id: 103, name: "Industrial Fuel Oil (Biosolar)", price: 9500, unit: "liter", image: "https://images.unsplash.com/photo-1582298538104-fc2d0912fc93?w=300&auto=format&fit=crop&q=60", stock: 1000, rating: 4.8 },
      { id: 104, name: "Carbon Fiber Hook Set (x50)", price: 75000, unit: "box", image: "https://images.unsplash.com/photo-1605273373562-b91c13bc3a67?w=300&auto=format&fit=crop&q=60", stock: 35, rating: 4.4 }
    ]
  },

  investments: {
    summary: {
      totalInvested: 45000000,
      totalReturns: 5850000,
      activeProjects: 3
    },
    projects: [
      { id: 1, name: "KM Bintang Samudra", type: "Boat Crowdfunding", target: 150000000, raised: 112500000, yield: "12-15% p.a.", duration: "12 Mos", risk: "Medium", status: "Funding", image: "https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=300&auto=format&fit=crop&q=60" },
      { id: 2, name: "Aceh Tuna Export to Japan", type: "Trade Finance", target: 300000000, raised: 270000000, yield: "18% p.a.", duration: "6 Mos", risk: "High", status: "Funding", image: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=300&auto=format&fit=crop&q=60" },
      { id: 3, name: "Eco-Lobsterculture Weh Island", type: "Aquaculture Project", target: 80000000, raised: 32000000, yield: "14% p.a.", duration: "18 Mos", risk: "Low", status: "Funding", image: "https://images.unsplash.com/photo-1534482421-64566f976cfa?w=300&auto=format&fit=crop&q=60" }
    ],
    myPortfolio: [
      { name: "KM Bintang Samudra", amount: 15000000, yieldEarned: 1125000, status: "Active" },
      { name: "Aceh Tuna Export to Japan", amount: 20000000, yieldEarned: 3600000, status: "Active" },
      { name: "Meulaboh Shrimpfarm 2B", amount: 10000000, yieldEarned: 1125000, status: "Completed" }
    ]
  },

  finance: {
    balance: 14250000,
    incomeThisMonth: 18500000,
    expensesThisMonth: 9250000,
    transactions: [
      { id: 1, date: "2026-06-25", type: "income", category: "Catch Sale", amount: 8400000, desc: "Sold 100kg Yellowfin Tuna" },
      { id: 2, date: "2026-06-24", type: "expense", category: "Fuel", amount: 2850000, desc: "Purchased 300L Biosolar fuel" },
      { id: 3, date: "2026-06-22", type: "income", category: "Catch Sale", amount: 4100000, desc: "Sold Mackerel batch" },
      { id: 4, date: "2026-06-20", type: "expense", category: "Provisions", amount: 650000, desc: "Ice blocks and grocery provisions" },
      { id: 5, date: "2026-06-18", type: "expense", category: "Equipment", amount: 1200000, desc: "Repaired fishing lines and nets" },
      { id: 6, date: "2026-06-15", type: "income", category: "Investment Yield", amount: 1125000, desc: "KM Bintang Samudra Monthly Return" }
    ]
  },

  boatTelemetry: {
    fuelLevel: 78, // %
    fuelConsumption: 12.4, // L/h
    speed: 11.8, // Knots
    rpm: 1850,
    engineTemp: 72, // °C
    batteryVoltage: 12.6, // V
    bilgePump: "OFF (Normal)",
    heading: "245° WSW",
    lat: 5.60,
    lng: 95.20
  },

  news: [
    {
      id: 1,
      title: "Experts Say Indonesia's Economy Will Collapse",
      subtitle: "MENKEU PURBAYA BUNGKAM PAKAR YANG PREDIKSI EKONOMI RI BAKAL HANCUR!",
      description: "Rumors about the Indonesian economy being doomed have been circulating widely, sparking speculation. Some experts are even predicting that national economic conditions will experience a heavy downturn within the next two quarters.",
      source: "iNews HD",
      category: "Economy",
      time: "August 17, 2026 | 13:26",
      image: "https://images.unsplash.com/photo-1590283603385-17ffb3a7f29f?w=600&auto=format&fit=crop&q=80"
    },
    {
      id: 2,
      title: "Berau Region Sets Standards for Sustainable Fishermen",
      subtitle: "Kawasan Berau Terapkan Aturan Zona Penangkapan Lestari bagi Nelayan Lokal",
      description: "The local government of Berau has implemented a strict zoning regulation to ensure sustainable fishing practices. Local fishermen are trained in using sustainable gears and respect conservation areas.",
      source: "Berau News",
      category: "Share",
      time: "August 17, 2026 | 10:15",
      image: "https://images.unsplash.com/photo-1511993226957-cd166aba52d8?w=600&auto=format&fit=crop&q=80"
    },
    {
      id: 3,
      title: "Wave Warning: Coastal Aceh Waves Peak at 3.0 Meters",
      subtitle: "BMKG Merilis Peringatan Gelombang Tinggi Sepanjang Selat Malaka",
      description: "High pressure winds from the southern hemisphere are pushing ocean currents, leading to wave heights of up to 3.0 meters along the Malacca Strait and Aceh's western coastline. Fishermen are advised to sail with extreme caution.",
      source: "BMKG Maritime",
      category: "Weather",
      time: "August 17, 2026 | 08:30",
      image: "https://images.unsplash.com/photo-1505118380757-91f5f5632de0?w=600&auto=format&fit=crop&q=80"
    }
  ],

  community: [
    {
      id: 1,
      user: "Captain Syarif",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&auto=format&fit=crop&q=80",
      title: "Tips Memilih GPS Tracker di Luar Jangkauan Seluler",
      content: "Bagi kawan-kawan yang sering melaut di atas 12 mil, jangan mengandalkan GPS HP biasa. Sangat disarankan pakai model hybrid VHF/Satelit agar posisi koordinat SOS tetap terupdate walaupun kuota internet hilang...",
      likes: 42,
      comments: 18,
      time: "2 hours ago"
    },
    {
      id: 2,
      user: "Nelayan Muda Roni",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=80",
      title: "Hasil Panen Tuna Melimpah di Spot Aceh Besar",
      content: "Baru pulang melaut dari koordinat 5.65 LU, 95.45 BT. Suhu air pas hangat di 29°C. Umpan cumi tiruan sangat disukai ikan tuna sirip kuning hari ini. Tetap waspada ombak agak bergoyang sore ini kawan!",
      likes: 56,
      comments: 24,
      time: "5 hours ago"
    }
  ]
};

// Helper functions to manage state offline (uses localStorage)
const SM_LocalStorage = {
  get(key, defaultValue) {
    const data = localStorage.getItem(`smart_fisherman_${key}`);
    return data ? JSON.parse(data) : defaultValue;
  },
  set(key, value) {
    localStorage.setItem(`smart_fisherman_${key}`, JSON.stringify(value));
  },
  init() {
    if (!localStorage.getItem("smart_fisherman_initialized")) {
      this.set("user", MockDatabase.user);
      this.set("weather", MockDatabase.weather);
      this.set("hotspots", MockDatabase.hotspots);
      this.set("marketplace", MockDatabase.marketplace);
      this.set("investments", MockDatabase.investments);
      this.set("finance", MockDatabase.finance);
      this.set("boatTelemetry", MockDatabase.boatTelemetry);
      this.set("news", MockDatabase.news);
      this.set("community", MockDatabase.community);
      this.set("cart", []);
      localStorage.setItem("smart_fisherman_initialized", "true");
    }
  }
};

// Initialize localStorage
SM_LocalStorage.init();
