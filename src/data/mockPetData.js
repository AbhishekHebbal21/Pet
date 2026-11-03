// ============================================================================
// PetPulse - Core Mock Dataset
// All application initial state is decoupled and cleanly defined here.
// ============================================================================

export const initialPets = [
  {
    id: 'pet-1',
    name: 'Max',
    species: 'Dog',
    breed: 'Golden Retriever',
    age: '3 years 2 mos',
    birthDate: '2023-04-12',
    gender: 'Male (Neutered)',
    neutered: true,
    bcsScore: 5,
    activityLevel: 'High',
    rabiesTagNumber: 'TAG-2025-98402',
    microchipBarcode: '985141002348912',
    temperament: ['Gentle & Loving', 'Ball Obsessed', 'Water Enthusiast', 'Friendly with Dogs'],
    neutered: true,
    bcsScore: 5, // Body condition score (1-9 scale, 5 is ideal)
    activityLevel: 'High',
    rabiesTagNumber: 'TAG-2025-98402',
    microchipBarcode: '985141002348912',
    temperament: ['Gentle & Loving', 'Ball Obsessed', 'Water Enthusiast', 'Friendly with Dogs'],
    weight: 32.4,
    idealWeightRange: [29.0, 34.0],
    weightUnit: 'kg',
    microchipId: '985141002348912',
    collarColor: 'Forest Pine',
    photo: 'https://images.unsplash.com/photo-1552053831-71594a27632d?auto=format&fit=crop&w=800&q=80',
    status: 'Healthy',
    bloodType: 'DEA 1.1 Negative',
    allergies: ['Chicken protein (mild rash)', 'Flea bite hypersensitivity'],
    chronicConditions: ['None'],
    diet: 'Royal Canin Golden Retriever Adult (2.5 cups / twice daily)',
    insurancePolicy: 'HealthyPaws #HP-849201 (90% Co-pay)',
    insuranceDetails: {
      provider: 'HealthyPaws',
      policyNumber: 'HP-849201',
      coPay: '90%',
      deductible: '$250 / yr',
      status: 'Active',
      claimPhone: '+1 (800) 453-4054',
    },
    owner: {
      name: 'Vipin Sharma',
      phone: '+1 (555) 382-9014',
      email: 'vipin.dev@petcare.io',
      address: '742 Evergreen Terrace, Springfield, OR',
      emergencyContact: 'Sarah Sharma (+1 555-382-9015)',
    },
    qrCodeId: 'PULSE-MAX-98514',
  },
  {
    id: 'pet-2',
    name: 'Luna',
    species: 'Cat',
    breed: 'Persian Longhair',
    age: '2 years 6 mos',
    birthDate: '2024-01-18',
    gender: 'Female (Spayed)',
    neutered: true,
    bcsScore: 5,
    activityLevel: 'Moderate',
    rabiesTagNumber: 'TAG-2025-5510',
    microchipBarcode: '985141005928172',
    temperament: ['Quiet & Royal', 'Sunbeam Chaser', 'Cuddle on Own Terms', 'Loves Combing'],
    weight: 4.1,
    idealWeightRange: [3.8, 4.5],
    weightUnit: 'kg',
    microchipId: '985141005928172',
    collarColor: 'Warm Caramel',
    photo: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&w=800&q=80',
    status: 'Healthy',
    bloodType: 'Type A',
    allergies: ['Dust mites', 'Corn gluten'],
    chronicConditions: ['Sensitive tear ducts (requires daily saline wipe)'],
    diet: "Hill's Science Diet Indoor Hairball Control (1/2 cup + 1 wet pouch)",
    insurancePolicy: 'Trupanion #TR-391820 (Full Coverage)',
    insuranceDetails: {
      provider: 'Trupanion',
      policyNumber: 'TR-391820',
      coPay: '100%',
      deductible: '$200 / condition',
      status: 'Active',
      claimPhone: '+1 (888) 878-7264',
    },
    owner: {
      name: 'Vipin Sharma',
      phone: '+1 (555) 382-9014',
      email: 'vipin.dev@petcare.io',
      address: '742 Evergreen Terrace, Springfield, OR',
      emergencyContact: 'Sarah Sharma (+1 555-382-9015)',
    },
    qrCodeId: 'PULSE-LUNA-59281',
  },
  {
    id: 'pet-3',
    name: 'Milo',
    species: 'Dog',
    breed: 'French Bulldog',
    age: '1 year 8 mos',
    birthDate: '2024-11-05',
    gender: 'Male',
    neutered: false,
    bcsScore: 6,
    activityLevel: 'Medium-Low',
    rabiesTagNumber: 'TAG-2025-0041',
    microchipBarcode: '985141007721094',
    temperament: ['Playful Clown', 'Snore Champion', 'Loyal Shadow', 'Treat Driven'],
    neutered: false,
    bcsScore: 6, // Slightly sturdy
    activityLevel: 'Medium-Low',
    rabiesTagNumber: 'TAG-2025-0041',
    microchipBarcode: '985141007721094',
    temperament: ['Playful Clown', 'Snore Champion', 'Loyal Shadow', 'Treat Driven'],
    weight: 12.8,
    idealWeightRange: [11.0, 13.5],
    weightUnit: 'kg',
    microchipId: '985141007721094',
    collarColor: 'Deep Charcoal',
    photo: 'https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?auto=format&fit=crop&w=800&q=80',
    status: 'Needs Attention',
    bloodType: 'DEA 1.1 Positive',
    allergies: ['Beef', 'Dairy'],
    chronicConditions: ['Mild brachycephalic airway syndrome (keep cool)'],
    diet: 'Purina Pro Plan Sensitive Skin & Stomach Salmon & Rice',
    insurancePolicy: 'Lemonade Pet #LM-284910',
    insuranceDetails: {
      provider: 'Lemonade',
      policyNumber: 'LM-284910',
      coPay: '80%',
      deductible: '$500 / yr',
      status: 'Active',
      claimPhone: '+1 (844) 733-8663',
    },
    owner: {
      name: 'Vipin Sharma',
      phone: '+1 (555) 382-9014',
      email: 'vipin.dev@petcare.io',
      address: '742 Evergreen Terrace, Springfield, OR',
      emergencyContact: 'Sarah Sharma (+1 555-382-9015)',
    },
    qrCodeId: 'PULSE-MILO-77210',
  },
  {
    id: 'pet-4',
    name: 'Kiwi',
    species: 'Bird',
    breed: 'Sun Conure Parrot',
    age: '4 years',
    birthDate: '2022-07-20',
    gender: 'Female',
    neutered: false,
    bcsScore: 5,
    activityLevel: 'High',
    rabiesTagNumber: 'AVIAN-LEG-5829',
    microchipBarcode: 'AVIAN-BAND-5829',
    temperament: ['Curious Explorer', 'Loud Singer', 'Shoulder Percher', 'Head Scratch Lover'],
    weight: 0.125,
    idealWeightRange: [0.115, 0.135],
    weightUnit: 'kg',
    microchipId: 'AVIAN-BAND-5829',
    collarColor: 'Golden Ochre',
    photo: 'https://images.unsplash.com/photo-1552728089-57bdde30beb3?auto=format&fit=crop&w=800&q=80',
    status: 'Healthy',
    bloodType: 'Avian Standard',
    allergies: ['Aerosol fumes (Fatal risk)', 'Non-stick Teflon cookware fumes'],
    chronicConditions: ['None'],
    diet: "Harrison's High Potency Super Fine Pellets + Fresh Papaya & Seed treats",
    insurancePolicy: 'Nationwide Exotic Pet #NW-99214',
    insuranceDetails: {
      provider: 'Nationwide Avian',
      policyNumber: 'NW-99214',
      coPay: '70%',
      deductible: '$300 / yr',
      status: 'Active',
      claimPhone: '+1 (800) 874-0362',
    },
    owner: {
      name: 'Vipin Sharma',
      phone: '+1 (555) 382-9014',
      email: 'vipin.dev@petcare.io',
      address: '742 Evergreen Terrace, Springfield, OR',
      emergencyContact: 'Sarah Sharma (+1 555-382-9015)',
    },
    qrCodeId: 'PULSE-KIWI-5829',
  }
];

// ============================================================================
// Daily Care & Routine Trackers (Feeding, Meds, Walks & Hydration)
// ============================================================================
export const initialDailyRoutines = {
  'pet-1': {
    feeding: [
      { id: 'f-1', meal: 'Morning Breakfast', time: '07:30 AM', portion: '1.25 cups', food: 'Royal Canin Adult Golden', completed: true, timestamp: '07:42 AM' },
      { id: 'f-2', meal: 'Evening Dinner', time: '06:30 PM', portion: '1.25 cups', food: 'Royal Canin Adult Golden + Bone Broth topper', completed: false }
    ],
    medications: [
      { id: 'm-1', name: 'Apoquel (Oclacitinib)', dosage: '16mg', schedule: 'Morning with breakfast', taken: true, streak: 14, notes: 'For seasonal pollen allergy' },
      { id: 'm-2', name: 'Dasuquin Joint Chews', dosage: '1 chew', schedule: 'Evening with dinner', taken: false, streak: 28, notes: 'Glucosamine & chondroitin support' }
    ],
    walks: [
      { id: 'w-1', time: '07:15 AM', duration: '35 mins', distance: '2.4 km', potty: 'Both (Pee & Poop)', notes: 'Played fetch at the park' },
      { id: 'w-2', time: '01:00 PM', duration: '15 mins', distance: '0.9 km', potty: 'Pee only', notes: 'Midday sunny stroll' }
    ],
    targetWalks: 3,
    targetDistanceKm: 4.5,
    hydration: { bowlsRefreshed: true, lastRefillTime: '08:00 AM' }
  },
  'pet-2': {
    feeding: [
      { id: 'f-201', meal: 'Morning Wet Pouch', time: '08:00 AM', portion: '1 pouch (85g)', food: "Hill's Science Diet Hairball Wet", completed: true, timestamp: '08:05 AM' },
      { id: 'f-202', meal: 'Evening Kibble', time: '07:00 PM', portion: '1/2 cup', food: "Hill's Science Diet Indoor Hairball Dry", completed: false }
    ],
    medications: [
      { id: 'm-201', name: 'Optixcare L-Lysine Gel', dosage: '0.5 cm ribbon', schedule: 'Twice daily', taken: true, streak: 9, notes: 'Tear duct immunity' }
    ],
    walks: [
      { id: 'w-201', time: '11:00 AM', duration: '20 mins', distance: '0.3 km', potty: 'Litter box clean', notes: 'Laser pointer & feather wand sprints' }
    ],
    targetWalks: 1,
    targetDistanceKm: 0.5,
    hydration: { bowlsRefreshed: true, lastRefillTime: '08:15 AM' }
  },
  'pet-3': {
    feeding: [
      { id: 'f-301', meal: 'Morning Breakfast', time: '07:00 AM', portion: '1 cup', food: 'Purina Pro Plan Sensitive Salmon', completed: true, timestamp: '07:15 AM' },
      { id: 'f-302', meal: 'Evening Dinner', time: '06:00 PM', portion: '1 cup', food: 'Purina Pro Plan Sensitive Salmon', completed: false }
    ],
    medications: [
      { id: 'm-301', name: 'Probiotic Powder (FortiFlora)', dosage: '1 sachet', schedule: 'Mixed into dinner', taken: false, streak: 6, notes: 'Sensitive stomach gut balance' }
    ],
    walks: [
      { id: 'w-301', time: '07:45 AM', duration: '25 mins', distance: '1.4 km', potty: 'Both (Pee & Poop)', notes: 'Cool morning walk before pavement heats up' }
    ],
    targetWalks: 2,
    targetDistanceKm: 2.5,
    hydration: { bowlsRefreshed: true, lastRefillTime: '07:20 AM' }
  },
  'pet-4': {
    feeding: [
      { id: 'f-401', meal: 'Morning Harrison\'s Pellets', time: '08:30 AM', portion: '2 tbsp', food: 'Harrison\'s Super Fine Pellets', completed: true, timestamp: '08:35 AM' },
      { id: 'f-402', meal: 'Afternoon Fresh Treat', time: '02:00 PM', portion: '1 slice', food: 'Organic Papaya & Bell Pepper seeds', completed: true, timestamp: '02:10 PM' }
    ],
    medications: [],
    walks: [
      { id: 'w-401', time: '10:00 AM', duration: '45 mins', distance: '0 km', potty: 'Liner checked', notes: 'Supervised out-of-cage free flight in living room' }
    ],
    targetWalks: 1,
    targetDistanceKm: 0,
    hydration: { bowlsRefreshed: true, lastRefillTime: '08:30 AM' }
  }
};

// ============================================================================
// Grooming & Preventative Hygiene Tracking
// ============================================================================
export const initialGrooming = {
  'pet-1': [
    { id: 'gr-1', title: 'Nail Clipping & Grinding', intervalDays: 21, lastDone: '2026-10-20', nextDue: '2026-11-10', category: 'Nails', notes: 'Keep quick visible under bright light' },
    { id: 'gr-2', title: 'Ear Canal Wipe & Flush', intervalDays: 14, lastDone: '2026-10-28', nextDue: '2026-11-11', category: 'Ears', notes: 'Check for yeast scent or redness' },
    { id: 'gr-3', title: 'Teeth Brushing with Enzymatic Paste', intervalDays: 2, lastDone: '2026-11-02', nextDue: '2026-11-04', category: 'Dental', notes: 'Poultry flavor enzymatic gel' },
    { id: 'gr-4', title: 'Undercoat De-shedding & Warm Bath', intervalDays: 28, lastDone: '2026-10-14', nextDue: '2026-11-11', category: 'Coat', notes: 'High-velocity blow dry for dead fur' },
    { id: 'gr-5', title: 'NexGard Flea & Tick Monthly Chew', intervalDays: 30, lastDone: '2026-10-12', nextDue: '2026-11-11', category: 'Parasite', notes: 'Chewable tablet with meal' }
  ],
  'pet-2': [
    { id: 'gr-201', title: 'Facial Folds & Tear Duct Saline Wipe', intervalDays: 1, lastDone: '2026-11-03', nextDue: '2026-11-04', category: 'Eyes', notes: 'Prevents copper tear staining' },
    { id: 'gr-202', title: 'Full Coat Slicker Comb-Out', intervalDays: 1, lastDone: '2026-11-02', nextDue: '2026-11-03', category: 'Coat', notes: 'Prevents armpit & belly mats' },
    { id: 'gr-203', title: 'Front Claw Trim', intervalDays: 21, lastDone: '2026-10-18', nextDue: '2026-11-08', category: 'Nails', notes: 'Cat nail clippers only' }
  ],
  'pet-3': [
    { id: 'gr-301', title: 'Facial Wrinkle Antiseptic Balm', intervalDays: 2, lastDone: '2026-11-02', nextDue: '2026-11-04', category: 'Skin', notes: 'Keep skin folds clean & dry' },
    { id: 'gr-302', title: 'Nose Leather & Paw Butter', intervalDays: 7, lastDone: '2026-10-31', nextDue: '2026-11-07', category: 'Paws', notes: 'Prevents hyperkeratosis crust' },
    { id: 'gr-303', title: 'Ear Canal Disinfection', intervalDays: 14, lastDone: '2026-10-25', nextDue: '2026-11-08', category: 'Ears', notes: 'Bat ears prone to wax buildup' }
  ],
  'pet-4': [
    { id: 'gr-401', title: 'Warm Water Feather Mist Shower', intervalDays: 2, lastDone: '2026-11-02', nextDue: '2026-11-04', category: 'Feathers', notes: 'Encourages natural preening' },
    { id: 'gr-402', title: 'Beak Condition Check & Cuttlebone', intervalDays: 30, lastDone: '2026-10-15', nextDue: '2026-11-14', category: 'Beak', notes: 'Natural calcium wear' }
  ]
};

// ============================================================================
// Comprehensive Pet Toxic vs Safe Foods Database
// ============================================================================
export const toxicFoodDatabase = [
  {
    name: 'Xylitol (Birch Sweetener)',
    safety: 'Deadly Toxic',
    speciesRisk: 'Dogs (Extremely Fatal)',
    category: 'Sweets & Additives',
    description: 'Found in sugar-free gum, peanut butter, syrups, and baked goods. Causes instant massive insulin surge, hypoglycemic collapse, and acute liver failure.',
    symptoms: 'Vomiting, loss of coordination, seizures, collapse within 30-60 mins.',
    action: 'Rush to Emergency ER immediately. Induce emesis ONLY under vet direction.'
  },
  {
    name: 'Dark Chocolate & Cocoa',
    safety: 'Deadly Toxic',
    speciesRisk: 'Dogs & Cats',
    category: 'Sweets & Additives',
    description: 'Contains theobromine and caffeine. Dogs cannot metabolize methylxanthines, leading to cardiac arrhythmia and neurotoxicity.',
    symptoms: 'Extreme panting, hyperactivity, vomiting, rapid irregular heartbeat, seizures.',
    action: 'ER emergency triage. Save package wrapper to calculate exact theobromine dose.'
  },
  {
    name: 'Grapes & Raisins',
    safety: 'Deadly Toxic',
    speciesRisk: 'Dogs',
    category: 'Fruits',
    description: 'Tartaric acid content causes unpredictable idiosyncratic acute renal failure. Even a single raisin can cause lethal toxicity in sensitive canines.',
    symptoms: 'Lethargy, abdominal pain, vomiting, cessation of urination (anuria).',
    action: 'Immediate veterinary fluid diuresis within 2 hours of ingestion.'
  },
  {
    name: 'Lilies (All Varieties)',
    safety: 'Deadly Toxic',
    speciesRisk: 'Cats (100% Fatal Threat)',
    category: 'Plants & Flora',
    description: 'Even licking pollen grains or drinking flower vase water triggers fatal feline kidney failure in 36-72 hours.',
    symptoms: 'Drooling, vomiting, loss of appetite, acute dehydration, kidney failure.',
    action: 'Rush cat to 24/7 ER immediately for aggressive 48-hour IV fluid therapy.'
  },
  {
    name: 'Onions, Garlic & Chives',
    safety: 'Deadly Toxic',
    speciesRisk: 'Dogs & Cats',
    category: 'Vegetables & Seasonings',
    description: 'Thiosulfates and disulfides destroy red blood cells (hemolytic anemia, Heinz body formation). Powdered forms are 5x more concentrated.',
    symptoms: 'Pale or jaundiced gums, dark orange/red urine, weakness, rapid breathing.',
    action: 'Contact veterinary clinic immediately. Blood transfusion may be required.'
  },
  {
    name: 'Macadamia Nuts',
    safety: 'High Hazard',
    speciesRisk: 'Dogs',
    category: 'Nuts & Seeds',
    description: 'Unknown toxin targets canine nervous and neuromuscular systems.',
    symptoms: 'Hind leg weakness, inability to stand, tremors, high fever, joint swelling.',
    action: 'Call emergency vet. Symptom management with muscle relaxants and IV fluids.'
  },
  {
    name: 'Cooked Bones (Poultry / Steak)',
    safety: 'High Hazard',
    speciesRisk: 'Dogs & Cats',
    category: 'Meats & Bones',
    description: 'Cooked bones become brittle and splinter into needle-sharp shards that pierce the stomach, intestines, or lodge in the esophagus.',
    symptoms: 'Choking, retching, bloody stool, acute peritonitis, whimpering.',
    action: 'Do NOT induce vomiting (shards lacerate on way back up). Call ER for x-ray.'
  },
  {
    name: 'Avocado',
    safety: 'Moderate Hazard',
    speciesRisk: 'Birds (Fatal), Dogs (Pit Choking)',
    category: 'Fruits',
    description: 'Contains persin, a fungicidal toxin harmless to humans but lethal to birds (cardiac necrosis). In dogs, large pit poses acute intestinal obstruction risk.',
    symptoms: 'Birds: Respiratory distress, heart failure. Dogs: Intestinal blockage.',
    action: 'Never feed avocado to birds. Watch for blockage symptoms in dogs.'
  },
  {
    name: 'Dairy / Cow Milk',
    safety: 'Caution',
    speciesRisk: 'Dogs & Cats',
    category: 'Dairy',
    description: 'Most adult dogs and cats are lactose intolerant. High lactose causes acute gastrointestinal distress and bloating.',
    symptoms: 'Soft stool, diarrhea, flatulence, abdominal rumbling.',
    action: 'Feed lactose-free goat milk or pet-formulated probiotic yogurt only.'
  },
  {
    name: 'Bacon & High-Fat Scraps',
    safety: 'Caution',
    speciesRisk: 'Dogs',
    category: 'Meats & Bones',
    description: 'Excess dietary fat triggers acute pancreatitis — an agonizing, life-threatening inflammation of the digestive enzymes.',
    symptoms: 'Severe hunching ("prayer pose"), severe abdominal pain, projectile vomiting.',
    action: 'Avoid table scraps. Seek vet care if hunching and vomiting occur.'
  },
  {
    name: 'Fresh Blueberries',
    safety: 'Safe & Healthy',
    speciesRisk: 'Dogs, Cats & Birds',
    category: 'Fruits',
    description: 'Superfood packed with antioxidants (anthocyanins), vitamin C, and fiber. Excellent low-calorie reward treats.',
    symptoms: 'None when fed in moderation (10% daily caloric limit).',
    action: 'Great frozen for summer treats or training rewards.'
  },
  {
    name: 'Plain Pumpkin (Puree)',
    safety: 'Safe & Healthy',
    speciesRisk: 'Dogs & Cats',
    category: 'Vegetables & Seasonings',
    description: 'Rich in soluble fiber and beta carotene. Clinically recommended by vets to normalize both mild diarrhea and constipation.',
    symptoms: 'Helps firm stool and soothe stomach lining.',
    action: 'Use 100% pure canned pumpkin (NOT pumpkin pie spice mix).'
  },
  {
    name: 'Cooked Salmon & Fish Oil',
    safety: 'Safe & Healthy',
    speciesRisk: 'Dogs & Cats',
    category: 'Meats & Bones',
    description: 'Loaded with EPA/DHA Omega-3 fatty acids for joint lubrication, glossy fur, and heart support. Must be plain, unseasoned, and thoroughly cooked.',
    symptoms: 'Promotes healthy coat and reduces skin allergies.',
    action: 'Never feed raw salmon (risk of salmon poisoning flukes).'
  },
  {
    name: 'Crunchy Carrots',
    safety: 'Safe & Healthy',
    speciesRisk: 'Dogs & Birds',
    category: 'Vegetables & Seasonings',
    description: 'Low-calorie, rich in vitamin A, and provides natural mechanical tartar scrubbing for teeth when gnawed raw.',
    symptoms: 'Zero toxicity, excellent chewing enrichment.',
    action: 'Cut into bite-sized chunks for smaller dogs to prevent choking.'
  },
  {
    name: 'Seedless Watermelon',
    safety: 'Safe & Healthy',
    speciesRisk: 'Dogs & Birds',
    category: 'Fruits',
    description: '92% water with potassium, lycopene, and vitamin A. Superb for hot day hydration.',
    symptoms: 'Refreshing hydration.',
    action: 'Remove all black seeds and rind (which can cause intestinal blockage).'
  }
];

// ============================================================================
// Interactive Symptom Triage Clinical Decision Engine
// ============================================================================
export const symptomTriageCategories = [
  {
    id: 'digestive',
    label: 'Digestive & Stomach',
    icon: 'Soup',
    symptoms: [
      {
        id: 'vomiting_repeated',
        name: 'Repeated Vomiting (>2 times in 6 hours)',
        urgency: 'emergency',
        redFlags: ['Unproductive retching with bloated tight abdomen (suspected GDV / bloat)', 'Vomiting blood or coffee-ground substance', 'Extreme lethargy or unable to stand'],
        advice: 'Withhold food immediately. Continuous vomiting risks fatal dehydration and electrolyte collapse. Transport to 24/7 ER.',
        immediateSteps: ['Check gum color: healthy is salmon pink, pale/white indicates shock', 'Keep head low during transport to prevent aspiration pneumonia', 'Do not administer human anti-emetics']
      },
      {
        id: 'mild_diarrhea',
        name: 'Mild Loose Stool (Eating & drinking normally)',
        urgency: 'monitor',
        redFlags: ['Black tarry stool (melena) or frank red blood', 'Pet becomes dull, feverish, or refuses water', 'Persists longer than 48 hours'],
        advice: 'Likely dietary indiscretion or mild stress. Feed bland diet (boiled chicken breast and plain white rice or pumpkin) for 24-48 hours.',
        immediateSteps: ['Ensure unlimited fresh cool water to avoid dehydration', 'Add a sachet of pet probiotics to food', 'Collect a clean stool sample in a ziplock bag if vet visit is needed']
      },
      {
        id: 'foreign_ingestion',
        name: 'Swallowed Inedible Object (Socks, Toys, String)',
        urgency: 'vet_soon',
        redFlags: ['Linear foreign body (strings/yarn in cats) — NEVER pull string from mouth or rectum!', 'Abdominal pain upon light touch', 'Vomiting up water immediately after drinking'],
        advice: 'Contact vet within 2-4 hours. Endoscopy can retrieve objects before they pass into lower intestines where surgery is required.',
        immediateSteps: ['Do not induce vomiting if object is sharp, caustic, or linear', 'Note exact time and description of item ingested', 'Call clinic ahead so x-ray suite can be prepped']
      }
    ]
  },
  {
    id: 'respiratory',
    label: 'Breathing & Coughing',
    icon: 'Activity',
    symptoms: [
      {
        id: 'open_mouth_breathing',
        name: 'Cats Open-Mouth Breathing / Canine Gasping',
        urgency: 'emergency',
        redFlags: ['Cats NEVER normally pant or breathe with mouth open (critical respiratory distress)', 'Blue, purple, or gray tongue and gums (cyanosis)', 'Flared nostrils with heavy stomach movement'],
        advice: 'LIFE-THREATENING EMERGENCY. Oxygen starvation occurs rapidly. Transport pet immediately in a cool, quiet vehicle.',
        immediateSteps: ['Keep pet as calm as possible (stress worsens airway collapse)', 'Run vehicle AC at full blast', 'Call the emergency trauma center while en route so oxygen chamber is warm and ready']
      },
      {
        id: 'kennel_cough',
        name: 'Honking Cough after Boarding or Dog Park',
        urgency: 'vet_soon',
        redFlags: ['Pet becomes lethargic or develops high fever (>103°F)', 'Yellow/green nasal discharge or crackling breath sounds (secondary pneumonia)'],
        advice: 'Common canine infectious tracheobronchitis (Kennel Cough). Isolate from other dogs immediately to prevent contagion.',
        immediateSteps: ['Use a chest harness instead of neck collar to relieve trachea pressure', 'Run a hot bathroom shower and let pet breathe steam for 10 minutes', 'Book clinical exam for cough suppressants or antibiotics']
      }
    ]
  },
  {
    id: 'mobility',
    label: 'Limping & Musculoskeletal',
    icon: 'Footprints',
    symptoms: [
      {
        id: 'non_weight_bearing',
        name: 'Sudden Complete Inability to Walk / Limping',
        urgency: 'vet_soon',
        redFlags: ['Limb dangling at unnatural angle (suspected fracture)', 'Loss of deep pain sensation in toes', 'Paralysis of hind legs (Intervertebral Disc Disease / IVDD in Dachshunds/Frenchies)'],
        advice: 'If back legs are paralyzed or pet cannot stand, treat as acute neurosurgical emergency (rush to neurologist ER within 12 hours).',
        immediateSteps: ['Strict crate rest — do not allow stairs or jumping', 'Support belly with a rolled towel sling to go outside for bathroom', 'Do NEVER give human Ibuprofen, Tylenol, or Aspirin (toxic to pets)']
      }
    ]
  },
  {
    id: 'eyes_ears',
    label: 'Eyes, Ears & Head',
    icon: 'Sparkles',
    symptoms: [
      {
        id: 'eye_squinting',
        name: 'Squinting, Pawing at Eye, or Cloudy Cornea',
        urgency: 'vet_soon',
        redFlags: ['Eye bulging forward (proptosis)', 'Visible scratch, corneal ulcer, or yellow purulent discharge', 'Unequal pupil sizes'],
        advice: 'Eyes deteriorate rapidly. A corneal scratch can ulcerate and rupture within 24-48 hours if left untreated.',
        immediateSteps: ['Put an Elizabethan cone collar on pet to prevent clawing', 'Flush gently with sterile saline eyewash (NOT human redness drops like Visine)', 'Seek veterinary fluorescein stain check today']
      },
      {
        id: 'head_shaking',
        name: 'Vigorous Head Shaking & Ear Scratching',
        urgency: 'monitor',
        redFlags: ['Ear flap swollen like a pillow (aural hematoma)', 'Loss of balance, head tilt, or walking in circles (inner ear/vestibular issue)'],
        advice: 'Usually ear mites, yeast, or bacterial otitis externa. Clean ear canal gently with pet antiseptic flush and schedule routine vet visit.',
        immediateSteps: ['Do not stick Q-tips down into ear canal', 'Note whether odor is sweet/corn-chip (yeast) or sour (bacteria)', 'Schedule vet exam for ear cytology slide']
      }
    ]
  }
];


export const initialVaccines = {
  'pet-1': [
    {
      id: 'vax-101',
      name: 'Rabies (3-Year Booster)',
      type: 'Core',
      administeredDate: '2025-05-10',
      dueDate: '2028-05-10',
      status: 'Completed',
      veterinarian: 'Dr. Emily Vance, DVM',
      clinic: 'Cascade Animal Hospital',
      batchNumber: 'RB-98402X',
      notes: 'No adverse reaction reported. Normal vitality.',
    },
    {
      id: 'vax-102',
      name: 'DHPP (Distemper, Parvo, Hepatitis)',
      type: 'Core',
      administeredDate: '2025-06-15',
      dueDate: '2026-10-15',
      status: 'Due Soon',
      veterinarian: 'Dr. Marcus Ross',
      clinic: 'Cascade Animal Hospital',
      batchNumber: 'DHPP-2041A',
      notes: 'Upcoming annual booster reminder scheduled.',
    },
    {
      id: 'vax-103',
      name: 'Bordetella (Kennel Cough Oral)',
      type: 'Lifestyle',
      administeredDate: '2025-03-01',
      dueDate: '2025-09-01',
      status: 'Overdue',
      veterinarian: 'Dr. Emily Vance, DVM',
      clinic: 'Cascade Animal Hospital',
      batchNumber: 'KC-11029',
      notes: 'Required prior to doggy daycare and grooming.',
    },
    {
      id: 'vax-104',
      name: 'Leptospirosis (4-Way Serovar)',
      type: 'Lifestyle',
      administeredDate: '2025-06-15',
      dueDate: '2026-06-15',
      status: 'Completed',
      veterinarian: 'Dr. Emily Vance, DVM',
      clinic: 'Cascade Animal Hospital',
      batchNumber: 'LEPTO-449',
      notes: 'Recommended due to frequent hiking in wooded trails.',
    },
    {
      id: 'vax-105',
      name: 'Canine Influenza (H3N2 / H3N8)',
      type: 'Lifestyle',
      administeredDate: '2025-04-12',
      dueDate: '2026-04-12',
      status: 'Completed',
      veterinarian: 'Dr. Amanda Lee',
      clinic: 'Metro Pet Wellness',
      batchNumber: 'CIV-8821',
      notes: 'Bi-annual check completed.',
    }
  ],
  'pet-2': [
    {
      id: 'vax-201',
      name: 'FVRCP (Feline Viral Rhinotracheitis)',
      type: 'Core',
      administeredDate: '2025-08-20',
      dueDate: '2028-08-20',
      status: 'Completed',
      veterinarian: 'Dr. Amanda Lee',
      clinic: 'Metro Pet Wellness',
      batchNumber: 'FVR-5510',
      notes: 'Healthy vitals. Clean eye discharge check.',
    },
    {
      id: 'vax-202',
      name: 'Rabies (Feline Purevax)',
      type: 'Core',
      administeredDate: '2025-08-20',
      dueDate: '2026-08-20',
      status: 'Completed',
      veterinarian: 'Dr. Amanda Lee',
      clinic: 'Metro Pet Wellness',
      batchNumber: 'PV-9912A',
      notes: 'Non-adjuvanted formulation.',
    },
    {
      id: 'vax-203',
      name: 'FeLV (Feline Leukemia Virus)',
      type: 'Lifestyle',
      administeredDate: '2024-09-10',
      dueDate: '2025-09-10',
      status: 'Overdue',
      veterinarian: 'Dr. Amanda Lee',
      clinic: 'Metro Pet Wellness',
      batchNumber: 'FELV-102',
      notes: 'Indoor cat; consider booster based on balcony exposure.',
    }
  ],
  'pet-3': [
    {
      id: 'vax-301',
      name: 'DHPP Booster',
      type: 'Core',
      administeredDate: '2025-02-14',
      dueDate: '2026-02-14',
      status: 'Completed',
      veterinarian: 'Dr. Marcus Ross',
      clinic: 'Cascade Animal Hospital',
      batchNumber: 'DHPP-771',
      notes: 'Well tolerated with treat distraction.',
    },
    {
      id: 'vax-302',
      name: 'Rabies 1-Year',
      type: 'Core',
      administeredDate: '2025-02-14',
      dueDate: '2026-02-14',
      status: 'Completed',
      veterinarian: 'Dr. Marcus Ross',
      clinic: 'Cascade Animal Hospital',
      batchNumber: 'RB-0041',
      notes: 'Right rear leg subcutaneous administration.',
    }
  ],
  'pet-4': [
    {
      id: 'vax-401',
      name: 'Avian Polyomavirus Vaccine',
      type: 'Core',
      administeredDate: '2025-01-10',
      dueDate: '2026-01-10',
      status: 'Completed',
      veterinarian: 'Dr. Chloe Martinez, Avian Specialist',
      clinic: 'Exotic Pet Sanctuary Clinic',
      batchNumber: 'POLY-021',
      notes: 'Feather condition immaculate. Weight steady.',
    }
  ]
};

export const initialMedicalRecords = {
  'pet-1': [
    {
      id: 'rec-1',
      date: '2026-02-10',
      category: 'Vet Visit',
      title: 'Bi-Annual Wellness & Orthopedic Exam',
      doctor: 'Dr. Emily Vance, DVM',
      clinic: 'Cascade Animal Hospital',
      diagnosis: 'Optimal health condition. Mild tartar buildup on upper molars.',
      prescriptions: [
        { name: 'NexGard Chewables (Flea/Tick)', dosage: '68mg', frequency: 'Monthly', duration: '6 months supply' },
        { name: 'Heartgard Plus', dosage: '1 Chew', frequency: 'Monthly', duration: 'Ongoing' }
      ],
      vitals: { temp: '101.4 °F', heartRate: '88 bpm', weight: '32.4 kg' },
      notes: 'Recommended starting daily dental chews (Oravet). Joints show excellent mobility with zero hip dysplasia markers.',
      fileAttachmentName: 'Max_Wellness_Exam_Feb2026.pdf',
    },
    {
      id: 'rec-2',
      date: '2025-11-04',
      category: 'Prescription',
      title: 'Allergy Relief & Skin Support',
      doctor: 'Dr. Amanda Lee (Dermatology)',
      clinic: 'Cascade Animal Hospital',
      diagnosis: 'Seasonal pollen contact dermatitis on belly skin fold.',
      prescriptions: [
        { name: 'Apoquel (Oclacitinib)', dosage: '16mg', frequency: 'Once daily with meal', duration: '14 days' },
        { name: 'Douxo S3 Calm Antiseptic Mousse', dosage: '2 pumps', frequency: '3x weekly', duration: '1 month' }
      ],
      vitals: { temp: '101.2 °F', heartRate: '92 bpm', weight: '32.1 kg' },
      notes: 'Rash completely resolved after 5 days. Reminded owner to wipe paws after meadow strolls.',
      fileAttachmentName: 'Derm_Report_Nov2025.pdf',
    },
    {
      id: 'rec-3',
      date: '2025-06-15',
      category: 'Lab Results',
      title: 'Comprehensive Senior Blood Panel & Urinalysis',
      doctor: 'Dr. Emily Vance, DVM',
      clinic: 'Cascade Animal Hospital',
      diagnosis: 'All CBC, kidney (BUN/Creatinine), and liver enzymes (ALT/ALP) strictly within normal limits.',
      prescriptions: [],
      vitals: { temp: '101.5 °F', heartRate: '84 bpm', weight: '31.8 kg' },
      notes: 'Electrolytes balanced. Platelets robust. Urine specific gravity 1.035 (excellent hydration).',
      fileAttachmentName: 'Lab_IDEXX_CBC_Jun2025.pdf',
    }
  ],
  'pet-2': [
    {
      id: 'rec-201',
      date: '2026-01-12',
      category: 'Vet Visit',
      title: 'Ophthalmic Exam & Hairball Routine',
      doctor: 'Dr. Amanda Lee',
      clinic: 'Metro Pet Wellness',
      diagnosis: 'Bilateral mild epiphora common to brachycephalic Persian anatomy.',
      prescriptions: [
        { name: 'Optixcare L-Lysine Gel', dosage: '0.5 cm ribbon', frequency: 'Twice daily', duration: 'Ongoing' },
        { name: 'Terramycin Ophthalmic Ointment', dosage: 'Thin strip', frequency: 'As needed for flareups', duration: 'PRN' }
      ],
      vitals: { temp: '100.8 °F', heartRate: '150 bpm', weight: '4.1 kg' },
      notes: 'No corneal scratches. Teeth and gums look pink and healthy.',
      fileAttachmentName: 'Luna_EyeCheck_Jan2026.pdf',
    }
  ],
  'pet-3': [
    {
      id: 'rec-301',
      date: '2026-03-01',
      category: 'Vet Visit',
      title: 'Respiratory Airway Assessment',
      doctor: 'Dr. Marcus Ross',
      clinic: 'Cascade Animal Hospital',
      diagnosis: 'Nares stenotic grade 1, soft palate normal length. Exercise tolerance good.',
      prescriptions: [],
      vitals: { temp: '102.0 °F', heartRate: '110 bpm', weight: '12.8 kg' },
      notes: 'Advised harness rather than neck collar at all times. Weight management essential to keep airway unobstructed.',
      fileAttachmentName: 'Airway_Evaluation_Mar2026.pdf',
    }
  ],
  'pet-4': [
    {
      id: 'rec-401',
      date: '2025-10-08',
      category: 'Lab Results',
      title: 'Avian Beak, Feather & Fecal Gram Stain',
      doctor: 'Dr. Chloe Martinez',
      clinic: 'Exotic Pet Sanctuary Clinic',
      diagnosis: 'Gram-positive normal gut flora. Feather quill microscopy negative for mites or PBFD virus.',
      prescriptions: [],
      vitals: { temp: '104.2 °F', heartRate: '280 bpm', weight: '125 g' },
      notes: 'Kiwi is cheerful, whistling tunes, and shows remarkable feather pigmentation vibrancy.',
      fileAttachmentName: 'Avian_GramStain_Oct2025.pdf',
    }
  ]
};

export const initialWeightHistory = {
  'pet-1': [
    { date: 'Oct 2025', weight: 31.0, idealMin: 29.0, idealMax: 34.0, note: 'Autumn baseline' },
    { date: 'Nov 2025', weight: 31.5, idealMin: 29.0, idealMax: 34.0, note: 'Diet adjustment' },
    { date: 'Dec 2025', weight: 32.0, idealMin: 29.0, idealMax: 34.0, note: 'Holiday treats' },
    { date: 'Jan 2026', weight: 32.8, idealMin: 29.0, idealMax: 34.0, note: 'Less outdoor walking' },
    { date: 'Feb 2026', weight: 32.4, idealMin: 29.0, idealMax: 34.0, note: 'Active fetch routine' },
    { date: 'Mar 2026', weight: 32.2, idealMin: 29.0, idealMax: 34.0, note: 'Current optimal target' },
  ],
  'pet-2': [
    { date: 'Oct 2025', weight: 3.9, idealMin: 3.8, idealMax: 4.5, note: 'Healthy weight' },
    { date: 'Nov 2025', weight: 4.0, idealMin: 3.8, idealMax: 4.5, note: 'Stable' },
    { date: 'Dec 2025', weight: 4.2, idealMin: 3.8, idealMax: 4.5, note: 'Winter coat growth' },
    { date: 'Jan 2026', weight: 4.1, idealMin: 3.8, idealMax: 4.5, note: 'Steady' },
    { date: 'Feb 2026', weight: 4.1, idealMin: 3.8, idealMax: 4.5, note: 'Ideal body condition' },
    { date: 'Mar 2026', weight: 4.1, idealMin: 3.8, idealMax: 4.5, note: 'Maintained' },
  ],
  'pet-3': [
    { date: 'Oct 2025', weight: 11.8, idealMin: 11.0, idealMax: 13.5, note: 'Adolescent growth' },
    { date: 'Nov 2025', weight: 12.2, idealMin: 11.0, idealMax: 13.5, note: 'Muscle building' },
    { date: 'Dec 2025', weight: 12.5, idealMin: 11.0, idealMax: 13.5, note: 'Normal range' },
    { date: 'Jan 2026', weight: 13.0, idealMin: 11.0, idealMax: 13.5, note: 'Slight weight increase' },
    { date: 'Feb 2026', weight: 12.9, idealMin: 11.0, idealMax: 13.5, note: 'Portion control' },
    { date: 'Mar 2026', weight: 12.8, idealMin: 11.0, idealMax: 13.5, note: 'Steady' },
  ],
  'pet-4': [
    { date: 'Oct 2025', weight: 0.120, idealMin: 0.115, idealMax: 0.135, note: 'Baseline' },
    { date: 'Nov 2025', weight: 0.122, idealMin: 0.115, idealMax: 0.135, note: 'Normal' },
    { date: 'Dec 2025', weight: 0.124, idealMin: 0.115, idealMax: 0.135, note: 'Normal' },
    { date: 'Jan 2026', weight: 0.126, idealMin: 0.115, idealMax: 0.135, note: 'Winter diet' },
    { date: 'Feb 2026', weight: 0.125, idealMin: 0.115, idealMax: 0.135, note: 'Optimal' },
    { date: 'Mar 2026', weight: 0.125, idealMin: 0.115, idealMax: 0.135, note: 'Excellent' },
  ]
};

export const initialExpenses = {
  'pet-1': [
    { month: 'Oct', food: 3200, vet: 1200, grooming: 1500, accessories: 600, total: 6500 },
    { month: 'Nov', food: 3400, vet: 2800, grooming: 1500, accessories: 450, total: 8150 },
    { month: 'Dec', food: 3600, vet: 950, grooming: 1800, accessories: 1200, total: 7550 },
    { month: 'Jan', food: 3200, vet: 1400, grooming: 1500, accessories: 500, total: 6600 },
    { month: 'Feb', food: 3400, vet: 3500, grooming: 1600, accessories: 800, total: 9300 },
    { month: 'Mar', food: 3200, vet: 1100, grooming: 1500, accessories: 400, total: 6200 },
  ],
  'pet-2': [
    { month: 'Oct', food: 1800, vet: 800, grooming: 1200, accessories: 350, total: 4150 },
    { month: 'Nov', food: 1800, vet: 800, grooming: 1200, accessories: 400, total: 4200 },
    { month: 'Dec', food: 2000, vet: 900, grooming: 1400, accessories: 800, total: 5100 },
    { month: 'Jan', food: 1800, vet: 2400, grooming: 1200, accessories: 300, total: 5700 },
    { month: 'Feb', food: 1900, vet: 850, grooming: 1300, accessories: 450, total: 4500 },
    { month: 'Mar', food: 1800, vet: 800, grooming: 1200, accessories: 500, total: 4300 },
  ],
  'pet-3': [
    { month: 'Oct', food: 2200, vet: 1100, grooming: 900, accessories: 500, total: 4700 },
    { month: 'Nov', food: 2400, vet: 1200, grooming: 900, accessories: 650, total: 5150 },
    { month: 'Dec', food: 2400, vet: 1100, grooming: 1100, accessories: 950, total: 5550 },
    { month: 'Jan', food: 2200, vet: 1200, grooming: 900, accessories: 400, total: 4700 },
    { month: 'Feb', food: 2400, vet: 1100, grooming: 1000, accessories: 550, total: 5050 },
    { month: 'Mar', food: 2200, vet: 2200, grooming: 900, accessories: 400, total: 5700 },
  ],
  'pet-4': [
    { month: 'Oct', food: 750, vet: 450, grooming: 0, accessories: 300, total: 1500 },
    { month: 'Nov', food: 750, vet: 450, grooming: 0, accessories: 450, total: 1650 },
    { month: 'Dec', food: 900, vet: 450, grooming: 0, accessories: 650, total: 2000 },
    { month: 'Jan', food: 750, vet: 450, grooming: 0, accessories: 300, total: 1500 },
    { month: 'Feb', food: 750, vet: 450, grooming: 0, accessories: 400, total: 1600 },
    { month: 'Mar', food: 750, vet: 600, grooming: 0, accessories: 300, total: 1650 },
  ]
};

export const initialAppointments = [
  {
    id: 'apt-501',
    petId: 'pet-1',
    petName: 'Max',
    service: 'Dental Scaling & Polish',
    serviceCategory: 'Dental',
    provider: 'Dr. Emily Vance, DVM',
    clinic: 'Cascade Animal Hospital',
    date: '2026-10-18',
    time: '10:30 AM',
    status: 'Confirmed',
    cost: 2400,
    notes: 'Pre-anesthetic fasting required from 10:00 PM previous night.',
  },
  {
    id: 'apt-502',
    petId: 'pet-1',
    petName: 'Max',
    service: 'Full Luxury Grooming & Bath',
    serviceCategory: 'Grooming',
    provider: 'Jessica Miller (Master Groomer)',
    clinic: 'PetPulse Luxury Pet Spa',
    date: '2026-10-24',
    time: '02:00 PM',
    status: 'Confirmed',
    cost: 1500,
    notes: 'Deshedding treatment, ear flush, and blueberry facial scrub.',
  },
  {
    id: 'apt-503',
    petId: 'pet-2',
    petName: 'Luna',
    service: 'Routine Eye & Ear Health Checkup',
    serviceCategory: 'Vet Visit',
    provider: 'Dr. Amanda Lee',
    clinic: 'Metro Pet Wellness',
    date: '2026-11-02',
    time: '11:15 AM',
    status: 'Pending',
    cost: 650,
    notes: 'Check persistent left eye tearing and tear duct flush.',
  },
  {
    id: 'apt-504',
    petId: 'pet-3',
    petName: 'Milo',
    service: 'Core Vaccination Booster',
    serviceCategory: 'Vaccine',
    provider: 'Dr. Marcus Ross',
    clinic: 'Cascade Animal Hospital',
    date: '2026-11-10',
    time: '04:00 PM',
    status: 'Confirmed',
    cost: 850,
    notes: 'Rabies and Bordetella booster shot.',
  }
];

// ============================================================================
// Daily Care & Routine Trackers (Feeding, Meds, Walks & Hydration)
// ============================================================================
export const initialDailyRoutines = {
  'pet-1': {
    feeding: [
      { id: 'f-1', meal: 'Morning Breakfast', time: '07:30 AM', portion: '1.25 cups', food: 'Royal Canin Adult Golden', completed: true, timestamp: '07:42 AM' },
      { id: 'f-2', meal: 'Evening Dinner', time: '06:30 PM', portion: '1.25 cups', food: 'Royal Canin Adult Golden + Bone Broth topper', completed: false }
    ],
    medications: [
      { id: 'm-1', name: 'Apoquel (Oclacitinib)', dosage: '16mg', schedule: 'Morning with breakfast', taken: true, streak: 14, notes: 'For seasonal pollen allergy' },
      { id: 'm-2', name: 'Dasuquin Joint Chews', dosage: '1 chew', schedule: 'Evening with dinner', taken: false, streak: 28, notes: 'Glucosamine & chondroitin support' }
    ],
    walks: [
      { id: 'w-1', time: '07:15 AM', duration: '35 mins', distance: '2.4 km', potty: 'Both (Pee & Poop)', notes: 'Played fetch at the park' },
      { id: 'w-2', time: '01:00 PM', duration: '15 mins', distance: '0.9 km', potty: 'Pee only', notes: 'Midday sunny stroll' }
    ],
    targetWalks: 3,
    targetDistanceKm: 4.5,
    hydration: { bowlsRefreshed: true, lastRefillTime: '08:00 AM' }
  },
  'pet-2': {
    feeding: [
      { id: 'f-201', meal: 'Morning Wet Pouch', time: '08:00 AM', portion: '1 pouch (85g)', food: "Hill's Science Diet Hairball Wet", completed: true, timestamp: '08:05 AM' },
      { id: 'f-202', meal: 'Evening Kibble', time: '07:00 PM', portion: '1/2 cup', food: "Hill's Science Diet Indoor Hairball Dry", completed: false }
    ],
    medications: [
      { id: 'm-201', name: 'Optixcare L-Lysine Gel', dosage: '0.5 cm ribbon', schedule: 'Twice daily', taken: true, streak: 9, notes: 'Tear duct immunity' }
    ],
    walks: [
      { id: 'w-201', time: '11:00 AM', duration: '20 mins', distance: '0.3 km', potty: 'Litter box clean', notes: 'Laser pointer & feather wand sprints' }
    ],
    targetWalks: 1,
    targetDistanceKm: 0.5,
    hydration: { bowlsRefreshed: true, lastRefillTime: '08:15 AM' }
  },
  'pet-3': {
    feeding: [
      { id: 'f-301', meal: 'Morning Breakfast', time: '07:00 AM', portion: '1 cup', food: 'Purina Pro Plan Sensitive Salmon', completed: true, timestamp: '07:15 AM' },
      { id: 'f-302', meal: 'Evening Dinner', time: '06:00 PM', portion: '1 cup', food: 'Purina Pro Plan Sensitive Salmon', completed: false }
    ],
    medications: [
      { id: 'm-301', name: 'Probiotic Powder (FortiFlora)', dosage: '1 sachet', schedule: 'Mixed into dinner', taken: false, streak: 6, notes: 'Sensitive stomach gut balance' }
    ],
    walks: [
      { id: 'w-301', time: '07:45 AM', duration: '25 mins', distance: '1.4 km', potty: 'Both (Pee & Poop)', notes: 'Cool morning walk before pavement heats up' }
    ],
    targetWalks: 2,
    targetDistanceKm: 2.5,
    hydration: { bowlsRefreshed: true, lastRefillTime: '07:20 AM' }
  },
  'pet-4': {
    feeding: [
      { id: 'f-401', meal: 'Morning Harrison\'s Pellets', time: '08:30 AM', portion: '2 tbsp', food: 'Harrison\'s Super Fine Pellets', completed: true, timestamp: '08:35 AM' },
      { id: 'f-402', meal: 'Afternoon Fresh Treat', time: '02:00 PM', portion: '1 slice', food: 'Organic Papaya & Bell Pepper seeds', completed: true, timestamp: '02:10 PM' }
    ],
    medications: [],
    walks: [
      { id: 'w-401', time: '10:00 AM', duration: '45 mins', distance: '0 km', potty: 'Liner checked', notes: 'Supervised out-of-cage free flight in living room' }
    ],
    targetWalks: 1,
    targetDistanceKm: 0,
    hydration: { bowlsRefreshed: true, lastRefillTime: '08:30 AM' }
  }
};

// ============================================================================
// Grooming & Preventative Hygiene Tracking
// ============================================================================
export const initialGrooming = {
  'pet-1': [
    { id: 'gr-1', title: 'Nail Clipping & Grinding', intervalDays: 21, lastDone: '2026-10-20', nextDue: '2026-11-10', category: 'Nails', notes: 'Keep quick visible under bright light' },
    { id: 'gr-2', title: 'Ear Canal Wipe & Flush', intervalDays: 14, lastDone: '2026-10-28', nextDue: '2026-11-11', category: 'Ears', notes: 'Check for yeast scent or redness' },
    { id: 'gr-3', title: 'Teeth Brushing with Enzymatic Paste', intervalDays: 2, lastDone: '2026-11-02', nextDue: '2026-11-04', category: 'Dental', notes: 'Poultry flavor enzymatic gel' },
    { id: 'gr-4', title: 'Undercoat De-shedding & Warm Bath', intervalDays: 28, lastDone: '2026-10-14', nextDue: '2026-11-11', category: 'Coat', notes: 'High-velocity blow dry for dead fur' },
    { id: 'gr-5', title: 'NexGard Flea & Tick Monthly Chew', intervalDays: 30, lastDone: '2026-10-12', nextDue: '2026-11-11', category: 'Parasite', notes: 'Chewable tablet with meal' }
  ],
  'pet-2': [
    { id: 'gr-201', title: 'Facial Folds & Tear Duct Saline Wipe', intervalDays: 1, lastDone: '2026-11-03', nextDue: '2026-11-04', category: 'Eyes', notes: 'Prevents copper tear staining' },
    { id: 'gr-202', title: 'Full Coat Slicker Comb-Out', intervalDays: 1, lastDone: '2026-11-02', nextDue: '2026-11-03', category: 'Coat', notes: 'Prevents armpit & belly mats' },
    { id: 'gr-203', title: 'Front Claw Trim', intervalDays: 21, lastDone: '2026-10-18', nextDue: '2026-11-08', category: 'Nails', notes: 'Cat nail clippers only' }
  ],
  'pet-3': [
    { id: 'gr-301', title: 'Facial Wrinkle Antiseptic Balm', intervalDays: 2, lastDone: '2026-11-02', nextDue: '2026-11-04', category: 'Skin', notes: 'Keep skin folds clean & dry' },
    { id: 'gr-302', title: 'Nose Leather & Paw Butter', intervalDays: 7, lastDone: '2026-10-31', nextDue: '2026-11-07', category: 'Paws', notes: 'Prevents hyperkeratosis crust' },
    { id: 'gr-303', title: 'Ear Canal Disinfection', intervalDays: 14, lastDone: '2026-10-25', nextDue: '2026-11-08', category: 'Ears', notes: 'Bat ears prone to wax buildup' }
  ],
  'pet-4': [
    { id: 'gr-401', title: 'Warm Water Feather Mist Shower', intervalDays: 2, lastDone: '2026-11-02', nextDue: '2026-11-04', category: 'Feathers', notes: 'Encourages natural preening' },
    { id: 'gr-402', title: 'Beak Condition Check & Cuttlebone', intervalDays: 30, lastDone: '2026-10-15', nextDue: '2026-11-14', category: 'Beak', notes: 'Natural calcium wear' }
  ]
};

// ============================================================================
// Comprehensive Pet Toxic vs Safe Foods Database
// ============================================================================
export const toxicFoodDatabase = [
  {
    name: 'Xylitol (Birch Sweetener)',
    safety: 'Deadly Toxic',
    speciesRisk: 'Dogs (Extremely Fatal)',
    category: 'Sweets & Additives',
    description: 'Found in sugar-free gum, peanut butter, syrups, and baked goods. Causes instant massive insulin surge, hypoglycemic collapse, and acute liver failure.',
    symptoms: 'Vomiting, loss of coordination, seizures, collapse within 30-60 mins.',
    action: 'Rush to Emergency ER immediately. Induce emesis ONLY under vet direction.'
  },
  {
    name: 'Dark Chocolate & Cocoa',
    safety: 'Deadly Toxic',
    speciesRisk: 'Dogs & Cats',
    category: 'Sweets & Additives',
    description: 'Contains theobromine and caffeine. Dogs cannot metabolize methylxanthines, leading to cardiac arrhythmia and neurotoxicity.',
    symptoms: 'Extreme panting, hyperactivity, vomiting, rapid irregular heartbeat, seizures.',
    action: 'ER emergency triage. Save package wrapper to calculate exact theobromine dose.'
  },
  {
    name: 'Grapes & Raisins',
    safety: 'Deadly Toxic',
    speciesRisk: 'Dogs',
    category: 'Fruits',
    description: 'Tartaric acid content causes unpredictable idiosyncratic acute renal failure. Even a single raisin can cause lethal toxicity in sensitive canines.',
    symptoms: 'Lethargy, abdominal pain, vomiting, cessation of urination (anuria).',
    action: 'Immediate veterinary fluid diuresis within 2 hours of ingestion.'
  },
  {
    name: 'Lilies (All Varieties)',
    safety: 'Deadly Toxic',
    speciesRisk: 'Cats (100% Fatal Threat)',
    category: 'Plants & Flora',
    description: 'Even licking pollen grains or drinking flower vase water triggers fatal feline kidney failure in 36-72 hours.',
    symptoms: 'Drooling, vomiting, loss of appetite, acute dehydration, kidney failure.',
    action: 'Rush cat to 24/7 ER immediately for aggressive 48-hour IV fluid therapy.'
  },
  {
    name: 'Onions, Garlic & Chives',
    safety: 'Deadly Toxic',
    speciesRisk: 'Dogs & Cats',
    category: 'Vegetables & Seasonings',
    description: 'Thiosulfates and disulfides destroy red blood cells (hemolytic anemia, Heinz body formation). Powdered forms are 5x more concentrated.',
    symptoms: 'Pale or jaundiced gums, dark orange/red urine, weakness, rapid breathing.',
    action: 'Contact veterinary clinic immediately. Blood transfusion may be required.'
  },
  {
    name: 'Macadamia Nuts',
    safety: 'High Hazard',
    speciesRisk: 'Dogs',
    category: 'Nuts & Seeds',
    description: 'Unknown toxin targets canine nervous and neuromuscular systems.',
    symptoms: 'Hind leg weakness, inability to stand, tremors, high fever, joint swelling.',
    action: 'Call emergency vet. Symptom management with muscle relaxants and IV fluids.'
  },
  {
    name: 'Cooked Bones (Poultry / Steak)',
    safety: 'High Hazard',
    speciesRisk: 'Dogs & Cats',
    category: 'Meats & Bones',
    description: 'Cooked bones become brittle and splinter into needle-sharp shards that pierce the stomach, intestines, or lodge in the esophagus.',
    symptoms: 'Choking, retching, bloody stool, acute peritonitis, whimpering.',
    action: 'Do NOT induce vomiting (shards lacerate on way back up). Call ER for x-ray.'
  },
  {
    name: 'Avocado',
    safety: 'Moderate Hazard',
    speciesRisk: 'Birds (Fatal), Dogs (Pit Choking)',
    category: 'Fruits',
    description: 'Contains persin, a fungicidal toxin harmless to humans but lethal to birds (cardiac necrosis). In dogs, large pit poses acute intestinal obstruction risk.',
    symptoms: 'Birds: Respiratory distress, heart failure. Dogs: Intestinal blockage.',
    action: 'Never feed avocado to birds. Watch for blockage symptoms in dogs.'
  },
  {
    name: 'Dairy / Cow Milk',
    safety: 'Caution',
    speciesRisk: 'Dogs & Cats',
    category: 'Dairy',
    description: 'Most adult dogs and cats are lactose intolerant. High lactose causes acute gastrointestinal distress and bloating.',
    symptoms: 'Soft stool, diarrhea, flatulence, abdominal rumbling.',
    action: 'Feed lactose-free goat milk or pet-formulated probiotic yogurt only.'
  },
  {
    name: 'Bacon & High-Fat Scraps',
    safety: 'Caution',
    speciesRisk: 'Dogs',
    category: 'Meats & Bones',
    description: 'Excess dietary fat triggers acute pancreatitis — an agonizing, life-threatening inflammation of the digestive enzymes.',
    symptoms: 'Severe hunching ("prayer pose"), severe abdominal pain, projectile vomiting.',
    action: 'Avoid table scraps. Seek vet care if hunching and vomiting occur.'
  },
  {
    name: 'Fresh Blueberries',
    safety: 'Safe & Healthy',
    speciesRisk: 'Dogs, Cats & Birds',
    category: 'Fruits',
    description: 'Superfood packed with antioxidants (anthocyanins), vitamin C, and fiber. Excellent low-calorie reward treats.',
    symptoms: 'None when fed in moderation (10% daily caloric limit).',
    action: 'Great frozen for summer treats or training rewards.'
  },
  {
    name: 'Plain Pumpkin (Puree)',
    safety: 'Safe & Healthy',
    speciesRisk: 'Dogs & Cats',
    category: 'Vegetables & Seasonings',
    description: 'Rich in soluble fiber and beta carotene. Clinically recommended by vets to normalize both mild diarrhea and constipation.',
    symptoms: 'Helps firm stool and soothe stomach lining.',
    action: 'Use 100% pure canned pumpkin (NOT pumpkin pie spice mix).'
  },
  {
    name: 'Cooked Salmon & Fish Oil',
    safety: 'Safe & Healthy',
    speciesRisk: 'Dogs & Cats',
    category: 'Meats & Bones',
    description: 'Loaded with EPA/DHA Omega-3 fatty acids for joint lubrication, glossy fur, and heart support. Must be plain, unseasoned, and thoroughly cooked.',
    symptoms: 'Promotes healthy coat and reduces skin allergies.',
    action: 'Never feed raw salmon (risk of salmon poisoning flukes).'
  },
  {
    name: 'Crunchy Carrots',
    safety: 'Safe & Healthy',
    speciesRisk: 'Dogs & Birds',
    category: 'Vegetables & Seasonings',
    description: 'Low-calorie, rich in vitamin A, and provides natural mechanical tartar scrubbing for teeth when gnawed raw.',
    symptoms: 'Zero toxicity, excellent chewing enrichment.',
    action: 'Cut into bite-sized chunks for smaller dogs to prevent choking.'
  },
  {
    name: 'Seedless Watermelon',
    safety: 'Safe & Healthy',
    speciesRisk: 'Dogs & Birds',
    category: 'Fruits',
    description: '92% water with potassium, lycopene, and vitamin A. Superb for hot day hydration.',
    symptoms: 'Refreshing hydration.',
    action: 'Remove all black seeds and rind (which can cause intestinal blockage).'
  }
];

// ============================================================================
// Interactive Symptom Triage Clinical Decision Engine
// ============================================================================
export const symptomTriageCategories = [
  {
    id: 'digestive',
    label: 'Digestive & Stomach',
    icon: 'Soup',
    symptoms: [
      {
        id: 'vomiting_repeated',
        name: 'Repeated Vomiting (>2 times in 6 hours)',
        urgency: 'emergency',
        redFlags: ['Unproductive retching with bloated tight abdomen (suspected GDV / bloat)', 'Vomiting blood or coffee-ground substance', 'Extreme lethargy or unable to stand'],
        advice: 'Withhold food immediately. Continuous vomiting risks fatal dehydration and electrolyte collapse. Transport to 24/7 ER.',
        immediateSteps: ['Check gum color: healthy is salmon pink, pale/white indicates shock', 'Keep head low during transport to prevent aspiration pneumonia', 'Do not administer human anti-emetics']
      },
      {
        id: 'mild_diarrhea',
        name: 'Mild Loose Stool (Eating & drinking normally)',
        urgency: 'monitor',
        redFlags: ['Black tarry stool (melena) or frank red blood', 'Pet becomes dull, feverish, or refuses water', 'Persists longer than 48 hours'],
        advice: 'Likely dietary indiscretion or mild stress. Feed bland diet (boiled chicken breast and plain white rice or pumpkin) for 24-48 hours.',
        immediateSteps: ['Ensure unlimited fresh cool water to avoid dehydration', 'Add a sachet of pet probiotics to food', 'Collect a clean stool sample in a ziplock bag if vet visit is needed']
      },
      {
        id: 'foreign_ingestion',
        name: 'Swallowed Inedible Object (Socks, Toys, String)',
        urgency: 'vet_soon',
        redFlags: ['Linear foreign body (strings/yarn in cats) — NEVER pull string from mouth or rectum!', 'Abdominal pain upon light touch', 'Vomiting up water immediately after drinking'],
        advice: 'Contact vet within 2-4 hours. Endoscopy can retrieve objects before they pass into lower intestines where surgery is required.',
        immediateSteps: ['Do not induce vomiting if object is sharp, caustic, or linear', 'Note exact time and description of item ingested', 'Call clinic ahead so x-ray suite can be prepped']
      }
    ]
  },
  {
    id: 'respiratory',
    label: 'Breathing & Coughing',
    icon: 'Activity',
    symptoms: [
      {
        id: 'open_mouth_breathing',
        name: 'Cats Open-Mouth Breathing / Canine Gasping',
        urgency: 'emergency',
        redFlags: ['Cats NEVER normally pant or breathe with mouth open (critical respiratory distress)', 'Blue, purple, or gray tongue and gums (cyanosis)', 'Flared nostrils with heavy stomach movement'],
        advice: 'LIFE-THREATENING EMERGENCY. Oxygen starvation occurs rapidly. Transport pet immediately in a cool, quiet vehicle.',
        immediateSteps: ['Keep pet as calm as possible (stress worsens airway collapse)', 'Run vehicle AC at full blast', 'Call the emergency trauma center while en route so oxygen chamber is warm and ready']
      },
      {
        id: 'kennel_cough',
        name: 'Honking Cough after Boarding or Dog Park',
        urgency: 'vet_soon',
        redFlags: ['Pet becomes lethargic or develops high fever (>103°F)', 'Yellow/green nasal discharge or crackling breath sounds (secondary pneumonia)'],
        advice: 'Common canine infectious tracheobronchitis (Kennel Cough). Isolate from other dogs immediately to prevent contagion.',
        immediateSteps: ['Use a chest harness instead of neck collar to relieve trachea pressure', 'Run a hot bathroom shower and let pet breathe steam for 10 minutes', 'Book clinical exam for cough suppressants or antibiotics']
      }
    ]
  },
  {
    id: 'mobility',
    label: 'Limping & Musculoskeletal',
    icon: 'Footprints',
    symptoms: [
      {
        id: 'non_weight_bearing',
        name: 'Sudden Complete Inability to Walk / Limping',
        urgency: 'vet_soon',
        redFlags: ['Limb dangling at unnatural angle (suspected fracture)', 'Loss of deep pain sensation in toes', 'Paralysis of hind legs (Intervertebral Disc Disease / IVDD in Dachshunds/Frenchies)'],
        advice: 'If back legs are paralyzed or pet cannot stand, treat as acute neurosurgical emergency (rush to neurologist ER within 12 hours).',
        immediateSteps: ['Strict crate rest — do not allow stairs or jumping', 'Support belly with a rolled towel sling to go outside for bathroom', 'Do NEVER give human Ibuprofen, Tylenol, or Aspirin (toxic to pets)']
      }
    ]
  },
  {
    id: 'eyes_ears',
    label: 'Eyes, Ears & Head',
    icon: 'Sparkles',
    symptoms: [
      {
        id: 'eye_squinting',
        name: 'Squinting, Pawing at Eye, or Cloudy Cornea',
        urgency: 'vet_soon',
        redFlags: ['Eye bulging forward (proptosis)', 'Visible scratch, corneal ulcer, or yellow purulent discharge', 'Unequal pupil sizes'],
        advice: 'Eyes deteriorate rapidly. A corneal scratch can ulcerate and rupture within 24-48 hours if left untreated.',
        immediateSteps: ['Put an Elizabethan cone collar on pet to prevent clawing', 'Flush gently with sterile saline eyewash (NOT human redness drops like Visine)', 'Seek veterinary fluorescein stain check today']
      },
      {
        id: 'head_shaking',
        name: 'Vigorous Head Shaking & Ear Scratching',
        urgency: 'monitor',
        redFlags: ['Ear flap swollen like a pillow (aural hematoma)', 'Loss of balance, head tilt, or walking in circles (inner ear/vestibular issue)'],
        advice: 'Usually ear mites, yeast, or bacterial otitis externa. Clean ear canal gently with pet antiseptic flush and schedule routine vet visit.',
        immediateSteps: ['Do not stick Q-tips down into ear canal', 'Note whether odor is sweet/corn-chip (yeast) or sour (bacteria)', 'Schedule vet exam for ear cytology slide']
      }
    ]
  }
];


export const servicesCatalog = [
  {
    id: 'srv-1',
    title: 'Veterinary Clinical Checkup',
    category: 'Vet Visit',
    icon: 'Stethoscope',
    description: 'Comprehensive physical examination covering vital organs, ears, eyes, joints, heart, and coat.',
    price: 650,
    duration: '30-45 mins',
    popular: true,
  },
  {
    id: 'srv-2',
    title: 'Full Luxury Spa & Grooming',
    category: 'Grooming',
    icon: 'Sparkles',
    description: 'Hypoallergenic warm bath, blow dry, breed cut, nail grinding, ear cleaning, and paw pad moisturizing.',
    price: 1500,
    duration: '60-90 mins',
    popular: true,
  },
  {
    id: 'srv-3',
    title: 'Vaccination & Parasite Shield',
    category: 'Vaccine',
    icon: 'Syringe',
    description: 'Core and non-core immunization administration plus flea, tick, and heartworm preventative prescription.',
    price: 850,
    duration: '20-30 mins',
    popular: false,
  },
  {
    id: 'srv-4',
    title: 'Ultrasonic Dental Scaling',
    category: 'Dental',
    icon: 'Smile',
    description: 'Tartar and plaque removal, tooth polishing, pocket inspection, and periodontal pocket rinse.',
    price: 2400,
    duration: '45-60 mins',
    popular: false,
  },
  {
    id: 'srv-5',
    title: 'Private Suite Boarding & Daycare',
    category: 'Boarding',
    icon: 'Home',
    description: 'Climate-controlled suite, 24/7 web-cam access, 4 outdoor play runs, and bedtime cuddle check-in.',
    price: 1200,
    duration: 'Per Day',
    popular: true,
  },
  {
    id: 'srv-6',
    title: 'Enriched Dog Walking & Trail Hike',
    category: 'Dog Walking',
    icon: 'Footprints',
    description: 'GPS-tracked outdoor walk with socialization, hydration breaks, photos, and post-walk paw wipe down.',
    price: 450,
    duration: '45 mins',
    popular: false,
  }
];

// ============================================================================
// Daily Care & Routine Trackers (Feeding, Meds, Walks & Hydration)
// ============================================================================
export const initialDailyRoutines = {
  'pet-1': {
    feeding: [
      { id: 'f-1', meal: 'Morning Breakfast', time: '07:30 AM', portion: '1.25 cups', food: 'Royal Canin Adult Golden', completed: true, timestamp: '07:42 AM' },
      { id: 'f-2', meal: 'Evening Dinner', time: '06:30 PM', portion: '1.25 cups', food: 'Royal Canin Adult Golden + Bone Broth topper', completed: false }
    ],
    medications: [
      { id: 'm-1', name: 'Apoquel (Oclacitinib)', dosage: '16mg', schedule: 'Morning with breakfast', taken: true, streak: 14, notes: 'For seasonal pollen allergy' },
      { id: 'm-2', name: 'Dasuquin Joint Chews', dosage: '1 chew', schedule: 'Evening with dinner', taken: false, streak: 28, notes: 'Glucosamine & chondroitin support' }
    ],
    walks: [
      { id: 'w-1', time: '07:15 AM', duration: '35 mins', distance: '2.4 km', potty: 'Both (Pee & Poop)', notes: 'Played fetch at the park' },
      { id: 'w-2', time: '01:00 PM', duration: '15 mins', distance: '0.9 km', potty: 'Pee only', notes: 'Midday sunny stroll' }
    ],
    targetWalks: 3,
    targetDistanceKm: 4.5,
    hydration: { bowlsRefreshed: true, lastRefillTime: '08:00 AM' }
  },
  'pet-2': {
    feeding: [
      { id: 'f-201', meal: 'Morning Wet Pouch', time: '08:00 AM', portion: '1 pouch (85g)', food: "Hill's Science Diet Hairball Wet", completed: true, timestamp: '08:05 AM' },
      { id: 'f-202', meal: 'Evening Kibble', time: '07:00 PM', portion: '1/2 cup', food: "Hill's Science Diet Indoor Hairball Dry", completed: false }
    ],
    medications: [
      { id: 'm-201', name: 'Optixcare L-Lysine Gel', dosage: '0.5 cm ribbon', schedule: 'Twice daily', taken: true, streak: 9, notes: 'Tear duct immunity' }
    ],
    walks: [
      { id: 'w-201', time: '11:00 AM', duration: '20 mins', distance: '0.3 km', potty: 'Litter box clean', notes: 'Laser pointer & feather wand sprints' }
    ],
    targetWalks: 1,
    targetDistanceKm: 0.5,
    hydration: { bowlsRefreshed: true, lastRefillTime: '08:15 AM' }
  },
  'pet-3': {
    feeding: [
      { id: 'f-301', meal: 'Morning Breakfast', time: '07:00 AM', portion: '1 cup', food: 'Purina Pro Plan Sensitive Salmon', completed: true, timestamp: '07:15 AM' },
      { id: 'f-302', meal: 'Evening Dinner', time: '06:00 PM', portion: '1 cup', food: 'Purina Pro Plan Sensitive Salmon', completed: false }
    ],
    medications: [
      { id: 'm-301', name: 'Probiotic Powder (FortiFlora)', dosage: '1 sachet', schedule: 'Mixed into dinner', taken: false, streak: 6, notes: 'Sensitive stomach gut balance' }
    ],
    walks: [
      { id: 'w-301', time: '07:45 AM', duration: '25 mins', distance: '1.4 km', potty: 'Both (Pee & Poop)', notes: 'Cool morning walk before pavement heats up' }
    ],
    targetWalks: 2,
    targetDistanceKm: 2.5,
    hydration: { bowlsRefreshed: true, lastRefillTime: '07:20 AM' }
  },
  'pet-4': {
    feeding: [
      { id: 'f-401', meal: 'Morning Harrison\'s Pellets', time: '08:30 AM', portion: '2 tbsp', food: 'Harrison\'s Super Fine Pellets', completed: true, timestamp: '08:35 AM' },
      { id: 'f-402', meal: 'Afternoon Fresh Treat', time: '02:00 PM', portion: '1 slice', food: 'Organic Papaya & Bell Pepper seeds', completed: true, timestamp: '02:10 PM' }
    ],
    medications: [],
    walks: [
      { id: 'w-401', time: '10:00 AM', duration: '45 mins', distance: '0 km', potty: 'Liner checked', notes: 'Supervised out-of-cage free flight in living room' }
    ],
    targetWalks: 1,
    targetDistanceKm: 0,
    hydration: { bowlsRefreshed: true, lastRefillTime: '08:30 AM' }
  }
};

// ============================================================================
// Grooming & Preventative Hygiene Tracking
// ============================================================================
export const initialGrooming = {
  'pet-1': [
    { id: 'gr-1', title: 'Nail Clipping & Grinding', intervalDays: 21, lastDone: '2026-10-20', nextDue: '2026-11-10', category: 'Nails', notes: 'Keep quick visible under bright light' },
    { id: 'gr-2', title: 'Ear Canal Wipe & Flush', intervalDays: 14, lastDone: '2026-10-28', nextDue: '2026-11-11', category: 'Ears', notes: 'Check for yeast scent or redness' },
    { id: 'gr-3', title: 'Teeth Brushing with Enzymatic Paste', intervalDays: 2, lastDone: '2026-11-02', nextDue: '2026-11-04', category: 'Dental', notes: 'Poultry flavor enzymatic gel' },
    { id: 'gr-4', title: 'Undercoat De-shedding & Warm Bath', intervalDays: 28, lastDone: '2026-10-14', nextDue: '2026-11-11', category: 'Coat', notes: 'High-velocity blow dry for dead fur' },
    { id: 'gr-5', title: 'NexGard Flea & Tick Monthly Chew', intervalDays: 30, lastDone: '2026-10-12', nextDue: '2026-11-11', category: 'Parasite', notes: 'Chewable tablet with meal' }
  ],
  'pet-2': [
    { id: 'gr-201', title: 'Facial Folds & Tear Duct Saline Wipe', intervalDays: 1, lastDone: '2026-11-03', nextDue: '2026-11-04', category: 'Eyes', notes: 'Prevents copper tear staining' },
    { id: 'gr-202', title: 'Full Coat Slicker Comb-Out', intervalDays: 1, lastDone: '2026-11-02', nextDue: '2026-11-03', category: 'Coat', notes: 'Prevents armpit & belly mats' },
    { id: 'gr-203', title: 'Front Claw Trim', intervalDays: 21, lastDone: '2026-10-18', nextDue: '2026-11-08', category: 'Nails', notes: 'Cat nail clippers only' }
  ],
  'pet-3': [
    { id: 'gr-301', title: 'Facial Wrinkle Antiseptic Balm', intervalDays: 2, lastDone: '2026-11-02', nextDue: '2026-11-04', category: 'Skin', notes: 'Keep skin folds clean & dry' },
    { id: 'gr-302', title: 'Nose Leather & Paw Butter', intervalDays: 7, lastDone: '2026-10-31', nextDue: '2026-11-07', category: 'Paws', notes: 'Prevents hyperkeratosis crust' },
    { id: 'gr-303', title: 'Ear Canal Disinfection', intervalDays: 14, lastDone: '2026-10-25', nextDue: '2026-11-08', category: 'Ears', notes: 'Bat ears prone to wax buildup' }
  ],
  'pet-4': [
    { id: 'gr-401', title: 'Warm Water Feather Mist Shower', intervalDays: 2, lastDone: '2026-11-02', nextDue: '2026-11-04', category: 'Feathers', notes: 'Encourages natural preening' },
    { id: 'gr-402', title: 'Beak Condition Check & Cuttlebone', intervalDays: 30, lastDone: '2026-10-15', nextDue: '2026-11-14', category: 'Beak', notes: 'Natural calcium wear' }
  ]
};

// ============================================================================
// Comprehensive Pet Toxic vs Safe Foods Database
// ============================================================================
export const toxicFoodDatabase = [
  {
    name: 'Xylitol (Birch Sweetener)',
    safety: 'Deadly Toxic',
    speciesRisk: 'Dogs (Extremely Fatal)',
    category: 'Sweets & Additives',
    description: 'Found in sugar-free gum, peanut butter, syrups, and baked goods. Causes instant massive insulin surge, hypoglycemic collapse, and acute liver failure.',
    symptoms: 'Vomiting, loss of coordination, seizures, collapse within 30-60 mins.',
    action: 'Rush to Emergency ER immediately. Induce emesis ONLY under vet direction.'
  },
  {
    name: 'Dark Chocolate & Cocoa',
    safety: 'Deadly Toxic',
    speciesRisk: 'Dogs & Cats',
    category: 'Sweets & Additives',
    description: 'Contains theobromine and caffeine. Dogs cannot metabolize methylxanthines, leading to cardiac arrhythmia and neurotoxicity.',
    symptoms: 'Extreme panting, hyperactivity, vomiting, rapid irregular heartbeat, seizures.',
    action: 'ER emergency triage. Save package wrapper to calculate exact theobromine dose.'
  },
  {
    name: 'Grapes & Raisins',
    safety: 'Deadly Toxic',
    speciesRisk: 'Dogs',
    category: 'Fruits',
    description: 'Tartaric acid content causes unpredictable idiosyncratic acute renal failure. Even a single raisin can cause lethal toxicity in sensitive canines.',
    symptoms: 'Lethargy, abdominal pain, vomiting, cessation of urination (anuria).',
    action: 'Immediate veterinary fluid diuresis within 2 hours of ingestion.'
  },
  {
    name: 'Lilies (All Varieties)',
    safety: 'Deadly Toxic',
    speciesRisk: 'Cats (100% Fatal Threat)',
    category: 'Plants & Flora',
    description: 'Even licking pollen grains or drinking flower vase water triggers fatal feline kidney failure in 36-72 hours.',
    symptoms: 'Drooling, vomiting, loss of appetite, acute dehydration, kidney failure.',
    action: 'Rush cat to 24/7 ER immediately for aggressive 48-hour IV fluid therapy.'
  },
  {
    name: 'Onions, Garlic & Chives',
    safety: 'Deadly Toxic',
    speciesRisk: 'Dogs & Cats',
    category: 'Vegetables & Seasonings',
    description: 'Thiosulfates and disulfides destroy red blood cells (hemolytic anemia, Heinz body formation). Powdered forms are 5x more concentrated.',
    symptoms: 'Pale or jaundiced gums, dark orange/red urine, weakness, rapid breathing.',
    action: 'Contact veterinary clinic immediately. Blood transfusion may be required.'
  },
  {
    name: 'Macadamia Nuts',
    safety: 'High Hazard',
    speciesRisk: 'Dogs',
    category: 'Nuts & Seeds',
    description: 'Unknown toxin targets canine nervous and neuromuscular systems.',
    symptoms: 'Hind leg weakness, inability to stand, tremors, high fever, joint swelling.',
    action: 'Call emergency vet. Symptom management with muscle relaxants and IV fluids.'
  },
  {
    name: 'Cooked Bones (Poultry / Steak)',
    safety: 'High Hazard',
    speciesRisk: 'Dogs & Cats',
    category: 'Meats & Bones',
    description: 'Cooked bones become brittle and splinter into needle-sharp shards that pierce the stomach, intestines, or lodge in the esophagus.',
    symptoms: 'Choking, retching, bloody stool, acute peritonitis, whimpering.',
    action: 'Do NOT induce vomiting (shards lacerate on way back up). Call ER for x-ray.'
  },
  {
    name: 'Avocado',
    safety: 'Moderate Hazard',
    speciesRisk: 'Birds (Fatal), Dogs (Pit Choking)',
    category: 'Fruits',
    description: 'Contains persin, a fungicidal toxin harmless to humans but lethal to birds (cardiac necrosis). In dogs, large pit poses acute intestinal obstruction risk.',
    symptoms: 'Birds: Respiratory distress, heart failure. Dogs: Intestinal blockage.',
    action: 'Never feed avocado to birds. Watch for blockage symptoms in dogs.'
  },
  {
    name: 'Dairy / Cow Milk',
    safety: 'Caution',
    speciesRisk: 'Dogs & Cats',
    category: 'Dairy',
    description: 'Most adult dogs and cats are lactose intolerant. High lactose causes acute gastrointestinal distress and bloating.',
    symptoms: 'Soft stool, diarrhea, flatulence, abdominal rumbling.',
    action: 'Feed lactose-free goat milk or pet-formulated probiotic yogurt only.'
  },
  {
    name: 'Bacon & High-Fat Scraps',
    safety: 'Caution',
    speciesRisk: 'Dogs',
    category: 'Meats & Bones',
    description: 'Excess dietary fat triggers acute pancreatitis — an agonizing, life-threatening inflammation of the digestive enzymes.',
    symptoms: 'Severe hunching ("prayer pose"), severe abdominal pain, projectile vomiting.',
    action: 'Avoid table scraps. Seek vet care if hunching and vomiting occur.'
  },
  {
    name: 'Fresh Blueberries',
    safety: 'Safe & Healthy',
    speciesRisk: 'Dogs, Cats & Birds',
    category: 'Fruits',
    description: 'Superfood packed with antioxidants (anthocyanins), vitamin C, and fiber. Excellent low-calorie reward treats.',
    symptoms: 'None when fed in moderation (10% daily caloric limit).',
    action: 'Great frozen for summer treats or training rewards.'
  },
  {
    name: 'Plain Pumpkin (Puree)',
    safety: 'Safe & Healthy',
    speciesRisk: 'Dogs & Cats',
    category: 'Vegetables & Seasonings',
    description: 'Rich in soluble fiber and beta carotene. Clinically recommended by vets to normalize both mild diarrhea and constipation.',
    symptoms: 'Helps firm stool and soothe stomach lining.',
    action: 'Use 100% pure canned pumpkin (NOT pumpkin pie spice mix).'
  },
  {
    name: 'Cooked Salmon & Fish Oil',
    safety: 'Safe & Healthy',
    speciesRisk: 'Dogs & Cats',
    category: 'Meats & Bones',
    description: 'Loaded with EPA/DHA Omega-3 fatty acids for joint lubrication, glossy fur, and heart support. Must be plain, unseasoned, and thoroughly cooked.',
    symptoms: 'Promotes healthy coat and reduces skin allergies.',
    action: 'Never feed raw salmon (risk of salmon poisoning flukes).'
  },
  {
    name: 'Crunchy Carrots',
    safety: 'Safe & Healthy',
    speciesRisk: 'Dogs & Birds',
    category: 'Vegetables & Seasonings',
    description: 'Low-calorie, rich in vitamin A, and provides natural mechanical tartar scrubbing for teeth when gnawed raw.',
    symptoms: 'Zero toxicity, excellent chewing enrichment.',
    action: 'Cut into bite-sized chunks for smaller dogs to prevent choking.'
  },
  {
    name: 'Seedless Watermelon',
    safety: 'Safe & Healthy',
    speciesRisk: 'Dogs & Birds',
    category: 'Fruits',
    description: '92% water with potassium, lycopene, and vitamin A. Superb for hot day hydration.',
    symptoms: 'Refreshing hydration.',
    action: 'Remove all black seeds and rind (which can cause intestinal blockage).'
  }
];

// ============================================================================
// Interactive Symptom Triage Clinical Decision Engine
// ============================================================================
export const symptomTriageCategories = [
  {
    id: 'digestive',
    label: 'Digestive & Stomach',
    icon: 'Soup',
    symptoms: [
      {
        id: 'vomiting_repeated',
        name: 'Repeated Vomiting (>2 times in 6 hours)',
        urgency: 'emergency',
        redFlags: ['Unproductive retching with bloated tight abdomen (suspected GDV / bloat)', 'Vomiting blood or coffee-ground substance', 'Extreme lethargy or unable to stand'],
        advice: 'Withhold food immediately. Continuous vomiting risks fatal dehydration and electrolyte collapse. Transport to 24/7 ER.',
        immediateSteps: ['Check gum color: healthy is salmon pink, pale/white indicates shock', 'Keep head low during transport to prevent aspiration pneumonia', 'Do not administer human anti-emetics']
      },
      {
        id: 'mild_diarrhea',
        name: 'Mild Loose Stool (Eating & drinking normally)',
        urgency: 'monitor',
        redFlags: ['Black tarry stool (melena) or frank red blood', 'Pet becomes dull, feverish, or refuses water', 'Persists longer than 48 hours'],
        advice: 'Likely dietary indiscretion or mild stress. Feed bland diet (boiled chicken breast and plain white rice or pumpkin) for 24-48 hours.',
        immediateSteps: ['Ensure unlimited fresh cool water to avoid dehydration', 'Add a sachet of pet probiotics to food', 'Collect a clean stool sample in a ziplock bag if vet visit is needed']
      },
      {
        id: 'foreign_ingestion',
        name: 'Swallowed Inedible Object (Socks, Toys, String)',
        urgency: 'vet_soon',
        redFlags: ['Linear foreign body (strings/yarn in cats) — NEVER pull string from mouth or rectum!', 'Abdominal pain upon light touch', 'Vomiting up water immediately after drinking'],
        advice: 'Contact vet within 2-4 hours. Endoscopy can retrieve objects before they pass into lower intestines where surgery is required.',
        immediateSteps: ['Do not induce vomiting if object is sharp, caustic, or linear', 'Note exact time and description of item ingested', 'Call clinic ahead so x-ray suite can be prepped']
      }
    ]
  },
  {
    id: 'respiratory',
    label: 'Breathing & Coughing',
    icon: 'Activity',
    symptoms: [
      {
        id: 'open_mouth_breathing',
        name: 'Cats Open-Mouth Breathing / Canine Gasping',
        urgency: 'emergency',
        redFlags: ['Cats NEVER normally pant or breathe with mouth open (critical respiratory distress)', 'Blue, purple, or gray tongue and gums (cyanosis)', 'Flared nostrils with heavy stomach movement'],
        advice: 'LIFE-THREATENING EMERGENCY. Oxygen starvation occurs rapidly. Transport pet immediately in a cool, quiet vehicle.',
        immediateSteps: ['Keep pet as calm as possible (stress worsens airway collapse)', 'Run vehicle AC at full blast', 'Call the emergency trauma center while en route so oxygen chamber is warm and ready']
      },
      {
        id: 'kennel_cough',
        name: 'Honking Cough after Boarding or Dog Park',
        urgency: 'vet_soon',
        redFlags: ['Pet becomes lethargic or develops high fever (>103°F)', 'Yellow/green nasal discharge or crackling breath sounds (secondary pneumonia)'],
        advice: 'Common canine infectious tracheobronchitis (Kennel Cough). Isolate from other dogs immediately to prevent contagion.',
        immediateSteps: ['Use a chest harness instead of neck collar to relieve trachea pressure', 'Run a hot bathroom shower and let pet breathe steam for 10 minutes', 'Book clinical exam for cough suppressants or antibiotics']
      }
    ]
  },
  {
    id: 'mobility',
    label: 'Limping & Musculoskeletal',
    icon: 'Footprints',
    symptoms: [
      {
        id: 'non_weight_bearing',
        name: 'Sudden Complete Inability to Walk / Limping',
        urgency: 'vet_soon',
        redFlags: ['Limb dangling at unnatural angle (suspected fracture)', 'Loss of deep pain sensation in toes', 'Paralysis of hind legs (Intervertebral Disc Disease / IVDD in Dachshunds/Frenchies)'],
        advice: 'If back legs are paralyzed or pet cannot stand, treat as acute neurosurgical emergency (rush to neurologist ER within 12 hours).',
        immediateSteps: ['Strict crate rest — do not allow stairs or jumping', 'Support belly with a rolled towel sling to go outside for bathroom', 'Do NEVER give human Ibuprofen, Tylenol, or Aspirin (toxic to pets)']
      }
    ]
  },
  {
    id: 'eyes_ears',
    label: 'Eyes, Ears & Head',
    icon: 'Sparkles',
    symptoms: [
      {
        id: 'eye_squinting',
        name: 'Squinting, Pawing at Eye, or Cloudy Cornea',
        urgency: 'vet_soon',
        redFlags: ['Eye bulging forward (proptosis)', 'Visible scratch, corneal ulcer, or yellow purulent discharge', 'Unequal pupil sizes'],
        advice: 'Eyes deteriorate rapidly. A corneal scratch can ulcerate and rupture within 24-48 hours if left untreated.',
        immediateSteps: ['Put an Elizabethan cone collar on pet to prevent clawing', 'Flush gently with sterile saline eyewash (NOT human redness drops like Visine)', 'Seek veterinary fluorescein stain check today']
      },
      {
        id: 'head_shaking',
        name: 'Vigorous Head Shaking & Ear Scratching',
        urgency: 'monitor',
        redFlags: ['Ear flap swollen like a pillow (aural hematoma)', 'Loss of balance, head tilt, or walking in circles (inner ear/vestibular issue)'],
        advice: 'Usually ear mites, yeast, or bacterial otitis externa. Clean ear canal gently with pet antiseptic flush and schedule routine vet visit.',
        immediateSteps: ['Do not stick Q-tips down into ear canal', 'Note whether odor is sweet/corn-chip (yeast) or sour (bacteria)', 'Schedule vet exam for ear cytology slide']
      }
    ]
  }
];


export const vetDirectory = [
  {
    id: 'vet-1',
    name: 'Dr. Emily Vance, DVM',
    specialty: 'Internal Medicine & Canine Orthopedics',
    clinic: 'Cascade Animal Hospital',
    rating: 4.9,
    reviews: 184,
    phone: '+1 (555) 728-1920',
    availableSlots: ['09:00 AM', '10:30 AM', '01:30 PM', '03:45 PM'],
    photo: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=400&q=80',
  },
  {
    id: 'vet-2',
    name: 'Dr. Amanda Lee, DVM',
    specialty: 'Feline Medicine & Clinical Dermatology',
    clinic: 'Metro Pet Wellness',
    rating: 4.95,
    reviews: 210,
    phone: '+1 (555) 839-4401',
    availableSlots: ['10:00 AM', '11:15 AM', '02:00 PM', '04:30 PM'],
    photo: 'https://images.unsplash.com/photo-1594824813576-90f719013c9a?auto=format&fit=crop&w=400&q=80',
  },
  {
    id: 'vet-3',
    name: 'Dr. Marcus Ross, BVSc',
    specialty: 'Emergency Surgery & Brachycephalic Care',
    clinic: 'Cascade Animal Hospital',
    rating: 4.88,
    reviews: 142,
    phone: '+1 (555) 728-1920',
    availableSlots: ['08:30 AM', '11:45 AM', '03:15 PM'],
    photo: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=400&q=80',
  },
  {
    id: 'vet-4',
    name: 'Jessica Miller',
    specialty: 'Certified Master Pet Stylist & Spa Director',
    clinic: 'PetPulse Luxury Pet Spa',
    rating: 4.92,
    reviews: 288,
    phone: '+1 (555) 912-3004',
    availableSlots: ['09:30 AM', '01:00 PM', '02:30 PM', '04:00 PM'],
    photo: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=400&q=80',
  }
];

// ============================================================================
// Daily Care & Routine Trackers (Feeding, Meds, Walks & Hydration)
// ============================================================================
export const initialDailyRoutines = {
  'pet-1': {
    feeding: [
      { id: 'f-1', meal: 'Morning Breakfast', time: '07:30 AM', portion: '1.25 cups', food: 'Royal Canin Adult Golden', completed: true, timestamp: '07:42 AM' },
      { id: 'f-2', meal: 'Evening Dinner', time: '06:30 PM', portion: '1.25 cups', food: 'Royal Canin Adult Golden + Bone Broth topper', completed: false }
    ],
    medications: [
      { id: 'm-1', name: 'Apoquel (Oclacitinib)', dosage: '16mg', schedule: 'Morning with breakfast', taken: true, streak: 14, notes: 'For seasonal pollen allergy' },
      { id: 'm-2', name: 'Dasuquin Joint Chews', dosage: '1 chew', schedule: 'Evening with dinner', taken: false, streak: 28, notes: 'Glucosamine & chondroitin support' }
    ],
    walks: [
      { id: 'w-1', time: '07:15 AM', duration: '35 mins', distance: '2.4 km', potty: 'Both (Pee & Poop)', notes: 'Played fetch at the park' },
      { id: 'w-2', time: '01:00 PM', duration: '15 mins', distance: '0.9 km', potty: 'Pee only', notes: 'Midday sunny stroll' }
    ],
    targetWalks: 3,
    targetDistanceKm: 4.5,
    hydration: { bowlsRefreshed: true, lastRefillTime: '08:00 AM' }
  },
  'pet-2': {
    feeding: [
      { id: 'f-201', meal: 'Morning Wet Pouch', time: '08:00 AM', portion: '1 pouch (85g)', food: "Hill's Science Diet Hairball Wet", completed: true, timestamp: '08:05 AM' },
      { id: 'f-202', meal: 'Evening Kibble', time: '07:00 PM', portion: '1/2 cup', food: "Hill's Science Diet Indoor Hairball Dry", completed: false }
    ],
    medications: [
      { id: 'm-201', name: 'Optixcare L-Lysine Gel', dosage: '0.5 cm ribbon', schedule: 'Twice daily', taken: true, streak: 9, notes: 'Tear duct immunity' }
    ],
    walks: [
      { id: 'w-201', time: '11:00 AM', duration: '20 mins', distance: '0.3 km', potty: 'Litter box clean', notes: 'Laser pointer & feather wand sprints' }
    ],
    targetWalks: 1,
    targetDistanceKm: 0.5,
    hydration: { bowlsRefreshed: true, lastRefillTime: '08:15 AM' }
  },
  'pet-3': {
    feeding: [
      { id: 'f-301', meal: 'Morning Breakfast', time: '07:00 AM', portion: '1 cup', food: 'Purina Pro Plan Sensitive Salmon', completed: true, timestamp: '07:15 AM' },
      { id: 'f-302', meal: 'Evening Dinner', time: '06:00 PM', portion: '1 cup', food: 'Purina Pro Plan Sensitive Salmon', completed: false }
    ],
    medications: [
      { id: 'm-301', name: 'Probiotic Powder (FortiFlora)', dosage: '1 sachet', schedule: 'Mixed into dinner', taken: false, streak: 6, notes: 'Sensitive stomach gut balance' }
    ],
    walks: [
      { id: 'w-301', time: '07:45 AM', duration: '25 mins', distance: '1.4 km', potty: 'Both (Pee & Poop)', notes: 'Cool morning walk before pavement heats up' }
    ],
    targetWalks: 2,
    targetDistanceKm: 2.5,
    hydration: { bowlsRefreshed: true, lastRefillTime: '07:20 AM' }
  },
  'pet-4': {
    feeding: [
      { id: 'f-401', meal: 'Morning Harrison\'s Pellets', time: '08:30 AM', portion: '2 tbsp', food: 'Harrison\'s Super Fine Pellets', completed: true, timestamp: '08:35 AM' },
      { id: 'f-402', meal: 'Afternoon Fresh Treat', time: '02:00 PM', portion: '1 slice', food: 'Organic Papaya & Bell Pepper seeds', completed: true, timestamp: '02:10 PM' }
    ],
    medications: [],
    walks: [
      { id: 'w-401', time: '10:00 AM', duration: '45 mins', distance: '0 km', potty: 'Liner checked', notes: 'Supervised out-of-cage free flight in living room' }
    ],
    targetWalks: 1,
    targetDistanceKm: 0,
    hydration: { bowlsRefreshed: true, lastRefillTime: '08:30 AM' }
  }
};

// ============================================================================
// Grooming & Preventative Hygiene Tracking
// ============================================================================
export const initialGrooming = {
  'pet-1': [
    { id: 'gr-1', title: 'Nail Clipping & Grinding', intervalDays: 21, lastDone: '2026-10-20', nextDue: '2026-11-10', category: 'Nails', notes: 'Keep quick visible under bright light' },
    { id: 'gr-2', title: 'Ear Canal Wipe & Flush', intervalDays: 14, lastDone: '2026-10-28', nextDue: '2026-11-11', category: 'Ears', notes: 'Check for yeast scent or redness' },
    { id: 'gr-3', title: 'Teeth Brushing with Enzymatic Paste', intervalDays: 2, lastDone: '2026-11-02', nextDue: '2026-11-04', category: 'Dental', notes: 'Poultry flavor enzymatic gel' },
    { id: 'gr-4', title: 'Undercoat De-shedding & Warm Bath', intervalDays: 28, lastDone: '2026-10-14', nextDue: '2026-11-11', category: 'Coat', notes: 'High-velocity blow dry for dead fur' },
    { id: 'gr-5', title: 'NexGard Flea & Tick Monthly Chew', intervalDays: 30, lastDone: '2026-10-12', nextDue: '2026-11-11', category: 'Parasite', notes: 'Chewable tablet with meal' }
  ],
  'pet-2': [
    { id: 'gr-201', title: 'Facial Folds & Tear Duct Saline Wipe', intervalDays: 1, lastDone: '2026-11-03', nextDue: '2026-11-04', category: 'Eyes', notes: 'Prevents copper tear staining' },
    { id: 'gr-202', title: 'Full Coat Slicker Comb-Out', intervalDays: 1, lastDone: '2026-11-02', nextDue: '2026-11-03', category: 'Coat', notes: 'Prevents armpit & belly mats' },
    { id: 'gr-203', title: 'Front Claw Trim', intervalDays: 21, lastDone: '2026-10-18', nextDue: '2026-11-08', category: 'Nails', notes: 'Cat nail clippers only' }
  ],
  'pet-3': [
    { id: 'gr-301', title: 'Facial Wrinkle Antiseptic Balm', intervalDays: 2, lastDone: '2026-11-02', nextDue: '2026-11-04', category: 'Skin', notes: 'Keep skin folds clean & dry' },
    { id: 'gr-302', title: 'Nose Leather & Paw Butter', intervalDays: 7, lastDone: '2026-10-31', nextDue: '2026-11-07', category: 'Paws', notes: 'Prevents hyperkeratosis crust' },
    { id: 'gr-303', title: 'Ear Canal Disinfection', intervalDays: 14, lastDone: '2026-10-25', nextDue: '2026-11-08', category: 'Ears', notes: 'Bat ears prone to wax buildup' }
  ],
  'pet-4': [
    { id: 'gr-401', title: 'Warm Water Feather Mist Shower', intervalDays: 2, lastDone: '2026-11-02', nextDue: '2026-11-04', category: 'Feathers', notes: 'Encourages natural preening' },
    { id: 'gr-402', title: 'Beak Condition Check & Cuttlebone', intervalDays: 30, lastDone: '2026-10-15', nextDue: '2026-11-14', category: 'Beak', notes: 'Natural calcium wear' }
  ]
};

// ============================================================================
// Comprehensive Pet Toxic vs Safe Foods Database
// ============================================================================
export const toxicFoodDatabase = [
  {
    name: 'Xylitol (Birch Sweetener)',
    safety: 'Deadly Toxic',
    speciesRisk: 'Dogs (Extremely Fatal)',
    category: 'Sweets & Additives',
    description: 'Found in sugar-free gum, peanut butter, syrups, and baked goods. Causes instant massive insulin surge, hypoglycemic collapse, and acute liver failure.',
    symptoms: 'Vomiting, loss of coordination, seizures, collapse within 30-60 mins.',
    action: 'Rush to Emergency ER immediately. Induce emesis ONLY under vet direction.'
  },
  {
    name: 'Dark Chocolate & Cocoa',
    safety: 'Deadly Toxic',
    speciesRisk: 'Dogs & Cats',
    category: 'Sweets & Additives',
    description: 'Contains theobromine and caffeine. Dogs cannot metabolize methylxanthines, leading to cardiac arrhythmia and neurotoxicity.',
    symptoms: 'Extreme panting, hyperactivity, vomiting, rapid irregular heartbeat, seizures.',
    action: 'ER emergency triage. Save package wrapper to calculate exact theobromine dose.'
  },
  {
    name: 'Grapes & Raisins',
    safety: 'Deadly Toxic',
    speciesRisk: 'Dogs',
    category: 'Fruits',
    description: 'Tartaric acid content causes unpredictable idiosyncratic acute renal failure. Even a single raisin can cause lethal toxicity in sensitive canines.',
    symptoms: 'Lethargy, abdominal pain, vomiting, cessation of urination (anuria).',
    action: 'Immediate veterinary fluid diuresis within 2 hours of ingestion.'
  },
  {
    name: 'Lilies (All Varieties)',
    safety: 'Deadly Toxic',
    speciesRisk: 'Cats (100% Fatal Threat)',
    category: 'Plants & Flora',
    description: 'Even licking pollen grains or drinking flower vase water triggers fatal feline kidney failure in 36-72 hours.',
    symptoms: 'Drooling, vomiting, loss of appetite, acute dehydration, kidney failure.',
    action: 'Rush cat to 24/7 ER immediately for aggressive 48-hour IV fluid therapy.'
  },
  {
    name: 'Onions, Garlic & Chives',
    safety: 'Deadly Toxic',
    speciesRisk: 'Dogs & Cats',
    category: 'Vegetables & Seasonings',
    description: 'Thiosulfates and disulfides destroy red blood cells (hemolytic anemia, Heinz body formation). Powdered forms are 5x more concentrated.',
    symptoms: 'Pale or jaundiced gums, dark orange/red urine, weakness, rapid breathing.',
    action: 'Contact veterinary clinic immediately. Blood transfusion may be required.'
  },
  {
    name: 'Macadamia Nuts',
    safety: 'High Hazard',
    speciesRisk: 'Dogs',
    category: 'Nuts & Seeds',
    description: 'Unknown toxin targets canine nervous and neuromuscular systems.',
    symptoms: 'Hind leg weakness, inability to stand, tremors, high fever, joint swelling.',
    action: 'Call emergency vet. Symptom management with muscle relaxants and IV fluids.'
  },
  {
    name: 'Cooked Bones (Poultry / Steak)',
    safety: 'High Hazard',
    speciesRisk: 'Dogs & Cats',
    category: 'Meats & Bones',
    description: 'Cooked bones become brittle and splinter into needle-sharp shards that pierce the stomach, intestines, or lodge in the esophagus.',
    symptoms: 'Choking, retching, bloody stool, acute peritonitis, whimpering.',
    action: 'Do NOT induce vomiting (shards lacerate on way back up). Call ER for x-ray.'
  },
  {
    name: 'Avocado',
    safety: 'Moderate Hazard',
    speciesRisk: 'Birds (Fatal), Dogs (Pit Choking)',
    category: 'Fruits',
    description: 'Contains persin, a fungicidal toxin harmless to humans but lethal to birds (cardiac necrosis). In dogs, large pit poses acute intestinal obstruction risk.',
    symptoms: 'Birds: Respiratory distress, heart failure. Dogs: Intestinal blockage.',
    action: 'Never feed avocado to birds. Watch for blockage symptoms in dogs.'
  },
  {
    name: 'Dairy / Cow Milk',
    safety: 'Caution',
    speciesRisk: 'Dogs & Cats',
    category: 'Dairy',
    description: 'Most adult dogs and cats are lactose intolerant. High lactose causes acute gastrointestinal distress and bloating.',
    symptoms: 'Soft stool, diarrhea, flatulence, abdominal rumbling.',
    action: 'Feed lactose-free goat milk or pet-formulated probiotic yogurt only.'
  },
  {
    name: 'Bacon & High-Fat Scraps',
    safety: 'Caution',
    speciesRisk: 'Dogs',
    category: 'Meats & Bones',
    description: 'Excess dietary fat triggers acute pancreatitis — an agonizing, life-threatening inflammation of the digestive enzymes.',
    symptoms: 'Severe hunching ("prayer pose"), severe abdominal pain, projectile vomiting.',
    action: 'Avoid table scraps. Seek vet care if hunching and vomiting occur.'
  },
  {
    name: 'Fresh Blueberries',
    safety: 'Safe & Healthy',
    speciesRisk: 'Dogs, Cats & Birds',
    category: 'Fruits',
    description: 'Superfood packed with antioxidants (anthocyanins), vitamin C, and fiber. Excellent low-calorie reward treats.',
    symptoms: 'None when fed in moderation (10% daily caloric limit).',
    action: 'Great frozen for summer treats or training rewards.'
  },
  {
    name: 'Plain Pumpkin (Puree)',
    safety: 'Safe & Healthy',
    speciesRisk: 'Dogs & Cats',
    category: 'Vegetables & Seasonings',
    description: 'Rich in soluble fiber and beta carotene. Clinically recommended by vets to normalize both mild diarrhea and constipation.',
    symptoms: 'Helps firm stool and soothe stomach lining.',
    action: 'Use 100% pure canned pumpkin (NOT pumpkin pie spice mix).'
  },
  {
    name: 'Cooked Salmon & Fish Oil',
    safety: 'Safe & Healthy',
    speciesRisk: 'Dogs & Cats',
    category: 'Meats & Bones',
    description: 'Loaded with EPA/DHA Omega-3 fatty acids for joint lubrication, glossy fur, and heart support. Must be plain, unseasoned, and thoroughly cooked.',
    symptoms: 'Promotes healthy coat and reduces skin allergies.',
    action: 'Never feed raw salmon (risk of salmon poisoning flukes).'
  },
  {
    name: 'Crunchy Carrots',
    safety: 'Safe & Healthy',
    speciesRisk: 'Dogs & Birds',
    category: 'Vegetables & Seasonings',
    description: 'Low-calorie, rich in vitamin A, and provides natural mechanical tartar scrubbing for teeth when gnawed raw.',
    symptoms: 'Zero toxicity, excellent chewing enrichment.',
    action: 'Cut into bite-sized chunks for smaller dogs to prevent choking.'
  },
  {
    name: 'Seedless Watermelon',
    safety: 'Safe & Healthy',
    speciesRisk: 'Dogs & Birds',
    category: 'Fruits',
    description: '92% water with potassium, lycopene, and vitamin A. Superb for hot day hydration.',
    symptoms: 'Refreshing hydration.',
    action: 'Remove all black seeds and rind (which can cause intestinal blockage).'
  }
];

// ============================================================================
// Interactive Symptom Triage Clinical Decision Engine
// ============================================================================
export const symptomTriageCategories = [
  {
    id: 'digestive',
    label: 'Digestive & Stomach',
    icon: 'Soup',
    symptoms: [
      {
        id: 'vomiting_repeated',
        name: 'Repeated Vomiting (>2 times in 6 hours)',
        urgency: 'emergency',
        redFlags: ['Unproductive retching with bloated tight abdomen (suspected GDV / bloat)', 'Vomiting blood or coffee-ground substance', 'Extreme lethargy or unable to stand'],
        advice: 'Withhold food immediately. Continuous vomiting risks fatal dehydration and electrolyte collapse. Transport to 24/7 ER.',
        immediateSteps: ['Check gum color: healthy is salmon pink, pale/white indicates shock', 'Keep head low during transport to prevent aspiration pneumonia', 'Do not administer human anti-emetics']
      },
      {
        id: 'mild_diarrhea',
        name: 'Mild Loose Stool (Eating & drinking normally)',
        urgency: 'monitor',
        redFlags: ['Black tarry stool (melena) or frank red blood', 'Pet becomes dull, feverish, or refuses water', 'Persists longer than 48 hours'],
        advice: 'Likely dietary indiscretion or mild stress. Feed bland diet (boiled chicken breast and plain white rice or pumpkin) for 24-48 hours.',
        immediateSteps: ['Ensure unlimited fresh cool water to avoid dehydration', 'Add a sachet of pet probiotics to food', 'Collect a clean stool sample in a ziplock bag if vet visit is needed']
      },
      {
        id: 'foreign_ingestion',
        name: 'Swallowed Inedible Object (Socks, Toys, String)',
        urgency: 'vet_soon',
        redFlags: ['Linear foreign body (strings/yarn in cats) — NEVER pull string from mouth or rectum!', 'Abdominal pain upon light touch', 'Vomiting up water immediately after drinking'],
        advice: 'Contact vet within 2-4 hours. Endoscopy can retrieve objects before they pass into lower intestines where surgery is required.',
        immediateSteps: ['Do not induce vomiting if object is sharp, caustic, or linear', 'Note exact time and description of item ingested', 'Call clinic ahead so x-ray suite can be prepped']
      }
    ]
  },
  {
    id: 'respiratory',
    label: 'Breathing & Coughing',
    icon: 'Activity',
    symptoms: [
      {
        id: 'open_mouth_breathing',
        name: 'Cats Open-Mouth Breathing / Canine Gasping',
        urgency: 'emergency',
        redFlags: ['Cats NEVER normally pant or breathe with mouth open (critical respiratory distress)', 'Blue, purple, or gray tongue and gums (cyanosis)', 'Flared nostrils with heavy stomach movement'],
        advice: 'LIFE-THREATENING EMERGENCY. Oxygen starvation occurs rapidly. Transport pet immediately in a cool, quiet vehicle.',
        immediateSteps: ['Keep pet as calm as possible (stress worsens airway collapse)', 'Run vehicle AC at full blast', 'Call the emergency trauma center while en route so oxygen chamber is warm and ready']
      },
      {
        id: 'kennel_cough',
        name: 'Honking Cough after Boarding or Dog Park',
        urgency: 'vet_soon',
        redFlags: ['Pet becomes lethargic or develops high fever (>103°F)', 'Yellow/green nasal discharge or crackling breath sounds (secondary pneumonia)'],
        advice: 'Common canine infectious tracheobronchitis (Kennel Cough). Isolate from other dogs immediately to prevent contagion.',
        immediateSteps: ['Use a chest harness instead of neck collar to relieve trachea pressure', 'Run a hot bathroom shower and let pet breathe steam for 10 minutes', 'Book clinical exam for cough suppressants or antibiotics']
      }
    ]
  },
  {
    id: 'mobility',
    label: 'Limping & Musculoskeletal',
    icon: 'Footprints',
    symptoms: [
      {
        id: 'non_weight_bearing',
        name: 'Sudden Complete Inability to Walk / Limping',
        urgency: 'vet_soon',
        redFlags: ['Limb dangling at unnatural angle (suspected fracture)', 'Loss of deep pain sensation in toes', 'Paralysis of hind legs (Intervertebral Disc Disease / IVDD in Dachshunds/Frenchies)'],
        advice: 'If back legs are paralyzed or pet cannot stand, treat as acute neurosurgical emergency (rush to neurologist ER within 12 hours).',
        immediateSteps: ['Strict crate rest — do not allow stairs or jumping', 'Support belly with a rolled towel sling to go outside for bathroom', 'Do NEVER give human Ibuprofen, Tylenol, or Aspirin (toxic to pets)']
      }
    ]
  },
  {
    id: 'eyes_ears',
    label: 'Eyes, Ears & Head',
    icon: 'Sparkles',
    symptoms: [
      {
        id: 'eye_squinting',
        name: 'Squinting, Pawing at Eye, or Cloudy Cornea',
        urgency: 'vet_soon',
        redFlags: ['Eye bulging forward (proptosis)', 'Visible scratch, corneal ulcer, or yellow purulent discharge', 'Unequal pupil sizes'],
        advice: 'Eyes deteriorate rapidly. A corneal scratch can ulcerate and rupture within 24-48 hours if left untreated.',
        immediateSteps: ['Put an Elizabethan cone collar on pet to prevent clawing', 'Flush gently with sterile saline eyewash (NOT human redness drops like Visine)', 'Seek veterinary fluorescein stain check today']
      },
      {
        id: 'head_shaking',
        name: 'Vigorous Head Shaking & Ear Scratching',
        urgency: 'monitor',
        redFlags: ['Ear flap swollen like a pillow (aural hematoma)', 'Loss of balance, head tilt, or walking in circles (inner ear/vestibular issue)'],
        advice: 'Usually ear mites, yeast, or bacterial otitis externa. Clean ear canal gently with pet antiseptic flush and schedule routine vet visit.',
        immediateSteps: ['Do not stick Q-tips down into ear canal', 'Note whether odor is sweet/corn-chip (yeast) or sour (bacteria)', 'Schedule vet exam for ear cytology slide']
      }
    ]
  }
];


export const emergencyClinics = [
  {
    id: 'sos-1',
    name: 'Emerald City 24/7 Animal Emergency & Trauma',
    status: 'Open 24/7',
    isOpen24: true,
    distance: '1.2 miles away (4 min drive)',
    phone: '+1 (555) 911-PETS',
    address: '1402 Healthway Blvd, Springfield, OR',
    waitTime: '~12 mins current triage wait',
    traumaLevel: 'Level 1 Trauma Verified',
    specialties: ['Oxygen therapy', 'Emergency ICU surgery', 'Antivenom', 'Blood transfusions'],
    mapsUrl: 'https://maps.google.com/?q=Animal+Emergency+Hospital',
  },
  {
    id: 'sos-2',
    name: 'Cascade Regional Veterinary Emergency Specialty',
    status: 'Open 24/7',
    isOpen24: true,
    distance: '3.8 miles away (9 min drive)',
    phone: '+1 (555) 444-VETS',
    address: '880 Northway Parkway, Springfield, OR',
    waitTime: 'Immediate triage available',
    traumaLevel: 'Comprehensive Critical Care',
    specialties: ['CT Scanning', 'Endoscopy', 'Poison control countermeasure', 'Cardiac pacing'],
    mapsUrl: 'https://maps.google.com/?q=Cascade+Veterinary+Specialty',
  },
  {
    id: 'sos-3',
    name: 'Metro Urgent Pet Care Clinic',
    status: 'Closing at 11:00 PM',
    isOpen24: false,
    distance: '4.5 miles away (12 min drive)',
    phone: '+1 (555) 234-9988',
    address: '320 South River Rd, Eugene, OR',
    waitTime: '~25 mins triage wait',
    traumaLevel: 'Urgent Care & Minor Surgery',
    specialties: ['Laceration stitching', 'Dehydration IV fluids', 'Foreign object x-ray'],
    mapsUrl: 'https://maps.google.com/?q=Metro+Urgent+Pet+Clinic',
  }
];

// ============================================================================
// Daily Care & Routine Trackers (Feeding, Meds, Walks & Hydration)
// ============================================================================
export const initialDailyRoutines = {
  'pet-1': {
    feeding: [
      { id: 'f-1', meal: 'Morning Breakfast', time: '07:30 AM', portion: '1.25 cups', food: 'Royal Canin Adult Golden', completed: true, timestamp: '07:42 AM' },
      { id: 'f-2', meal: 'Evening Dinner', time: '06:30 PM', portion: '1.25 cups', food: 'Royal Canin Adult Golden + Bone Broth topper', completed: false }
    ],
    medications: [
      { id: 'm-1', name: 'Apoquel (Oclacitinib)', dosage: '16mg', schedule: 'Morning with breakfast', taken: true, streak: 14, notes: 'For seasonal pollen allergy' },
      { id: 'm-2', name: 'Dasuquin Joint Chews', dosage: '1 chew', schedule: 'Evening with dinner', taken: false, streak: 28, notes: 'Glucosamine & chondroitin support' }
    ],
    walks: [
      { id: 'w-1', time: '07:15 AM', duration: '35 mins', distance: '2.4 km', potty: 'Both (Pee & Poop)', notes: 'Played fetch at the park' },
      { id: 'w-2', time: '01:00 PM', duration: '15 mins', distance: '0.9 km', potty: 'Pee only', notes: 'Midday sunny stroll' }
    ],
    targetWalks: 3,
    targetDistanceKm: 4.5,
    hydration: { bowlsRefreshed: true, lastRefillTime: '08:00 AM' }
  },
  'pet-2': {
    feeding: [
      { id: 'f-201', meal: 'Morning Wet Pouch', time: '08:00 AM', portion: '1 pouch (85g)', food: "Hill's Science Diet Hairball Wet", completed: true, timestamp: '08:05 AM' },
      { id: 'f-202', meal: 'Evening Kibble', time: '07:00 PM', portion: '1/2 cup', food: "Hill's Science Diet Indoor Hairball Dry", completed: false }
    ],
    medications: [
      { id: 'm-201', name: 'Optixcare L-Lysine Gel', dosage: '0.5 cm ribbon', schedule: 'Twice daily', taken: true, streak: 9, notes: 'Tear duct immunity' }
    ],
    walks: [
      { id: 'w-201', time: '11:00 AM', duration: '20 mins', distance: '0.3 km', potty: 'Litter box clean', notes: 'Laser pointer & feather wand sprints' }
    ],
    targetWalks: 1,
    targetDistanceKm: 0.5,
    hydration: { bowlsRefreshed: true, lastRefillTime: '08:15 AM' }
  },
  'pet-3': {
    feeding: [
      { id: 'f-301', meal: 'Morning Breakfast', time: '07:00 AM', portion: '1 cup', food: 'Purina Pro Plan Sensitive Salmon', completed: true, timestamp: '07:15 AM' },
      { id: 'f-302', meal: 'Evening Dinner', time: '06:00 PM', portion: '1 cup', food: 'Purina Pro Plan Sensitive Salmon', completed: false }
    ],
    medications: [
      { id: 'm-301', name: 'Probiotic Powder (FortiFlora)', dosage: '1 sachet', schedule: 'Mixed into dinner', taken: false, streak: 6, notes: 'Sensitive stomach gut balance' }
    ],
    walks: [
      { id: 'w-301', time: '07:45 AM', duration: '25 mins', distance: '1.4 km', potty: 'Both (Pee & Poop)', notes: 'Cool morning walk before pavement heats up' }
    ],
    targetWalks: 2,
    targetDistanceKm: 2.5,
    hydration: { bowlsRefreshed: true, lastRefillTime: '07:20 AM' }
  },
  'pet-4': {
    feeding: [
      { id: 'f-401', meal: 'Morning Harrison\'s Pellets', time: '08:30 AM', portion: '2 tbsp', food: 'Harrison\'s Super Fine Pellets', completed: true, timestamp: '08:35 AM' },
      { id: 'f-402', meal: 'Afternoon Fresh Treat', time: '02:00 PM', portion: '1 slice', food: 'Organic Papaya & Bell Pepper seeds', completed: true, timestamp: '02:10 PM' }
    ],
    medications: [],
    walks: [
      { id: 'w-401', time: '10:00 AM', duration: '45 mins', distance: '0 km', potty: 'Liner checked', notes: 'Supervised out-of-cage free flight in living room' }
    ],
    targetWalks: 1,
    targetDistanceKm: 0,
    hydration: { bowlsRefreshed: true, lastRefillTime: '08:30 AM' }
  }
};

// ============================================================================
// Grooming & Preventative Hygiene Tracking
// ============================================================================
export const initialGrooming = {
  'pet-1': [
    { id: 'gr-1', title: 'Nail Clipping & Grinding', intervalDays: 21, lastDone: '2026-10-20', nextDue: '2026-11-10', category: 'Nails', notes: 'Keep quick visible under bright light' },
    { id: 'gr-2', title: 'Ear Canal Wipe & Flush', intervalDays: 14, lastDone: '2026-10-28', nextDue: '2026-11-11', category: 'Ears', notes: 'Check for yeast scent or redness' },
    { id: 'gr-3', title: 'Teeth Brushing with Enzymatic Paste', intervalDays: 2, lastDone: '2026-11-02', nextDue: '2026-11-04', category: 'Dental', notes: 'Poultry flavor enzymatic gel' },
    { id: 'gr-4', title: 'Undercoat De-shedding & Warm Bath', intervalDays: 28, lastDone: '2026-10-14', nextDue: '2026-11-11', category: 'Coat', notes: 'High-velocity blow dry for dead fur' },
    { id: 'gr-5', title: 'NexGard Flea & Tick Monthly Chew', intervalDays: 30, lastDone: '2026-10-12', nextDue: '2026-11-11', category: 'Parasite', notes: 'Chewable tablet with meal' }
  ],
  'pet-2': [
    { id: 'gr-201', title: 'Facial Folds & Tear Duct Saline Wipe', intervalDays: 1, lastDone: '2026-11-03', nextDue: '2026-11-04', category: 'Eyes', notes: 'Prevents copper tear staining' },
    { id: 'gr-202', title: 'Full Coat Slicker Comb-Out', intervalDays: 1, lastDone: '2026-11-02', nextDue: '2026-11-03', category: 'Coat', notes: 'Prevents armpit & belly mats' },
    { id: 'gr-203', title: 'Front Claw Trim', intervalDays: 21, lastDone: '2026-10-18', nextDue: '2026-11-08', category: 'Nails', notes: 'Cat nail clippers only' }
  ],
  'pet-3': [
    { id: 'gr-301', title: 'Facial Wrinkle Antiseptic Balm', intervalDays: 2, lastDone: '2026-11-02', nextDue: '2026-11-04', category: 'Skin', notes: 'Keep skin folds clean & dry' },
    { id: 'gr-302', title: 'Nose Leather & Paw Butter', intervalDays: 7, lastDone: '2026-10-31', nextDue: '2026-11-07', category: 'Paws', notes: 'Prevents hyperkeratosis crust' },
    { id: 'gr-303', title: 'Ear Canal Disinfection', intervalDays: 14, lastDone: '2026-10-25', nextDue: '2026-11-08', category: 'Ears', notes: 'Bat ears prone to wax buildup' }
  ],
  'pet-4': [
    { id: 'gr-401', title: 'Warm Water Feather Mist Shower', intervalDays: 2, lastDone: '2026-11-02', nextDue: '2026-11-04', category: 'Feathers', notes: 'Encourages natural preening' },
    { id: 'gr-402', title: 'Beak Condition Check & Cuttlebone', intervalDays: 30, lastDone: '2026-10-15', nextDue: '2026-11-14', category: 'Beak', notes: 'Natural calcium wear' }
  ]
};

// ============================================================================
// Comprehensive Pet Toxic vs Safe Foods Database
// ============================================================================
export const toxicFoodDatabase = [
  {
    name: 'Xylitol (Birch Sweetener)',
    safety: 'Deadly Toxic',
    speciesRisk: 'Dogs (Extremely Fatal)',
    category: 'Sweets & Additives',
    description: 'Found in sugar-free gum, peanut butter, syrups, and baked goods. Causes instant massive insulin surge, hypoglycemic collapse, and acute liver failure.',
    symptoms: 'Vomiting, loss of coordination, seizures, collapse within 30-60 mins.',
    action: 'Rush to Emergency ER immediately. Induce emesis ONLY under vet direction.'
  },
  {
    name: 'Dark Chocolate & Cocoa',
    safety: 'Deadly Toxic',
    speciesRisk: 'Dogs & Cats',
    category: 'Sweets & Additives',
    description: 'Contains theobromine and caffeine. Dogs cannot metabolize methylxanthines, leading to cardiac arrhythmia and neurotoxicity.',
    symptoms: 'Extreme panting, hyperactivity, vomiting, rapid irregular heartbeat, seizures.',
    action: 'ER emergency triage. Save package wrapper to calculate exact theobromine dose.'
  },
  {
    name: 'Grapes & Raisins',
    safety: 'Deadly Toxic',
    speciesRisk: 'Dogs',
    category: 'Fruits',
    description: 'Tartaric acid content causes unpredictable idiosyncratic acute renal failure. Even a single raisin can cause lethal toxicity in sensitive canines.',
    symptoms: 'Lethargy, abdominal pain, vomiting, cessation of urination (anuria).',
    action: 'Immediate veterinary fluid diuresis within 2 hours of ingestion.'
  },
  {
    name: 'Lilies (All Varieties)',
    safety: 'Deadly Toxic',
    speciesRisk: 'Cats (100% Fatal Threat)',
    category: 'Plants & Flora',
    description: 'Even licking pollen grains or drinking flower vase water triggers fatal feline kidney failure in 36-72 hours.',
    symptoms: 'Drooling, vomiting, loss of appetite, acute dehydration, kidney failure.',
    action: 'Rush cat to 24/7 ER immediately for aggressive 48-hour IV fluid therapy.'
  },
  {
    name: 'Onions, Garlic & Chives',
    safety: 'Deadly Toxic',
    speciesRisk: 'Dogs & Cats',
    category: 'Vegetables & Seasonings',
    description: 'Thiosulfates and disulfides destroy red blood cells (hemolytic anemia, Heinz body formation). Powdered forms are 5x more concentrated.',
    symptoms: 'Pale or jaundiced gums, dark orange/red urine, weakness, rapid breathing.',
    action: 'Contact veterinary clinic immediately. Blood transfusion may be required.'
  },
  {
    name: 'Macadamia Nuts',
    safety: 'High Hazard',
    speciesRisk: 'Dogs',
    category: 'Nuts & Seeds',
    description: 'Unknown toxin targets canine nervous and neuromuscular systems.',
    symptoms: 'Hind leg weakness, inability to stand, tremors, high fever, joint swelling.',
    action: 'Call emergency vet. Symptom management with muscle relaxants and IV fluids.'
  },
  {
    name: 'Cooked Bones (Poultry / Steak)',
    safety: 'High Hazard',
    speciesRisk: 'Dogs & Cats',
    category: 'Meats & Bones',
    description: 'Cooked bones become brittle and splinter into needle-sharp shards that pierce the stomach, intestines, or lodge in the esophagus.',
    symptoms: 'Choking, retching, bloody stool, acute peritonitis, whimpering.',
    action: 'Do NOT induce vomiting (shards lacerate on way back up). Call ER for x-ray.'
  },
  {
    name: 'Avocado',
    safety: 'Moderate Hazard',
    speciesRisk: 'Birds (Fatal), Dogs (Pit Choking)',
    category: 'Fruits',
    description: 'Contains persin, a fungicidal toxin harmless to humans but lethal to birds (cardiac necrosis). In dogs, large pit poses acute intestinal obstruction risk.',
    symptoms: 'Birds: Respiratory distress, heart failure. Dogs: Intestinal blockage.',
    action: 'Never feed avocado to birds. Watch for blockage symptoms in dogs.'
  },
  {
    name: 'Dairy / Cow Milk',
    safety: 'Caution',
    speciesRisk: 'Dogs & Cats',
    category: 'Dairy',
    description: 'Most adult dogs and cats are lactose intolerant. High lactose causes acute gastrointestinal distress and bloating.',
    symptoms: 'Soft stool, diarrhea, flatulence, abdominal rumbling.',
    action: 'Feed lactose-free goat milk or pet-formulated probiotic yogurt only.'
  },
  {
    name: 'Bacon & High-Fat Scraps',
    safety: 'Caution',
    speciesRisk: 'Dogs',
    category: 'Meats & Bones',
    description: 'Excess dietary fat triggers acute pancreatitis — an agonizing, life-threatening inflammation of the digestive enzymes.',
    symptoms: 'Severe hunching ("prayer pose"), severe abdominal pain, projectile vomiting.',
    action: 'Avoid table scraps. Seek vet care if hunching and vomiting occur.'
  },
  {
    name: 'Fresh Blueberries',
    safety: 'Safe & Healthy',
    speciesRisk: 'Dogs, Cats & Birds',
    category: 'Fruits',
    description: 'Superfood packed with antioxidants (anthocyanins), vitamin C, and fiber. Excellent low-calorie reward treats.',
    symptoms: 'None when fed in moderation (10% daily caloric limit).',
    action: 'Great frozen for summer treats or training rewards.'
  },
  {
    name: 'Plain Pumpkin (Puree)',
    safety: 'Safe & Healthy',
    speciesRisk: 'Dogs & Cats',
    category: 'Vegetables & Seasonings',
    description: 'Rich in soluble fiber and beta carotene. Clinically recommended by vets to normalize both mild diarrhea and constipation.',
    symptoms: 'Helps firm stool and soothe stomach lining.',
    action: 'Use 100% pure canned pumpkin (NOT pumpkin pie spice mix).'
  },
  {
    name: 'Cooked Salmon & Fish Oil',
    safety: 'Safe & Healthy',
    speciesRisk: 'Dogs & Cats',
    category: 'Meats & Bones',
    description: 'Loaded with EPA/DHA Omega-3 fatty acids for joint lubrication, glossy fur, and heart support. Must be plain, unseasoned, and thoroughly cooked.',
    symptoms: 'Promotes healthy coat and reduces skin allergies.',
    action: 'Never feed raw salmon (risk of salmon poisoning flukes).'
  },
  {
    name: 'Crunchy Carrots',
    safety: 'Safe & Healthy',
    speciesRisk: 'Dogs & Birds',
    category: 'Vegetables & Seasonings',
    description: 'Low-calorie, rich in vitamin A, and provides natural mechanical tartar scrubbing for teeth when gnawed raw.',
    symptoms: 'Zero toxicity, excellent chewing enrichment.',
    action: 'Cut into bite-sized chunks for smaller dogs to prevent choking.'
  },
  {
    name: 'Seedless Watermelon',
    safety: 'Safe & Healthy',
    speciesRisk: 'Dogs & Birds',
    category: 'Fruits',
    description: '92% water with potassium, lycopene, and vitamin A. Superb for hot day hydration.',
    symptoms: 'Refreshing hydration.',
    action: 'Remove all black seeds and rind (which can cause intestinal blockage).'
  }
];

// ============================================================================
// Interactive Symptom Triage Clinical Decision Engine
// ============================================================================
export const symptomTriageCategories = [
  {
    id: 'digestive',
    label: 'Digestive & Stomach',
    icon: 'Soup',
    symptoms: [
      {
        id: 'vomiting_repeated',
        name: 'Repeated Vomiting (>2 times in 6 hours)',
        urgency: 'emergency',
        redFlags: ['Unproductive retching with bloated tight abdomen (suspected GDV / bloat)', 'Vomiting blood or coffee-ground substance', 'Extreme lethargy or unable to stand'],
        advice: 'Withhold food immediately. Continuous vomiting risks fatal dehydration and electrolyte collapse. Transport to 24/7 ER.',
        immediateSteps: ['Check gum color: healthy is salmon pink, pale/white indicates shock', 'Keep head low during transport to prevent aspiration pneumonia', 'Do not administer human anti-emetics']
      },
      {
        id: 'mild_diarrhea',
        name: 'Mild Loose Stool (Eating & drinking normally)',
        urgency: 'monitor',
        redFlags: ['Black tarry stool (melena) or frank red blood', 'Pet becomes dull, feverish, or refuses water', 'Persists longer than 48 hours'],
        advice: 'Likely dietary indiscretion or mild stress. Feed bland diet (boiled chicken breast and plain white rice or pumpkin) for 24-48 hours.',
        immediateSteps: ['Ensure unlimited fresh cool water to avoid dehydration', 'Add a sachet of pet probiotics to food', 'Collect a clean stool sample in a ziplock bag if vet visit is needed']
      },
      {
        id: 'foreign_ingestion',
        name: 'Swallowed Inedible Object (Socks, Toys, String)',
        urgency: 'vet_soon',
        redFlags: ['Linear foreign body (strings/yarn in cats) — NEVER pull string from mouth or rectum!', 'Abdominal pain upon light touch', 'Vomiting up water immediately after drinking'],
        advice: 'Contact vet within 2-4 hours. Endoscopy can retrieve objects before they pass into lower intestines where surgery is required.',
        immediateSteps: ['Do not induce vomiting if object is sharp, caustic, or linear', 'Note exact time and description of item ingested', 'Call clinic ahead so x-ray suite can be prepped']
      }
    ]
  },
  {
    id: 'respiratory',
    label: 'Breathing & Coughing',
    icon: 'Activity',
    symptoms: [
      {
        id: 'open_mouth_breathing',
        name: 'Cats Open-Mouth Breathing / Canine Gasping',
        urgency: 'emergency',
        redFlags: ['Cats NEVER normally pant or breathe with mouth open (critical respiratory distress)', 'Blue, purple, or gray tongue and gums (cyanosis)', 'Flared nostrils with heavy stomach movement'],
        advice: 'LIFE-THREATENING EMERGENCY. Oxygen starvation occurs rapidly. Transport pet immediately in a cool, quiet vehicle.',
        immediateSteps: ['Keep pet as calm as possible (stress worsens airway collapse)', 'Run vehicle AC at full blast', 'Call the emergency trauma center while en route so oxygen chamber is warm and ready']
      },
      {
        id: 'kennel_cough',
        name: 'Honking Cough after Boarding or Dog Park',
        urgency: 'vet_soon',
        redFlags: ['Pet becomes lethargic or develops high fever (>103°F)', 'Yellow/green nasal discharge or crackling breath sounds (secondary pneumonia)'],
        advice: 'Common canine infectious tracheobronchitis (Kennel Cough). Isolate from other dogs immediately to prevent contagion.',
        immediateSteps: ['Use a chest harness instead of neck collar to relieve trachea pressure', 'Run a hot bathroom shower and let pet breathe steam for 10 minutes', 'Book clinical exam for cough suppressants or antibiotics']
      }
    ]
  },
  {
    id: 'mobility',
    label: 'Limping & Musculoskeletal',
    icon: 'Footprints',
    symptoms: [
      {
        id: 'non_weight_bearing',
        name: 'Sudden Complete Inability to Walk / Limping',
        urgency: 'vet_soon',
        redFlags: ['Limb dangling at unnatural angle (suspected fracture)', 'Loss of deep pain sensation in toes', 'Paralysis of hind legs (Intervertebral Disc Disease / IVDD in Dachshunds/Frenchies)'],
        advice: 'If back legs are paralyzed or pet cannot stand, treat as acute neurosurgical emergency (rush to neurologist ER within 12 hours).',
        immediateSteps: ['Strict crate rest — do not allow stairs or jumping', 'Support belly with a rolled towel sling to go outside for bathroom', 'Do NEVER give human Ibuprofen, Tylenol, or Aspirin (toxic to pets)']
      }
    ]
  },
  {
    id: 'eyes_ears',
    label: 'Eyes, Ears & Head',
    icon: 'Sparkles',
    symptoms: [
      {
        id: 'eye_squinting',
        name: 'Squinting, Pawing at Eye, or Cloudy Cornea',
        urgency: 'vet_soon',
        redFlags: ['Eye bulging forward (proptosis)', 'Visible scratch, corneal ulcer, or yellow purulent discharge', 'Unequal pupil sizes'],
        advice: 'Eyes deteriorate rapidly. A corneal scratch can ulcerate and rupture within 24-48 hours if left untreated.',
        immediateSteps: ['Put an Elizabethan cone collar on pet to prevent clawing', 'Flush gently with sterile saline eyewash (NOT human redness drops like Visine)', 'Seek veterinary fluorescein stain check today']
      },
      {
        id: 'head_shaking',
        name: 'Vigorous Head Shaking & Ear Scratching',
        urgency: 'monitor',
        redFlags: ['Ear flap swollen like a pillow (aural hematoma)', 'Loss of balance, head tilt, or walking in circles (inner ear/vestibular issue)'],
        advice: 'Usually ear mites, yeast, or bacterial otitis externa. Clean ear canal gently with pet antiseptic flush and schedule routine vet visit.',
        immediateSteps: ['Do not stick Q-tips down into ear canal', 'Note whether odor is sweet/corn-chip (yeast) or sour (bacteria)', 'Schedule vet exam for ear cytology slide']
      }
    ]
  }
];


export const emergencyFirstAidGuide = [
  {
    title: 'Top Toxic Ingestion Threats',
    category: 'Toxicity',
    alert: 'Act immediately within 60 minutes.',
    items: [
      'Xylitol (Birch bark sweetener in peanut butter / chewing gum): causes acute liver necrosis & hypoglycemia in dogs.',
      'Lilies (all parts, even pollen water): highly fatal acute kidney failure in cats.',
      'Dark chocolate / Baker’s chocolate (Theobromine): cardiac arrhythmia, tremors, seizures.',
      'Grapes and Raisins: unpredictable idiosyncratic acute renal shutdown in canines.',
      'Human NSAIDs (Ibuprofen / Acetaminophen): severe gastric ulceration and liver destruction.'
    ]
  },
  {
    title: 'Canine & Feline CPR Steps',
    category: 'Resuscitation',
    alert: 'Check airway, pulse (femoral artery inside upper thigh), and breathing.',
    items: [
      'Position pet on right side on a flat firm surface.',
      'Check mouth for airway obstruction, pull tongue forward gently.',
      'Compressions: 100-120 per minute over widest part of ribcage (1/3 to 1/2 depth).',
      'Rescue breaths: Close muzzle tightly with hands, deliver 2 breaths through nose every 30 compressions.',
      'Rush immediately to an emergency ICU while maintaining compressions.'
    ]
  },
  {
    title: 'Heatstroke Emergency Protocol',
    category: 'Environmental',
    alert: 'NEVER use ice water; rapid vasoconstriction traps internal core heat.',
    items: [
      'Signs: Excessive thick panting, brick red or pale gums, glassy eyes, disorientation, collapse.',
      'Move pet immediately into shaded air-conditioned area.',
      'Apply tepid/cool (NOT ice-cold) tap water to paws, ears, and groin area.',
      'Direct an electric fan across the damp fur to promote evaporative cooling.',
      'Offer small sips of cool water (do not force drink). Transport straight to ER with vehicle AC on high.'
    ]
  }
];


// ============================================================================
// Daily Care & Routine Trackers (Feeding, Meds, Walks & Hydration)
// ============================================================================
export const initialDailyRoutines = {
  'pet-1': {
    feeding: [
      { id: 'f-1', meal: 'Morning Breakfast', time: '07:30 AM', portion: '1.25 cups', food: 'Royal Canin Adult Golden', completed: true, timestamp: '07:42 AM' },
      { id: 'f-2', meal: 'Evening Dinner', time: '06:30 PM', portion: '1.25 cups', food: 'Royal Canin Adult Golden + Bone Broth topper', completed: false }
    ],
    medications: [
      { id: 'm-1', name: 'Apoquel (Oclacitinib)', dosage: '16mg', schedule: 'Morning with breakfast', taken: true, streak: 14, notes: 'For seasonal pollen allergy' },
      { id: 'm-2', name: 'Dasuquin Joint Chews', dosage: '1 chew', schedule: 'Evening with dinner', taken: false, streak: 28, notes: 'Glucosamine & chondroitin support' }
    ],
    walks: [
      { id: 'w-1', time: '07:15 AM', duration: '35 mins', distance: '2.4 km', potty: 'Both (Pee & Poop)', notes: 'Played fetch at the park' },
      { id: 'w-2', time: '01:00 PM', duration: '15 mins', distance: '0.9 km', potty: 'Pee only', notes: 'Midday sunny stroll' }
    ],
    targetWalks: 3,
    targetDistanceKm: 4.5,
    hydration: { bowlsRefreshed: true, lastRefillTime: '08:00 AM' }
  },
  'pet-2': {
    feeding: [
      { id: 'f-201', meal: 'Morning Wet Pouch', time: '08:00 AM', portion: '1 pouch (85g)', food: "Hill's Science Diet Hairball Wet", completed: true, timestamp: '08:05 AM' },
      { id: 'f-202', meal: 'Evening Kibble', time: '07:00 PM', portion: '1/2 cup', food: "Hill's Science Diet Indoor Hairball Dry", completed: false }
    ],
    medications: [
      { id: 'm-201', name: 'Optixcare L-Lysine Gel', dosage: '0.5 cm ribbon', schedule: 'Twice daily', taken: true, streak: 9, notes: 'Tear duct immunity' }
    ],
    walks: [
      { id: 'w-201', time: '11:00 AM', duration: '20 mins', distance: '0.3 km', potty: 'Litter box clean', notes: 'Laser pointer & feather wand sprints' }
    ],
    targetWalks: 1,
    targetDistanceKm: 0.5,
    hydration: { bowlsRefreshed: true, lastRefillTime: '08:15 AM' }
  },
  'pet-3': {
    feeding: [
      { id: 'f-301', meal: 'Morning Breakfast', time: '07:00 AM', portion: '1 cup', food: 'Purina Pro Plan Sensitive Salmon', completed: true, timestamp: '07:15 AM' },
      { id: 'f-302', meal: 'Evening Dinner', time: '06:00 PM', portion: '1 cup', food: 'Purina Pro Plan Sensitive Salmon', completed: false }
    ],
    medications: [
      { id: 'm-301', name: 'Probiotic Powder (FortiFlora)', dosage: '1 sachet', schedule: 'Mixed into dinner', taken: false, streak: 6, notes: 'Sensitive stomach gut balance' }
    ],
    walks: [
      { id: 'w-301', time: '07:45 AM', duration: '25 mins', distance: '1.4 km', potty: 'Both (Pee & Poop)', notes: 'Cool morning walk before pavement heats up' }
    ],
    targetWalks: 2,
    targetDistanceKm: 2.5,
    hydration: { bowlsRefreshed: true, lastRefillTime: '07:20 AM' }
  },
  'pet-4': {
    feeding: [
      { id: 'f-401', meal: 'Morning Harrison\'s Pellets', time: '08:30 AM', portion: '2 tbsp', food: 'Harrison\'s Super Fine Pellets', completed: true, timestamp: '08:35 AM' },
      { id: 'f-402', meal: 'Afternoon Fresh Treat', time: '02:00 PM', portion: '1 slice', food: 'Organic Papaya & Bell Pepper seeds', completed: true, timestamp: '02:10 PM' }
    ],
    medications: [],
    walks: [
      { id: 'w-401', time: '10:00 AM', duration: '45 mins', distance: '0 km', potty: 'Liner checked', notes: 'Supervised out-of-cage free flight in living room' }
    ],
    targetWalks: 1,
    targetDistanceKm: 0,
    hydration: { bowlsRefreshed: true, lastRefillTime: '08:30 AM' }
  }
};

// ============================================================================
// Grooming & Preventative Hygiene Tracking
// ============================================================================
export const initialGrooming = {
  'pet-1': [
    { id: 'gr-1', title: 'Nail Clipping & Grinding', intervalDays: 21, lastDone: '2026-10-20', nextDue: '2026-11-10', category: 'Nails', notes: 'Keep quick visible under bright light' },
    { id: 'gr-2', title: 'Ear Canal Wipe & Flush', intervalDays: 14, lastDone: '2026-10-28', nextDue: '2026-11-11', category: 'Ears', notes: 'Check for yeast scent or redness' },
    { id: 'gr-3', title: 'Teeth Brushing with Enzymatic Paste', intervalDays: 2, lastDone: '2026-11-02', nextDue: '2026-11-04', category: 'Dental', notes: 'Poultry flavor enzymatic gel' },
    { id: 'gr-4', title: 'Undercoat De-shedding & Warm Bath', intervalDays: 28, lastDone: '2026-10-14', nextDue: '2026-11-11', category: 'Coat', notes: 'High-velocity blow dry for dead fur' },
    { id: 'gr-5', title: 'NexGard Flea & Tick Monthly Chew', intervalDays: 30, lastDone: '2026-10-12', nextDue: '2026-11-11', category: 'Parasite', notes: 'Chewable tablet with meal' }
  ],
  'pet-2': [
    { id: 'gr-201', title: 'Facial Folds & Tear Duct Saline Wipe', intervalDays: 1, lastDone: '2026-11-03', nextDue: '2026-11-04', category: 'Eyes', notes: 'Prevents copper tear staining' },
    { id: 'gr-202', title: 'Full Coat Slicker Comb-Out', intervalDays: 1, lastDone: '2026-11-02', nextDue: '2026-11-03', category: 'Coat', notes: 'Prevents armpit & belly mats' },
    { id: 'gr-203', title: 'Front Claw Trim', intervalDays: 21, lastDone: '2026-10-18', nextDue: '2026-11-08', category: 'Nails', notes: 'Cat nail clippers only' }
  ],
  'pet-3': [
    { id: 'gr-301', title: 'Facial Wrinkle Antiseptic Balm', intervalDays: 2, lastDone: '2026-11-02', nextDue: '2026-11-04', category: 'Skin', notes: 'Keep skin folds clean & dry' },
    { id: 'gr-302', title: 'Nose Leather & Paw Butter', intervalDays: 7, lastDone: '2026-10-31', nextDue: '2026-11-07', category: 'Paws', notes: 'Prevents hyperkeratosis crust' },
    { id: 'gr-303', title: 'Ear Canal Disinfection', intervalDays: 14, lastDone: '2026-10-25', nextDue: '2026-11-08', category: 'Ears', notes: 'Bat ears prone to wax buildup' }
  ],
  'pet-4': [
    { id: 'gr-401', title: 'Warm Water Feather Mist Shower', intervalDays: 2, lastDone: '2026-11-02', nextDue: '2026-11-04', category: 'Feathers', notes: 'Encourages natural preening' },
    { id: 'gr-402', title: 'Beak Condition Check & Cuttlebone', intervalDays: 30, lastDone: '2026-10-15', nextDue: '2026-11-14', category: 'Beak', notes: 'Natural calcium wear' }
  ]
};

// ============================================================================
// Comprehensive Pet Toxic vs Safe Foods Database
// ============================================================================
export const toxicFoodDatabase = [
  {
    name: 'Xylitol (Birch Sweetener)',
    safety: 'Deadly Toxic',
    speciesRisk: 'Dogs (Extremely Fatal)',
    category: 'Sweets & Additives',
    description: 'Found in sugar-free gum, peanut butter, syrups, and baked goods. Causes instant massive insulin surge, hypoglycemic collapse, and acute liver failure.',
    symptoms: 'Vomiting, loss of coordination, seizures, collapse within 30-60 mins.',
    action: 'Rush to Emergency ER immediately. Induce emesis ONLY under vet direction.'
  },
  {
    name: 'Dark Chocolate & Cocoa',
    safety: 'Deadly Toxic',
    speciesRisk: 'Dogs & Cats',
    category: 'Sweets & Additives',
    description: 'Contains theobromine and caffeine. Dogs cannot metabolize methylxanthines, leading to cardiac arrhythmia and neurotoxicity.',
    symptoms: 'Extreme panting, hyperactivity, vomiting, rapid irregular heartbeat, seizures.',
    action: 'ER emergency triage. Save package wrapper to calculate exact theobromine dose.'
  },
  {
    name: 'Grapes & Raisins',
    safety: 'Deadly Toxic',
    speciesRisk: 'Dogs',
    category: 'Fruits',
    description: 'Tartaric acid content causes unpredictable idiosyncratic acute renal failure. Even a single raisin can cause lethal toxicity in sensitive canines.',
    symptoms: 'Lethargy, abdominal pain, vomiting, cessation of urination (anuria).',
    action: 'Immediate veterinary fluid diuresis within 2 hours of ingestion.'
  },
  {
    name: 'Lilies (All Varieties)',
    safety: 'Deadly Toxic',
    speciesRisk: 'Cats (100% Fatal Threat)',
    category: 'Plants & Flora',
    description: 'Even licking pollen grains or drinking flower vase water triggers fatal feline kidney failure in 36-72 hours.',
    symptoms: 'Drooling, vomiting, loss of appetite, acute dehydration, kidney failure.',
    action: 'Rush cat to 24/7 ER immediately for aggressive 48-hour IV fluid therapy.'
  },
  {
    name: 'Onions, Garlic & Chives',
    safety: 'Deadly Toxic',
    speciesRisk: 'Dogs & Cats',
    category: 'Vegetables & Seasonings',
    description: 'Thiosulfates and disulfides destroy red blood cells (hemolytic anemia, Heinz body formation). Powdered forms are 5x more concentrated.',
    symptoms: 'Pale or jaundiced gums, dark orange/red urine, weakness, rapid breathing.',
    action: 'Contact veterinary clinic immediately. Blood transfusion may be required.'
  },
  {
    name: 'Macadamia Nuts',
    safety: 'High Hazard',
    speciesRisk: 'Dogs',
    category: 'Nuts & Seeds',
    description: 'Unknown toxin targets canine nervous and neuromuscular systems.',
    symptoms: 'Hind leg weakness, inability to stand, tremors, high fever, joint swelling.',
    action: 'Call emergency vet. Symptom management with muscle relaxants and IV fluids.'
  },
  {
    name: 'Cooked Bones (Poultry / Steak)',
    safety: 'High Hazard',
    speciesRisk: 'Dogs & Cats',
    category: 'Meats & Bones',
    description: 'Cooked bones become brittle and splinter into needle-sharp shards that pierce the stomach, intestines, or lodge in the esophagus.',
    symptoms: 'Choking, retching, bloody stool, acute peritonitis, whimpering.',
    action: 'Do NOT induce vomiting (shards lacerate on way back up). Call ER for x-ray.'
  },
  {
    name: 'Avocado',
    safety: 'Moderate Hazard',
    speciesRisk: 'Birds (Fatal), Dogs (Pit Choking)',
    category: 'Fruits',
    description: 'Contains persin, a fungicidal toxin harmless to humans but lethal to birds (cardiac necrosis). In dogs, large pit poses acute intestinal obstruction risk.',
    symptoms: 'Birds: Respiratory distress, heart failure. Dogs: Intestinal blockage.',
    action: 'Never feed avocado to birds. Watch for blockage symptoms in dogs.'
  },
  {
    name: 'Dairy / Cow Milk',
    safety: 'Caution',
    speciesRisk: 'Dogs & Cats',
    category: 'Dairy',
    description: 'Most adult dogs and cats are lactose intolerant. High lactose causes acute gastrointestinal distress and bloating.',
    symptoms: 'Soft stool, diarrhea, flatulence, abdominal rumbling.',
    action: 'Feed lactose-free goat milk or pet-formulated probiotic yogurt only.'
  },
  {
    name: 'Bacon & High-Fat Scraps',
    safety: 'Caution',
    speciesRisk: 'Dogs',
    category: 'Meats & Bones',
    description: 'Excess dietary fat triggers acute pancreatitis — an agonizing, life-threatening inflammation of the digestive enzymes.',
    symptoms: 'Severe hunching ("prayer pose"), severe abdominal pain, projectile vomiting.',
    action: 'Avoid table scraps. Seek vet care if hunching and vomiting occur.'
  },
  {
    name: 'Fresh Blueberries',
    safety: 'Safe & Healthy',
    speciesRisk: 'Dogs, Cats & Birds',
    category: 'Fruits',
    description: 'Superfood packed with antioxidants (anthocyanins), vitamin C, and fiber. Excellent low-calorie reward treats.',
    symptoms: 'None when fed in moderation (10% daily caloric limit).',
    action: 'Great frozen for summer treats or training rewards.'
  },
  {
    name: 'Plain Pumpkin (Puree)',
    safety: 'Safe & Healthy',
    speciesRisk: 'Dogs & Cats',
    category: 'Vegetables & Seasonings',
    description: 'Rich in soluble fiber and beta carotene. Clinically recommended by vets to normalize both mild diarrhea and constipation.',
    symptoms: 'Helps firm stool and soothe stomach lining.',
    action: 'Use 100% pure canned pumpkin (NOT pumpkin pie spice mix).'
  },
  {
    name: 'Cooked Salmon & Fish Oil',
    safety: 'Safe & Healthy',
    speciesRisk: 'Dogs & Cats',
    category: 'Meats & Bones',
    description: 'Loaded with EPA/DHA Omega-3 fatty acids for joint lubrication, glossy fur, and heart support. Must be plain, unseasoned, and thoroughly cooked.',
    symptoms: 'Promotes healthy coat and reduces skin allergies.',
    action: 'Never feed raw salmon (risk of salmon poisoning flukes).'
  },
  {
    name: 'Crunchy Carrots',
    safety: 'Safe & Healthy',
    speciesRisk: 'Dogs & Birds',
    category: 'Vegetables & Seasonings',
    description: 'Low-calorie, rich in vitamin A, and provides natural mechanical tartar scrubbing for teeth when gnawed raw.',
    symptoms: 'Zero toxicity, excellent chewing enrichment.',
    action: 'Cut into bite-sized chunks for smaller dogs to prevent choking.'
  },
  {
    name: 'Seedless Watermelon',
    safety: 'Safe & Healthy',
    speciesRisk: 'Dogs & Birds',
    category: 'Fruits',
    description: '92% water with potassium, lycopene, and vitamin A. Superb for hot day hydration.',
    symptoms: 'Refreshing hydration.',
    action: 'Remove all black seeds and rind (which can cause intestinal blockage).'
  }
];

// ============================================================================
// Interactive Symptom Triage Clinical Decision Engine
// ============================================================================
export const symptomTriageCategories = [
  {
    id: 'digestive',
    label: 'Digestive & Stomach',
    icon: 'Soup',
    symptoms: [
      {
        id: 'vomiting_repeated',
        name: 'Repeated Vomiting (>2 times in 6 hours)',
        urgency: 'emergency',
        redFlags: ['Unproductive retching with bloated tight abdomen (suspected GDV / bloat)', 'Vomiting blood or coffee-ground substance', 'Extreme lethargy or unable to stand'],
        advice: 'Withhold food immediately. Continuous vomiting risks fatal dehydration and electrolyte collapse. Transport to 24/7 ER.',
        immediateSteps: ['Check gum color: healthy is salmon pink, pale/white indicates shock', 'Keep head low during transport to prevent aspiration pneumonia', 'Do not administer human anti-emetics']
      },
      {
        id: 'mild_diarrhea',
        name: 'Mild Loose Stool (Eating & drinking normally)',
        urgency: 'monitor',
        redFlags: ['Black tarry stool (melena) or frank red blood', 'Pet becomes dull, feverish, or refuses water', 'Persists longer than 48 hours'],
        advice: 'Likely dietary indiscretion or mild stress. Feed bland diet (boiled chicken breast and plain white rice or pumpkin) for 24-48 hours.',
        immediateSteps: ['Ensure unlimited fresh cool water to avoid dehydration', 'Add a sachet of pet probiotics to food', 'Collect a clean stool sample in a ziplock bag if vet visit is needed']
      },
      {
        id: 'foreign_ingestion',
        name: 'Swallowed Inedible Object (Socks, Toys, String)',
        urgency: 'vet_soon',
        redFlags: ['Linear foreign body (strings/yarn in cats) — NEVER pull string from mouth or rectum!', 'Abdominal pain upon light touch', 'Vomiting up water immediately after drinking'],
        advice: 'Contact vet within 2-4 hours. Endoscopy can retrieve objects before they pass into lower intestines where surgery is required.',
        immediateSteps: ['Do not induce vomiting if object is sharp, caustic, or linear', 'Note exact time and description of item ingested', 'Call clinic ahead so x-ray suite can be prepped']
      }
    ]
  },
  {
    id: 'respiratory',
    label: 'Breathing & Coughing',
    icon: 'Activity',
    symptoms: [
      {
        id: 'open_mouth_breathing',
        name: 'Cats Open-Mouth Breathing / Canine Gasping',
        urgency: 'emergency',
        redFlags: ['Cats NEVER normally pant or breathe with mouth open (critical respiratory distress)', 'Blue, purple, or gray tongue and gums (cyanosis)', 'Flared nostrils with heavy stomach movement'],
        advice: 'LIFE-THREATENING EMERGENCY. Oxygen starvation occurs rapidly. Transport pet immediately in a cool, quiet vehicle.',
        immediateSteps: ['Keep pet as calm as possible (stress worsens airway collapse)', 'Run vehicle AC at full blast', 'Call the emergency trauma center while en route so oxygen chamber is warm and ready']
      },
      {
        id: 'kennel_cough',
        name: 'Honking Cough after Boarding or Dog Park',
        urgency: 'vet_soon',
        redFlags: ['Pet becomes lethargic or develops high fever (>103°F)', 'Yellow/green nasal discharge or crackling breath sounds (secondary pneumonia)'],
        advice: 'Common canine infectious tracheobronchitis (Kennel Cough). Isolate from other dogs immediately to prevent contagion.',
        immediateSteps: ['Use a chest harness instead of neck collar to relieve trachea pressure', 'Run a hot bathroom shower and let pet breathe steam for 10 minutes', 'Book clinical exam for cough suppressants or antibiotics']
      }
    ]
  },
  {
    id: 'mobility',
    label: 'Limping & Musculoskeletal',
    icon: 'Footprints',
    symptoms: [
      {
        id: 'non_weight_bearing',
        name: 'Sudden Complete Inability to Walk / Limping',
        urgency: 'vet_soon',
        redFlags: ['Limb dangling at unnatural angle (suspected fracture)', 'Loss of deep pain sensation in toes', 'Paralysis of hind legs (Intervertebral Disc Disease / IVDD in Dachshunds/Frenchies)'],
        advice: 'If back legs are paralyzed or pet cannot stand, treat as acute neurosurgical emergency (rush to neurologist ER within 12 hours).',
        immediateSteps: ['Strict crate rest — do not allow stairs or jumping', 'Support belly with a rolled towel sling to go outside for bathroom', 'Do NEVER give human Ibuprofen, Tylenol, or Aspirin (toxic to pets)']
      }
    ]
  },
  {
    id: 'eyes_ears',
    label: 'Eyes, Ears & Head',
    icon: 'Sparkles',
    symptoms: [
      {
        id: 'eye_squinting',
        name: 'Squinting, Pawing at Eye, or Cloudy Cornea',
        urgency: 'vet_soon',
        redFlags: ['Eye bulging forward (proptosis)', 'Visible scratch, corneal ulcer, or yellow purulent discharge', 'Unequal pupil sizes'],
        advice: 'Eyes deteriorate rapidly. A corneal scratch can ulcerate and rupture within 24-48 hours if left untreated.',
        immediateSteps: ['Put an Elizabethan cone collar on pet to prevent clawing', 'Flush gently with sterile saline eyewash (NOT human redness drops like Visine)', 'Seek veterinary fluorescein stain check today']
      },
      {
        id: 'head_shaking',
        name: 'Vigorous Head Shaking & Ear Scratching',
        urgency: 'monitor',
        redFlags: ['Ear flap swollen like a pillow (aural hematoma)', 'Loss of balance, head tilt, or walking in circles (inner ear/vestibular issue)'],
        advice: 'Usually ear mites, yeast, or bacterial otitis externa. Clean ear canal gently with pet antiseptic flush and schedule routine vet visit.',
        immediateSteps: ['Do not stick Q-tips down into ear canal', 'Note whether odor is sweet/corn-chip (yeast) or sour (bacteria)', 'Schedule vet exam for ear cytology slide']
      }
    ]
  }
];

// ============================================================================
// Daily Care & Routine Trackers (Feeding, Meds, Walks & Hydration)
// ============================================================================
export const initialDailyRoutines = {
  'pet-1': {
    feeding: [
      { id: 'f-1', meal: 'Morning Breakfast', time: '07:30 AM', portion: '1.25 cups', food: 'Royal Canin Adult Golden', completed: true, timestamp: '07:42 AM' },
      { id: 'f-2', meal: 'Evening Dinner', time: '06:30 PM', portion: '1.25 cups', food: 'Royal Canin Adult Golden + Bone Broth topper', completed: false }
    ],
    medications: [
      { id: 'm-1', name: 'Apoquel (Oclacitinib)', dosage: '16mg', schedule: 'Morning with breakfast', taken: true, streak: 14, notes: 'For seasonal pollen allergy' },
      { id: 'm-2', name: 'Dasuquin Joint Chews', dosage: '1 chew', schedule: 'Evening with dinner', taken: false, streak: 28, notes: 'Glucosamine & chondroitin support' }
    ],
    walks: [
      { id: 'w-1', time: '07:15 AM', duration: '35 mins', distance: '2.4 km', potty: 'Both (Pee & Poop)', notes: 'Played fetch at the park' },
      { id: 'w-2', time: '01:00 PM', duration: '15 mins', distance: '0.9 km', potty: 'Pee only', notes: 'Midday sunny stroll' }
    ],
    targetWalks: 3,
    targetDistanceKm: 4.5,
    hydration: { bowlsRefreshed: true, lastRefillTime: '08:00 AM' }
  },
  'pet-2': {
    feeding: [
      { id: 'f-201', meal: 'Morning Wet Pouch', time: '08:00 AM', portion: '1 pouch (85g)', food: "Hill's Science Diet Hairball Wet", completed: true, timestamp: '08:05 AM' },
      { id: 'f-202', meal: 'Evening Kibble', time: '07:00 PM', portion: '1/2 cup', food: "Hill's Science Diet Indoor Hairball Dry", completed: false }
    ],
    medications: [
      { id: 'm-201', name: 'Optixcare L-Lysine Gel', dosage: '0.5 cm ribbon', schedule: 'Twice daily', taken: true, streak: 9, notes: 'Tear duct immunity' }
    ],
    walks: [
      { id: 'w-201', time: '11:00 AM', duration: '20 mins', distance: '0.3 km', potty: 'Litter box clean', notes: 'Laser pointer & feather wand sprints' }
    ],
    targetWalks: 1,
    targetDistanceKm: 0.5,
    hydration: { bowlsRefreshed: true, lastRefillTime: '08:15 AM' }
  },
  'pet-3': {
    feeding: [
      { id: 'f-301', meal: 'Morning Breakfast', time: '07:00 AM', portion: '1 cup', food: 'Purina Pro Plan Sensitive Salmon', completed: true, timestamp: '07:15 AM' },
      { id: 'f-302', meal: 'Evening Dinner', time: '06:00 PM', portion: '1 cup', food: 'Purina Pro Plan Sensitive Salmon', completed: false }
    ],
    medications: [
      { id: 'm-301', name: 'Probiotic Powder (FortiFlora)', dosage: '1 sachet', schedule: 'Mixed into dinner', taken: false, streak: 6, notes: 'Sensitive stomach gut balance' }
    ],
    walks: [
      { id: 'w-301', time: '07:45 AM', duration: '25 mins', distance: '1.4 km', potty: 'Both (Pee & Poop)', notes: 'Cool morning walk before pavement heats up' }
    ],
    targetWalks: 2,
    targetDistanceKm: 2.5,
    hydration: { bowlsRefreshed: true, lastRefillTime: '07:20 AM' }
  },
  'pet-4': {
    feeding: [
      { id: 'f-401', meal: 'Morning Harrison\'s Pellets', time: '08:30 AM', portion: '2 tbsp', food: 'Harrison\'s Super Fine Pellets', completed: true, timestamp: '08:35 AM' },
      { id: 'f-402', meal: 'Afternoon Fresh Treat', time: '02:00 PM', portion: '1 slice', food: 'Organic Papaya & Bell Pepper seeds', completed: true, timestamp: '02:10 PM' }
    ],
    medications: [],
    walks: [
      { id: 'w-401', time: '10:00 AM', duration: '45 mins', distance: '0 km', potty: 'Liner checked', notes: 'Supervised out-of-cage free flight in living room' }
    ],
    targetWalks: 1,
    targetDistanceKm: 0,
    hydration: { bowlsRefreshed: true, lastRefillTime: '08:30 AM' }
  }
};

// ============================================================================
// Grooming & Preventative Hygiene Tracking
// ============================================================================
export const initialGrooming = {
  'pet-1': [
    { id: 'gr-1', title: 'Nail Clipping & Grinding', intervalDays: 21, lastDone: '2026-10-20', nextDue: '2026-11-10', category: 'Nails', notes: 'Keep quick visible under bright light' },
    { id: 'gr-2', title: 'Ear Canal Wipe & Flush', intervalDays: 14, lastDone: '2026-10-28', nextDue: '2026-11-11', category: 'Ears', notes: 'Check for yeast scent or redness' },
    { id: 'gr-3', title: 'Teeth Brushing with Enzymatic Paste', intervalDays: 2, lastDone: '2026-11-02', nextDue: '2026-11-04', category: 'Dental', notes: 'Poultry flavor enzymatic gel' },
    { id: 'gr-4', title: 'Undercoat De-shedding & Warm Bath', intervalDays: 28, lastDone: '2026-10-14', nextDue: '2026-11-11', category: 'Coat', notes: 'High-velocity blow dry for dead fur' },
    { id: 'gr-5', title: 'NexGard Flea & Tick Monthly Chew', intervalDays: 30, lastDone: '2026-10-12', nextDue: '2026-11-11', category: 'Parasite', notes: 'Chewable tablet with meal' }
  ],
  'pet-2': [
    { id: 'gr-201', title: 'Facial Folds & Tear Duct Saline Wipe', intervalDays: 1, lastDone: '2026-11-03', nextDue: '2026-11-04', category: 'Eyes', notes: 'Prevents copper tear staining' },
    { id: 'gr-202', title: 'Full Coat Slicker Comb-Out', intervalDays: 1, lastDone: '2026-11-02', nextDue: '2026-11-03', category: 'Coat', notes: 'Prevents armpit & belly mats' },
    { id: 'gr-203', title: 'Front Claw Trim', intervalDays: 21, lastDone: '2026-10-18', nextDue: '2026-11-08', category: 'Nails', notes: 'Cat nail clippers only' }
  ],
  'pet-3': [
    { id: 'gr-301', title: 'Facial Wrinkle Antiseptic Balm', intervalDays: 2, lastDone: '2026-11-02', nextDue: '2026-11-04', category: 'Skin', notes: 'Keep skin folds clean & dry' },
    { id: 'gr-302', title: 'Nose Leather & Paw Butter', intervalDays: 7, lastDone: '2026-10-31', nextDue: '2026-11-07', category: 'Paws', notes: 'Prevents hyperkeratosis crust' },
    { id: 'gr-303', title: 'Ear Canal Disinfection', intervalDays: 14, lastDone: '2026-10-25', nextDue: '2026-11-08', category: 'Ears', notes: 'Bat ears prone to wax buildup' }
  ],
  'pet-4': [
    { id: 'gr-401', title: 'Warm Water Feather Mist Shower', intervalDays: 2, lastDone: '2026-11-02', nextDue: '2026-11-04', category: 'Feathers', notes: 'Encourages natural preening' },
    { id: 'gr-402', title: 'Beak Condition Check & Cuttlebone', intervalDays: 30, lastDone: '2026-10-15', nextDue: '2026-11-14', category: 'Beak', notes: 'Natural calcium wear' }
  ]
};

// ============================================================================
// Comprehensive Pet Toxic vs Safe Foods Database
// ============================================================================
export const toxicFoodDatabase = [
  {
    name: 'Xylitol (Birch Sweetener)',
    safety: 'Deadly Toxic',
    speciesRisk: 'Dogs (Extremely Fatal)',
    category: 'Sweets & Additives',
    description: 'Found in sugar-free gum, peanut butter, syrups, and baked goods. Causes instant massive insulin surge, hypoglycemic collapse, and acute liver failure.',
    symptoms: 'Vomiting, loss of coordination, seizures, collapse within 30-60 mins.',
    action: 'Rush to Emergency ER immediately. Induce emesis ONLY under vet direction.'
  },
  {
    name: 'Dark Chocolate & Cocoa',
    safety: 'Deadly Toxic',
    speciesRisk: 'Dogs & Cats',
    category: 'Sweets & Additives',
    description: 'Contains theobromine and caffeine. Dogs cannot metabolize methylxanthines, leading to cardiac arrhythmia and neurotoxicity.',
    symptoms: 'Extreme panting, hyperactivity, vomiting, rapid irregular heartbeat, seizures.',
    action: 'ER emergency triage. Save package wrapper to calculate exact theobromine dose.'
  },
  {
    name: 'Grapes & Raisins',
    safety: 'Deadly Toxic',
    speciesRisk: 'Dogs',
    category: 'Fruits',
    description: 'Tartaric acid content causes unpredictable idiosyncratic acute renal failure. Even a single raisin can cause lethal toxicity in sensitive canines.',
    symptoms: 'Lethargy, abdominal pain, vomiting, cessation of urination (anuria).',
    action: 'Immediate veterinary fluid diuresis within 2 hours of ingestion.'
  },
  {
    name: 'Lilies (All Varieties)',
    safety: 'Deadly Toxic',
    speciesRisk: 'Cats (100% Fatal Threat)',
    category: 'Plants & Flora',
    description: 'Even licking pollen grains or drinking flower vase water triggers fatal feline kidney failure in 36-72 hours.',
    symptoms: 'Drooling, vomiting, loss of appetite, acute dehydration, kidney failure.',
    action: 'Rush cat to 24/7 ER immediately for aggressive 48-hour IV fluid therapy.'
  },
  {
    name: 'Onions, Garlic & Chives',
    safety: 'Deadly Toxic',
    speciesRisk: 'Dogs & Cats',
    category: 'Vegetables & Seasonings',
    description: 'Thiosulfates and disulfides destroy red blood cells (hemolytic anemia, Heinz body formation). Powdered forms are 5x more concentrated.',
    symptoms: 'Pale or jaundiced gums, dark orange/red urine, weakness, rapid breathing.',
    action: 'Contact veterinary clinic immediately. Blood transfusion may be required.'
  },
  {
    name: 'Macadamia Nuts',
    safety: 'High Hazard',
    speciesRisk: 'Dogs',
    category: 'Nuts & Seeds',
    description: 'Unknown toxin targets canine nervous and neuromuscular systems.',
    symptoms: 'Hind leg weakness, inability to stand, tremors, high fever, joint swelling.',
    action: 'Call emergency vet. Symptom management with muscle relaxants and IV fluids.'
  },
  {
    name: 'Cooked Bones (Poultry / Steak)',
    safety: 'High Hazard',
    speciesRisk: 'Dogs & Cats',
    category: 'Meats & Bones',
    description: 'Cooked bones become brittle and splinter into needle-sharp shards that pierce the stomach, intestines, or lodge in the esophagus.',
    symptoms: 'Choking, retching, bloody stool, acute peritonitis, whimpering.',
    action: 'Do NOT induce vomiting (shards lacerate on way back up). Call ER for x-ray.'
  },
  {
    name: 'Avocado',
    safety: 'Moderate Hazard',
    speciesRisk: 'Birds (Fatal), Dogs (Pit Choking)',
    category: 'Fruits',
    description: 'Contains persin, a fungicidal toxin harmless to humans but lethal to birds (cardiac necrosis). In dogs, large pit poses acute intestinal obstruction risk.',
    symptoms: 'Birds: Respiratory distress, heart failure. Dogs: Intestinal blockage.',
    action: 'Never feed avocado to birds. Watch for blockage symptoms in dogs.'
  },
  {
    name: 'Dairy / Cow Milk',
    safety: 'Caution',
    speciesRisk: 'Dogs & Cats',
    category: 'Dairy',
    description: 'Most adult dogs and cats are lactose intolerant. High lactose causes acute gastrointestinal distress and bloating.',
    symptoms: 'Soft stool, diarrhea, flatulence, abdominal rumbling.',
    action: 'Feed lactose-free goat milk or pet-formulated probiotic yogurt only.'
  },
  {
    name: 'Bacon & High-Fat Scraps',
    safety: 'Caution',
    speciesRisk: 'Dogs',
    category: 'Meats & Bones',
    description: 'Excess dietary fat triggers acute pancreatitis — an agonizing, life-threatening inflammation of the digestive enzymes.',
    symptoms: 'Severe hunching ("prayer pose"), severe abdominal pain, projectile vomiting.',
    action: 'Avoid table scraps. Seek vet care if hunching and vomiting occur.'
  },
  {
    name: 'Fresh Blueberries',
    safety: 'Safe & Healthy',
    speciesRisk: 'Dogs, Cats & Birds',
    category: 'Fruits',
    description: 'Superfood packed with antioxidants (anthocyanins), vitamin C, and fiber. Excellent low-calorie reward treats.',
    symptoms: 'None when fed in moderation (10% daily caloric limit).',
    action: 'Great frozen for summer treats or training rewards.'
  },
  {
    name: 'Plain Pumpkin (Puree)',
    safety: 'Safe & Healthy',
    speciesRisk: 'Dogs & Cats',
    category: 'Vegetables & Seasonings',
    description: 'Rich in soluble fiber and beta carotene. Clinically recommended by vets to normalize both mild diarrhea and constipation.',
    symptoms: 'Helps firm stool and soothe stomach lining.',
    action: 'Use 100% pure canned pumpkin (NOT pumpkin pie spice mix).'
  },
  {
    name: 'Cooked Salmon & Fish Oil',
    safety: 'Safe & Healthy',
    speciesRisk: 'Dogs & Cats',
    category: 'Meats & Bones',
    description: 'Loaded with EPA/DHA Omega-3 fatty acids for joint lubrication, glossy fur, and heart support. Must be plain, unseasoned, and thoroughly cooked.',
    symptoms: 'Promotes healthy coat and reduces skin allergies.',
    action: 'Never feed raw salmon (risk of salmon poisoning flukes).'
  },
  {
    name: 'Crunchy Carrots',
    safety: 'Safe & Healthy',
    speciesRisk: 'Dogs & Birds',
    category: 'Vegetables & Seasonings',
    description: 'Low-calorie, rich in vitamin A, and provides natural mechanical tartar scrubbing for teeth when gnawed raw.',
    symptoms: 'Zero toxicity, excellent chewing enrichment.',
    action: 'Cut into bite-sized chunks for smaller dogs to prevent choking.'
  },
  {
    name: 'Seedless Watermelon',
    safety: 'Safe & Healthy',
    speciesRisk: 'Dogs & Birds',
    category: 'Fruits',
    description: '92% water with potassium, lycopene, and vitamin A. Superb for hot day hydration.',
    symptoms: 'Refreshing hydration.',
    action: 'Remove all black seeds and rind (which can cause intestinal blockage).'
  }
];

// ============================================================================
// Interactive Symptom Triage Clinical Decision Engine
// ============================================================================
export const symptomTriageCategories = [
  {
    id: 'digestive',
    label: 'Digestive & Stomach',
    icon: 'Soup',
    symptoms: [
      {
        id: 'vomiting_repeated',
        name: 'Repeated Vomiting (>2 times in 6 hours)',
        urgency: 'emergency',
        redFlags: ['Unproductive retching with bloated tight abdomen (suspected GDV / bloat)', 'Vomiting blood or coffee-ground substance', 'Extreme lethargy or unable to stand'],
        advice: 'Withhold food immediately. Continuous vomiting risks fatal dehydration and electrolyte collapse. Transport to 24/7 ER.',
        immediateSteps: ['Check gum color: healthy is salmon pink, pale/white indicates shock', 'Keep head low during transport to prevent aspiration pneumonia', 'Do not administer human anti-emetics']
      },
      {
        id: 'mild_diarrhea',
        name: 'Mild Loose Stool (Eating & drinking normally)',
        urgency: 'monitor',
        redFlags: ['Black tarry stool (melena) or frank red blood', 'Pet becomes dull, feverish, or refuses water', 'Persists longer than 48 hours'],
        advice: 'Likely dietary indiscretion or mild stress. Feed bland diet (boiled chicken breast and plain white rice or pumpkin) for 24-48 hours.',
        immediateSteps: ['Ensure unlimited fresh cool water to avoid dehydration', 'Add a sachet of pet probiotics to food', 'Collect a clean stool sample in a ziplock bag if vet visit is needed']
      },
      {
        id: 'foreign_ingestion',
        name: 'Swallowed Inedible Object (Socks, Toys, String)',
        urgency: 'vet_soon',
        redFlags: ['Linear foreign body (strings/yarn in cats) — NEVER pull string from mouth or rectum!', 'Abdominal pain upon light touch', 'Vomiting up water immediately after drinking'],
        advice: 'Contact vet within 2-4 hours. Endoscopy can retrieve objects before they pass into lower intestines where surgery is required.',
        immediateSteps: ['Do not induce vomiting if object is sharp, caustic, or linear', 'Note exact time and description of item ingested', 'Call clinic ahead so x-ray suite can be prepped']
      }
    ]
  },
  {
    id: 'respiratory',
    label: 'Breathing & Coughing',
    icon: 'Activity',
    symptoms: [
      {
        id: 'open_mouth_breathing',
        name: 'Cats Open-Mouth Breathing / Canine Gasping',
        urgency: 'emergency',
        redFlags: ['Cats NEVER normally pant or breathe with mouth open (critical respiratory distress)', 'Blue, purple, or gray tongue and gums (cyanosis)', 'Flared nostrils with heavy stomach movement'],
        advice: 'LIFE-THREATENING EMERGENCY. Oxygen starvation occurs rapidly. Transport pet immediately in a cool, quiet vehicle.',
        immediateSteps: ['Keep pet as calm as possible (stress worsens airway collapse)', 'Run vehicle AC at full blast', 'Call the emergency trauma center while en route so oxygen chamber is warm and ready']
      },
      {
        id: 'kennel_cough',
        name: 'Honking Cough after Boarding or Dog Park',
        urgency: 'vet_soon',
        redFlags: ['Pet becomes lethargic or develops high fever (>103°F)', 'Yellow/green nasal discharge or crackling breath sounds (secondary pneumonia)'],
        advice: 'Common canine infectious tracheobronchitis (Kennel Cough). Isolate from other dogs immediately to prevent contagion.',
        immediateSteps: ['Use a chest harness instead of neck collar to relieve trachea pressure', 'Run a hot bathroom shower and let pet breathe steam for 10 minutes', 'Book clinical exam for cough suppressants or antibiotics']
      }
    ]
  },
  {
    id: 'mobility',
    label: 'Limping & Musculoskeletal',
    icon: 'Footprints',
    symptoms: [
      {
        id: 'non_weight_bearing',
        name: 'Sudden Complete Inability to Walk / Limping',
        urgency: 'vet_soon',
        redFlags: ['Limb dangling at unnatural angle (suspected fracture)', 'Loss of deep pain sensation in toes', 'Paralysis of hind legs (Intervertebral Disc Disease / IVDD in Dachshunds/Frenchies)'],
        advice: 'If back legs are paralyzed or pet cannot stand, treat as acute neurosurgical emergency (rush to neurologist ER within 12 hours).',
        immediateSteps: ['Strict crate rest — do not allow stairs or jumping', 'Support belly with a rolled towel sling to go outside for bathroom', 'Do NEVER give human Ibuprofen, Tylenol, or Aspirin (toxic to pets)']
      }
    ]
  },
  {
    id: 'eyes_ears',
    label: 'Eyes, Ears & Head',
    icon: 'Sparkles',
    symptoms: [
      {
        id: 'eye_squinting',
        name: 'Squinting, Pawing at Eye, or Cloudy Cornea',
        urgency: 'vet_soon',
        redFlags: ['Eye bulging forward (proptosis)', 'Visible scratch, corneal ulcer, or yellow purulent discharge', 'Unequal pupil sizes'],
        advice: 'Eyes deteriorate rapidly. A corneal scratch can ulcerate and rupture within 24-48 hours if left untreated.',
        immediateSteps: ['Put an Elizabethan cone collar on pet to prevent clawing', 'Flush gently with sterile saline eyewash (NOT human redness drops like Visine)', 'Seek veterinary fluorescein stain check today']
      },
      {
        id: 'head_shaking',
        name: 'Vigorous Head Shaking & Ear Scratching',
        urgency: 'monitor',
        redFlags: ['Ear flap swollen like a pillow (aural hematoma)', 'Loss of balance, head tilt, or walking in circles (inner ear/vestibular issue)'],
        advice: 'Usually ear mites, yeast, or bacterial otitis externa. Clean ear canal gently with pet antiseptic flush and schedule routine vet visit.',
        immediateSteps: ['Do not stick Q-tips down into ear canal', 'Note whether odor is sweet/corn-chip (yeast) or sour (bacteria)', 'Schedule vet exam for ear cytology slide']
      }
    ]
  }
];

