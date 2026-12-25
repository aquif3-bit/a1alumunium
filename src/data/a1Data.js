export const BUSINESS = {
  legalName: 'A-One Aluminium & Fabrication',
  brandName: 'A-1 Almino™',
  tagline: 'Profiles · Windows · Hardware · ACP Cladding · Machines & Tools',
  heroHeadline: 'A-ONE ALUMINIUM',
  heroSubheadline:
    'ISO 9001:2015 certified supplier of uPVC & Aluminium architectural profiles, engineered window systems, hardware, exterior/interior ACP panels, and fabrication machinery.',
  aboutSummary:
    'M/S A-One Aluminium & Fabrication (A-1 Almino™) is an ISO 9001:2015 certified manufacturer, importer, exporter, and supplier headquartered in Bariatu, Ranchi (Jharkhand). Guided by verified quality management systems, registered trademark protection under Class 06, and licensed IEC import-export operations, we deliver consistent structural grades across multi-chamber uPVC profiles, 6063 architectural aluminium sections, exterior and interior ACP sheets, certified hardware, and CNC fabrication equipment for homeowners, architects, builders, and fabrication workshops.',
  aboutPillars: [
    {
      title: 'ISO 9001:2015 Quality Standard',
      desc: 'Certified under UQ - 2025121708 with strict dimensional inspection across uPVC wall thicknesses, GI steel cores, and 6063 aluminium alloys.',
    },
    {
      title: 'Reliable Stock & Wholesale Fulfillment',
      desc: 'Ready inventory of 5.9 m extrusion bars, weatherproof ACP sheets, sealed hardware kits, and CNC welders from our Bariatu distribution desk.',
    },
    {
      title: 'Client & Fabricator Partnership',
      desc: 'Transparent specification sheets, full PDF catalog access, direct WhatsApp estimation, and technical machinery guidance for every project scale.',
    },
  ],
  navTabs: [
    { id: 'home', label: 'Home', page: 'home' },
    { id: 'products', label: 'Products', page: 'products' },
    { id: 'contact', label: 'Contact Us', page: 'contact' },
  ],
  layout: {
    productsCols: 3,
    heroTabCols: 'bento-5',
    certCols: 3,
    founderCols: 2,
    showProductCode: true,
    showProductSpec: true,
    showProductPrice: true,
  },
  aboutPoints: [
    'ISO 9001:2015 Quality Management (Cert: UQ - 2025121708)',
    'Registered Trademark A-1 Almino™ (TM: 5712189 · Class 06)',
    'Verified Global Importer-Exporter Code (IEC: BFPPK0544G)',
    'Complete Technical Catalogue for Retail & Fabricator Orders',
  ],
  certifications: [
    {
      id: 'cert-iso',
      title: 'ISO 9001:2015 Quality Management',
      code: 'Cert No: UQ - 2025121708',
      desc: 'UKcert certified manufacturer, importer, exporter & supplier of uPVC windows, aluminium sections & ACP.',
      img: '/assets/certificates/iso-9001-2015-cert.jpg',
    },
    {
      id: 'cert-tm',
      title: 'Registered Trademark (A-1 Almino™)',
      code: 'TM No: 5712189 (Class 06)',
      desc: 'Government of India Trade Marks Registry protection under Class 06 aluminium sections & hardware.',
      img: '/assets/certificates/trademark-cert.jpg',
    },
    {
      id: 'cert-iec',
      title: 'Importer-Exporter Code (IEC)',
      code: 'IEC Code: BFPPK0544G',
      desc: 'Ministry of Commerce & Industry registered global import-export authorization.',
      img: '/assets/certificates/iec-export-cert.jpg',
    },
  ],
  founder: {
    name: 'Mohammad Moinul Khairi',
    role: 'Founder & Proprietor · M/S A-One Aluminium & Fabrication',
    bio: 'Under the proprietorship of Mohammad Moinul Khairi, M/S A-One Aluminium & Fabrication upholds ISO 9001:2015 certified sourcing, registered Class 06 trademark standards (A-1 Almino™), and IEC-authorized distribution across architectural uPVC profiles, aluminium systems, ACP cladding, hardware, and fabrication machinery.',
    highlights: [
      {
        title: 'Verified Quality Governance',
        desc: 'Operations aligned with ISO 9001:2015 standards (UQ - 2025121708) for reliable specification accuracy and material consistency.',
      },
      {
        title: 'Direct Distribution & Support',
        desc: 'Serving retail clients, architects, and fabrication partners from A.E Complex, Bariatu Main Road, Ranchi with responsive billing and service.',
      },
    ],
  },
  addressLine1: 'A.E Complex, Near Alam Nursing Home',
  addressLine2: 'Holding No- 2150/M1, Plot No- 478, Main Road',
  cityPin: 'Bariatu, Ranchi - 834009, Jharkhand (India)',
  shortLocation: 'Bariatu Main Road, Ranchi',
  officePhone: '6203060665',
  officePhoneFormatted: '+91 62030 60665',
  mobilePhone: '9334510436',
  mobilePhoneFormatted: '+91 93345 10436',
  whatsappNumber: '919334510436',
  whatsappPrefix: 'Hi, I want to inquire about',
  phones: [
    { label: 'Direct / WhatsApp', raw: '9334510436', display: '+91 93345 10436', primary: true },
    { label: 'Showroom Office', raw: '6203060665', display: '+91 62030 60665', primary: false },
  ],
  email: 'aone.aluminium12@gmail.com',
  website: 'www.aone.aluminium.com',
  catalogPdfUrl: '/catalog/A1-Almino-Catalog.pdf',
  isoCertNo: 'UQ - 2025121708',
  isoStandard: 'ISO 9001:2015',
  trademarkNo: '5712189 (Class 06)',
  iecCode: 'BFPPK0544G',
  hours: 'Mon – Sat · 9:30 AM – 8:00 PM',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=A-One+Aluminium+%26+Fabrication+A.E+Complex+Near+Alam+Nursing+Home+Bariatu+Road+Ranchi+834009+Jharkhand',
}

export function getWhatsAppUrl(
  topic = 'Profiles, Windows, Hardware, ACP panels & fabrication machines',
  business = BUSINESS
) {
  const num = String(
    business?.whatsappNumber || `91${business?.mobilePhone || '9334510436'}`
  ).replace(/[^\d]/g, '')
  const prefix = business?.whatsappPrefix || 'Hi, I want to inquire about'
  const msg = `${prefix} ${topic} at ${business?.legalName || BUSINESS.legalName} (${business?.shortLocation || 'Bariatu, Ranchi'}).`
  return `https://wa.me/${num}?text=${encodeURIComponent(msg)}`
}

export const SPLIT_TYPE_LABELS = {
  upvc: 'UPVC',
  aluminium: 'Aluminium',
  exterior: 'Exterior',
  interior: 'Interior',
  machines: 'Direct',
}

// Structured 5 Product Categories matching client specification & A1-Almino-Catalog.pdf:
// 1. Profile - UPVC & AL -> UPVC profile & Aluminium profile
// 2. Windows - UPVC & AL -> UPVC & Alumi. Windows
// 3. Hardware - UPVC & AL -> UPVC & Aluminium Hardware & Machine
// 4. ACP - Exterior & Interior -> Exterior & Inter. ACP
// 5. Machine & Tools -> Machines
export const PRODUCT_CATEGORIES = [
  {
    id: 'profile',
    label: 'UPVC profile & Aluminium profile',
    shortLabel: 'Profile',
    badge: 'UPVC & AL',
    coverImg: '/assets/aluminium/alu-6063-sections.jpg',
    coverFit: 'cover',
    hasSplit: true,
    splitOptions: ['upvc', 'aluminium'],
    splitSubtitle: 'UPVC & AL',
    subtitle:
      'Lead-free multi-chamber uPVC extrusion bars, galvanized steel cores, and 6063 architectural aluminium sections for windows, doors, and partitions.',
    subCategories: [
      {
        id: 'profile-upvc',
        type: 'upvc',
        label: 'UPVC Profiles & GI Steel Cores',
        items: [
          {
            code: '60XK · 60PKD · 60DK',
            name: '60 Casement Small, D & Large UPVC Frames',
            spec: '2.2–2.3 mm Wall · 0.88–1.167 kg/m · 5.9 m Standard Bar · 6 Pcs/Bag',
            price: '5.9 m Bar',
            img: '/assets/profiles/sheet-60-casement.jpg',
          },
          {
            code: 'TL80KH3 · 80TLSH',
            name: '55 & 80 Sliding Frames, Sashes & Interlocks',
            spec: '2.0–2.2 mm Wall · 0.784–1.317 kg/m · Concealed Drainage Channels',
            price: '5.9 m Bar',
            img: '/assets/profiles/sheet-55-80-90-sliding.jpg',
          },
          {
            code: '99TLK · TL112K · 112KB',
            name: '60 & 90 Heavy 3-Track Sliding Mesh Profiles',
            spec: 'Up to 2.5 mm Wall · 1.62–1.92 kg/m · Wide Sash Span Support',
            price: 'Heavy Duty',
            img: '/assets/profiles/sheet-louver-sliding.jpg',
          },
          {
            code: '60ZTD · 60ZHZT · 60DYA',
            name: 'White & Woodgrain UPVC Foil Profiles',
            spec: 'UV-Stabilized Foil · Mullions, Lap Joints & Glazing Beads (1.6–2.5mm)',
            price: 'White / Oak',
            img: '/assets/profiles/upvc-white-woodgrain-sections.jpg',
          },
          {
            code: 'GI-0.8 TO 2.0 MM',
            name: 'Galvanized Iron (GI) Steel Reinforcement Channels',
            spec: '0.8 / 0.9 / 1.0 / 1.5 / 2.0 mm Wall Thickness · 5 Mtr Length',
            price: '5 Mtr Bundle',
            img: '/assets/profiles/gi-reinforcement-bundles.png',
          },
        ],
      },
      {
        id: 'profile-aluminium',
        type: 'aluminium',
        label: 'Aluminium Architectural Sections & Extrusions',
        items: [
          {
            code: '6063-SLIM',
            name: '6063 Architectural Aluminium Window & Track Sections',
            spec: 'Anodized Silver, Champagne Bronze & Charcoal Matte Extrusions',
            price: '6063 Alloy',
            img: '/assets/aluminium/alu-6063-sections.jpg',
          },
          {
            code: 'ALU-CHAN-BAR',
            name: 'Heavy-Gauge Aluminium Box & Partition Channels',
            spec: 'Precision Structural Sections for Framing, Stiffeners & Sub-Frames',
            price: 'Mill / Coated',
            img: '/assets/profiles/gi-reinforcement-channels.png',
          },
          {
            code: 'ALU-LOUVER-SEC',
            name: 'Aluminium Louver & Glazing Bead Profile Series',
            spec: 'Supports 5mm–24mm Toughened & Acoustic Double-Glazed Glass',
            price: 'Custom Cut',
            img: '/assets/hardware/louver-brackets-hardware.png',
          },
        ],
      },
    ],
  },
  {
    id: 'windows',
    label: 'UPVC & Alumi. Windows',
    shortLabel: 'Windows',
    badge: 'UPVC & AL',
    coverImg: '/assets/aluminium/alu-slimline-sliding.jpg',
    coverFit: 'cover',
    hasSplit: true,
    splitOptions: ['upvc', 'aluminium'],
    splitSubtitle: 'UPVC & AL',
    subtitle:
      'Engineered UPVC and architectural Aluminium sliding windows, DGU casement systems, French patio doors, and ventilation louvers.',
    subCategories: [
      {
        id: 'windows-upvc',
        type: 'upvc',
        label: 'UPVC Casement, Sliding & Patio Windows',
        items: [
          {
            code: '60WKCS2 · DGU',
            name: '5-Chamber UPVC Casement Windows (DGU Ready)',
            spec: 'Out-Swing & In-Swing · 24mm/28mm Double Glazing · Multi-Point Seal',
            price: 'ISO 9001',
            img: '/assets/profiles/upvc-cutaway-dgu.png',
          },
          {
            code: 'PATIO-UPVC-3T',
            name: 'UPVC Multi-Track Sliding Windows & French Patio Doors',
            spec: 'Smooth Dual Rollers + Pleated SS 304 Fly Mesh Track Option',
            price: 'Custom Fit',
            img: '/assets/photos/upvc-patio-door-hero.jpg',
          },
          {
            code: '30WZZST · LOUVER',
            name: 'UPVC Fixed Grille, Louver & Top-Hung Ventilators',
            spec: 'Watertight Sash Overlap with Built-in Storm Drainage Channels',
            price: 'Made to Size',
            img: '/assets/profiles/sheet-louver-sliding.jpg',
          },
        ],
      },
      {
        id: 'windows-aluminium',
        type: 'aluminium',
        label: 'Aluminium Slimline Windows & Commercial Doors',
        items: [
          {
            code: 'ALU-SLIDE-3T',
            name: 'Slimline Architectural Aluminium 3-Track Sliding Windows',
            spec: 'Minimal Sightline Frames · Heavy Duty Bearings · Anodized & Black Matt',
            price: 'Heavy Series',
            img: '/assets/aluminium/alu-slimline-sliding.jpg',
          },
          {
            code: 'ALU-CASEM-DOOR',
            name: 'Architectural Aluminium Casement & Office Partition Systems',
            spec: 'Slim Mullions, Satin Stainless Hardware & 100mm Mortise Lock Ready',
            price: '6063 Extrusion',
            img: '/assets/aluminium/alu-casement-partition.jpg',
          },
          {
            code: 'ALU-LOUVER-WIN',
            name: 'Aluminium Exhaust, Frosted Louver & Shopfront Windows',
            spec: 'Corrosion-Resistant Exterior Framing for Apartments & Facades',
            price: 'Bariatu Stock',
            img: '/assets/hardware/louver-brackets-hardware.png',
          },
        ],
      },
    ],
  },
  {
    id: 'hardware',
    label: 'UPVC & Aluminium Hardware & Machine',
    shortLabel: 'Hardware',
    badge: 'UPVC & AL',
    coverImg: '/assets/hardware/a1-almino-16mm-upvc-roller.jpg',
    coverFit: 'cover',
    hasSplit: true,
    splitOptions: ['upvc', 'aluminium'],
    splitSubtitle: 'UPVC & AL',
    subtitle:
      'Original A-1 Almino™, Velfit, Euroking, Shailesh & MU architectural hardware — rollers, espags, handles, mortise locks, mesh & silicone.',
    subCategories: [
      {
        id: 'hardware-upvc',
        type: 'upvc',
        label: 'UPVC Rollers, Latches, Mesh & Sealants',
        items: [
          {
            code: 'A1-RL-16MM',
            name: 'A-1 Almino™ 16mm & Euroking Heavy UPVC Rollers',
            spec: 'Noise-Free Nylon Dual Wheel · MS Zinc & SS 201 Adjustable Bodies',
            price: '100 Pcs/Box',
            img: '/assets/hardware/a1-almino-16mm-upvc-roller.jpg',
          },
          {
            code: 'RB-1205 · RB-137',
            name: 'Velfit Concealed Handle Latches (5-Year Warranty)',
            spec: 'Brown, Black, Ivory & Silver Finish · Anti-Rattle Lock Keeper',
            price: '5-Yr Warranty',
            img: '/assets/hardware/velfit-rb1205-latch.jpg',
          },
          {
            code: 'ESPAG-SET',
            name: 'Sliding & Casement Multi-Point Espags & Friction Stays',
            spec: 'SS 201 / 304 Friction Stays (8"–24") · Espags (400–1800mm)',
            price: 'SS 304 Grade',
            img: '/assets/hardware/friction-stay-hinge.jpg',
          },
          {
            code: 'EK-WP789',
            name: 'Euroking WP-789 Neutral Silicone & PU Foam',
            spec: 'Weatherproof Neutral Silicone + 750ml High-Expansion PU Foam',
            price: 'Starting ₹88 / pc',
            img: '/assets/hardware/ldrop-euroking-silicone-rates.jpg',
          },
          {
            code: 'MESH-SS304',
            name: 'SS 304 Wire Mesh Rolls & Virgin EPDM Gaskets',
            spec: 'Mesh 3–5 ft × 100 ft Rolls + Type K / O / E / L EPDM Rubbers',
            price: 'Mill Roll',
            img: '/assets/hardware/wire-mesh-studio.png',
          },
        ],
      },
      {
        id: 'hardware-aluminium',
        type: 'aluminium',
        label: 'Aluminium Handles, Bolts & 100mm Mortise Locks',
        items: [
          {
            code: 'A1-TB-HANDLE',
            name: 'A-1 Almino™ & MU Aluminium Handles + Tower Bolts',
            spec: 'Heavy-Gauge 6063 Extrusion · Satin Silver, Bronze & Matte Finish',
            price: 'ISO 9001',
            img: '/assets/hardware/a1-almino-bolt-and-handle-combo.jpg',
          },
          {
            code: 'MORTISE-100MM',
            name: '100mm Mortise Cross Key, Brass Link & Yale-Style Locks',
            spec: 'Full SS, Regular & Sliding Cross Key Locks for Aluminium Doors',
            price: 'All Variants',
            img: '/assets/hardware/mortise-100mm-locks.png',
          },
          {
            code: 'L-DROP-6',
            name: '6" Premium L-Drop Latch & Frame Fixing Anchors',
            spec: 'Stainless Plate with Strike Keeper, SDS Screws & VHB Tapes',
            price: 'Starting ₹32.50 / pc',
            img: '/assets/hardware/sds-csk-screws.png',
          },
          {
            code: 'SHAILESH-SL',
            name: 'Shailesh Aluminium Window Latches & Heavy Handles',
            spec: 'Complete Sliding Flush Locks, Door Handles & Corner Hardware',
            price: 'Wholesale',
            img: '/assets/hardware/shailesh-sliding-locks.png',
          },
        ],
      },
    ],
  },
  {
    id: 'acp',
    label: 'Exterior & Inter. ACP',
    shortLabel: 'ACP',
    badge: 'Exterior & Interior',
    coverImg: '/assets/acp/acp-designer-a-01.jpg',
    coverFit: 'cover',
    hasSplit: true,
    splitOptions: ['exterior', 'interior'],
    splitSubtitle: 'Exterior & Interior',
    subtitle:
      'Weatherproof Exterior facade ACP sheets starting at ₹55/sq.ft alongside high-gloss Marble, Botanical, and Designer Interior ACP series.',
    subCategories: [
      {
        id: 'acp-exterior',
        type: 'exterior',
        label: 'Exterior Facade ACP Panels (Starting ₹55 / sq.ft)',
        items: [
          {
            code: 'ACP-55-EXT',
            name: 'Exterior Solid & Glossy ACP Panels (20+ Shades)',
            spec: 'Orange, Signal Blue, Bright Silver, Glossy Black/White, Burgundy',
            price: 'Starting ₹55 / sq.ft.',
            img: '/assets/acp/exterior-acp-55-colorchart.jpg',
          },
          {
            code: 'ACP-WALNUT',
            name: 'Royal Teak, Baltic Pine & Walnut Woodgrain ACP',
            spec: 'ISO 9001:2015 6063 Alloy · Termite Proof & Weather Resistant',
            price: 'Starting ₹55 / sq.ft.',
            img: '/assets/acp/acp-walnut-woodgrain.jpg',
          },
          {
            code: 'ACP-BLUE',
            name: 'Metallic Blue & Brushed Aluminium Facade ACP',
            spec: 'UV-Stabilized PVDF/PE exterior coating · Commercial Signage & Elevation',
            price: 'In Stock',
            img: '/assets/acp/acp-metallic-blue.jpg',
          },
          {
            code: 'ACP-3D-STAR',
            name: '3D Copper Star & Geometric Exterior Highlight ACP',
            spec: 'Dimensional Facade & Showroom Elevation Highlight Panels',
            price: 'Designer Series',
            img: '/assets/acp/acp-3d-copper-star.jpg',
          },
        ],
      },
      {
        id: 'acp-interior',
        type: 'interior',
        label: 'Interior Marble, Botanical & Designer ACP',
        items: [
          {
            code: 'ACP-MARBLE',
            name: 'Black & Gold Marble High-Gloss Interior ACP',
            spec: 'Luxury Stone Vein Finish · Ideal for Showroom Walls & Reception Desks',
            price: 'Dealer Rate',
            img: '/assets/acp/acp-black-gold-marble.jpg',
          },
          {
            code: 'ACP-BOTANIC',
            name: 'Botanical & Tropical Printed Interior Cladding',
            spec: 'Washable Stain-Free Core for Commercial Interiors & Hospitality',
            price: 'Designer Line',
            img: '/assets/acp/acp-botanical-designer.jpg',
          },
          {
            code: 'ACP-SERIES-A',
            name: 'Interior Gold Prism, Wooden & Brushed Editions (Series A)',
            spec: 'Lightweight Partition & Lobby Cladding Sheets · Ready Stock',
            price: 'Catalog Series',
            img: '/assets/acp/acp-designer-a-01.jpg',
          },
          {
            code: 'ACP-SERIES-B',
            name: 'Architectural Fluted & Stone Interior Sheets (Series B)',
            spec: 'Easy Routing, Folding & Zero-Chip Cutting on Site',
            price: 'Catalog Series',
            img: '/assets/acp/acp-designer-b-01.jpg',
          },
        ],
      },
    ],
  },
  {
    id: 'machines',
    label: 'Machines',
    shortLabel: 'Machine & Tools',
    badge: 'CNC Welders · Tools',
    coverImg: '/assets/machines/single-head-welder.jpg',
    coverFit: 'contain',
    hasSplit: false,
    splitOptions: [],
    splitSubtitle: 'CNC & Workshop Tools',
    subtitle:
      'Factory-grade CNC Single-Head, Seamless, and Double-Head uPVC welding machines plus manual welders, water-slot routers & workshop tools.',
    subCategories: [
      {
        id: 'machines-cnc',
        type: 'machines',
        label: 'CNC & Manual Welding Machines + Tools',
        items: [
          {
            code: 'SHZ01-140',
            name: 'Automatic Single Head uPVC Welding Machine',
            spec: 'Digital Heat Controller & Pneumatic Clamping · 90°/Variable Fusion',
            price: 'Factory Machine',
            img: '/assets/machines/single-head-welder.jpg',
            video: '/assets/video/upvc-welding-machine.mp4',
          },
          {
            code: 'SEAMLESS-1H',
            name: 'Automatic Single Corner Seamless Welder',
            spec: 'Zero-Bead Flush Finish for Laminated & Coloured uPVC Windows',
            price: 'Seamless Pro',
            img: '/assets/machines/seamless-corner-welder.jpg',
          },
          {
            code: 'DOUBLE-2H',
            name: 'Automatic Double Head Welding Machine',
            spec: 'High-Output Twin Corner Production Line for Factory Floors',
            price: 'Production Line',
            img: '/assets/machines/double-head-welder.jpg',
          },
          {
            code: 'MANUAL-TOOLS',
            name: 'Manual Welder, Water Slot 45°/90° & Corner Cleaners',
            spec: 'Portable Hand Tools, Teflon Tape, Moon Knife, Nylon Hammer & Gun',
            price: 'Workshop Kit',
            img: '/assets/machines/manual-welding-machine.jpg',
          },
        ],
      },
    ],
  },
]

// Flat visual reel / moving gallery of authentic & studio architectural photos
export const MOVING_GALLERY_PHOTOS = [
  { id: 'mg-1', title: '5-Chamber UPVC Profile', category: 'Profiles · UPVC', price: 'GI Steel Core', img: '/assets/profiles/upvc-cutaway-dgu.png' },
  { id: 'mg-2', title: '6063 Aluminium Sections', category: 'Profiles · Aluminium', price: 'Black / Silver / Bronze', img: '/assets/aluminium/alu-6063-sections.jpg' },
  { id: 'mg-3', title: 'Exterior ACP Panels', category: 'ACP · Exterior', price: 'Starting ₹55 / sq.ft.', img: '/assets/acp/exterior-acp-55-colorchart.jpg' },
  { id: 'mg-4', title: 'Slimline Aluminium Sliding', category: 'Windows · Aluminium', price: '3-Track Slim', img: '/assets/aluminium/alu-slimline-sliding.jpg' },
  { id: 'mg-5', title: 'A-1 Almino™ 16mm Roller', category: 'Hardware · UPVC', price: 'Noise Free', img: '/assets/hardware/a1-almino-16mm-upvc-roller.jpg' },
  { id: 'mg-6', title: 'Black Gold Marble ACP', category: 'ACP · Interior', price: 'Interior Gloss', img: '/assets/acp/acp-black-gold-marble.jpg' },
  { id: 'mg-7', title: 'Velfit RB-1205 Latch', category: 'Hardware · UPVC', price: '5-Yr Warranty', img: '/assets/hardware/velfit-rb1205-latch.jpg' },
  { id: 'mg-8', title: 'Aluminium Office Doors', category: 'Windows · Aluminium', price: 'Partition Series', img: '/assets/aluminium/alu-casement-partition.jpg' },
  { id: 'mg-9', title: 'Single Head Welder SHZ01-140', category: 'Machines & Tools', price: 'CNC Fusion', img: '/assets/machines/single-head-welder.jpg' },
  { id: 'mg-10', title: '3D Copper Star ACP', category: 'ACP · Exterior', price: 'Designer ACP', img: '/assets/acp/acp-3d-copper-star.jpg' },
  { id: 'mg-11', title: 'Aluminium Bolts & Handles', category: 'Hardware · Aluminium', price: '6063 Alloy', img: '/assets/hardware/a1-almino-bolt-and-handle-combo.jpg' },
  { id: 'mg-12', title: 'SS 304 Wire Mesh Rolls', category: 'Hardware · UPVC', price: '3–5 ft × 100 ft', img: '/assets/hardware/wire-mesh-studio.png' },
  { id: 'mg-13', title: '100mm Mortise Cross Locks', category: 'Hardware · Aluminium', price: 'Full SS / Brass', img: '/assets/hardware/mortise-100mm-locks.png' },
  { id: 'mg-14', title: 'Double Head Welder', category: 'Machines & Tools', price: 'Factory Line', img: '/assets/machines/double-head-welder.jpg' },
  { id: 'mg-15', title: 'Virgin EPDM Gasket Coils', category: 'Hardware · UPVC', price: 'Type K / O / E / L', img: '/assets/hardware/virgin-epdm-gasket-coils.jpg' },
  { id: 'mg-16', title: 'UPVC Patio French Door', category: 'Windows · UPVC', price: 'Multi-Point', img: '/assets/photos/upvc-patio-door-hero.jpg' },
]

export const FAQS = [
  {
    q: 'Where is A-One Aluminium located in Ranchi?',
    a: 'Our showroom and supply complex is at A.E Complex, Near Alam Nursing Home, Holding No- 2150/M1, Plot No- 478, Main Road, Bariatu, Ranchi - 834009, Jharkhand. Office +91 62030 60665 | Direct +91 93345 10436.',
  },
  {
    q: 'Can I download the full product catalog?',
    a: 'Yes! Click "Download Catalog" in the top bar or on the Home, Products, or Contact page to download our 20-page A-1 Almino™ uPVC, Aluminium Hardware & Machinery PDF catalog.',
  },
  {
    q: 'What are the five main product categories?',
    a: 'We organize our range into 5 main categories: UPVC profile & Aluminium profile, UPVC & Alumi. Windows, UPVC & Aluminium Hardware & Machine, Exterior & Inter. ACP (starting ₹55/sq.ft), and Machines.',
  },
]
