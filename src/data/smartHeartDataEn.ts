import {
  ExperiencePackage,
  LifestyleProfile,
  LightingCategory,
  OmoStep,
  PackageKey,
  PageId,
  QuizState,
  RentalEquipmentItem,
} from './smartHeartData';

export const PAGE_ITEMS_EN: {
  id: PageId;
  label: string;
  shortLabel: string;
  description: string;
}[] = [
  {
    id: 'home',
    label: 'Home',
    shortLabel: 'Home',
    description: 'Brand mission, service snapshot, and interactive lab preview',
  },
  {
    id: 'journey',
    label: '5-Step Journey',
    shortLabel: '5-Step Journey',
    description: 'OMO advisory journey and 3-tier smart triage',
  },
  {
    id: 'quiz',
    label: 'Life Quiz',
    shortLabel: 'Life Quiz',
    description: '3-minute assessment and store booking',
  },
  {
    id: 'planner',
    label: 'Planner',
    shortLabel: 'Planner',
    description: '4-step interactive setup and instant quote',
  },
  {
    id: 'pricing',
    label: 'Pricing',
    shortLabel: 'Pricing',
    description: 'Setup cap, Home++ lighting, and rentals',
  },
  {
    id: 'catalog',
    label: 'Brands & Products',
    shortLabel: 'Catalog',
    description: 'Search ELife brands, types, and price tiers',
  },
];

export const OMO_STEPS_EN: OmoStep[] = [
  {
    id: 'online-triage',
    stepNumber: '01',
    title: 'Online Precision Assessment',
    shortTitle: 'Online Quiz',
    summary:
      'Complete a 3-minute home lifestyle quiz via web or app to receive tailored suggestions by household, needs, and budget, and book a store advisor. Phone or in-store assistance is available for seniors.',
    customerAction:
      'Select home layout, household members, and lifestyle goals, then reserve a store slot or request phone-assisted booking.',
    frontlineSupport:
      'System automatically logs preferences and dispatches advisor details to eliminate repetitive questioning on arrival.',
    backendSystem:
      'SmartPlanner creates lifestyle profile tags, issues a booking code, and surfaces relevant subsidy guidance via RAG.',
    deliverable: 'Lifestyle Code + Store Advisor Booking',
    timingNote: '~3 min online',
  },
  {
    id: 'store-lab',
    stepNumber: '02',
    title: 'In-Store Scenario Experience',
    shortTitle: 'Store Lab',
    summary:
      'At Digital City stores, explore real appliance setups alongside a mobile AI robot, four zone smart dashboards (TV, fridge, washer, AC), and human advisors.',
    customerAction:
      'Interact with the welcome AI robot and browse large-font voice/video guides across four major appliance zones.',
    frontlineSupport:
      '3-tier smart triage handles standard questions via AI devices and routes personalized needs to human advisors with an AI summary.',
    backendSystem:
      'Multilingual LLM powered by enterprise RAG knowledge base provides live comparisons and smart queue scheduling.',
    deliverable: 'AI Needs Summary + Preliminary Quote',
    timingNote: '5 self-service touchpoints',
  },
  {
    id: 'home-survey',
    stepNumber: '03',
    title: 'On-Site Precision Survey',
    shortTitle: 'Home Survey',
    summary:
      'For whole-home automation or lighting projects, specialists inspect room dimensions, Wi-Fi coverage, electrical wiring, and device compatibility.',
    customerAction:
      'Meet with our engineer and partner lighting designer at home to verify outlets, floorplan, and existing appliances.',
    frontlineSupport:
      'Shared regional engineers test network coverage and escalate complex wiring questions via remote video consultation.',
    backendSystem:
      'Logs unified quotes, measurements, and transaction records; $800 survey fee is fully waived on qualifying orders ≥ $2,500.',
    deliverable: 'Home Measurement & Compatibility Report',
    timingNote: '$800 fee (waived ≥ $2,500)',
  },
  {
    id: 'one-stop-install',
    stepNumber: '04',
    title: 'One-Stop Connected Installation',
    shortTitle: 'Installation',
    summary:
      'Complete appliance networking, voice assistant linking, and automation scripts. Cross-brand integration supports Matter and compatible devices verified prior to service.',
    customerAction:
      'Inspect completed installation and test voice controls and automated scenes using large-font instruction cards.',
    frontlineSupport:
      'Base $1,200 (up to 5 devices) + $200/extra device, capped at 15 devices ($3,200 max per standard visit) with transparent billing.',
    backendSystem:
      'Records installation sign-off, device pairing inventory, and bound automation scenes (Away, Sleep, Night Lighting).',
    deliverable: 'Whole-Home Pairing (up to 15 devices) + Sign-off',
    timingNote: 'Capped at $3,200 max',
  },
  {
    id: 'aftercare-checkup',
    stepNumber: '05',
    title: 'Caring Aftercare & Recycling',
    shortTitle: 'Aftercare',
    summary:
      'Provides large-font user guides, voice command cards, technical support, Day-7 & Day-30 check-in calls, plus appliance recycling with no purchase required.',
    customerAction:
      'Use simplified voice cards daily, receive Day-7 and Day-30 care follow-ups, and schedule free old-appliance recycling.',
    frontlineSupport:
      'Offers remote troubleshooting, repair coordination, and no-purchase-required appliance pickup to build lasting trust.',
    backendSystem:
      'Schedules Day-7/Day-30 follow-ups and feeds reviewed customer FAQs back into the RAG knowledge base.',
    deliverable: 'Large-Font Guide + Day 7/30 Care + Recycling',
    timingNote: 'Free recycling, no purchase needed',
  },
  {
    id: 'smart-triage-system',
    stepNumber: 'Triage',
    title: '3-Tier Smart Triage & Remote Experts',
    shortTitle: '3-Tier Triage',
    summary:
      'Combines store AI robots, 4 zone dashboards, and shared regional experts in an "AI Self-Service → Store Advisor → Remote Specialist" flow.',
    customerAction:
      'Browse specs independently on dashboards, then transition seamlessly to a store advisor without repeating needs.',
    frontlineSupport:
      'AI conversation summaries hand off context automatically; shared regional specialists handle complex cross-platform issues remotely.',
    backendSystem:
      'Powered by 4 assist mechanisms: AI Summary, Smart Queue Triage, Regional Remote Support, and Continuous KB Optimization.',
    deliverable: 'Zero-Repetition Advisory Flow',
    timingNote: '4 assist mechanisms',
  },
];

export const FOUR_ASSIST_MECHANISMS_EN = [
  {
    title: 'AI Conversation Summary',
    detail:
      'Automatically summarizes customer needs, budget, questions, and viewed items upon handoff so staff never re-ask.',
  },
  {
    title: 'Smart Queue Triage',
    detail:
      'Displays real-time advisor availability to schedule immediate waiting or reserved follow-up time slots.',
  },
  {
    title: 'Regional Remote Support',
    detail:
      'Connects complex technical questions to shared regional specialists via video/voice without staffing experts at every store.',
  },
  {
    title: 'Continuous KB Optimization',
    detail:
      'Routes unanswered questions through human review into the enterprise RAG knowledge base for ongoing improvement.',
  },
];

export const QUIZ_OPTIONS_EN = {
  homeTypes: [
    { id: 'studio', label: 'Studio / 1BR Suite', desc: 'Approx. 10–18 ping, easy single-zone coverage' },
    { id: 'two_room', label: '2BR 1LR Standard Home', desc: 'Approx. 18–28 ping, common for small families & seniors' },
    { id: 'three_room', label: '3BR 2LR Family Home', desc: 'Approx. 28–42 ping, benefits from zoned Wi-Fi & lighting' },
    { id: 'townhouse', label: 'Townhouse / Multi-Floor', desc: 'Multi-level coverage requires pre-install on-site survey' },
  ],
  households: [
    { id: 'couple', label: 'Single or Couple', desc: 'Focused on convenience, energy savings, and home security' },
    { id: 'with_elder', label: 'With Seniors (65+)', desc: 'Needs motion lighting, large-font voice UI, and human support' },
    { id: 'pet_newlywed', label: 'Newlyweds / Pets', desc: 'Values automated dehumidifying, cooling, and energy control' },
    { id: 'multigen', label: 'Multi-Gen / Community', desc: 'Balances elder safety lighting, living room audio, or group events' },
  ],
  techComforts: [
    { id: 'beginner', label: 'Prefer simplest, hands-off operation', desc: 'Voice commands, automatic motion lighting, and human guidance' },
    { id: 'basic', label: 'Comfortable with LINE & basic apps', desc: 'Can check progress, book advisors, and receive mobile alerts' },
    { id: 'advanced', label: 'Tech-savvy smart home planner', desc: 'Prioritizes cross-brand Matter compatibility and whole-home scenes' },
  ],
  budgets: [
    { id: 'entry', label: 'Under NT$ 15,000', desc: 'Start with a single priority zone or essential safety lighting' },
    { id: 'standard', label: 'NT$ 15,000 – 45,000', desc: 'Living room & key room multi-device connected setup' },
    { id: 'full', label: 'Over NT$ 45,000', desc: 'Whole-home smart lighting, energy AC, and entertainment integration' },
  ],
};

export const STORE_LOCATIONS_EN = [
  'Digital City Pilot Store #1 (Taipei Concept)',
  'Digital City Pilot Store #2 (New Taipei Flagship)',
  'Digital City Pilot Store #3 (Taichung / Kaohsiung Demo)',
  'Phone-Assisted Consultation & Callback',
];

export const ADVISOR_NAMES_EN: Record<PackageKey, string> = {
  elder: 'Ms. Shu-Fen Chen · Senior-Friendly Advisor',
  eco: 'Mr. Chih-Ming Lin · Energy & Lighting Specialist',
  ent: 'Mr. Kai-Hsiang Chang · Smart AV & Rental Advisor',
};

export function evaluateLifestyleProfileEn(quiz: QuizState): LifestyleProfile {
  const hasElder =
    quiz.household === 'with_elder' || quiz.household === 'multigen' || quiz.scenarios.includes('elder');
  const hasEco = quiz.scenarios.includes('eco');
  const hasEnt = quiz.scenarios.includes('ent');

  if (hasElder && (quiz.scenarios[0] === 'elder' || quiz.household === 'with_elder')) {
    return {
      code: 'SH-ELDER-01',
      label: 'Senior Peace-of-Mind Living',
      recommendedPackage: 'elder',
      summary:
        'Built around simplicity, safety, and guided onboarding—combining motion night lighting, smart door locks, and voice assistance, backed by Day-7 and Day-30 follow-up calls.',
      subsidyGuidance: [
        'Energy Appliance Subsidies: Advisors help review eligibility for government appliance replacement programs.',
        'Commodity Tax Refund: Qualifying energy-efficient AC units, dehumidifiers, and refrigerators may apply per tax regulations.',
        'Elder Care Resources: Provides reference guidance on long-term care and assistive home safety resources subject to official rules.',
      ],
      advisorFocus: 'Prioritize demonstrating motion-activated night lighting and large-font voice guide cards.',
    };
  }

  if (quiz.household === 'pet_newlywed' && !hasEnt) {
    return {
      code: 'SH-PET-03',
      label: 'Eco Comfort & Care Guardian',
      recommendedPackage: 'eco',
      summary:
        'Ideal for busy professionals and pet households—coordinating inverter AC, dehumidifiers, and smart energy plugs with Matter-compatible cross-brand control.',
      subsidyGuidance: [
        'Energy Replacement Subsidies: Review current official incentives for Grade-1 energy AC or refrigerator upgrades.',
        'Commodity Tax Rebate: Eligible new dehumidifiers and inverter AC units qualify under applicable government guidelines.',
      ],
      advisorFocus: 'Demonstrate automated humidity + cooling scenes and confirm existing appliance compatibility.',
    };
  }

  if (hasEnt && !hasEco) {
    return {
      code: 'SH-ENT-04',
      label: 'Smart Entertainment Living',
      recommendedPackage: 'ent',
      summary:
        'Unifies large-screen TV, soundbar, tunable scene lighting, and voice control—plus easy access to store AV equipment rentals for community or campus events.',
      subsidyGuidance: [
        'Bundled Home++ smart lighting projects receive unified quoting, contract records, and installation sign-off.',
        'Cross-brand pairing supports Matter or compatible protocols, verified prior to on-site installation.',
      ],
      advisorFocus: 'Test synchronized cinema lighting/audio scenes and portable PA rental options at Digital City.',
    };
  }

  return {
    code: 'SH-ECO-02',
    label: 'High-Efficiency Energy Saver',
    recommendedPackage: 'eco',
    summary:
      'Connects AC, dehumidifier, smart plugs, and an energy dashboard to cut standby waste while keeping rooms comfortable—with transparent 15-device / $3,200 capped setup pricing.',
    subsidyGuidance: [
      'Energy Subsidies & Tax Rebate: Guidance on documents needed for qualifying Grade 1–2 energy appliances.',
      'Whole-home pairing starts at $1,200 (5 devices) and caps at $3,200 for up to 15 devices per visit.',
    ],
    advisorFocus: 'Estimate power savings from old-appliance replacement and automated standby cutoffs.',
  };
}

export const EXPERIENCE_PACKAGES_EN: Record<PackageKey, ExperiencePackage> = {
  elder: {
    key: 'elder',
    title: 'Senior Peace-of-Mind Package',
    subtitle: 'Motion Lighting · Smart Lock · Home Safety',
    targetAudience: 'Ideal for seniors 65+, multi-generational homes, and night-safety priorities',
    baseSummary:
      'Centers on motion-activated lighting, smart locks, and home safety sensors to remove tech barriers while supporting independent living.',
    devices: [
      {
        id: 'elder-light',
        name: 'Motion-Activated Night Safety Lights',
        room: 'Hallway / Bedside / Bath',
        unitPrice: 2400,
        defaultQty: 2,
        maxQty: 5,
        role: 'Soft warm illumination turns on automatically when stepping out of bed at night',
        voicePrompt: 'Gentle night lighting turns on automatically upon movement',
        coords: { x: 24, y: 34 },
      },
      {
        id: 'elder-lock',
        name: 'Large-Keypad Auto-Lock Smart Door Lock',
        room: 'Main Entry',
        unitPrice: 12800,
        defaultQty: 1,
        maxQty: 2,
        role: 'Locks automatically when the door closes; supports large backlit keypad and key cards',
        voicePrompt: 'Front door locked automatically',
        coords: { x: 18, y: 74 },
      },
      {
        id: 'elder-safety',
        name: 'Home Safety Sensor & SOS Call Kit',
        room: 'Master BR / Living Room',
        unitPrice: 3200,
        defaultQty: 2,
        maxQty: 4,
        role: 'Combines temperature/humidity alerts, door sensors, and one-press family alert button',
        voicePrompt: '"Call my family member"',
        coords: { x: 66, y: 38 },
      },
      {
        id: 'elder-voice',
        name: 'Large-Font Voice Control Hub',
        room: 'Living / Dining Area',
        unitPrice: 2900,
        defaultQty: 1,
        maxQty: 3,
        role: 'High-contrast large icons with bilingual Mandarin/Taiwanese voice control',
        voicePrompt: '"What is the room temperature now?"',
        coords: { x: 76, y: 68 },
      },
    ],
    scripts: [
      {
        id: 'elder-night',
        name: 'Nighttime Path Safety',
        trigger: 'Nighttime bedside movement detected',
        actions: ['Bedside & hallway lights fade up to 20% warm glow', 'Delays turn-off to prevent trips in the dark'],
        activeRoomIds: ['elder-light', 'elder-safety'],
        voiceExample: '"Time for bed" → Dims main lights & arms night sensors',
      },
      {
        id: 'elder-door',
        name: 'Secure Departure Check',
        trigger: 'Smart lock engages on exit',
        actions: ['Verifies deadbolt lock and safety sensors online', 'Optionally notifies family of safe departure/return'],
        activeRoomIds: ['elder-lock', 'elder-voice'],
        voiceExample: '"Going for a walk" → Confirms door lock & appliance safety',
      },
      {
        id: 'elder-help',
        name: 'One-Press Family Alert',
        trigger: 'SOS button pressed or voice help phrase',
        actions: ['Flashes visual indicator & alerts designated contacts', 'Large-font display confirms contact status'],
        activeRoomIds: ['elder-safety', 'elder-voice'],
        voiceExample: '"Turn on living room light" → Hands-free lighting control',
      },
    ],
    voiceCardCommands: [
      { phrase: '"Good morning, lights on"', effect: 'Turns on bright living room light & announces temperature' },
      { phrase: '"Make it brighter"', effect: 'Increases motion & living room light brightness' },
      { phrase: '"I am going to sleep"', effect: 'Turns off main lights & activates bedside night sensor' },
      { phrase: '"Is the front door locked?"', effect: 'Checks and announces smart lock status aloud' },
    ],
  },
  eco: {
    key: 'eco',
    title: 'Energy-Saving Package',
    subtitle: 'Smart AC · Dehumidifier · Smart Plugs · Energy',
    targetAudience: 'Ideal for cost-conscious families, pet owners, and working couples',
    baseSummary:
      'Links inverter AC, dehumidifiers, metering smart plugs, and an energy dashboard for effortless comfort and lower standby power.',
    devices: [
      {
        id: 'eco-ac',
        name: 'Smart Inverter AC Control Module',
        room: 'Living / Master BR',
        unitPrice: 2400,
        defaultQty: 2,
        maxQty: 4,
        role: 'Supports auto-off on departure, pre-cooling before arrival, and sleep eco curves',
        voicePrompt: '"Set AC to 26°C Eco mode"',
        coords: { x: 58, y: 34 },
      },
      {
        id: 'eco-dehum',
        name: 'Connected Smart Dehumidifier',
        room: 'Dressing / Living Room',
        unitPrice: 11900,
        defaultQty: 1,
        maxQty: 2,
        role: 'Auto-runs when humidity exceeds threshold and pauses cleanly when target 55% RH is met',
        voicePrompt: '"Keep humidity at 55%"',
        coords: { x: 26, y: 42 },
      },
      {
        id: 'eco-plug',
        name: 'Energy-Metering Smart Plugs',
        room: 'TV Console / Study / Kitchen',
        unitPrice: 690,
        defaultQty: 3,
        maxQty: 6,
        role: 'Tracks real-time wattage and cuts phantom standby loads automatically while away',
        voicePrompt: '"Turn off living room standby plugs"',
        coords: { x: 76, y: 66 },
      },
      {
        id: 'eco-energy',
        name: 'Whole-Home Energy Dashboard Panel',
        room: 'Entryway / Dining',
        unitPrice: 2800,
        defaultQty: 1,
        maxQty: 2,
        role: 'Displays daily kWh trends and active appliance load at a glance',
        voicePrompt: '"How much power did we use today?"',
        coords: { x: 20, y: 74 },
      },
    ],
    scripts: [
      {
        id: 'eco-leave',
        name: 'Whole-Home Away Eco Mode',
        trigger: 'Away mode triggered',
        actions: ['Shuts off AC and non-essential lighting', 'Smart plugs cut TV & audio standby draw (fridge stays on)'],
        activeRoomIds: ['eco-ac', 'eco-plug', 'eco-energy'],
        voiceExample: '"I am heading out" → Switches home into low-power eco standby',
      },
      {
        id: 'eco-humid',
        name: 'Auto Humidity Control',
        trigger: 'Indoor humidity stays above 65%',
        actions: ['Starts dehumidifier down to 55% comfort target', 'Updates live status on energy dashboard'],
        activeRoomIds: ['eco-dehum', 'eco-energy'],
        voiceExample: '"Start humidity control" → Dehumidifies & pauses automatically',
      },
      {
        id: 'eco-sleep',
        name: 'Night Sleep Eco Curve',
        trigger: 'Scheduled bedtime hours',
        actions: ['Adjusts inverter AC temperature gradually to avoid over-cooling', 'Powers down study standby outlets'],
        activeRoomIds: ['eco-ac', 'eco-plug'],
        voiceExample: '"Goodnight eco" → Activates night energy-saving temperature curve',
      },
    ],
    voiceCardCommands: [
      { phrase: '"Heading out, save power"', effect: 'Turns off AC, lights, and TV standby plugs' },
      { phrase: '"Check today’s power use"', effect: 'Reads daily kWh usage and active standby devices' },
      { phrase: '"Turn on dehumidifier"', effect: 'Starts dehumidifier targeting 55% comfort humidity' },
      { phrase: '"Goodnight eco mode"', effect: 'Switches AC to sleep curve and cuts living room standby' },
    ],
  },
  ent: {
    key: 'ent',
    title: 'Smart Entertainment Package',
    subtitle: '4K TV · Soundbar · Scene Lighting · Voice',
    targetAudience: 'Ideal for movie lovers, newlyweds, and weekend home gatherings',
    baseSummary:
      'Synchronizes connected TV, surround soundbar, tunable scene lights, and Matter voice control into one-command theater and hosting presets.',
    devices: [
      {
        id: 'ent-tv',
        name: '65" 4K Connected Smart TV',
        room: 'Living Room Wall',
        unitPrice: 28900,
        defaultQty: 1,
        maxQty: 2,
        role: 'Supports voice search, streaming apps, and smart home dashboard display',
        voicePrompt: '"Open TV and launch movie mode"',
        coords: { x: 54, y: 26 },
      },
      {
        id: 'ent-soundbar',
        name: 'Wireless Surround Soundbar',
        room: 'TV Console',
        unitPrice: 11900,
        defaultQty: 1,
        maxQty: 2,
        role: 'Auto-syncs power with TV and offers clear dialogue enhancement',
        voicePrompt: '"Enable clear dialogue audio"',
        coords: { x: 54, y: 46 },
      },
      {
        id: 'ent-light',
        name: 'Tunable Scene & Track Light Set',
        room: 'Living / Track Zone',
        unitPrice: 2200,
        defaultQty: 3,
        maxQty: 6,
        role: 'Smooth color temperature and dimming control for cinema or reading scenes',
        voicePrompt: '"Switch to cinema warm dim"',
        coords: { x: 24, y: 56 },
      },
      {
        id: 'ent-voice',
        name: 'Matter Voice Control Speaker',
        room: 'Living Room Center',
        unitPrice: 2490,
        defaultQty: 1,
        maxQty: 3,
        role: 'Unifies Matter-compatible AV and lighting devices—no juggling remotes',
        voicePrompt: '"Switch to Cinema Mode"',
        coords: { x: 78, y: 52 },
      },
    ],
    scripts: [
      {
        id: 'ent-cinema',
        name: 'Home Cinema Sync',
        trigger: 'Voice command or Cinema button',
        actions: ['Dims track lighting to 15% and powers on TV + soundbar', 'Sets surround audio & warm ambient backlight'],
        activeRoomIds: ['ent-tv', 'ent-soundbar', 'ent-light'],
        voiceExample: '"Movie time" → Dims lights and launches TV & soundbar',
      },
      {
        id: 'ent-party',
        name: 'Guest Hosting Ambience',
        trigger: 'Hosting scene selected',
        actions: ['Sets warm bright room lighting', 'Starts ambient playlist on wireless soundbar'],
        activeRoomIds: ['ent-light', 'ent-soundbar', 'ent-voice'],
        voiceExample: '"Guests are arriving" → Brightens warm welcome lighting & music',
      },
      {
        id: 'ent-sleep',
        name: 'Late-Night All-Off',
        trigger: 'Voice "Goodnight" command',
        actions: ['Shuts down TV & soundbar completely', 'Leaves 5-minute low hallway guide light'],
        activeRoomIds: ['ent-tv', 'ent-voice', 'ent-light'],
        voiceExample: '"Goodnight, turn everything off" → Powers down AV with exit glow',
      },
    ],
    voiceCardCommands: [
      { phrase: '"Start cinema mode"', effect: 'Turns on TV & soundbar while dimming room lights' },
      { phrase: '"Brighten living room"', effect: 'Switches tunable lights to crisp daytime white' },
      { phrase: '"Lower the volume"', effect: 'Reduces soundbar level and engages night dialogue mode' },
      { phrase: '"Goodnight, all off"', effect: 'Turns off entertainment devices and main lights' },
    ],
  },
};

export const LIGHTING_CATEGORIES_EN: LightingCategory[] = [
  {
    id: 'elder_lighting',
    title: 'Senior Safety Lighting',
    subtitle: 'Motion Sensors · Night Glow · Voice Control',
    target: 'Seniors 65+ and multi-generational homes',
    highlights: [
      'Automatic low-glare bedside, hallway, and bathroom motion lights prevent nighttime falls',
      'Pairs with voice commands and oversized wall switches—zero complex app learning',
      'Joint home survey by our engineer and partner lighting designer for safe placement',
    ],
    estimatedRange: 'Unified contract quote after joint on-site survey',
    workflowNote: 'Store Booking → Joint Designer & Engineer Survey → Unified Quote & Sign-off',
  },
  {
    id: 'whole_home_lighting',
    title: 'Whole-Home Smart Lighting',
    subtitle: 'Voice Control · Smart Dimming · Zoned Energy',
    target: 'New builds, renovations, and 2–3BR homes',
    highlights: [
      'Coordinates living, dining, and bedroom tunable lighting across day and night routines',
      'Standardized quotes, formal transaction logs, and aftercare eliminate off-book risks',
      'Integrates directly with Stage 2 smart appliance automation scripts',
    ],
    estimatedRange: 'Transparent product margin + standardized project commission',
    workflowNote: 'Supports Matter/compatible dimmers; electrical box checked during survey',
  },
  {
    id: 'scene_lighting',
    title: 'Custom Scene Lighting',
    subtitle: 'Track Fixtures · Mood Dimming · AV Sync',
    target: 'Design-focused interiors, home theaters, and studios',
    highlights: [
      'Links architectural track lighting and indirect strips with home cinema or hosting presets',
      'Tailored layout by partner interior designers with system integration by our specialists',
      'Backed by official quality sign-off, warranty, and expansion support',
    ],
    estimatedRange: 'Unified contract pricing by blueprint & fixture count',
    workflowNote: 'Store Demo → Designer Layout → Joint Survey → Official Sign-off',
  },
];

export const RENTAL_EQUIPMENT_ITEMS_EN: RentalEquipmentItem[] = [
  {
    id: 'rental-pa',
    name: 'High-Power Portable PA Speaker',
    spec: 'Ideal for busking, park performances, and outdoor community events',
    singleDayRate: 650,
    monthlyRate: 4200,
    deposit: 2000,
  },
  {
    id: 'rental-mic',
    name: 'Dual Wireless Handheld Mic Kit',
    spec: 'Interference-resistant UHF band with receiver & battery pack',
    singleDayRate: 300,
    monthlyRate: 1800,
    deposit: 1000,
  },
  {
    id: 'rental-mixer',
    name: 'Multi-Track Digital Mixer & Cable Kit',
    spec: 'Supports instruments, mics, and backing tracks with live mix output',
    singleDayRate: 450,
    monthlyRate: 2800,
    deposit: 1500,
  },
  {
    id: 'rental-bundle',
    name: 'Community Event AV Full Bundle (PA + Dual Mics + Mixer + Stand)',
    spec: 'All-in-one pickup & return for campus events, senior clubs, and showcases',
    singleDayRate: 1200,
    monthlyRate: 7500,
    deposit: 3500,
  },
];

export const COMMERCIAL_GOVERNANCE_NOTES_EN = [
  'Cross-brand smart integration supports Matter or compatible protocols only, verified by engineers prior to on-site setup.',
  'Home++ Smart Lighting Integration uses unified quoting, formal transaction logs, installation sign-off, and aftercare coordination to eliminate private side-deals.',
  'Store appliance rentals enforce deposit, pickup/return inspection, damage terms, and scheduling rules; large concerts/stages are executed by specialized partners.',
  'Government energy subsidies, commodity tax refunds, and elder care resource eligibility follow official agency regulations.',
];

export const POC_METRICS_SUMMARY_EN = {
  scope:
    'Initial 3-month Proof of Concept (PoC) across 3 Digital City stores, each equipped with 1 mobile AI robot + 4 zone smart dashboards.',
  budgetTotal:
    'NT$ 5.6342M (including NT$ 2.5M central AI/platform build, robots & dashboards, 3-month staffing/ops, and 10% contingency reserve)',
  kpis: [
    'CSAT ≥ 90%',
    'Senior Tool CSAT ≥ 88%',
    'Booking Fulfillment ≥ 92%',
    'AI Self-Service ≥ 60%',
    'Store Footfall +10%',
    'Staff Certification ≥ 70%',
  ],
  disclaimer:
    'Note: All PoC budget figures and KPIs are planning-stage assumptions and pilot targets requiring validation through live store operations.',
};
