export interface MonthlyWeather {
  month: string;
  isBest: boolean;
  note: string;
}

export interface Mountain {
  id: string;
  name: string;
  elevation: number;
  location: string;
  region: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  duration: string;
  bestTime: string;
  bestMonths: MonthlyWeather[];
  description: string;
  image: string;
  gallery?: string[];
  coordinates: {
    lat: number;
    lng: number;
  };
  permits: {
    where: string;
    contact: string;
    documents: string[];
    fees: string;
  };
  howToGetThere: {
    fromDavao: string;
    fromCDO: string;
  };
  thingsToBring: string[];
  safetyReminders: string[];
  forecastUrl?: string;
}

const defaultWeather = [
  { month: 'Jan', isBest: false, note: 'Cool and breezy, occasional light rain.' },
  { month: 'Feb', isBest: true, note: 'Excellent visibility, cool temperatures.' },
  { month: 'Mar', isBest: true, note: 'Peak dry season, ideal for climbing.' },
  { month: 'Apr', isBest: true, note: 'Warm and dry, clear summit views.' },
  { month: 'May', isBest: true, note: 'Last month of dry season, very warm.' },
  { month: 'Jun', isBest: false, note: 'Start of monsoon, expect afternoon rain.' },
  { month: 'Jul', isBest: false, note: 'Frequent rains, trails can be slippery.' },
  { month: 'Aug', isBest: false, note: 'Wet season, high humidity.' },
  { month: 'Sep', isBest: false, note: 'Peak typhoon season, check alerts.' },
  { month: 'Oct', isBest: false, note: 'Cooler but still rainy.' },
  { month: 'Nov', isBest: false, note: 'Transition month, unpredictable weather.' },
  { month: 'Dec', isBest: false, note: 'Festive but often wet and cold.' },
];

export const mountains: Mountain[] = [
  {
    id: 'mount-apo',
    name: 'Mount Apo',
    elevation: 2954,
    location: 'Davao City, Davao del Sur & Kidapawan, North Cotabato',
    region: 'Region XI & Region XII',
    difficulty: 'Advanced',
    duration: '2-3 Days',
    bestTime: 'March to May (Dry Season)',
    bestMonths: defaultWeather.map(m => 
      ['Mar', 'Apr', 'May'].includes(m.month) ? { ...m, isBest: true } : { ...m, isBest: false }
    ),
    description: 'Mount Apo is a large solfataric, potentially active stratovolcano in the island of Mindanao, Philippines. With an elevation of 2,954 meters above sea level, it is the highest mountain in the Philippine Archipelago and is located between Davao City and Davao del Sur province in Region XI and Cotabato province in Region XII.',
    image: '/1280px-Mount_Apo.jpeg',
    gallery: ['/1280px-Mount_Apo.jpeg', '/1280px-Mount_Apo-1.jpeg', '/The_Ring_of_Mt._Apo.jpg'],
    coordinates: { lat: 7.0053, lng: 125.2711 },
    permits: {
      where: 'DENR-PAMB Office in Digos City or Kidapawan City',
      contact: '+63 912 345 6789',
      documents: ['Valid ID', 'Medical Certificate', 'Signed Waiver', 'Climb Entry Form'],
      fees: 'PHP 2,000 - 3,500 (Inclusive of guide and porter fees vary)'
    },
    howToGetThere: {
      fromDavao: 'Take a bus from Ecoland Terminal to Digos City or Kidapawan. From there, hire a tricycle or habal-habal to the jump-off point (Kapatagan or Baras).',
      fromCDO: 'Take a bus to Davao City (approx. 7-8 hours). From Davao, follow the directions above.'
    },
    thingsToBring: ['Cold weather gear', 'Sturdy hiking boots', 'Rain protection', 'Headlamp', 'Personal First Aid Kit', 'Hydration system (3L min)'],
    safetyReminders: ['Respect the sacredness of the mountain', 'Follow your guide at all times', 'Be prepared for sudden weather changes', 'Monitor for altitude sickness'],
    forecastUrl: 'https://www.mountain-forecast.com/peaks/Mount-Apo/forecasts/2954'
  },
  {
    id: 'mount-dulang-dulang',
    name: 'Mount Dulang-Dulang',
    elevation: 2938,
    location: 'Lantapan, Bukidnon',
    region: 'Region X',
    difficulty: 'Advanced',
    duration: '3-4 Days (often combined with Kitanglad)',
    bestTime: 'February to April',
    bestMonths: defaultWeather.map(m => 
      ['Feb', 'Mar', 'Apr'].includes(m.month) ? { ...m, isBest: true } : { ...m, isBest: false }
    ),
    description: 'Mount Dulang-dulang, nicknamed D2, is the highest peak of the Kitanglad Mountain Range and the second highest mountain in the Philippines. It is considered a sacred place by the Talaandig tribe of Lantapan.',
    image: '/Dulang-dulang_peak.JPG',
    gallery: ['/Dulang-dulang_peak.JPG'],
    coordinates: { lat: 8.1139, lng: 124.9214 },
    permits: {
      where: 'Lantapan Municipal Tourism Office',
      contact: '+63 926 123 4567',
      documents: ['Ritual Fee (for the tribe)', 'Valid ID', 'Medical Certificate'],
      fees: 'PHP 1,500 - 2,500'
    },
    howToGetThere: {
      fromDavao: 'Take a bus to Malaybalay City. From Malaybalay, take a jeepney to Lantapan.',
      fromCDO: 'Take a bus to Malaybalay City or a van directly to Lantapan. Hire a habal-habal to the jump-off point.'
    },
    thingsToBring: ['Heavy winter clothes', 'Waterproof bags', 'Camping gear', 'Talaandig ritual offerings (usually white chicken)'],
    safetyReminders: ['Observe tribal customs and rituals', 'The mossy forest is extremely slippery', 'Stay on marked trails to protect the ecosystem'],
    forecastUrl: 'https://www.mountain-forecast.com/peaks/Mount-Dulang-dulang/forecasts/2938'
  },
  {
    id: 'mount-kitanglad',
    name: 'Mount Kitanglad',
    elevation: 2899,
    location: 'Impasug-ong, Bukidnon',
    region: 'Region X',
    difficulty: 'Advanced',
    duration: '2 Days',
    bestTime: 'March to May',
    bestMonths: defaultWeather.map(m => 
      ['Mar', 'Apr', 'May'].includes(m.month) ? { ...m, isBest: true } : { ...m, isBest: false }
    ),
    description: 'Mount Kitanglad is an inactive volcano located in the Kitanglad Mountain Range in Bukidnon province. It is the fourth highest mountain in the Philippines and features a prominent communication tower at its summit.',
    image: '/Mount_Kitanglad_and_the_Kitanglad_Mountain_Range.jpg',
    gallery: ['/Mount_Kitanglad_and_the_Kitanglad_Mountain_Range.jpg'],
    coordinates: { lat: 8.1311, lng: 124.9158 },
    permits: {
      where: 'PAMB Office, Malaybalay City',
      contact: '+63 917 987 6543',
      documents: ['Climb Permit', 'Waiver', 'Health Clearance'],
      fees: 'PHP 1,000 - 2,000'
    },
    howToGetThere: {
      fromDavao: 'Take a bus to Malaybalay. From there, take a jeepney to Impasug-ong.',
      fromCDO: 'Take a bus to Malaybalay. Alight at Impasug-ong junction and take a habal-habal to the park entrance.'
    },
    thingsToBring: ['Warm layers', 'Gloves and bonnet', 'Power bank', 'Binoculars for bird watching'],
    safetyReminders: ['The trail can be very steep', 'Be mindful of the communication equipment at the top', 'Pack all trash out'],
    forecastUrl: 'https://www.mountain-forecast.com/peaks/Mount-Kitanglad/forecasts/2899'
  },
  {
    id: 'mount-matutum',
    name: 'Mount Matutum',
    elevation: 2286,
    location: 'Tupi, South Cotabato',
    region: 'Region XII',
    difficulty: 'Intermediate',
    duration: '1-2 Days',
    bestTime: 'January to June',
    bestMonths: defaultWeather.map(m => 
      ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'].includes(m.month) ? { ...m, isBest: true } : { ...m, isBest: false }
    ),
    description: 'Mount Matutum is an active volcano located in South Cotabato. It is a landmark of the province and is home to the Philippine Tarsier and various endemic bird species.',
    image: '/Matutum.jpg',
    gallery: ['/Matutum.jpg'],
    coordinates: { lat: 6.3600, lng: 125.0700 },
    permits: {
      where: 'Tupi Municipal Tourism Office',
      contact: '+63 933 456 7890',
      documents: ['Valid ID', 'Registration Form'],
      fees: 'PHP 500 - 1,000'
    },
    howToGetThere: {
      fromDavao: 'Take a bus to General Santos City. From GenSan, take a bus or van to Tupi.',
      fromCDO: 'Take a bus to GenSan via Wao or Kabacan. Alight at Tupi.'
    },
    thingsToBring: ['Light jacket', 'Insect repellent', 'Trail snacks', 'Camera'],
    safetyReminders: ['The trail is known for its "90-degree" segments', 'Watch out for leeches (limatik) during wet conditions', 'Respect the local Blaan community'],
    forecastUrl: 'https://www.mountain-forecast.com/peaks/Mount-Matutum/forecasts/2286'
  },
  {
    id: 'mount-hibok-hibok',
    name: 'Mount Hibok-Hibok',
    elevation: 1332,
    location: 'Mambajao, Camiguin',
    region: 'Region X',
    difficulty: 'Intermediate',
    duration: '1 Day',
    bestTime: 'April to October',
    bestMonths: defaultWeather.map(m => 
      ['Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct'].includes(m.month) ? { ...m, isBest: true } : { ...m, isBest: false }
    ),
    description: 'Mount Hibok-Hibok is a popular hiking destination in the island province of Camiguin. It offers a stunning view of the white island and the nearby provinces of Bohol and Cebu from its summit.',
    image: '/Mount_Hibok_Hibok.jpg',
    gallery: ['/Mount_Hibok_Hibok.jpg'],
    coordinates: { lat: 9.2031, lng: 124.6725 },
    permits: {
      where: 'DENR Office in Mambajao',
      contact: '+63 908 111 2222',
      documents: ['Entry Permit', 'Guide Assignment'],
      fees: 'PHP 300 - 700'
    },
    howToGetThere: {
      fromDavao: 'Take a bus to CDO, then a ferry to Camiguin.',
      fromCDO: 'Take a bus to Balingoan Port, then a ferry to Benoni Port, Camiguin. Take a multicab to Mambajao.'
    },
    thingsToBring: ['Sun protection', 'Swimwear (for the hot springs after)', 'Light trekking clothes', 'At least 2L of water'],
    safetyReminders: ['Start early to avoid the midday heat', 'The trail involves some scrambling over rocks', 'Check volcanic activity status before climbing'],
    forecastUrl: 'https://www.mountain-forecast.com/peaks/Mount-Hibok-hibok/forecasts/1332'
  },
  {
    id: 'mount-malindang',
    name: 'Mount Malindang',
    elevation: 2404,
    location: 'Oroquieta City, Misamis Occidental',
    region: 'Region X',
    difficulty: 'Intermediate',
    duration: '2-3 Days',
    bestTime: 'March to May',
    bestMonths: defaultWeather.map(m => 
      ['Mar', 'Apr', 'May'].includes(m.month) ? { ...m, isBest: true } : { ...m, isBest: false }
    ),
    description: 'Mount Malindang is a complex volcano range and a National Park. It is famous for its crater lake, Lake Duminagat, which is considered sacred by the Subanen tribe.',
    image: '/Mt._malindang.jpg',
    gallery: ['/Mt._malindang.jpg'],
    coordinates: { lat: 8.2167, lng: 123.6333 },
    permits: {
      where: 'PAMB Office, Oroquieta City',
      contact: '+63 945 333 4444',
      documents: ['Climb Permit', 'Subanen Ritual Consent'],
      fees: 'PHP 1,000 - 1,500'
    },
    howToGetThere: {
      fromDavao: 'Take a flight to Ozamiz City or a long bus ride via CDO.',
      fromCDO: 'Take a bus to Oroquieta City. From the city center, hire a habal-habal to the jump-off point.'
    },
    thingsToBring: ['Waterproof gear', 'Camping equipment', 'Warm clothes', 'Gifts for the Subanen community'],
    safetyReminders: ['Respect the Subanen culture', 'The area is prone to rain even in dry season', 'Do not swim in the lake without permission'],
    forecastUrl: 'https://www.mountain-forecast.com/peaks/Mount-Malindang/forecasts/2404'
  },
  {
    id: 'mount-kalatungan',
    name: 'Mount Kalatungan',
    elevation: 2824,
    location: 'Pangantucan, Bukidnon',
    region: 'Region X',
    difficulty: 'Advanced',
    duration: '3 Days',
    bestTime: 'February to April',
    bestMonths: defaultWeather.map(m => 
      ['Feb', 'Mar', 'Apr'].includes(m.month) ? { ...m, isBest: true } : { ...m, isBest: false }
    ),
    description: 'Mount Kalatungan is one of the highest peaks in the Philippines. It is known for its challenging "Dead Trail" and the beautiful "Wiji" peak. It offers a rugged and wild experience for seasoned hikers.',
    image: '/Mt._Kalatungan_Range.jpg',
    gallery: ['/Mt._Kalatungan_Range.jpg'],
    coordinates: { lat: 7.9500, lng: 124.8000 },
    permits: {
      where: 'Pangantucan Tourism Office',
      contact: '+63 919 555 6666',
      documents: ['Valid ID', 'Medical Certificate', 'Ritual Fee'],
      fees: 'PHP 1,500 - 2,500'
    },
    howToGetThere: {
      fromDavao: 'Take a bus to Maramag, Bukidnon. From Maramag, take a bus or van to Pangantucan.',
      fromCDO: 'Take a bus to Maramag. From Maramag, take a bus or van to Pangantucan.'
    },
    thingsToBring: ['Heavy-duty hiking gear', 'Cold weather protection', 'Emergency whistle', 'High-energy trail food'],
    safetyReminders: ['The trail is very technical and steep', 'Water sources are limited on some segments', 'Be prepared for extreme cold at night'],
    forecastUrl: 'https://www.mountain-forecast.com/peaks/Mount-Kalatungan/forecasts/2824'
  },
  {
    id: 'mount-madja-as',
    name: 'Mount Madja-as',
    elevation: 2117,
    location: 'Culasi, Antique',
    region: 'Region VI',
    difficulty: 'Advanced',
    duration: '3-4 Days',
    bestTime: 'March to May',
    bestMonths: defaultWeather.map(m => ['Mar', 'Apr', 'May'].includes(m.month) ? { ...m, isBest: true } : { ...m, isBest: false }),
    description: 'Mount Madja-as is the highest peak on Panay Island and the second-highest in the Visayas. It is a dormant volcano, famous for its lush, mossy forests, rich biodiversity, and over 14 scenic waterfalls.',
    image: "/1280px-Mount_Apo.jpeg",
    gallery: ["/1280px-Mount_Apo.jpeg", "/1280px-Mount_Apo-1.jpeg", "/The_Ring_of_Mt._Apo.jpg"],
    coordinates: { lat: 11.3883, lng: 122.1317 },
    permits: {
      where: 'Culasi Tourism Office',
      contact: '+63 912 000 1111',
      documents: ['Valid ID', 'Medical Certificate'],
      fees: 'PHP 1,500'
    },
    howToGetThere: {
      fromDavao: 'Fly to Iloilo or Kalibo, then take a bus to Culasi.',
      fromCDO: 'Fly to Iloilo, then take a bus to Culasi.'
    },
    thingsToBring: ['Waterproof gear', 'Leech socks', 'Camping equipment'],
    safetyReminders: ['Steep and technical trails', 'Be mindful of wildlife', 'Respect local customs']
  },
  {
    id: 'mount-pulag',
    name: 'Mount Pulag',
    elevation: 2926,
    location: 'Kabayan, Benguet',
    region: 'CAR',
    difficulty: 'Intermediate',
    duration: '2 Days',
    bestTime: 'November to February',
    bestMonths: defaultWeather.map(m => ['Nov', 'Dec', 'Jan', 'Feb'].includes(m.month) ? { ...m, isBest: true } : { ...m, isBest: false }),
    description: 'Highest peak in Luzon and the third highest in the Philippines. Famous for its stunning "sea of clouds" and chilly, often sub-freezing temperatures, it is a premier hiking destination known as the "Playground of the Gods".',
    image: "/Dulang-dulang_peak.JPG",
    gallery: ["/Dulang-dulang_peak.JPG"],
    coordinates: { lat: 16.5981, lng: 120.8981 },
    permits: {
      where: 'DENR-PAO, Ambangeg, Kabayan',
      contact: '+63 919 631 5402',
      documents: ['Medical Certificate (Fit to climb)', 'Valid ID'],
      fees: 'PHP 1,000 - 1,500'
    },
    howToGetThere: {
      fromDavao: 'Fly to Manila, take a bus to Baguio, then a monster jeep to Ambangeg.',
      fromCDO: 'Fly to Manila, take a bus to Baguio, then a monster jeep to Ambangeg.'
    },
    thingsToBring: ['Extreme cold weather gear', 'Sleeping bag (0°C rated)', 'Headlamp'],
    safetyReminders: ['Hypothermia is a real risk', 'Respect the sacred burial sites', 'Stay on the designated trails']
  },
  {
    id: 'mount-manunggal',
    name: 'Mount Manunggal',
    elevation: 1003,
    location: 'Balamban, Cebu',
    region: 'Region VII',
    difficulty: 'Beginner',
    duration: '1 Day',
    bestTime: 'December to May',
    bestMonths: defaultWeather.map(m => ['Dec', 'Jan', 'Feb', 'Mar', 'Apr', 'May'].includes(m.month) ? { ...m, isBest: true } : { ...m, isBest: false }),
    description: 'Historically significant mountain within the Central Cebu Protected Landscape. Known as the 1957 crash site of President Ramon Magsaysay’s plane, it features a memorial, a chapel, and a 360-degree viewing deck.',
    image: "/Mount_Kitanglad_and_the_Kitanglad_Mountain_Range.jpg",
    gallery: ["/Mount_Kitanglad_and_the_Kitanglad_Mountain_Range.jpg"],
    coordinates: { lat: 10.4667, lng: 123.7833 },
    permits: {
      where: 'Barangay Sunog Entry Point',
      contact: 'N/A',
      documents: ['Registration'],
      fees: 'PHP 100 - 200'
    },
    howToGetThere: {
      fromDavao: 'Fly to Cebu, take a V-hire from Ayala Center to Balamban.',
      fromCDO: 'Take a ferry or fly to Cebu, then a V-hire to Balamban.'
    },
    thingsToBring: ['Light jacket', 'Camera', 'Comfortable shoes'],
    safetyReminders: ['Easy hike but can be slippery when wet', 'Respect the memorial site']
  },
  {
    id: 'mount-pinatubo',
    name: 'Mount Pinatubo',
    elevation: 1486,
    location: 'Zambales / Tarlac / Pampanga',
    region: 'Region III',
    difficulty: 'Beginner',
    duration: '1 Day',
    bestTime: 'November to May',
    bestMonths: defaultWeather.map(m => ['Nov', 'Dec', 'Jan', 'Feb', 'Mar', 'Apr', 'May'].includes(m.month) ? { ...m, isBest: true } : { ...m, isBest: false }),
    description: 'An active stratovolcano known for its massive 1991 eruption. Its summit collapsed forming a 2.5 km-wide caldera that now hosts a popular, scenic, and acidic emerald-hued crater lake.',
    image: "/1280px-Mount_Apo.jpeg",
    gallery: ["/1280px-Mount_Apo.jpeg"],
    coordinates: { lat: 15.1300, lng: 120.3500 },
    permits: {
      where: 'Capas Tourism Office',
      contact: '+63 912 345 6789',
      documents: ['Valid ID', 'Waiver'],
      fees: 'PHP 2,500 - 3,500 (Inclusive of 4x4 and guide)'
    },
    howToGetThere: {
      fromDavao: 'Fly to Clark or Manila, then take a bus to Capas, Tarlac.',
      fromCDO: 'Fly to Clark or Manila, then take a bus to Capas, Tarlac.'
    },
    thingsToBring: ['Sun protection', 'Dust mask/buff', 'Water', 'Sandals/shoes that can get wet'],
    safetyReminders: ['The 4x4 ride is bumpy', 'Follow the guide\'s instructions near the lake', 'Check for weather advisories']
  },
  {
    id: 'mount-mayon',
    name: 'Mount Mayon',
    elevation: 2462,
    location: 'Albay, Bicol',
    region: 'Region V',
    difficulty: 'Advanced',
    duration: '2 Days',
    bestTime: 'March to May',
    bestMonths: defaultWeather.map(m => ['Mar', 'Apr', 'May'].includes(m.month) ? { ...m, isBest: true } : { ...m, isBest: false }),
    description: 'Active stratovolcano renowned for its symmetrical "perfect cone" shape. It is the most active volcano in the Philippines, frequently erupting with pyroclastic flows and lava.',
    image: "/Dulang-dulang_peak.JPG",
    gallery: ["/Dulang-dulang_peak.JPG"],
    coordinates: { lat: 13.2548, lng: 123.6851 },
    permits: {
      where: 'Albay Tourism Office / DENR',
      contact: '+63 917 111 2222',
      documents: ['Climb Permit', 'Medical Certificate'],
      fees: 'PHP 1,500 - 2,500'
    },
    howToGetThere: {
      fromDavao: 'Fly to Manila, then fly to Daraga (Bicol International Airport).',
      fromCDO: 'Fly to Manila, then fly to Daraga.'
    },
    thingsToBring: ['Gas mask (for volcanic fumes)', 'Sturdy boots', 'Camping gear'],
    safetyReminders: ['Highly active volcano; check alert levels', 'Steep slopes with loose volcanic rock', 'Avoid climbing during bad weather']
  },
  {
    id: 'mount-ulap',
    name: 'Mount Ulap',
    elevation: 1846,
    location: 'Itogon, Benguet',
    region: 'CAR',
    difficulty: 'Beginner',
    duration: '1 Day',
    bestTime: 'October to May',
    bestMonths: defaultWeather.map(m => ['Oct', 'Nov', 'Dec', 'Jan', 'Feb', 'Mar', 'Apr', 'May'].includes(m.month) ? { ...m, isBest: true } : { ...m, isBest: false }),
    description: 'Premier hiking destination known for its stunning sea of clouds, pine forests, and grassy ridges. Features iconic spots like Gungal Rock and Ambanao Paoay.',
    image: "/Mount_Kitanglad_and_the_Kitanglad_Mountain_Range.jpg",
    gallery: ["/Mount_Kitanglad_and_the_Kitanglad_Mountain_Range.jpg"],
    coordinates: { lat: 16.3500, lng: 120.6500 },
    permits: {
      where: 'Ampucao Barangay Hall (Jump-off)',
      contact: 'N/A',
      documents: ['Registration'],
      fees: 'PHP 100 - 500'
    },
    howToGetThere: {
      fromDavao: 'Fly to Manila, bus to Baguio, then jeep to Ampucao.',
      fromCDO: 'Fly to Manila, bus to Baguio, then jeep to Ampucao.'
    },
    thingsToBring: ['Windbreaker', 'Trail food', 'Camera for Gungal Rock'],
    safetyReminders: ['Be careful on Gungal Rock', 'Stay on the trail', 'Pack out your trash']
  },
  {
    id: 'mt-talomo',
    name: 'Mount Talomo',
    elevation: 2674,
    location: 'Davao City',
    region: 'Region XI',
    difficulty: 'Advanced',
    duration: '3 Days',
    bestTime: 'February to April',
    bestMonths: defaultWeather.map(m => ['Feb', 'Mar', 'Apr'].includes(m.month) ? { ...m, isBest: true } : { ...m, isBest: false }),
    description: 'Challenging peak known for its dense, mossy forests and 7/9 difficulty rating. Often climbed as part of a Talomo-Apo traverse, it offers views of Mt. Apo and the Lipadas watershed.',
    image: "/Matutum.jpg",
    gallery: ["/Matutum.jpg"],
    coordinates: { lat: 7.0333, lng: 125.3333 },
    permits: {
      where: 'Davao City Tourism / DENR',
      contact: '+63 82 123 4567',
      documents: ['Valid ID', 'Medical Certificate'],
      fees: 'PHP 1,500 - 2,000'
    },
    howToGetThere: {
      fromDavao: 'Take a habal-habal to the jump-off point in Brgy. Tamayong.',
      fromCDO: 'Bus to Davao, then habal-habal to Tamayong.'
    },
    thingsToBring: ['Heavy-duty rain gear', 'Camping equipment', 'Leech protection'],
    safetyReminders: ['The trail is extremely muddy and mossy', 'Water sources are specific', 'Respect the watershed']
  },
  {
    id: 'mount-timbak',
    name: 'Mount Timbak',
    elevation: 2717,
    location: 'Atok, Benguet',
    region: 'CAR',
    difficulty: 'Beginner',
    duration: '1 Day',
    bestTime: 'December to May',
    bestMonths: defaultWeather.map(m => ['Dec', 'Jan', 'Feb', 'Mar', 'Apr', 'May'].includes(m.month) ? { ...m, isBest: true } : { ...m, isBest: false }),
    description: 'The third-highest peak in Luzon and the ninth-highest in the Philippines. Known for its relatively easy hike and panoramic sunrise views featuring three crosses at the summit.',
    image: "/Matutum.jpg",
    gallery: ["/Matutum.jpg"],
    coordinates: { lat: 16.6833, lng: 120.8000 },
    permits: {
      where: 'Atok Tourism Office',
      contact: 'N/A',
      documents: ['Registration'],
      fees: 'PHP 100'
    },
    howToGetThere: {
      fromDavao: 'Fly to Manila, bus to Baguio, then bus to Atok.',
      fromCDO: 'Fly to Manila, bus to Baguio, then bus to Atok.'
    },
    thingsToBring: ['Jacket', 'Camera', 'Water'],
    safetyReminders: ['Respect the local community', 'Stay on the trail']
  },
  {
    id: 'alto-peak',
    name: 'Alto Peak',
    elevation: 1332,
    location: 'Ormoc City, Leyte',
    region: 'Region VIII',
    difficulty: 'Advanced',
    duration: '2 Days',
    bestTime: 'March to May',
    bestMonths: defaultWeather.map(m => ['Mar', 'Apr', 'May'].includes(m.month) ? { ...m, isBest: true } : { ...m, isBest: false }),
    description: 'Also known as Mt. Aminduen, it is the highest peak in Eastern Visayas. Known as the "Tower of the East", it features a challenging 90-degree slope and technical trails.',
    image: "/Mount_Hibok_Hibok.jpg",
    gallery: ["/Mount_Hibok_Hibok.jpg"],
    coordinates: { lat: 11.0500, lng: 124.7167 },
    permits: {
      where: 'Ormoc City Tourism',
      contact: 'N/A',
      documents: ['Climb Permit'],
      fees: 'PHP 500'
    },
    howToGetThere: {
      fromDavao: 'Fly to Cebu, then ferry to Ormoc.',
      fromCDO: 'Ferry to Cebu, then ferry to Ormoc.'
    },
    thingsToBring: ['Technical gear', 'Gloves', 'Camping equipment'],
    safetyReminders: ['Very technical trail', 'Thorny plants along the way']
  },
  {
    id: 'mount-tabeyo',
    name: 'Mount Tabeyo',
    elevation: 2842,
    location: 'Kabayan, Benguet',
    region: 'CAR',
    difficulty: 'Intermediate',
    duration: '2 Days',
    bestTime: 'November to February',
    bestMonths: defaultWeather.map(m => ['Nov', 'Dec', 'Jan', 'Feb'].includes(m.month) ? { ...m, isBest: true } : { ...m, isBest: false }),
    description: 'The second-highest mountain in Luzon. Often called "Junior Pulag", it is famed for its enchanted mossy forest and the scenic 4 Lakes of Kabayan.',
    image: "/Mt._malindang.jpg",
    gallery: ["/Mt._malindang.jpg"],
    coordinates: { lat: 16.6333, lng: 120.8833 },
    permits: {
      where: 'Kabayan Tourism Office',
      contact: 'N/A',
      documents: ['Registration'],
      fees: 'PHP 200'
    },
    howToGetThere: {
      fromDavao: 'Fly to Manila, bus to Baguio, then jeep to Kabayan.',
      fromCDO: 'Fly to Manila, bus to Baguio, then jeep to Kabayan.'
    },
    thingsToBring: ['Cold weather gear', 'Waterproof bags'],
    safetyReminders: ['Enchanted forest can be disorienting', 'Respect the lakes']
  },
  {
    id: 'mount-magsanga',
    name: 'Mount Magsanga',
    elevation: 655,
    location: 'Merida, Leyte',
    region: 'Region VIII',
    difficulty: 'Beginner',
    duration: '1 Day',
    bestTime: 'December to May',
    bestMonths: defaultWeather.map(m => ['Dec', 'Jan', 'Feb', 'Mar', 'Apr', 'May'].includes(m.month) ? { ...m, isBest: true } : { ...m, isBest: false }),
    description: 'Known for its two peaks—derived from the local word "sanga" meaning branching—it offers panoramic views of a "sea of green" and a peaceful horizon.',
    image: "/Mt._Kalatungan_Range.jpg",
    gallery: ["/Mt._Kalatungan_Range.jpg"],
    coordinates: { lat: 10.9167, lng: 124.4167 },
    permits: {
      where: 'Merida Tourism Office',
      contact: 'N/A',
      documents: ['Registration'],
      fees: 'PHP 50'
    },
    howToGetThere: {
      fromDavao: 'Fly to Cebu, ferry to Ormoc, then jeep to Merida.',
      fromCDO: 'Ferry to Cebu, ferry to Ormoc, then jeep to Merida.'
    },
    thingsToBring: ['Light gear', 'Water', 'Camera'],
    safetyReminders: ['Easy hike but stay hydrated', 'Follow the trail']
  },
  {
    id: 'sierra-madre',
    name: 'Sierra Madre',
    elevation: 1915,
    location: 'Luzon (Cagayan to Quezon)',
    region: 'Multiple Regions',
    difficulty: 'Intermediate',
    duration: 'Varies',
    bestTime: 'November to May',
    bestMonths: defaultWeather.map(m => ['Nov', 'Dec', 'Jan', 'Feb', 'Mar', 'Apr', 'May'].includes(m.month) ? { ...m, isBest: true } : { ...m, isBest: false }),
    description: 'The longest mountain range in the Philippines, acting as a 540-kilometer-long "backbone of Luzon" that protects the island from Pacific typhoons.',
    image: '/Sierra Madre.webp',
    gallery: ['/Sierra Madre.webp'],
    coordinates: { lat: 15.5000, lng: 121.5000 },
    permits: {
      where: 'Local Tourism Offices (varies by entry point)',
      contact: 'N/A',
      documents: ['Registration'],
      fees: 'Varies'
    },
    howToGetThere: {
      fromDavao: 'Fly to Manila, then take a bus to various entry points in Aurora or Quezon.',
      fromCDO: 'Fly to Manila, then take a bus to various entry points.'
    },
    thingsToBring: ['Full camping gear', 'Waterproof equipment'],
    safetyReminders: ['Vast area; never hike without a guide', 'Check weather for typhoons']
  }
];
