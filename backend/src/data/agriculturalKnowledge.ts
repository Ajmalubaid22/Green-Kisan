export interface CropRecord {
  id: string;
  cropName: string;
  scientificName: string;
  season: 'Kharif' | 'Rabi' | 'Zaid' | 'Year-round';
  category: 'Cereal' | 'Vegetable' | 'Cash Crop' | 'Oilseed' | 'Millet' | 'Spice';
  soilRequirements: string;
  climateRequirements: string;
  waterRequirements: string;
  fertilizerInformation: string;
  commonDiseases: string[];
  commonPests: string[];
  cropMaintenance: string;
  harvestingInformation: string;
}

export interface FertilizerRecord {
  id: string;
  name: string;
  category: 'Synthetic Nitrogen' | 'Synthetic Phosphate' | 'Balanced Synthetic' | 'Synthetic Potassium' | 'Organic Amendment' | 'Organic Pest-Repellent Cake' | 'Microbial Biofertilizer';
  nutrientsSupplied: string;
  benefits: string[];
  generalUsageInstructions: string;
  organicAlternatives: string[];
  safetyPrecautions: string[];
  suitableStages: string[];
  targetProblems: string[];
}

export const CROPS_DATA: CropRecord[] = [
  {
    id: 'rice',
    cropName: 'Rice',
    scientificName: 'Oryza sativa',
    season: 'Kharif',
    category: 'Cereal',
    soilRequirements:
      'Clay loam to alluvial soils with good water-retention capacity and slightly acidic to neutral pH (5.5–6.8). Incorporate well-rotted organic matter before puddling.',
    climateRequirements:
      'Warm, humid tropical to subtropical climate with 20°C–35°C temperatures, bright sunshine during grain filling, and assured rainfall or irrigation.',
    waterRequirements:
      'Maintain shallow standing water during active vegetative and panicle initiation phases, using Alternate Wetting and Drying (AWD) where feasible to conserve water and reduce methane.',
    fertilizerInformation:
      'Base nutrient planning on a soil test report. Combine basal organic manure or green manuring with split nitrogen applications (basal, active tillering, and panicle initiation) and balanced phosphorus and potassium as recommended by your local agricultural extension center.',
    commonDiseases: [
      'Rice Blast (Magnaporthe oryzae)',
      'Bacterial Leaf Blight',
      'Sheath Blight',
      'Brown Spot',
    ],
    commonPests: [
      'Yellow Stem Borer',
      'Brown Planthopper (BPH)',
      'Rice Leaf Folder',
      'Gandhi Bug',
    ],
    cropMaintenance:
      'Adopt timely transplanting with healthy seedlings, maintain clean bunds, manage weeds during the first 30–40 days, and scout weekly with pheromone traps before considering any spray.',
    harvestingInformation:
      'Harvest when 80–85% of panicles turn golden yellow and grains feel firm. Thresh promptly and dry paddy grains to safe storage moisture before bagging.',
  },
  {
    id: 'wheat',
    cropName: 'Wheat',
    scientificName: 'Triticum aestivum',
    season: 'Rabi',
    category: 'Cereal',
    soilRequirements:
      'Well-drained loamy to clay-loam soils with neutral pH (6.0–7.5) and good organic carbon. Avoid waterlogged or highly saline patches.',
    climateRequirements:
      'Cool, moist growing season (10°C–20°C) during vegetative growth and dry, warm conditions (21°C–26°C) during grain maturity and harvest.',
    waterRequirements:
      'Critical irrigation stages include Crown Root Initiation (CRI), active tillering, jointing, flowering, and milk stage. Avoid excessive irrigation near maturity to prevent lodging.',
    fertilizerInformation:
      'Follow regional soil-test recommendations. Incorporate farmyard manure or compost during field preparation, apply basal phosphorus and potassium at sowing, and split nitrogen across sowing and first irrigation.',
    commonDiseases: [
      'Yellow (Stripe) Rust',
      'Brown (Leaf) Rust',
      'Loose Smut',
      'Powdery Mildew',
    ],
    commonPests: [
      'Wheat Aphid',
      'Termites',
      'Pink Stem Borer',
      'Army Worm',
    ],
    cropMaintenance:
      'Use certified rust-resistant seed varieties, sow on time in well-leveled fields, control narrow- and broad-leaf weeds early, and monitor lower leaves for rust pustules.',
    harvestingInformation:
      'Harvest when stalks turn dry golden brown and grains become hard and brittle. Store clean, sun-dried grain in moisture-proof bins or sacks.',
  },
  {
    id: 'tomato',
    cropName: 'Tomato',
    scientificName: 'Solanum lycopersicum',
    season: 'Year-round',
    category: 'Vegetable',
    soilRequirements:
      'Deep, fertile, well-drained sandy loam to loam soils rich in organic matter with pH 6.0–7.0. Raised beds improve root aeration and drainage.',
    climateRequirements:
      'Warm days (21°C–28°C) and cooler nights (15°C–20°C). Extreme heat or frost disrupts pollination and fruit set.',
    waterRequirements:
      'Consistent, even moisture through drip irrigation or furrow watering. Irregular watering triggers blossom-end rot and fruit cracking; avoid overhead watering to limit foliar disease.',
    fertilizerInformation:
      'Enrich beds with well-decomposed vermicompost or farmyard manure before transplanting. Support balanced N-P-K and calcium nutrition based on soil testing and crop stage.',
    commonDiseases: [
      'Early Blight (Alternaria solani)',
      'Late Blight (Phytophthora infestans)',
      'Tomato Leaf Curl Virus',
      'Bacterial Wilt',
    ],
    commonPests: [
      'Tomato Fruit Borer (Helicoverpa)',
      'Whitefly',
      'Leaf Miner (Tuta absoluta)',
      'Spider Mites',
    ],
    cropMaintenance:
      'Stake indeterminate varieties, prune lower diseased leaves for airflow, mulch beds to reduce soil splash, and install yellow sticky traps to monitor whiteflies.',
    harvestingInformation:
      'Pick fruits at breaker, pink, or full-red stage depending on distance to market. Handle gently in ventilated crates and keep harvested produce shaded.',
  },
  {
    id: 'potato',
    cropName: 'Potato',
    scientificName: 'Solanum tuberosum',
    season: 'Rabi',
    category: 'Vegetable',
    soilRequirements:
      'Loose, friable, well-drained sandy loam or loam soil with pH 5.5–6.5 so tubers expand evenly without crusting or waterlogging.',
    climateRequirements:
      'Cool season crop favoring 15°C–22°C during tuberization. High night temperatures reduce tuber bulking.',
    waterRequirements:
      'Frequent light irrigations keep ridges uniformly moist from stolon initiation through tuber bulking. Stop irrigation 10–14 days before harvest to firm tuber skins.',
    fertilizerInformation:
      'Potatoes respond well to organic compost combined with soil-test guided phosphorus and potassium for tuber quality, avoiding excessive late nitrogen that delays maturity.',
    commonDiseases: [
      'Late Blight',
      'Early Blight',
      'Black Scurf (Rhizoctonia)',
      'Common Scab',
    ],
    commonPests: [
      'Potato Tuber Moth',
      'Aphids',
      'Cutworms',
      'White Grubs',
    ],
    cropMaintenance:
      'Plant disease-free certified seed tubers, perform earthing-up to cover developing tubers and prevent greening, and rotate away from solanaceous crops for at least 2–3 years.',
    harvestingInformation:
      'Harvest after foliage yellows and skins set firmly. Cure tubers briefly in cool shade before grading and cold or ventilated storage.',
  },
  {
    id: 'maize',
    cropName: 'Maize',
    scientificName: 'Zea mays',
    season: 'Kharif',
    category: 'Cereal',
    soilRequirements:
      'Deep, fertile, well-drained loam or silt loam soils (pH 5.8–7.2). Maize is sensitive to waterlogging, especially during early seedling growth.',
    climateRequirements:
      'Warm growing conditions (21°C–30°C) with abundant sunlight. Moisture stress during tasseling and silking sharply lowers grain fill.',
    waterRequirements:
      'Ensure adequate moisture at knee-high stage, tasseling, silking, and grain filling while maintaining field drainage channels during heavy rains.',
    fertilizerInformation:
      'Combine basal organic manure with soil-test based NPK and split nitrogen top-dressing before knee-high and pre-tasseling stages; address zinc deficiency if indicated by soil testing.',
    commonDiseases: [
      'Turcicum Leaf Blight',
      'Maydis Leaf Blight',
      'Downy Mildew',
      'Stalk Rot',
    ],
    commonPests: [
      'Fall Armyworm (Spodoptera frugiperda)',
      'Spotted Stem Borer',
      'Shoot Fly',
      'Cob Borer',
    ],
    cropMaintenance:
      'Keep fields weed-free for the first 35 days, scout whorls early for Fall Armyworm frass, intercrop with legumes where suitable, and earth up rows to prevent lodging.',
    harvestingInformation:
      'Harvest when husks dry and turn straw-colored and kernels show a black layer at the base. Dry cobs thoroughly before shelling to avoid storage molds.',
  },
  {
    id: 'cotton',
    cropName: 'Cotton',
    scientificName: 'Gossypium hirsutum',
    season: 'Kharif',
    category: 'Cash Crop',
    soilRequirements:
      'Deep black cotton soils (Vertisols) or well-drained alluvial loams with pH 6.0–8.0 and good moisture-holding capacity.',
    climateRequirements:
      'Long frost-free warm season (25°C–35°C) with bright sunshine during boll opening and dry weather at picking.',
    waterRequirements:
      'Moderate water requirement; prioritize irrigation during square formation, flowering, and boll development while preventing standing water.',
    fertilizerInformation:
      'Integrate compost or neem cake at land preparation with soil-test guided NPK and micronutrients (magnesium/boron if deficient). Avoid excess nitrogen that fuels sucking pests.',
    commonDiseases: [
      'Cotton Leaf Curl Disease',
      'Bacterial Blight (Angular Leaf Spot)',
      'Alternaria Leaf Spot',
      'Fusarium Wilt',
    ],
    commonPests: [
      'Pink Bollworm',
      'Whitefly',
      'Jassids (Leafhoppers)',
      'Thrips',
    ],
    cropMaintenance:
      'Use pheromone traps for bollworm monitoring, conserve natural predators like ladybird beetles and lacewings, remove crop residue after final picking, and practice crop rotation.',
    harvestingInformation:
      'Pick clean, fully burst bolls during dry morning hours in multiple pickings. Store seed cotton away from moisture and contaminants to preserve fiber grade.',
  },
  {
    id: 'sugarcane',
    cropName: 'Sugarcane',
    scientificName: 'Saccharum officinarum',
    season: 'Year-round',
    category: 'Cash Crop',
    soilRequirements:
      'Deep, rich loamy soils with good drainage, high organic matter, and pH 6.5–7.5.',
    climateRequirements:
      'Tropical to subtropical climate with warm humid growth phase (26°C–33°C) and cooler, dry ripening period to maximize sucrose accumulation.',
    waterRequirements:
      'High total water requirement over 10–14 months; drip irrigation and trash mulching significantly cut evaporation and maintain steady soil moisture.',
    fertilizerInformation:
      'Apply bulky organic manures, press mud, or biofertilizers (Azotobacter/PSB) alongside soil-test guided split nutrition through tillering and grand growth phases.',
    commonDiseases: [
      'Red Rot',
      'Smut',
      'Wilt',
      'Grassy Shoot Disease',
    ],
    commonPests: [
      'Early Shoot Borer',
      'Top Borer',
      'Pyrilla (Leafhopper)',
      'Woolly Aphid',
    ],
    cropMaintenance:
      'Select healthy disease-free setts, practice detrashing and propping to prevent lodging, mulch inter-rows with cane trash, and use biological control such as Trichogramma cards.',
    harvestingInformation:
      'Harvest at peak maturity (verified by Brix reading where available) by cutting stalks cleanly at ground level and delivering promptly to avoid sucrose inversion.',
  },
  {
    id: 'ragi',
    cropName: 'Ragi (Finger Millet)',
    scientificName: 'Eleusine coracana',
    season: 'Kharif',
    category: 'Millet',
    soilRequirements:
      'Red loams, sandy loams, and moderately fertile well-drained soils (pH 5.0–7.5). Tolerates marginal soils better than many cereals.',
    climateRequirements:
      'Hardy tropical and subtropical crop thriving at 24°C–32°C with moderate rainfall; well suited to rainfed dryland agriculture.',
    waterRequirements:
      'Low to moderate water demand. Supplemental irrigation during flowering and grain filling stabilizes yield during dry spells.',
    fertilizerInformation:
      'Responds strongly to farmyard manure, compost, and Azospirillum/PSB biofertilizers supplemented with modest soil-test based nutrients.',
    commonDiseases: [
      'Finger Millet Blast (Leaf, Neck, and Finger Blast)',
      'Seedling Blight',
      'Downy Mildew',
    ],
    commonPests: [
      'Pink Stem Borer',
      'Aphids',
      'Earhead Caterpillar',
      'Cutworms',
    ],
    cropMaintenance:
      'Sow blast-tolerant cultivars, thin dense stands for airflow, keep fields weed-free during the first month, and rotate with pulses like pigeonpea or cowpea.',
    harvestingInformation:
      'Harvest earheads when they turn brown and grains separate easily when rubbed. Sun-dry well before threshing; ragi stores reliably for long periods.',
  },
  {
    id: 'groundnut',
    cropName: 'Groundnut',
    scientificName: 'Arachis hypogaea',
    season: 'Kharif',
    category: 'Oilseed',
    soilRequirements:
      'Light, well-drained sandy loam or red loam soils (pH 6.0–7.0) rich in calcium so pegs penetrate easily and pods develop cleanly.',
    climateRequirements:
      'Warm frost-free climate (25°C–32°C) with moderate well-distributed rainfall and dry weather during harvest.',
    waterRequirements:
      'Critical moisture stages are flowering, pegging, and pod filling. Avoid waterlogging, which encourages root rot and collar rot.',
    fertilizerInformation:
      'Being a legume, inoculate seed with Rhizobium biofertilizer. Apply organic manure and soil-test guided phosphorus, potassium, and gypsum (for calcium and sulfur during pegging).',
    commonDiseases: [
      'Tikka Leaf Spot (Early and Late)',
      'Rust',
      'Collar Rot',
      'Bud Necrosis Virus',
    ],
    commonPests: [
      'Leaf Miner',
      'White Grub',
      'Tobacco Caterpillar (Spodoptera)',
      'Aphids and Thrips',
    ],
    cropMaintenance:
      'Avoid disturbing soil after pegging begins, manage early weeds, scout lower leaves for Tikka spots, and follow cereal-legume crop rotation.',
    harvestingInformation:
      'Harvest when 75–80% of pods show inner shell darkening and leaves begin yellowing. Dry pods rapidly to low moisture to prevent aflatoxin contamination.',
  },
  {
    id: 'chilli',
    cropName: 'Chilli',
    scientificName: 'Capsicum annuum',
    season: 'Year-round',
    category: 'Spice',
    soilRequirements:
      'Well-drained loamy soils rich in organic matter (pH 6.0–7.0). Strict drainage is essential to prevent root wilt.',
    climateRequirements:
      'Warm humid weather (20°C–30°C) for vegetative growth and dry warm spells during fruit ripening and drying.',
    waterRequirements:
      'Light, frequent irrigation via drip or shallow furrows. Excess moisture promotes damping-off, Phytophthora blight, and flower drop.',
    fertilizerInformation:
      'Incorporate vermicompost or neem cake prior to transplanting, followed by balanced soil-test guided nutrition supporting continuous flowering and fruiting.',
    commonDiseases: [
      'Anthracnose (Fruit Rot / Dieback)',
      'Chilli Leaf Curl Complex',
      'Powdery Mildew',
      'Damping-Off',
    ],
    commonPests: [
      'Thrips',
      'Yellow Mites',
      'Aphids',
      'Fruit Borer',
    ],
    cropMaintenance:
      'Raise healthy seedlings under insect-proof nets, use blue/yellow sticky traps for thrips and whiteflies, and apply neem-based preventive sprays early in the season.',
    harvestingInformation:
      'Pick green chillies when fully developed and firm, or harvest ripe red chillies at full color and dry hygienically on clean surfaces to retain color and pungency.',
  },
];

export const FERTILIZERS_DATA: FertilizerRecord[] = [
  {
    id: 'urea',
    name: 'Urea',
    category: 'Synthetic Nitrogen',
    nutrientsSupplied: 'Nitrogen (N — 46% grade)',
    benefits: [
      'Supports rapid leafy vegetative growth and chlorophyll formation.',
      'Corrects confirmed nitrogen deficiency symptoms such as uniform yellowing of older leaves.',
      'High nutrient concentration makes transport and split application practical.',
    ],
    generalUsageInstructions:
      'Apply only according to a laboratory soil test report or local agricultural extension schedule, typically in split doses during active vegetative growth rather than all at once. Incorporate lightly into moist soil to minimize volatilization loss. Never guess or exceed recommended application rates.',
    organicAlternatives: ['Vermicompost', 'Farmyard Manure (FYM)', 'Green Manuring (Dhaincha / Sunnhemp)', 'Neem Cake Coated Organic Blends', 'Rhizobium / Azotobacter Biofertilizers'],
    safetyPrecautions: [
      'Avoid over-application: excess nitrogen weakens stems, increases pest attraction, and leaches into groundwater.',
      'Store bags dry off the floor, away from heat and moisture.',
      'Wash hands thoroughly after handling and keep away from drinking water sources.',
    ],
    suitableStages: ['Vegetative Growth', 'Tillering / Branching'],
    targetProblems: ['Nitrogen Deficiency', 'Yellowing Lower Leaves', 'Stunted Vegetative Growth'],
  },
  {
    id: 'dap',
    name: 'DAP (Di-Ammonium Phosphate)',
    category: 'Synthetic Phosphate',
    nutrientsSupplied: 'Nitrogen (N — 18%) and Phosphorus (P2O5 — 46%)',
    benefits: [
      'Encourages strong early root establishment and seedling vigor.',
      'Supports energy transfer, flowering initiation, and early tillering.',
      'Provides starter nitrogen alongside concentrated phosphorus.',
    ],
    generalUsageInstructions:
      'Usually applied as a basal dressing near the root zone at sowing or transplanting based on soil-test phosphorus status. Avoid direct contact with germinating seeds. Follow local extension or verified product label directions rather than fixed guesses.',
    organicAlternatives: ['Phosphate Solubilizing Bacteria (PSB)', 'Rock Phosphate with Compost', 'Bone Meal (where permitted)', 'Enriched Vermicompost'],
    safetyPrecautions: [
      'Do not over-apply phosphorus; excess phosphorus can lock up zinc and iron uptake in soils.',
      'Wear gloves when handling granular fertilizer and avoid inhaling dust.',
      'Prevent runoff into ponds and streams to protect aquatic ecosystems.',
    ],
    suitableStages: ['Land Preparation / Basal', 'Seedling Establishment'],
    targetProblems: ['Phosphorus Deficiency', 'Purplish Leaf Discoloration', 'Weak Root Growth'],
  },
  {
    id: 'npk',
    name: 'NPK Complex Fertilizers',
    category: 'Balanced Synthetic',
    nutrientsSupplied: 'Balanced Nitrogen (N), Phosphorus (P), and Potassium (K) in labeled grade ratios',
    benefits: [
      'Delivers primary macronutrients uniformly in a single balanced application.',
      'Supports overall crop vigor across root, foliage, and reproductive growth.',
      'Reduces uneven nutrient distribution compared with unmixed single-nutrient spreading.',
    ],
    generalUsageInstructions:
      'Choose the specific NPK grade recommended by your soil health card or agricultural advisor for the crop and stage. Apply to moist soil and incorporate gently. Always verify the nutrient grade printed on the bag label.',
    organicAlternatives: ['Well-Decomposed Compost + Wood Ash', 'Vermicompost + Biofertilizer Consortium', 'Enriched Farmyard Manure'],
    safetyPrecautions: [
      'Match grade to soil test results; avoid applying unneeded nutrients.',
      'Keep fertilizer granules off wet foliage to prevent leaf scorch.',
      'Store sealed in a cool, dry shelter away from children and livestock.',
    ],
    suitableStages: ['Land Preparation / Basal', 'Vegetative Growth', 'Flowering & Fruiting'],
    targetProblems: ['General Nutrient Imbalance', 'Poor Overall Vigor', 'Multi-Nutrient Deficiency'],
  },
  {
    id: 'potash',
    name: 'Potash (MOP / SOP)',
    category: 'Synthetic Potassium',
    nutrientsSupplied: 'Potassium (K2O — Muriate of Potash or Sulphate of Potash)',
    benefits: [
      'Strengthens stalks, improves drought and disease tolerance, and regulates water balance.',
      'Enhances fruit size, color, sugar accumulation, and tuber or grain quality.',
      'Reduces marginal leaf scorching associated with potassium shortage.',
    ],
    generalUsageInstructions:
      'Apply as basal or split dressing prior to flowering and fruit/tuber bulking according to soil-test potassium levels. For chloride-sensitive crops like potato, tomato, and chilli, consult your advisor regarding Sulphate of Potash (SOP) vs Muriate of Potash (MOP).',
    organicAlternatives: ['Potash Mobilizing Bacteria (KMB)', 'Banana Peel / Plant Residue Compost', 'Clean Wood Ash (in acidic soils only)', 'Vermicompost'],
    safetyPrecautions: [
      'Avoid applying potassium salts directly against young roots to prevent salt injury.',
      'Check soil salinity before using chloride-based potash.',
      'Use clean protective gloves and wash skin after handling.',
    ],
    suitableStages: ['Land Preparation / Basal', 'Flowering & Fruiting', 'Tuber / Grain Filling'],
    targetProblems: ['Potassium Deficiency', 'Brown Scorched Leaf Edges', 'Weak Stems / Poor Fruit Quality'],
  },
  {
    id: 'vermicompost',
    name: 'Vermicompost',
    category: 'Organic Amendment',
    nutrientsSupplied: 'Slow-release N, P, K, micronutrients, humic acids, and beneficial soil microbes',
    benefits: [
      'Improves soil crumb structure, aeration, and water-holding capacity.',
      'Boosts beneficial microbial diversity and natural root resilience.',
      'Releases nutrients gently without risking salt burn or groundwater pollution.',
    ],
    generalUsageInstructions:
      'Mix into planting beds, nursery media, or root zones during land preparation and top-dress around established plants before mulching or irrigation. Keep soil moist after application to sustain microbial activity.',
    organicAlternatives: ['Compost', 'Farmyard Manure (FYM)', 'Leaf Mold'],
    safetyPrecautions: [
      'Use fully cured, earthy-smelling vermicompost free of fresh uncomposted waste.',
      'Store in shade with slight moisture; direct sun dries out beneficial organisms.',
      'Wash hands after working with organic manures.',
    ],
    suitableStages: ['Land Preparation / Basal', 'Seedling Establishment', 'Vegetative Growth', 'Flowering & Fruiting'],
    targetProblems: ['Soil Health Decline', 'General Nutrient Imbalance', 'Organic Transition', 'Stunted Vegetative Growth'],
  },
  {
    id: 'fym',
    name: 'Farmyard Manure (FYM)',
    category: 'Organic Amendment',
    nutrientsSupplied: 'Organic carbon, slow-release N, P, K, calcium, magnesium, and trace minerals',
    benefits: [
      'Rebuilds soil organic matter and supports earthworm activity.',
      'Buffers soil pH and improves moisture retention in sandy and rainfed soils.',
      'Enhances efficiency of any supplemental mineral or biofertilizer inputs.',
    ],
    generalUsageInstructions:
      'Use only thoroughly decomposed (well-rotted) farmyard manure. Spread evenly and plough into the soil 2–3 weeks before sowing or transplanting so it integrates cleanly with soil microbes.',
    organicAlternatives: ['Compost', 'Vermicompost', 'Green Leaf Manuring'],
    safetyPrecautions: [
      'Never apply raw or fresh manure directly to growing crops—it can burn roots, carry weed seeds, and encourage grubs or pathogens.',
      'Observe hygienic waiting periods before harvesting root or leafy vegetables.',
      'Keep manure pits covered to reduce nutrient runoff during heavy rain.',
    ],
    suitableStages: ['Land Preparation / Basal'],
    targetProblems: ['Soil Health Decline', 'Low Organic Carbon', 'Organic Transition', 'Moisture Stress'],
  },
  {
    id: 'compost',
    name: 'Compost',
    category: 'Organic Amendment',
    nutrientsSupplied: 'Balanced slow-release organic macro- and micronutrients plus humus',
    benefits: [
      'Recycles crop residues and farm biomass into fertile dark humus.',
      'Reduces soil crusting, erosion, and dependency on synthetic fertilizers.',
      'Supports steady root development and suppresses several soil-borne stresses.',
    ],
    generalUsageInstructions:
      'Incorporate mature, dark, crumbly compost into the topsoil before planting or apply as a surface mulch ring around perennial and vegetable crops.',
    organicAlternatives: ['Vermicompost', 'Farmyard Manure (FYM)', 'Green Manuring'],
    safetyPrecautions: [
      'Ensure composting temperatures reached proper decomposition to neutralize weed seeds and plant pathogens.',
      'Avoid composting severely diseased crop stalks (such as bacterial wilt or smut-infected debris).',
      'Wear gloves when turning piles and keep compost heaps away from drinking wells.',
    ],
    suitableStages: ['Land Preparation / Basal', 'Vegetative Growth'],
    targetProblems: ['Soil Health Decline', 'Organic Transition', 'General Nutrient Imbalance'],
  },
  {
    id: 'neem-cake',
    name: 'Neem Cake',
    category: 'Organic Pest-Repellent Cake',
    nutrientsSupplied: 'Organic nitrogen, phosphorus, potassium, sulfur, and natural azadirachtin compounds',
    benefits: [
      'Acts as both an organic soil nutrient source and a natural deterrent against soil nematodes and root pests.',
      'Slows rapid nitrogen loss (natural nitrification inhibition) in soil.',
      'Supports healthier root zones in vegetables, cotton, chilli, and orchard crops.',
    ],
    generalUsageInstructions:
      'Mix thoroughly into topsoil during bed preparation or around the root zone prior to irrigation. Can be blended with compost or vermicompost for balanced organic soil conditioning.',
    organicAlternatives: ['Pongamia (Karanj) Cake', 'Castor Cake (non-edible)', 'Compost enriched with Trichoderma'],
    safetyPrecautions: [
      'Keep away from livestock feed; neem cake is for agricultural soil use only.',
      'Store in a dry place to prevent fungal spoilage before application.',
      'Avoid inhaling fine dust while mixing into soil.',
    ],
    suitableStages: ['Land Preparation / Basal', 'Vegetative Growth'],
    targetProblems: ['Soil Nematodes & Root Pests', 'Soil Health Decline', 'Organic Transition', 'Nitrogen Deficiency'],
  },
  {
    id: 'biofertilizers',
    name: 'Biofertilizers (Rhizobium, Azotobacter, Azospirillum, PSB, KMB)',
    category: 'Microbial Biofertilizer',
    nutrientsSupplied: 'Living beneficial microbes that fix atmospheric nitrogen or solubilize soil phosphorus and potassium',
    benefits: [
      'Unlocks existing soil phosphorus and potassium naturally for plant roots.',
      'Fixes atmospheric nitrogen biologically (especially Rhizobium in legumes like groundnut).',
      'Eco-friendly, economical, and improves long-term soil biological fertility.',
    ],
    generalUsageInstructions:
      'Use for seed treatment, seedling root dip, or soil application blended with moist compost/FYM following the verified manufacturer packet instructions and expiry date. Keep treated seeds in shade before sowing.',
    organicAlternatives: ['Vermicompost', 'Compost Tea / Jeevamrut-style microbial preparations', 'Green Manuring'],
    safetyPrecautions: [
      'Never mix live biofertilizers directly with chemical fungicides, insecticides, or concentrated synthetic fertilizers.',
      'Check expiry dates and store packets in a cool, shaded place away from direct sunlight.',
      'Match the microbial strain to the crop (for example, Rhizobium for legumes, Azospirillum for cereals and millets).',
    ],
    suitableStages: ['Seed Treatment', 'Land Preparation / Basal', 'Seedling Establishment'],
    targetProblems: ['Nitrogen Deficiency', 'Phosphorus Deficiency', 'Organic Transition', 'Soil Health Decline'],
  },
];

export interface PestDiseaseGuide {
  id: string;
  name: string;
  type: 'Pest' | 'Disease';
  affectedCrops: string[];
  visibleSymptoms: string[];
  preventiveMeasures: string[];
  biologicalControl: string[];
  ipmSteps: string[];
  responsibleTreatmentGuidance: string;
}

export const PEST_DISEASE_DATA: PestDiseaseGuide[] = [
  {
    id: 'aphids',
    name: 'Aphids (Sap-Sucking Insects)',
    type: 'Pest',
    affectedCrops: ['Wheat', 'Potato', 'Chilli', 'Groundnut', 'Ragi', 'Cotton'],
    visibleSymptoms: [
      'Clusters of tiny green, black, or yellow soft-bodied insects on tender shoots and leaf undersides.',
      'Curled, puckered, or distorted young leaves.',
      'Sticky honeydew coating on leaves followed by black sooty mold.',
    ],
    preventiveMeasures: [
      'Avoid excessive nitrogen fertilizer that produces overly succulent foliage.',
      'Remove alternate weed hosts along field borders.',
      'Install yellow sticky traps early to detect winged migrant aphids.',
    ],
    biologicalControl: [
      'Conserve natural predators including ladybird beetles (Coccinellids), lacewings, and hoverfly larvae.',
      'Apply neem-based botanical formulations early when colonies first appear.',
    ],
    ipmSteps: [
      'Scout tender shoot tips twice weekly and count colonies before acting.',
      'Use strong water jets or soap/neem botanicals on localized hotspots before broad spraying.',
      'Only escalate to targeted approved treatments if economic thresholds are exceeded and natural predators are insufficient.',
    ],
    responsibleTreatmentGuidance:
      'Consult your local Krishi Vigyan Kendra or certified agricultural officer if outbreaks persist. If a registered product is required, follow the official product label strictly for target crop, protective gear, and pre-harvest interval; never apply unverified mixtures or invented dosages.',
  },
  {
    id: 'whitefly',
    name: 'Whitefly (Bemisia tabaci)',
    type: 'Pest',
    affectedCrops: ['Tomato', 'Cotton', 'Chilli'],
    visibleSymptoms: [
      'Clouds of tiny white moth-like flies rising when plants are shaken.',
      'Yellow mottling, leaf curling, and stunted new shoots (vector for Leaf Curl Virus).',
      'Sticky honeydew deposits and sooty mold on lower foliage.',
    ],
    preventiveMeasures: [
      'Raise nurseries under fine insect-proof netting.',
      'Place yellow sticky cards above the canopy for monitoring and mass trapping.',
      'Uproot and destroy virus-infected plants early to reduce spread.',
    ],
    biologicalControl: [
      'Encourage parasitoid wasps (Encarsia spp.) and predatory lacewings.',
      'Use neem oil or entomopathogenic fungi (Beauveria bassiana / Lecanicillium lecanii) per verified product label.',
    ],
    ipmSteps: [
      'Avoid broad-spectrum synthetic pyrethroids that wipe out natural enemies and trigger whitefly resurgence.',
      'Plant tall border barrier crops like maize or sorghum around sensitive vegetables.',
      'Rotate approved modes of action only when scouting shows rising nymph counts.',
    ],
    responsibleTreatmentGuidance:
      'Preventive barrier and neem-based IPM is far more effective than late rescue spraying. Always verify local agricultural recommendations and label directions before purchasing any pest control input.',
  },
  {
    id: 'fall-armyworm',
    name: 'Fall Armyworm (Spodoptera frugiperda)',
    type: 'Pest',
    affectedCrops: ['Maize', 'Sugarcane', 'Ragi'],
    visibleSymptoms: [
      'Window-pane scraping on young leaves followed by ragged holes in whorls.',
      'Sawdust-like moist frass pellets inside the maize funnel.',
      'Caterpillars with an inverted Y mark on the head and four distinct spots on the tail segment.',
    ],
    preventiveMeasures: [
      'Practice deep summer ploughing to expose pupae to sunlight and birds.',
      'Sow uniformly within a neighborhood window and install pheromone traps at emergence.',
      'Intercrop maize with legumes (cowpea or beans) to attract beneficial insects.',
    ],
    biologicalControl: [
      'Release egg parasitoids (Trichogramma pretiosum) and encourage earwigs and predatory wasps.',
      'Apply registered Bacillus thuringiensis (Bt) or Metarhizium rileyi / neem azadirachtin formulations targeting young larvae inside whorls.',
    ],
    ipmSteps: [
      'Scout 20 consecutive plants across five spots weekly; act while larvae are small (1st–2nd instar).',
      'Hand-crush egg masses and young larvae in small plots.',
      'Avoid spraying mature crops unnecessarily once tassels emerge and ears harden.',
    ],
    responsibleTreatmentGuidance:
      'Early detection inside the leaf whorl is critical. Follow state agricultural university IPM advisories and verified product labels strictly, wearing full protective equipment.',
  },
  {
    id: 'stem-borer',
    name: 'Stem Borer & Fruit Borer Complex',
    type: 'Pest',
    affectedCrops: ['Rice', 'Maize', 'Sugarcane', 'Tomato', 'Cotton', 'Chilli'],
    visibleSymptoms: [
      'Dried central shoots ("dead hearts") during vegetative growth.',
      'Empty white panicles ("white ears") in rice or circular bore holes with frass in fruits and bolls.',
      'Internal tunneling inside stems causing plants to lodge or wilt.',
    ],
    preventiveMeasures: [
      'Clip seedling leaf tips before transplanting rice where egg masses cluster.',
      'Install species-specific pheromone traps and bird perches in fields.',
      'Destroy stubbles and crop residues after harvest to break carryover cycles.',
    ],
    biologicalControl: [
      'Use Trichogramma egg parasitoid cards timed to moth trap catches.',
      'Use registered Bacillus thuringiensis (Bt) or Nuclear Polyhedrosis Virus (HaNPV) for fruit borers as per label.',
    ],
    ipmSteps: [
      'Base decisions on pheromone trap counts and dead-heart percentages rather than calendar sprays.',
      'Remove and safely destroy bored fruits or infested shoots immediately.',
      'Preserve field spiders, dragonflies, and parasitoid wasps by avoiding unnecessary broad sprays.',
    ],
    responsibleTreatmentGuidance:
      'Once borers enter stems or fruits, sprays are far less effective. Time preventive biological and IPM actions to moth flight periods and follow certified agricultural extension guidance.',
  },
  {
    id: 'early-late-blight',
    name: 'Early Blight & Late Blight',
    type: 'Disease',
    affectedCrops: ['Tomato', 'Potato'],
    visibleSymptoms: [
      'Early Blight: dark brown concentric target-ring spots starting on older lower leaves with yellow halos.',
      'Late Blight: rapidly expanding water-soaked dark blotches on leaves and stems with white fuzzy mold underneath during cool, humid weather.',
      'Dark sunken lesions on tomato fruits or brown dry rot in potato tubers.',
    ],
    preventiveMeasures: [
      'Use certified disease-free seed tubers and resistant cultivars.',
      'Irrigate at soil level (drip/furrow), avoid evening overhead watering, and space plants for quick leaf drying.',
      'Rotate away from tomato and potato for 2–3 seasons and remove lower foliage touching soil.',
    ],
    biologicalControl: [
      'Treat seeds/soil with registered Trichoderma viride or Pseudomonas fluorescens biocontrol agents.',
      'Apply organic mulch to prevent soil-borne spores splashing onto lower leaves.',
    ],
    ipmSteps: [
      'Monitor weather forecasts closely—cool foggy nights with high humidity accelerate Late Blight.',
      'Prune and bag infected lower leaves away from compost piles.',
      'Seek local extension guidance immediately if Late Blight lesions appear, using only approved protective treatments per label.',
    ],
    responsibleTreatmentGuidance:
      'Confirm whether spots are Early or Late Blight before acting, as Late Blight spreads rapidly in humid weather. Always follow label safety rules and pre-harvest intervals.',
  },
  {
    id: 'blast-leaf-spot',
    name: 'Blast & Fungal Leaf Spots (Tikka / Brown Spot)',
    type: 'Disease',
    affectedCrops: ['Rice', 'Ragi', 'Groundnut', 'Cotton'],
    visibleSymptoms: [
      'Blast: spindle- or diamond-shaped lesions with gray centers and dark brown borders on leaves or blackened panicle necks.',
      'Tikka / Leaf Spot: circular dark brown to black spots surrounded by yellow rings on lower leaves leading to premature leaf drop.',
    ],
    preventiveMeasures: [
      'Choose locally recommended tolerant or resistant varieties.',
      'Avoid excessive nitrogen fertilization and overly dense planting.',
      'Use clean healthy seed and ensure balanced potassium and organic soil health.',
    ],
    biologicalControl: [
      'Use approved Pseudomonas fluorescens or Trichoderma seed and foliar biocontrol applications as guided on verified labels.',
    ],
    ipmSteps: [
      'Inspect fields during humid dew-heavy mornings and after prolonged cloudy spells.',
      'Improve airflow and drainage to shorten leaf wetness duration.',
      'Consult agricultural extension advisors before selecting targeted disease management inputs.',
    ],
    responsibleTreatmentGuidance:
      'Nutrient imbalance and prolonged leaf wetness worsen fungal leaf spots. Address cultural practices alongside verified local extension advisories.',
  },
  {
    id: 'thrips-mites',
    name: 'Thrips & Mites (Leaf Curl Complex)',
    type: 'Pest',
    affectedCrops: ['Chilli', 'Cotton', 'Tomato', 'Groundnut'],
    visibleSymptoms: [
      'Thrips: upward boat-shaped curling of leaves with silvery streaks on undersides.',
      'Mites: downward curling of leaves, bronzing, stunted petioles, and fine webbing under leaves.',
      'Flower drop and scarred or malformed fruits.',
    ],
    preventiveMeasures: [
      'Install blue sticky traps for thrips monitoring and maintain adequate soil moisture during hot dry spells.',
      'Intercrop with border crops and remove weed hosts.',
      'Inspect leaf undersides with a hand lens before choosing any control method (thrips and mites require different management).',
    ],
    biologicalControl: [
      'Conserve predatory mites (Amblyseius spp.), anthocorid bugs, and lacewings.',
      'Apply neem seed kernel extract (NSKE) or approved botanical oils early in the infestation.',
    ],
    ipmSteps: [
      'Distinguish upward curling (thrips) from downward curling (mites) so you do not apply ineffective sprays.',
      'Avoid repeated synthetic sprays that trigger mite outbreaks.',
      'Follow verified extension IPM schedules and respect pre-harvest intervals strictly.',
    ],
    responsibleTreatmentGuidance:
      'Misidentifying mites as insects often worsens outbreaks. Verify with a magnifying lens or local agricultural officer and rely on IPM and verified label directions.',
  },
];

export interface OrganicMethod {
  id: string;
  title: string;
  category: 'Soil Fertility' | 'Natural Pest Control' | 'Ecological Practice';
  description: string;
  preparation: string[];
  benefits: string[];
  usage: string;
  precautions: string[];
}

export const ORGANIC_FARMING_METHODS: OrganicMethod[] = [
  {
    id: 'vermicomposting',
    title: 'Vermicomposting',
    category: 'Soil Fertility',
    description:
      'Biological conversion of crop residues, kitchen greens, and partially decomposed animal dung into nutrient-rich humus using surface-dwelling earthworms such as Eisenia fetida.',
    preparation: [
      'Select a shaded, cool, well-drained concrete or HDPE vermibed away from standing rainwater.',
      'Lay a base bedding layer of shredded dry leaves or straw followed by moist pre-composted cow dung and organic waste.',
      'Introduce healthy composting earthworms and maintain 50–60% moisture (feels like a wrung sponge) covered with breathable jute cloth.',
      'Harvest dark, granular castings after 45–60 days by heaping compost in light so worms migrate downward.',
    ],
    benefits: [
      'Enriches soil with humic substances, micronutrients, and beneficial bacteria.',
      'Improves soil porosity, root aeration, and moisture retention.',
      'Turns farm organic waste into a zero-burn, high-value soil conditioner.',
    ],
    usage:
      'Mix into nursery beds, apply in planting pits before sowing/transplanting, or side-dress around vegetable and fruit crops before light irrigation.',
    precautions: [
      'Never add fresh hot manure, plastics, glass, oily food, or heavily citrus/salty waste that harms earthworms.',
      'Protect beds from direct harsh sunlight, ants, and waterlogging.',
    ],
  },
  {
    id: 'compost-preparation',
    title: 'Compost Preparation',
    category: 'Soil Fertility',
    description:
      'Controlled aerobic decomposition of carbon-rich dry biomass ("browns") and nitrogen-rich green residues ("greens") into stable dark organic humus.',
    preparation: [
      'Alternate layers of dry chopped crop stalks/straw (carbon) with green weeds, legume residues, and dung slurry (nitrogen).',
      'Keep the heap moist and aerated by turning every 2–3 weeks so aerobic microbes break down material cleanly.',
      'Allow 8–12 weeks until the pile cools, darkens, and smells earthy like forest soil.',
    ],
    benefits: [
      'Eliminates stubble burning while restoring soil organic carbon.',
      'Stabilizes soil temperature and reduces erosion on sloped fields.',
      'Provides steady, non-leaching nutrition across the full crop cycle.',
    ],
    usage:
      'Spread across fields before final ploughing or apply as surface mulch around crop rows.',
    precautions: [
      'Do not include seeds of aggressive perennial weeds or plants infected with severe wilt/smut diseases.',
      'Avoid overly wet, foul-smelling anaerobic piles by adding dry straw and turning.',
    ],
  },
  {
    id: 'farmyard-manure',
    title: 'Farmyard Manure (FYM)',
    category: 'Soil Fertility',
    description:
      'Traditional decomposed mixture of livestock dung, urine-soaked bedding straw, and fodder leftovers cured in covered pits or trenches.',
    preparation: [
      'Collect daily dung and soiled bedding into a shaded trench or pit lined to prevent nutrient seepage.',
      'Layer evenly, keep moderately moist, and cover with a thin soil layer once full to reduce nitrogen volatilization.',
      'Allow 4–6 months of complete decomposition until friable and odor-free.',
    ],
    benefits: [
      'Rebuilds soil organic matter and supports earthworms and mycorrhizal fungi.',
      'Improves water infiltration in heavy clay and water retention in sandy soils.',
      'Reduces synthetic fertilizer dependency over successive seasons.',
    ],
    usage:
      'Incorporate evenly into soil 2–3 weeks prior to sowing or transplanting.',
    precautions: [
      'Avoid using raw uncomposted manure, which can scorch seedlings and introduce white grubs or weed seeds.',
      'Site manure pits downslope and away from household water wells.',
    ],
  },
  {
    id: 'biofertilizers',
    title: 'Biofertilizers',
    category: 'Soil Fertility',
    description:
      'Certified carrier-based or liquid preparations of living beneficial microorganisms (Rhizobium, Azotobacter, Azospirillum, PSB, KMB) that enhance nutrient availability.',
    preparation: [
      'Purchase fresh, quality-tested packets from trusted agricultural universities or certified suppliers and check expiry dates.',
      'For seed treatment, mix biofertilizer with cooled jaggery solution to coat seeds gently in shade.',
      'For soil application, blend with moist compost or FYM just before spreading in furrows.',
    ],
    benefits: [
      'Fixes atmospheric nitrogen naturally and unlocks bound soil phosphorus and potassium.',
      'Produces root-promoting growth factors that strengthen seedling vigor.',
      'Low cost and safe for soil organisms and groundwater.',
    ],
    usage:
      'Apply as seed coating, seedling root dip, or compost-mixed basal soil dressing matched to the crop family.',
    precautions: [
      'Never expose biofertilizer packets or treated seeds to direct midday sun.',
      'Keep strictly separate from chemical fungicides, insecticides, and concentrated synthetic fertilizers.',
    ],
  },
  {
    id: 'biopesticides',
    title: 'Biopesticides',
    category: 'Natural Pest Control',
    description:
      'Naturally derived pest and disease control agents including beneficial fungi (Trichoderma, Beauveria, Metarhizium), bacteria (Bacillus thuringiensis, Pseudomonas fluorescens), and insect viruses (NPV).',
    preparation: [
      'Verify the specific target pest or disease and choose a registered biocontrol formulation suited to it.',
      'Prepare spray mixtures with clean, non-chlorinated water following verified label directions.',
      'Apply during cool late-afternoon hours to protect living microbes from harsh UV light.',
    ],
    benefits: [
      'Targets specific pests while sparing honeybees, earthworms, and natural predators.',
      'Leaves minimal to zero harmful chemical residue on harvested food.',
      'Prevents rapid pest resistance buildup when integrated into IPM.',
    ],
    usage:
      'Use preventively as seed/soil treatments (Trichoderma, Pseudomonas) or early foliar sprays against young caterpillars and sucking pests.',
    precautions: [
      'Always read expiry dates and storage temperature requirements.',
      'Do not tank-mix microbial biopesticides with incompatible chemical fungicides or bactericides.',
    ],
  },
  {
    id: 'neem-based-control',
    title: 'Neem-Based Pest Control',
    category: 'Natural Pest Control',
    description:
      'Botanical pest management using Neem Seed Kernel Extract (NSKE), cold-pressed neem oil formulations, and neem cake containing natural azadirachtin.',
    preparation: [
      'For traditional NSKE, clean dried neem kernels, crush coarsely, soak overnight in clean water tied in a cloth pouch, and filter thoroughly before using.',
      'For commercial neem formulations, follow the verified product label and use a gentle emulsifier if specified.',
      'Spray thoroughly onto leaf undersides during cool evening hours.',
    ],
    benefits: [
      'Acts as a feeding deterrent, repellent, and insect growth regulator against aphids, whiteflies, leaf miners, and young caterpillars.',
      'Breaks down naturally in sunlight without lingering toxic residues.',
      'Safe for most beneficial predatory insects when applied thoughtfully.',
    ],
    usage:
      'Apply preventively or at the first sign of pest activity on vegetables, pulses, cotton, and fruit crops.',
    precautions: [
      'Avoid spraying in intense midday heat, which can cause mild leaf burn on tender foliage.',
      'Avoid spraying directly on open flowers while honeybees are actively foraging.',
    ],
  },
  {
    id: 'natural-pest-control',
    title: 'Natural & Mechanical Pest Control',
    category: 'Natural Pest Control',
    description:
      'Non-chemical ecological tactics including sticky traps, pheromone traps, trap crops, bird perches, and conservation of natural insect predators.',
    preparation: [
      'Install yellow sticky traps for whiteflies/aphids and blue traps for thrips at canopy height.',
      'Set up crop-specific pheromone traps early in the season to monitor moth arrival.',
      'Plant flowering borders (marigold, sunflower, coriander) to shelter ladybird beetles, lacewings, and parasitic wasps.',
    ],
    benefits: [
      'Provides early warning before pest populations explode.',
      'Cuts reliance on chemical sprays and protects farmer health.',
      'Builds self-regulating field biodiversity over time.',
    ],
    usage:
      'Deploy across the field from germination onward and inspect traps twice weekly.',
    precautions: [
      'Replace pheromone lures on schedule and keep sticky traps clean of dust.',
      'Avoid unnecessary broad-spectrum spraying that destroys the beneficial predators you attracted.',
    ],
  },
  {
    id: 'crop-rotation',
    title: 'Crop Rotation',
    category: 'Ecological Practice',
    description:
      'Planned seasonal sequencing of different crop families (such as cereals followed by nitrogen-fixing legumes and deep-rooted oilseeds) on the same plot.',
    preparation: [
      'Map your field plots and record which plant family grew in each season.',
      'Alternate heavy nutrient feeders (maize, rice, potato) with soil-building legumes (groundnut, pulses, green gram).',
      'Avoid planting closely related crops (like tomato, potato, chilli, and brinjal) back-to-back on the same bed.',
    ],
    benefits: [
      'Breaks life cycles of soil-borne diseases, nematodes, and host-specific pests.',
      'Balances nutrient uptake across shallow and deep root zones.',
      'Naturally boosts soil nitrogen through legume root nodules.',
    ],
    usage:
      'Plan 2–3 year seasonal rotations suited to local rainfall, market demand, and soil type.',
    precautions: [
      'Track crop botanical families carefully—switching tomato to potato does not break solanaceous blight cycles.',
    ],
  },
  {
    id: 'soil-health-improvement',
    title: 'Soil Health Improvement',
    category: 'Ecological Practice',
    description:
      'Holistic soil stewardship combining regular laboratory soil testing, organic matter restoration, mulching, cover cropping, and reduced compaction.',
    preparation: [
      'Collect representative soil samples across your field before the season and submit to a certified soil testing laboratory.',
      'Keep soil covered with crop residue mulch or living cover crops during off-seasons.',
      'Minimize heavy tillage when soil is overly wet to preserve soil aggregates.',
    ],
    benefits: [
      'Increases earthworm density, water infiltration, and drought resilience.',
      'Prevents hidden nutrient deficiencies and wasteful fertilizer spending.',
      'Builds long-term farm productivity season after season.',
    ],
    usage:
      'Review Soil Health Card data every 1–2 years and pair organic amendments with targeted soil corrections.',
    precautions: [
      'Avoid burning crop stubbles, which destroys surface organic carbon and beneficial soil microbes.',
    ],
  },
  {
    id: 'organic-farming-benefits',
    title: 'Benefits of Sustainable & Organic Farming',
    category: 'Ecological Practice',
    description:
      'Transitioning toward organic and low-external-input practices protects farmer health, cuts purchased chemical expenses, and builds resilient farm ecosystems.',
    preparation: [
      'Start step-by-step on a manageable plot while building on-farm composting and seed-saving capacity.',
      'Keep simple field diaries tracking soil inputs, pest observations, and yields.',
      'Connect with local farmer producer organizations (FPOs) or organic certification bodies if targeting premium organic markets.',
    ],
    benefits: [
      'Reduces farmer and family exposure to hazardous chemical sprays.',
      'Protects groundwater, pollinators, and beneficial wildlife.',
      'Builds fertile living soil that withstands irregular rainfall better over time.',
    ],
    usage:
      'Adopt gradually alongside Integrated Pest Management and soil-test driven nutrition for steady transition.',
    precautions: [
      'Plan a realistic 2–3 year transition period as soil biology rebuilds; avoid abrupt abandonment of monitoring.',
    ],
  },
];

export interface SafetySection {
  id: string;
  title: string;
  summary: string;
  keyRules: string[];
}

export const PESTICIDE_SAFETY_SECTIONS: SafetySection[] = [
  {
    id: 'responsible-usage',
    title: 'Responsible Pesticide Usage',
    summary:
      'Treat chemical pesticides as a last-resort tool within Integrated Pest Management (IPM), never as routine calendar spraying.',
    keyRules: [
      'First confirm the pest or disease accurately—never spray insecticides for fungal diseases or nutrient deficiencies.',
      'Prioritize resistant seeds, cultural sanitation, traps, and biological controls before considering synthetic sprays.',
      'Never invent, guess, or exceed application rates; always verify approved crop registration and official product label guidance.',
      'Avoid mixing multiple unknown chemicals in one tank unless explicitly approved by agricultural authorities and product labels.',
    ],
  },
  {
    id: 'protective-equipment',
    title: 'Personal Protective Equipment (PPE)',
    summary:
      'Skin absorption and inhalation during mixing and spraying are the highest exposure risks for farmers.',
    keyRules: [
      'Wear chemical-resistant gloves, long-sleeved shirt, full trousers, closed waterproof footwear, protective eyewear, and an appropriate respirator/mask as listed on the product label.',
      'Never eat, drink, chew tobacco, or smoke while measuring, mixing, or spraying.',
      'Wash hands, face, and body thoroughly with soap and clean water immediately after work, and launder spray clothes separately from family clothing.',
    ],
  },
  {
    id: 'label-reading',
    title: 'Correct Label Reading',
    summary:
      'The official manufacturer label and accompanying leaflet are legal safety guides—read them completely before opening any bottle.',
    keyRules: [
      'Verify the crop name, target pest/disease, toxicity color triangle/signal word, and expiry date.',
      'Follow the exact dilution, water volume, protective gear, and re-entry instructions printed on the verified label or prescribed by a local agricultural extension officer.',
      'Never buy unlabeled, repacked, or broken-seal bottles.',
    ],
  },
  {
    id: 'safe-storage',
    title: 'Safe Storage Practices',
    summary:
      'Proper storage prevents accidental poisoning of children, family members, and livestock.',
    keyRules: [
      'Store products strictly in their original, tightly closed labeled containers—never transfer into beverage bottles or food jars.',
      'Keep in a cool, dry, ventilated, locked cabinet or separate farm store away from living areas, food grains, and animal feed.',
      'Keep dry powder formulations above liquid bottles to prevent contamination if a leak occurs.',
    ],
  },
  {
    id: 'container-disposal',
    title: 'Safe Container Disposal',
    summary:
      'Empty pesticide containers still hold hazardous residues and must never be reused for water or food.',
    keyRules: [
      'Triple-rinse empty containers immediately during spray preparation and pour the rinse water into the spray tank (never into drains or streams).',
      'Puncture or crush rinsed empty containers so they cannot be reused, and return them to authorized collection centers or dispose according to local environmental regulations.',
      'Never burn pesticide plastics in open fires or dump leftover spray mix near wells or canals.',
    ],
  },
  {
    id: 'environmental-protection',
    title: 'Environmental & Pollinator Protection',
    summary:
      'Thoughtful timing and spray care protect honeybees, fish, soil life, and neighboring fields.',
    keyRules: [
      'Never spray during strong winds (which cause drift) or immediately before heavy rain (which washes chemicals into waterways).',
      'Protect honeybees and pollinators by avoiding sprays on blooming crops during daytime foraging hours.',
      'Maintain untreated buffer strips near ponds, streams, wells, and residential areas.',
    ],
  },
  {
    id: 'pre-harvest-intervals',
    title: 'Pre-Harvest Intervals (PHI)',
    summary:
      'The Pre-Harvest Interval is the mandatory waiting period between the final application and safe crop harvest.',
    keyRules: [
      'Check the exact PHI stated on the verified product label before spraying crops approaching harvest.',
      'Record the date and product applied in a simple farm logbook so harvesting never happens early.',
      'Respecting PHI protects consumers, farm families, and market acceptance of your produce.',
    ],
  },
  {
    id: 'integrated-pest-management',
    title: 'Integrated Pest Management (IPM) Hierarchy',
    summary:
      'Combine preventive, mechanical, biological, and selective measures to keep pests below damaging levels sustainably.',
    keyRules: [
      'Step 1 — Prevention: Healthy soil, crop rotation, clean seeds, and balanced nutrition.',
      'Step 2 — Monitoring: Weekly field scouting, pheromone traps, and sticky cards.',
      'Step 3 — Biological & Mechanical Controls: Hand removal, neem botanicals, Trichoderma, Bt, and conserving natural predators.',
      'Step 4 — Responsible Targeted Intervention: Only when thresholds are crossed, using the least-hazardous approved option per label.',
    ],
  },
];
