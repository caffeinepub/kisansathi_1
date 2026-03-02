export interface CropInfo {
  name: string;
  minTemp: number;
  maxTemp: number;
  minHumidity: number;
  maxHumidity: number;
  season: string;
  soil: string;
  water: string;
  desc: string;
}

export interface DiseaseInfo {
  crop: string;
  name: string;
  symptoms: string;
  precautions: string;
  cure: string;
  season: string;
}

export interface MarketPrice {
  commodity: string;
  state: string;
  mandi: string;
  price: number;
  date: string;
}

export interface FAQEntry {
  keywords: string[];
  answer: string;
}

export const CROP_DATA: CropInfo[] = [
  {
    name: "Rice (Paddy)",
    minTemp: 20,
    maxTemp: 35,
    minHumidity: 60,
    maxHumidity: 90,
    season: "kharif",
    soil: "Clay, Loamy",
    water: "High",
    desc: "Requires flooded fields. Best in hot and humid climate.",
  },
  {
    name: "Wheat",
    minTemp: 10,
    maxTemp: 25,
    minHumidity: 40,
    maxHumidity: 70,
    season: "rabi",
    soil: "Loamy, Clay-loam",
    water: "Medium",
    desc: "Cool weather crop. Needs well-drained fertile soil.",
  },
  {
    name: "Maize (Corn)",
    minTemp: 18,
    maxTemp: 32,
    minHumidity: 50,
    maxHumidity: 80,
    season: "kharif",
    soil: "Sandy-loam, Loamy",
    water: "Medium",
    desc: "Versatile crop. Needs well-drained soil and good sunlight.",
  },
  {
    name: "Sugarcane",
    minTemp: 20,
    maxTemp: 38,
    minHumidity: 60,
    maxHumidity: 85,
    season: "all",
    soil: "Loamy, Clay-loam",
    water: "High",
    desc: "Tropical crop needing rich soil and abundant water.",
  },
  {
    name: "Cotton",
    minTemp: 21,
    maxTemp: 35,
    minHumidity: 40,
    maxHumidity: 70,
    season: "kharif",
    soil: "Black cotton soil, Loamy",
    water: "Medium",
    desc: "Requires long frost-free season with abundant sunshine.",
  },
  {
    name: "Soybean",
    minTemp: 20,
    maxTemp: 30,
    minHumidity: 50,
    maxHumidity: 75,
    season: "kharif",
    soil: "Well-drained loamy",
    water: "Medium",
    desc: "Rich protein crop. Fixes nitrogen in soil.",
  },
  {
    name: "Mustard",
    minTemp: 5,
    maxTemp: 20,
    minHumidity: 30,
    maxHumidity: 60,
    season: "rabi",
    soil: "Sandy-loam, Loamy",
    water: "Low",
    desc: "Winter oilseed crop. Tolerates frost.",
  },
  {
    name: "Groundnut",
    minTemp: 20,
    maxTemp: 32,
    minHumidity: 45,
    maxHumidity: 70,
    season: "kharif",
    soil: "Sandy-loam, Red soil",
    water: "Medium",
    desc: "Oilseed crop needing well-drained light soil.",
  },
  {
    name: "Chickpea (Chana)",
    minTemp: 10,
    maxTemp: 25,
    minHumidity: 30,
    maxHumidity: 60,
    season: "rabi",
    soil: "Sandy-loam, Loamy",
    water: "Low",
    desc: "Drought-tolerant pulse crop.",
  },
  {
    name: "Lentil (Masoor)",
    minTemp: 8,
    maxTemp: 22,
    minHumidity: 30,
    maxHumidity: 55,
    season: "rabi",
    soil: "Sandy-loam, Clay-loam",
    water: "Low",
    desc: "Cool season pulse requiring well-drained soil.",
  },
  {
    name: "Potato",
    minTemp: 10,
    maxTemp: 22,
    minHumidity: 60,
    maxHumidity: 80,
    season: "rabi",
    soil: "Sandy-loam, Loamy",
    water: "Medium",
    desc: "Tuber crop needing cool temperatures.",
  },
  {
    name: "Tomato",
    minTemp: 15,
    maxTemp: 28,
    minHumidity: 50,
    maxHumidity: 75,
    season: "all",
    soil: "Sandy-loam, Loamy",
    water: "Medium",
    desc: "Warm season vegetable. Sensitive to frost.",
  },
  {
    name: "Onion",
    minTemp: 12,
    maxTemp: 28,
    minHumidity: 40,
    maxHumidity: 70,
    season: "rabi",
    soil: "Sandy-loam, Loamy",
    water: "Medium",
    desc: "Bulb crop needing well-drained fertile soil.",
  },
  {
    name: "Turmeric",
    minTemp: 20,
    maxTemp: 35,
    minHumidity: 65,
    maxHumidity: 90,
    season: "kharif",
    soil: "Loamy, Sandy-loam",
    water: "High",
    desc: "Spice crop requiring warm humid climate.",
  },
  {
    name: "Ginger",
    minTemp: 18,
    maxTemp: 30,
    minHumidity: 70,
    maxHumidity: 90,
    season: "kharif",
    soil: "Loamy, Sandy-loam",
    water: "High",
    desc: "Tropical spice crop needing shade and moisture.",
  },
];

export const DISEASE_DATA: DiseaseInfo[] = [
  {
    crop: "Rice",
    name: "Rice Blast",
    symptoms: "Diamond-shaped lesions on leaves, brown spots with gray centers",
    precautions:
      "Use resistant varieties, avoid excess nitrogen, maintain proper spacing",
    cure: "Spray Tricyclazole 75% WP at 0.6g/liter water. Remove infected plants.",
    season: "Kharif",
  },
  {
    crop: "Rice",
    name: "Brown Plant Hopper",
    symptoms: "Yellowing at base, hopper burn, plants drying in patches",
    precautions:
      "Avoid excessive nitrogen, maintain proper water level, use light traps",
    cure: "Apply Imidacloprid 17.8 SL at 0.25ml/liter or Buprofezin 25 SC at 1ml/liter",
    season: "Kharif",
  },
  {
    crop: "Wheat",
    name: "Yellow Rust",
    symptoms: "Yellow-orange pustules in stripes on leaves",
    precautions:
      "Use resistant varieties, early sowing, balanced fertilization",
    cure: "Spray Propiconazole 25 EC at 0.1% at first appearance. Repeat after 15 days.",
    season: "Rabi",
  },
  {
    crop: "Wheat",
    name: "Powdery Mildew",
    symptoms: "White powdery growth on leaves and stems",
    precautions:
      "Avoid dense planting, ensure good air circulation, resistant varieties",
    cure: "Apply Sulfur 80 WP at 2.5g/liter or Carbendazim 50 WP at 1g/liter",
    season: "Rabi",
  },
  {
    crop: "Cotton",
    name: "Cotton Leaf Curl Virus",
    symptoms:
      "Curling and cupping of leaves, dark green veins, small stunted plants",
    precautions:
      "Control whitefly population, use virus-resistant varieties, remove infected plants",
    cure: "No direct cure. Control vector whitefly with Thiamethoxam 25 WG at 0.2g/liter. Remove infected plants.",
    season: "Kharif",
  },
  {
    crop: "Cotton",
    name: "Boll Weevil",
    symptoms: "Feeding holes in squares and bolls, premature drop of squares",
    precautions:
      "Early planting, field sanitation, monitoring with pheromone traps",
    cure: "Apply Malathion 50 EC at 2ml/liter or Chlorpyrifos 20 EC at 2ml/liter at square stage",
    season: "Kharif",
  },
  {
    crop: "Tomato",
    name: "Early Blight",
    symptoms:
      "Brown spots with concentric rings on older leaves, yellowing around spots",
    precautions: "Crop rotation, avoid overhead irrigation, proper spacing",
    cure: "Spray Mancozeb 75 WP at 2.5g/liter or Chlorothalonil 75 WP at 2g/liter every 7-10 days",
    season: "All",
  },
  {
    crop: "Tomato",
    name: "Tomato Mosaic Virus",
    symptoms: "Mosaic pattern on leaves, leaf distortion, stunted growth",
    precautions:
      "Use virus-free seeds, control aphids, remove infected plants promptly",
    cure: "No chemical cure. Uproot infected plants. Control aphid vectors with Dimethoate 30 EC at 2ml/liter",
    season: "All",
  },
  {
    crop: "Potato",
    name: "Late Blight",
    symptoms:
      "Water-soaked dark lesions on leaves, white fungal growth on underside",
    precautions:
      "Use certified disease-free seed, avoid water-logging, adequate spacing",
    cure: "Spray Metalaxyl + Mancozeb at 2.5g/liter at first sign. Repeat every 7 days.",
    season: "Rabi",
  },
  {
    crop: "Maize",
    name: "Fall Armyworm",
    symptoms:
      "Ragged feeding on leaves, presence of frass, windowpane-like feeding",
    precautions:
      "Early planting, intercropping, use of pheromone traps for monitoring",
    cure: "Apply Emamectin Benzoate 5 SG at 0.4g/liter or Spinetoram 11.7 SC at 0.5ml/liter in whorls",
    season: "Kharif",
  },
  {
    crop: "Onion",
    name: "Purple Blotch",
    symptoms: "Purple or brown lesions with yellow halo on leaves",
    precautions:
      "Avoid overhead irrigation, crop rotation, proper plant spacing",
    cure: "Spray Iprodione 50 WP at 2g/liter or Mancozeb 75 WP at 2.5g/liter",
    season: "Rabi",
  },
  {
    crop: "Groundnut",
    name: "Tikka Disease (Leaf Spot)",
    symptoms: "Circular brown or black spots on leaves with yellow halo",
    precautions: "Crop rotation, use of resistant varieties, timely sowing",
    cure: "Spray Carbendazim 50 WP at 0.5g/liter or Chlorothalonil at 2g/liter",
    season: "Kharif",
  },
  {
    crop: "Soybean",
    name: "Soybean Rust",
    symptoms: "Small tan to dark brown pustules on lower leaf surface",
    precautions:
      "Monitor crops regularly, plant early, avoid susceptible varieties during high-risk periods",
    cure: "Apply Trifloxystrobin + Tebuconazole at recommended dose at first sign",
    season: "Kharif",
  },
  {
    crop: "Mustard",
    name: "White Rust",
    symptoms:
      "White blister-like pustules on undersides of leaves, yellowing on upper surface",
    precautions: "Crop rotation, use resistant varieties, avoid water-logging",
    cure: "Spray Metalaxyl 8% + Mancozeb 64% WP at 2.5g/liter",
    season: "Rabi",
  },
  {
    crop: "Chickpea",
    name: "Fusarium Wilt",
    symptoms: "Yellowing, wilting from bottom upward, brown vascular tissue",
    precautions: "Use wilt-resistant varieties, seed treatment, crop rotation",
    cure: "Seed treatment with Trichoderma viride at 4g/kg seed. Drench soil with Carbendazim.",
    season: "Rabi",
  },
];

export const MARKET_DATA: MarketPrice[] = [
  {
    commodity: "Rice (Common)",
    state: "Punjab",
    mandi: "Amritsar",
    price: 2183,
    date: "2026-03-01",
  },
  {
    commodity: "Wheat",
    state: "Punjab",
    mandi: "Ludhiana",
    price: 2275,
    date: "2026-03-01",
  },
  {
    commodity: "Maize",
    state: "Karnataka",
    mandi: "Davangere",
    price: 1850,
    date: "2026-03-01",
  },
  {
    commodity: "Soybean",
    state: "Madhya Pradesh",
    mandi: "Indore",
    price: 4200,
    date: "2026-03-01",
  },
  {
    commodity: "Cotton",
    state: "Gujarat",
    mandi: "Rajkot",
    price: 6500,
    date: "2026-03-01",
  },
  {
    commodity: "Onion",
    state: "Maharashtra",
    mandi: "Lasalgaon",
    price: 1200,
    date: "2026-03-01",
  },
  {
    commodity: "Tomato",
    state: "Andhra Pradesh",
    mandi: "Kurnool",
    price: 800,
    date: "2026-03-01",
  },
  {
    commodity: "Potato",
    state: "Uttar Pradesh",
    mandi: "Agra",
    price: 950,
    date: "2026-03-01",
  },
  {
    commodity: "Mustard",
    state: "Rajasthan",
    mandi: "Jaipur",
    price: 5200,
    date: "2026-03-01",
  },
  {
    commodity: "Groundnut",
    state: "Gujarat",
    mandi: "Gondal",
    price: 5800,
    date: "2026-03-01",
  },
  {
    commodity: "Sugarcane",
    state: "Uttar Pradesh",
    mandi: "Meerut",
    price: 350,
    date: "2026-03-01",
  },
  {
    commodity: "Chickpea",
    state: "Madhya Pradesh",
    mandi: "Sehore",
    price: 5100,
    date: "2026-03-01",
  },
  {
    commodity: "Turmeric",
    state: "Telangana",
    mandi: "Nizamabad",
    price: 12500,
    date: "2026-03-01",
  },
  {
    commodity: "Ginger",
    state: "Kerala",
    mandi: "Ernakulam",
    price: 18000,
    date: "2026-03-01",
  },
  {
    commodity: "Lentil (Masoor)",
    state: "Bihar",
    mandi: "Patna",
    price: 6200,
    date: "2026-03-01",
  },
];

export const FAQ_DATA: FAQEntry[] = [
  {
    keywords: ["fertilizer", "nitrogen", "urea", "npk"],
    answer:
      "For rice, apply 120 kg N, 60 kg P2O5, and 60 kg K2O per hectare. Split urea in 3 doses: basal, tillering, and panicle initiation.",
  },
  {
    keywords: ["irrigation", "water", "watering"],
    answer:
      "Wheat needs 4-6 irrigations at: Crown root initiation (21 days), tillering (40 days), jointing (65 days), flowering (90 days), grain filling (105 days).",
  },
  {
    keywords: ["pest", "insect", "aphid", "bug"],
    answer:
      "Spray Imidacloprid 17.8 SL at 0.3ml/liter or Dimethoate 30 EC at 1.5ml/liter. Use yellow sticky traps. Avoid excessive nitrogen.",
  },
  {
    keywords: ["sowing", "seed", "planting", "when to sow"],
    answer:
      "Kharif crops (rice, cotton, maize, soybean) should be sown after first monsoon rains, typically June-July. Ensure soil moisture is adequate.",
  },
  {
    keywords: ["harvest", "cutting", "threshing"],
    answer:
      "Wheat is ready for harvest when grain moisture is 20-25%. Grains become hard and golden yellow. Use combine harvester for large fields.",
  },
  {
    keywords: ["soil", "ph", "sandy", "clay"],
    answer:
      "Add organic matter (compost/FYM) at 10 tons/hectare. Test soil pH - most crops need 6.0-7.5. Add lime for acidic soil, gypsum for saline soil.",
  },
  {
    keywords: ["weed", "weeding", "herbicide"],
    answer:
      "Apply Butachlor 50 EC at 1.5-2 liters/hectare within 3 days of transplanting rice. Manual weeding at 20 and 40 days after transplanting.",
  },
  {
    keywords: ["disease", "fungal", "blight", "rust"],
    answer:
      "Use certified disease-free seeds. Treat seeds with Thiram or Carbendazim before sowing. Ensure proper drainage. Spray recommended fungicides.",
  },
  {
    keywords: ["drip", "sprinkler", "micro irrigation"],
    answer:
      "Drip irrigation saves 30-50% water, reduces disease, improves yield by 20-30%. Government subsidy available under PMKSY scheme.",
  },
  {
    keywords: ["organic", "bio", "natural farming"],
    answer:
      "Use FYM, vermicompost, green manure. Apply bio-pesticides like neem oil, Bt, Trichoderma. Get soil tested. Maintain records for organic certification.",
  },
  {
    keywords: ["subsidy", "scheme", "government", "loan", "pm kisan"],
    answer:
      "PM-KISAN: Rs 6000/year direct income support. PM Fasal Bima: crop insurance. Kisan Credit Card: low interest loans. Contact local agriculture office.",
  },
  {
    keywords: ["crop rotation", "rotation"],
    answer:
      "Crop rotation breaks pest/disease cycles, improves soil fertility. Example: Rice-Wheat, Cotton-Wheat, Maize-Chickpea rotations are common.",
  },
  {
    keywords: ["rice", "paddy"],
    answer:
      "For rice, transplant 25-30 day old seedlings, maintain 5cm water level, apply recommended fertilizers. Harvest when 80% grains are golden.",
  },
  {
    keywords: ["wheat"],
    answer:
      "Sow wheat in October-November at 100-125 kg seed/hectare. First irrigation at 20-25 days is critical for crown root initiation.",
  },
  {
    keywords: ["cotton"],
    answer:
      "Cotton sowing should be done in May-June with line spacing of 90x60cm. Requires 5-6 irrigations. Pick cotton bolls when fully opened.",
  },
];
