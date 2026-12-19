import agriLogo from '../assets/Kaivalya Agri Products Logo.png'
import dairyLogo from '../assets/Kaivalya Dairy Logo.png'
import groupSealLogo from '../assets/Kaivalya Group Logo - 4-Pillar Seal.jpg'
import itStackLogo from '../assets/Kaivalya IT Logo - ERP Stack.jpg'
import resortLogo from '../assets/Kaivalya Resort Logo.png'

export const GROUP_LOGO = {
  name: '4-Pillar Heritage Seal',
  src: groupSealLogo,
  bg: '#12251f',
}

export const IT_LOGO = {
  name: 'ERP Architecture Stack',
  src: itStackLogo,
  bg: '#0e1b24',
}

export const ENTITIES = [
  {
    id: 'group',
    label: 'Kaivalya Group',
    shortLabel: 'Group',
    eyebrow: 'Integrated Multi-Sector Enterprise',
    tagline: 'Rooted in Odisha. Built on Purity, Hospitality & Digital Discipline.',
    logo: groupSealLogo,
  },
  {
    id: 'dairy',
    label: 'Kaivalya Dairy Farms',
    shortLabel: 'Dairy Farms',
    eyebrow: 'Farm-to-Market Dairy Operations',
    tagline: 'Traceable Gir herd care, 2,000 L Bulk Milk Chiller discipline, and zero-waste biogas sustainability.',
    logo: dairyLogo,
  },
  {
    id: 'agri',
    label: 'Kaivalya Agri Products',
    shortLabel: 'Agri Products',
    eyebrow: 'Sustainable Agriculture & Inputs',
    tagline: 'Closing the loop between soil nutrition, fodder cultivation, organic fertiliser, and regional produce.',
    logo: agriLogo,
  },
  {
    id: 'resorts',
    label: 'Kaivalya Resorts & Properties',
    shortLabel: 'Resorts & Properties',
    eyebrow: 'Dandiri, Hindol, Dhenkanal, Odisha',
    tagline: 'A 50-room sanctuary uniting refined hospitality with enterprise-grade operational governance.',
    logo: resortLogo,
  },
  {
    id: 'it',
    label: 'Kaivalya IT Solutions',
    shortLabel: 'IT Solutions',
    eyebrow: 'Cloud ERP & Digital Engineering',
    tagline: 'Purpose-built Cloud PMS, dairy operations platforms, compliance workflows, and secure integrations.',
    logo: itStackLogo,
  },
]

export const GROUP_PORTFOLIO = [
  {
    id: 'dairy',
    code: '01',
    name: 'Kaivalya Dairy Farms',
    category: 'Dairy & Biogas Ecosystem',
    summary:
      'Indigenous herd management with unique ear-tag traceability, a 2,000 L bulk milk chiller with strict FAT/SNF/CLR quality gates, batch-controlled retail packaging, and biogas organic fertiliser production.',
    highlights: ['2,000 L BMC Capacity', 'Gir Herd Traceability', 'Biogas Dry Fertiliser'],
    logo: dairyLogo,
    logoBg: 'navy',
  },
  {
    id: 'agri',
    code: '02',
    name: 'Kaivalya Agri Products',
    category: 'Regenerative Agribusiness',
    summary:
      'Sustainable crop inputs and farm-to-market agricultural solutions directly strengthened by organic dry fertiliser from our biogas digestate cycle and structured fodder cultivation.',
    highlights: ['Organic Soil Nutrition', 'Fodder & Crop Synergy', 'Regional Supply Chain'],
    logo: agriLogo,
    logoBg: 'agri-pistachio',
  },
  {
    id: 'resorts',
    code: '03',
    name: 'Kaivalya Resorts & Properties',
    category: 'Hospitality & Leisure',
    summary:
      'Flagship 50-room destination at Dandiri, Hindol, Dhenkanal, Odisha featuring Deluxe Rooms, Premium Cottages, Pool Villas, The Grove Restaurant, Banquets, Poolside Café, and Kaivalya Spa.',
    highlights: ['50 Rooms & Villas', '5 Dining & Wellness Outlets', 'Cloud PMS Governed'],
    logo: resortLogo,
    logoBg: 'forest',
  },
  {
    id: 'it',
    code: '04',
    name: 'Kaivalya IT Solutions',
    category: 'Enterprise Software & ERP',
    summary:
      'Digital engineering behind Kaivalya’s 20-module Cloud Resort PMS/ERP and Dairy Operations Platform—delivering maker-checker approvals, India statutory compliance, and encrypted integrations.',
    highlights: ['20-Module Cloud ERP', 'Maker-Checker Controls', 'AES-256-GCM Security'],
    logo: itStackLogo,
    logoBg: 'tech-stack',
    fullBleed: true,
  },
]

export const ECOSYSTEM_NODES = [
  {
    id: 'agri',
    step: '01',
    title: 'Agri Products',
    role: 'Soil & Fodder Foundation',
    detail: 'Green fodder, dry fodder, maize, and sustainable crops nourished by organic fertiliser.',
  },
  {
    id: 'dairy',
    step: '02',
    title: 'Dairy Farms',
    role: 'Pure Milk & Biogas Output',
    detail: 'Traceable milk chilled in a 2,000 L BMC, processed in batches, plus digestate turned into dry organic fertiliser.',
  },
  {
    id: 'resorts',
    step: '03',
    title: 'Resorts & Properties',
    role: 'Hospitality & Dining',
    detail: 'Guest experiences at The Grove Restaurant, Poolside Café, and Banquets grounded in regional freshness.',
  },
  {
    id: 'it',
    step: '04',
    title: 'IT Solutions',
    role: 'Unified Digital Backbone',
    detail: 'End-to-end ERP, quality gating, compliance calendars, maker-checker approvals, and real-time reporting.',
  },
]

export const GROUP_PILLARS = [
  {
    title: 'Traceability at Every Step',
    description:
      'From individual cow ear-tags and milk batch lab records to room inspection gates and immutable financial ledgers, nothing relies on guesswork.',
  },
  {
    title: 'Maker-Checker Governance',
    description:
      'Clear authority bands, separated roles, and audit trails ensure requesters never approve their own transactions across operations and finance.',
  },
  {
    title: 'Compliance by Design',
    description:
      'Built for Indian statutory rigor—GST workflows, TDS, EPFO, ESIC, Odisha PT, FSSAI licence renewals, and fire/hotel regulatory reminders.',
  },
  {
    title: 'Circular Sustainability',
    description:
      'Dairy biogas digestate returns as bagged dry organic fertiliser to enrich farmland and fodder production across the Kaivalya ecosystem.',
  },
]

/* ==================== DAIRY DATA ==================== */

export const DAIRY_KEY_FACTS = [
  { value: '2,000 L', label: 'BMC Capacity', note: 'Temperature-controlled bulk milk chilling' },
  { value: 'Ear-Tag', label: 'Herd Traceability', note: 'Individual lifecycle, breeding & milking logs' },
  { value: '5-Point', label: 'Quality Gate', note: 'FAT, SNF, CLR, pH & temperature checks' },
  { value: 'Zero-Waste', label: 'Biogas Loop', note: 'Wet digestate converted to dry fertiliser' },
]

export const DAIRY_LIFECYCLE = [
  {
    id: 'farm',
    step: '01',
    title: 'Ethical Farm & Herd Care',
    subtitle: 'Identity, nutrition & veterinary discipline',
    description:
      'Every cow and calf carries a unique ear tag (e.g., KD-001 Gir herd records) with date of birth, breed, lifecycle stage, and breeding history. Daily morning and evening milking yields are recorded per animal with strict decisions: Eligible, Withheld, or Calf Feeding.',
    controls: [
      'Recorded medicine withdrawal periods automatically block milk from eligible collection.',
      'Health, vaccination, and vet visit tracking linked directly to medicine inventory.',
      'Structured breeding, insemination, sire ID, pregnancy, and calving lifecycle updates.',
      'Configurable feed & ration planning across green fodder, dry fodder, maize, salt, and mineral mixture.',
    ],
    modules: ['Herd & Calves', 'Milking Log', 'Health & Vaccination', 'Breeding & Calving', 'Feed & Ration Planning'],
  },
  {
    id: 'bmc',
    step: '02',
    title: '2,000 L BMC & Quality Gate',
    subtitle: 'Accepted intake only — zero compromise on purity',
    description:
      'Eligible farm milk and verified external supplier milk enter a 2,000-litre Bulk Milk Chiller (BMC) only after passing documented intake testing. Tank balance rises exclusively on accepted batches and reconciles against processing and recorded wastage.',
    controls: [
      'Quality parameters logged per batch: FAT %, SNF %, CLR, pH, and chilling temperature.',
      'Accepted vs. rejected intake decisions ensure full supplier transparency and purchase cost capture.',
      'Any latest Pending or Failed quality test automatically holds a batch from packaging and sales.',
      'Date-ordered FIFO allocation draws accepted milk cleanly into downstream production runs.',
    ],
    modules: ['BMC & Milk Intake', 'Quality Records', 'Supplier Costing', 'Wastage & Losses'],
  },
  {
    id: 'processing',
    step: '03',
    title: 'Production, Packaging & Dispatch',
    subtitle: 'Batch-tracked retail packs with full reconciliation',
    description:
      'Released bulk batches are converted into saleable retail formats—including 0.5 L packs and dairy lines—with packaging material consumption tracked to the film roll. Orders, dispatches, and partial customer receipts stay reconciled end to end.',
    controls: [
      'Auto-numbered production batches capture milk input, finished output, LPG, expiry, and process notes.',
      'Packaging runs deduct both bulk output and packaging material stock simultaneously.',
      'Order booking separates committed demand from live stock; dispatch reduces finished packs cleanly.',
      'Customer payment ledgers support UPI and bank receipts while preventing overpayment above outstanding balance.',
    ],
    modules: ['Production Batches', 'Packaging Runs', 'Orders & Dispatch', 'Sales & Customer Payments'],
  },
  {
    id: 'biogas',
    step: '04',
    title: 'Biogas & Circular Fertiliser',
    subtitle: 'Turning farm byproducts into agricultural value',
    description:
      'Kaivalya Dairy closes the environmental loop by converting wet digestate into quality-released dry organic fertiliser and bagged stock—creating a direct, sustainable input bridge to Kaivalya Agri Products.',
    controls: [
      'Tracks wet digestate input, dry organic output, moisture checks, and batch quality release.',
      'Hard validation ensures dry output can never exceed wet digestate input.',
      'Bagged fertiliser inventory is linked to shared orders, sales, wastage, and power cost ledgers.',
      'Dedicated department electricity metering covers Farm, Production, and Biogas independently.',
    ],
    modules: ['Biogas Fertiliser', 'Common Inventory', 'Electricity Readings', 'FSSAI & Licences'],
  },
]

export const DAIRY_COSTING_CHAIN = [
  {
    step: '01',
    stage: 'Farm Milk / Litre',
    formula: 'Feed + Medicine + Farm Wages + Power + Other Farm Costs ÷ Eligible Litres',
  },
  {
    step: '02',
    stage: 'Milk Intake',
    formula: 'Farm milk carries its calculated cost; external intake carries its exact purchase price',
  },
  {
    step: '03',
    stage: 'Production Batch',
    formula: 'Allocated Milk + Plant Power + LPG + Production Wages + Materials + Expenses',
  },
  {
    step: '04',
    stage: 'Packaging Run',
    formula: 'Packed portion of production batch cost + packaging material consumed',
  },
  {
    step: '05',
    stage: 'Cost Per Pack',
    formula: 'Total assigned packaging run cost ÷ number of saleable packs produced',
  },
]

export const DAIRY_OUTPUTS = [
  {
    tag: 'Flagship Dairy',
    title: 'Traceable Fresh Milk',
    description:
      'Hygienically chilled and batch-tested milk sourced from our indigenous herd and vetted intakes, packed in 0.5 L and retail formats with complete origin traceability.',
    specs: ['FAT / SNF / CLR Tested', 'Cold-Chain BMC', 'Expiry & Batch Tagged'],
  },
  {
    tag: 'Processed Line',
    title: 'Packaged Dairy Products',
    description:
      'Batch-managed dairy production converting accepted BMC milk into consistent, quality-released consumer and institutional packs—ready for retail and hospitality supply.',
    specs: ['Quality Hold Gate', 'Material Tracking', 'Transparent Unit Costing'],
  },
  {
    tag: 'Circular Economy',
    title: 'Biogas Dry Organic Fertiliser',
    description:
      'Moisture-checked, bagged organic fertiliser processed from wet farm digestate—powering regenerative soil health across Kaivalya Agri Products and partner farms.',
    specs: ['Digestate-to-Dry Process', 'Bagged Retail Format', 'Direct Agri Synergy'],
  },
]

export const DAIRY_GOVERNANCE_ITEMS = [
  {
    title: 'Common Cross-Department Inventory',
    desc: 'Unified catalog across Farm, Production, and Biogas tracking supplier lots, expiry, reorder levels, average price, and days of stock cover.',
  },
  {
    title: 'Utility & Energy Discipline',
    desc: 'Department-wise daily kWh meter readings and tariff tracking across Farm, Production, and Biogas—replacing estimates with actual consumption.',
  },
  {
    title: 'FSSAI & Licence Reminders',
    desc: 'Centralized tracking of issuing authority, licence number, expiry dates, and advance renewal alerts to protect uninterrupted compliance.',
  },
  {
    title: 'Audit-Ready Exports',
    desc: 'Period-filtered CSV exports for sales, purchases, milk reconciliation, costs, packaging, staff, and licences—plus full JSON data backups.',
  },
]

/* ==================== AGRI DATA ==================== */

export const AGRI_PILLARS = [
  {
    code: '01',
    title: 'Organic Soil Nutrition & Biogas Fertiliser',
    description:
      'Supplying nutrient-rich, dry organic fertiliser derived directly from the Kaivalya Dairy biogas digestate stream—restoring soil microbial life and reducing reliance on harsh synthetic inputs.',
    points: ['Closed-loop organic matter', 'Moisture-verified batches', 'Bagged for field readiness'],
  },
  {
    code: '02',
    title: 'Sustainable Fodder & Crop Cultivation',
    description:
      'Structured cultivation supporting green fodder, dry fodder, maize, and regionally suited crops—creating reliable, clean feed security for livestock alongside resilient harvests.',
    points: ['Green & dry fodder programs', 'Maize & nutrition crops', 'Seasonal rotation awareness'],
  },
  {
    code: '03',
    title: 'Farm-to-Table Produce & Value Chain',
    description:
      'Connecting responsible cultivation with local markets, institutional kitchens, and Kaivalya Resorts’ culinary needs—prioritizing freshness, careful handling, and transparent sourcing.',
    points: ['Hospitality supply alignment', 'Short post-harvest cycles', 'Clean sorting & dispatch'],
  },
  {
    code: '04',
    title: 'Farmer & Regional Partnerships',
    description:
      'Building enduring collaborations with Odisha’s farming communities through shared organic inputs, practical agronomy focus, and dependable procurement discipline.',
    points: ['Rooted in Odisha', 'Long-term procurement ethos', 'Quality-linked growth'],
  },
]

export const AGRI_LOOP_STEPS = [
  { label: 'Dairy Herd & Farm', detail: 'Ethical livestock care generates organic farm byproducts.' },
  { label: 'Biogas Processing', detail: 'Wet digestate is processed into clean, moisture-checked dry fertiliser.' },
  { label: 'Kaivalya Agri Soil Care', detail: 'Organic fertiliser enriches farmland without harsh chemical buildup.' },
  { label: 'Crops, Fodder & Produce', detail: 'Healthy soil yields nutritious green fodder, maize, and fresh produce.' },
  { label: 'Back to Dairy & Kitchens', detail: 'Fodder nourishes the herd while fresh produce supports regional & resort tables.' },
]

/* ==================== RESORTS DATA ==================== */

export const RESORT_KEY_FACTS = [
  { value: '50', label: 'Rooms & Villas', note: 'Deluxe Rooms, Cottages & Pool Villas' },
  { value: '5', label: 'Outlets & Wellness', note: 'Dining, café, banquets & Kaivalya Spa' },
  { value: '20', label: 'Cloud PMS Modules', note: 'Integrated guest-to-ledger architecture' },
  { value: 'Odisha', label: 'Dandiri, Hindol', note: 'Dhenkanal district sanctuary, India' },
]

export const RESORT_STAYS = [
  {
    name: 'Deluxe Rooms',
    category: 'Contemporary Sanctuary',
    description:
      'Thoughtfully appointed accommodations blending serene natural textures, modern comfort, and attentive housekeeping verified through digital inspection gates before every check-in.',
    features: ['Separate clean & inspection gate', 'In-room dining & QR requests', 'Seamless front-desk check-in'],
  },
  {
    name: 'Premium Cottages',
    category: 'Private Retreat',
    description:
      'Elevated, peaceful cottage retreats surrounded by greenery in Dandiri—designed for families, couples, and extended rejuvenating stays away from city pace.',
    features: ['Spacious serene layout', 'Direct guest-service SLA tracking', 'Curated stay packages'],
  },
  {
    name: 'Pool Villas',
    category: 'Signature Experience',
    description:
      'Our most expansive residential villas crafted for privacy, celebration, and restful immersion—supported by proactive maintenance monitoring and dedicated hospitality care.',
    features: ['Private plunge-pool ambiance', 'Priority service coordination', 'Bespoke dining & spa access'],
  },
]

export const RESORT_OUTLETS = [
  {
    name: 'The Grove Restaurant',
    type: 'All-Day Dining',
    description: 'Signature culinary destination offering curated regional and multi-cuisine dining powered by live KOT/BOT kitchen synchronization.',
  },
  {
    name: 'Poolside Café',
    type: 'Casual Leisure',
    description: 'Relaxed open-air refreshments, artisanal beverages, and light bites right beside the water.',
  },
  {
    name: 'In-room Dining',
    type: 'Private Service',
    description: 'Seamless room-service ordering directly linked to guest folios with timed delivery accountability.',
  },
  {
    name: 'Banquets & Events',
    type: 'Celebrations & Corporate',
    description: 'Dedicated venues for destination weddings, family gatherings, and corporate retreats with coordinated event billing.',
  },
  {
    name: 'Kaivalya Spa',
    type: 'Holistic Wellness',
    description: 'Restorative therapies and tranquil rituals designed to rejuvenate mind and body in harmony with the resort’s serene setting.',
  },
]

export const RESORT_GUEST_JOURNEY = [
  { step: '01', title: 'Demand', desc: 'Website, OTA or direct enquiry' },
  { step: '02', title: 'Reservation', desc: 'Rate plan, room & advance' },
  { step: '03', title: 'Arrival', desc: 'ID verification & clean room check' },
  { step: '04', title: 'Stay', desc: 'POS, dining, spa & SLA requests' },
  { step: '05', title: 'Checkout', desc: 'Folio settlement & GST tax invoice' },
  { step: '06', title: 'Night Audit', desc: 'Reconcile revenue & lock business day' },
  { step: '07', title: 'Finance & GST', desc: 'Ledger posting, returns & reports' },
]

export const RESORT_APPROVAL_MATRIX = [
  { band: 'Up to ₹5,000', authority: 'Department Head', note: 'Routine operational spending with evidence' },
  { band: '₹5,001 – ₹25,000', authority: 'HOD + Finance', note: 'Budget check & dual verification' },
  { band: '₹25,001 – ₹1,00,000', authority: 'General Manager', note: 'Operational & amount-band authorization' },
  { band: 'Above ₹1,00,000', authority: 'Proprietor / Director', note: 'Final high-value executive sign-off' },
  { band: 'Unbudgeted / Emergency', authority: 'Finance + GM + Proprietor', note: 'Mandatory escalation & later regularization' },
]

export const RESORT_PMS_MODULES = [
  { num: '01', name: 'Executive Dashboard & Owner Control', layer: 'operational', desc: 'Live KPIs for Occupancy, ADR, RevPAR, department revenue, arrivals/departures, pending approvals, and SLA alerts.' },
  { num: '02', name: 'Reservations & Rate Management', layer: 'operational', desc: 'Direct, website, walk-in, corporate & group bookings with rate plans, packages, availability calendar, and double-allocation prevention.' },
  { num: '03', name: 'Front Desk, Check-in & Checkout', layer: 'operational', desc: 'Live 50-room rack, ID registration, deposits, split/routed billing, GST tax invoices, and controlled room release.' },
  { num: '04', name: 'Guest Services & Complaints', layer: 'operational', desc: 'QR/reception requests, F&B, laundry, buggy/transport, maintenance tickets, and guest confirmation with SLA timestamps.' },
  { num: '05', name: 'Housekeeping & Linen', layer: 'operational', desc: 'Kanban cleaning board, attendant assignment, supervisor inspection gate, minibar posting, linen tracking, and lost & found.' },
  { num: '06', name: 'Night Audit / Night Closure', layer: 'operational', desc: 'Pre-closure checks, folio reconciliation, POS/cashier closure, tax summary review, immutable business-date lock, and rollover.' },
  { num: '07', name: 'POS, Restaurant, Bar & Banquet', layer: 'operational', desc: 'Outlet & table management, KOT/BOT display, split/merge bills, recipe consumption, room posting, and shift settlement.' },
  { num: '08', name: 'OTA, Channel Manager & Booking Engine', layer: 'operational', desc: 'Rate/inventory sync across Booking.com, MakeMyTrip/Goibibo, Agoda, Expedia, and direct website with idempotency protection.' },
  { num: '09', name: 'Procurement, RFQ, PO & Work Orders', layer: 'business', desc: 'Requisitions, budget/store check, comparative quotations, technical evaluation, purchase orders, and supplier tracking.' },
  { num: '10', name: 'Stores & Inventory', layer: 'business', desc: 'Item coding, min-max reorder levels, GRN inspection, batch/expiry tracking, department issues, and negative-stock blocking.' },
  { num: '11', name: 'Finance, Accounts & Cost Centres', layer: 'business', desc: 'Chart of accounts, cash/bank books, AR/AP, vouchers, bank reconciliation, fixed assets, P&L, balance sheet, and cash flow.' },
  { num: '12', name: 'India Taxation, GST & Compliance', layer: 'business', desc: 'HSN/SAC rates, GSTR-1/2B/3B working, ITC matching, TDS/Form 26Q, EPFO, ESIC, Odisha PT/Form V, FSSAI, and Fire NOC tracking.' },
  { num: '13', name: 'HR & Employee Lifecycle', layer: 'business', desc: 'Employee master, recruitment, document verification, probation, training, uniform/asset issue, and full & final settlement.' },
  { num: '14', name: 'Attendance, Shifts & Leave', layer: 'business', desc: 'Biometric punch imports, shift rosters, late/early rules, regularization history, overtime, comp-off, and leave workflows.' },
  { num: '15', name: 'Payroll & Salary Payment', layer: 'business', desc: 'Locked attendance inputs, statutory deductions (PF/ESI/PT/TDS), variance review, payslips, and maker-checker bank advice.' },
  { num: '16', name: 'Maintenance, Assets & Utilities', layer: 'business', desc: 'QR asset register, breakdown tickets, preventive maintenance, technician job cards, spares, AMC/warranty, and meter readings.' },
  { num: '17', name: 'Central Approval Engine', layer: 'control', desc: 'Configurable amount-band routing, strict no-self-approval maker-checker rule, time-bound delegation, and immutable audit trail.' },
  { num: '18', name: 'Documents & Records Security', layer: 'control', desc: 'Role-restricted storage for guest IDs, invoices, KYC, and licences with random keys, SHA-256 integrity checks, and legal hold.' },
  { num: '19', name: 'External Integrations & Credential Vault', layer: 'control', desc: 'AES-256-GCM encrypted vault for OTA, biometric, payment gateway, corporate banking, and Tally APIs with sandbox certification.' },
  { num: '20', name: 'Reports, Audit & Administration', layer: 'control', desc: 'Operational/financial/GST exports, scheduled reports, RBAC roles, effective-dated masters, and read-only audit logs.' },
]

export const RESORT_COMPLIANCE_BADGES = [
  'GSTR-1 / 2B / 3B',
  'TDS / Form 26Q',
  'EPFO & ESIC',
  'Odisha PT / Form V',
  'FSSAI Licences',
  'Fire NOC & Hotel Reg.',
]

/* ==================== IT SOLUTIONS DATA ==================== */

export const IT_CASE_STUDIES = [
  {
    badge: 'Hospitality ERP Case Study',
    title: 'Kaivalya Resort Cloud PMS / ERP',
    subtitle: '20-module production foundation • India compliance edition',
    summary:
      'A unified cloud platform built for a 50-room resort operation—combining guest-facing front office, housekeeping gates, POS, OTA channel sync, procurement, inventory, HR/payroll, GST compliance, and maker-checker governance under a single business date.',
    specs: [
      '4-Layer Architecture: Operational, Business, Control & Security',
      'Automated Night Audit locking with Proprietor-only reopen trail',
      'SHA-256 document integrity & AES-256-GCM credential vault',
      'OTA, payment gateway, biometric, banking & Tally-ready APIs',
    ],
    targetTab: 'resorts',
    ctaLabel: 'Explore in Resorts Tab',
  },
  {
    badge: 'Agri & Dairy Tech Case Study',
    title: 'Kaivalya Dairy Operations Platform',
    subtitle: 'Farm-to-market traceability, QA gating & unit costing',
    summary:
      'A purpose-built operations workspace covering individual animal records, medicine withdrawal locks, 2,000 L BMC intake testing, batch-wise production and packaging, biogas dry fertiliser tracking, utility metering, and statutory licence alerts.',
    specs: [
      'Individual cow/calf ear-tag lifecycle & breeding timelines',
      'Strict Pending/Failed QA test hold before packaging & sales',
      '5-step automated unit costing from Farm Milk/L to retail pack',
      'Period-filtered CSV exports and full JSON backup architecture',
    ],
    targetTab: 'dairy',
    ctaLabel: 'Explore in Dairy Tab',
  },
]

export const IT_ARCHITECTURE_LAYERS = [
  {
    layer: 'Layer 01',
    name: 'Users & Channels',
    items: 'Owner / GM · Front Office · Housekeeping · F&B / POS · HR & Finance · Guest / Website · OTA & Vendors',
    tone: 'tint',
  },
  {
    layer: 'Layer 02',
    name: 'Operational Layer',
    items: 'Reservations · Front Desk · Housekeeping · POS & Room Service · Night Audit · Maintenance · Farm & BMC Operations',
    tone: 'white',
  },
  {
    layer: 'Layer 03',
    name: 'Business Layer',
    items: 'Procurement · Stores & Inventory · Finance & Cost Centres · HR & Attendance · Payroll · Unit Costing · Taxation',
    tone: 'white',
  },
  {
    layer: 'Layer 04',
    name: 'Control Layer',
    items: 'Maker-Checker Approvals · Document Records · Scheduled Reports · Immutable Audit · RBAC Administration · Integrations',
    tone: 'white',
  },
  {
    layer: 'Layer 05',
    name: 'Data & Security Layer',
    items: 'Authenticated APIs · Structured Database · AES-256-GCM Credential Vault · SHA-256 Integrity · Verified Backups',
    tone: 'gold',
  },
]

export const IT_SERVICES = [
  {
    title: 'Custom ERP & Vertical Platforms',
    desc: 'End-to-end operational software tailored for hospitality, dairy, agribusiness, manufacturing, and multi-entity corporate groups.',
  },
  {
    title: 'Approval & Governance Engines',
    desc: 'Configurable amount-band workflows, strict maker-checker separation, delegation rules, and tamper-evident audit logs.',
  },
  {
    title: 'India Compliance Automation',
    desc: 'GST (HSN/SAC, GSTR-1/2B/3B), TDS/26Q, EPFO/ESIC, Odisha PT, FSSAI licence tracking, and statutory reporting workspaces.',
  },
  {
    title: 'API & Device Integrations',
    desc: 'Certified sandbox-to-production pipelines for OTA channel managers, payment gateways, biometric machines, corporate banks, and Tally.',
  },
  {
    title: 'Security & Document Vaults',
    desc: 'Encrypted credential rotation (AES-256-GCM), SHA-256 file integrity checks, role-based access control, and retention archives.',
  },
  {
    title: 'Analytics & Executive Dashboards',
    desc: 'Real-time KPI cockpits, reconciliation ledgers, scheduled management summaries, and structured CSV/JSON data exports.',
  },
]

export const IT_GOLIVE_GATES = [
  { num: '01', title: 'Masters Approved', desc: 'Rooms, rates, taxes, outlets, items, accounts, employees & authority matrix finalized.' },
  { num: '02', title: 'Security Ready', desc: 'Unique accounts, strong secrets, MFA, HTTPS, least-privilege RBAC & restore test.' },
  { num: '03', title: 'Process Acceptance', desc: 'Signed UAT across front office, POS, Night Audit, stores, payroll, and finance.' },
  { num: '04', title: 'Compliance Validation', desc: 'GSTIN, TAN, EPFO, ESIC, PT details & return workings reviewed with Finance/CA.' },
  { num: '05', title: 'Sandbox Certification', desc: 'OTA, payment, biometric, banking, and accounting integrations reconciled end-to-end.' },
  { num: '06', title: 'Cutover Control', desc: 'Opening balances, future bookings, stock, staff records & locked go-live date.' },
  { num: '07', title: 'Support & Recovery', desc: 'Monitoring, incident escalation, retry queues & business-continuity procedures.' },
  { num: '08', title: 'Executive Authorization', desc: 'GM, Finance & Proprietor sign-off; live credentials entered directly over HTTPS.' },
]

export const INQUIRY_TYPES = {
  group: ['Corporate Partnership', 'Media & Investor Relations', 'Vendor & Supply Chain', 'General Group Inquiry'],
  dairy: ['Retail & Institutional Milk Supply', 'Distributor Partnership', 'Biogas Organic Fertiliser Order', 'Farm Visit / General'],
  agri: ['Organic Fertiliser Bulk Inquiry', 'Fodder & Crop Offtake', 'Farmer Partnership', 'General Agri Inquiry'],
  resorts: ['Room / Villa Reservation', 'Wedding & Banquet Event', 'Corporate Retreat', 'Kaivalya Spa & Dining'],
  it: ['Custom ERP / PMS Consultation', 'Dairy & Agri Tech Platform', 'Compliance & Workflow Automation', 'API / Security Integration'],
}
