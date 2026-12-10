export const BUSINESS = {
  legalName: 'A-One Aluminium & Fabrication',
  brandName: 'A-1 Almino™',
  tagline: 'Profiles · Windows · Hardware · ACP Cladding · Welding Machines',
  heroHeadline: 'A-ONE ALUMINIUM',
  heroSubheadline: 'Architectural uPVC Profiles, Windows, Precision Hardware, Exterior & Interior ACP Panels, and CNC Fabrication Machines.',
  aboutSummary:
    'M/S A-One Aluminium & Fabrication (A-1 Almino™) is an ISO 9001:2015 certified manufacturer, importer, exporter, and trusted supplier of uPVC & Aluminium profiles, casement & sliding window systems, architectural hardware, exterior & interior ACP panels, galvanized steel cores, and automated CNC fabrication machinery in Bariatu, Ranchi.',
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
    showProductPrice: true,
    showProductCode: true,
    showProductSpec: true,
  },
  aboutPoints: [
    '60 Casement & 55/80/90 Sliding uPVC Series',
    'Exterior & 3D Designer ACP Panels (from ₹55/sq.ft)',
    'Velfit, Shailesh & Euroking Genuine Hardware',
    'Single & Double Head CNC Welding Machines',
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
    bio: 'Backed by over 10–15 years of proven business experience across Jharkhand, Mohammad Moinul Khairi has built trusted enterprises spanning architectural fenestration, aluminium & uPVC distribution, ACP facade panels, hardware trading, and fabrication machinery supply.',
    highlights: [
      {
        title: '10–15+ Years Legacy',
        desc: 'Over a decade of deep industry roots supplying builders, architects, and fabricators across Ranchi & Jharkhand.',
      },
      {
        title: 'Multi-Venture Leadership',
        desc: 'Hands-on experience running diverse commercial enterprises across manufacturing, import-export, and wholesale hardware trade.',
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
  topic = 'Profile, Windows, Hardware, ACP panels & fabrication machines',
  business = BUSINESS
) {
  const num = String(
    business?.whatsappNumber || `91${business?.mobilePhone || '9334510436'}`
  ).replace(/[^\d]/g, '')
  const prefix = business?.whatsappPrefix || 'Hi, I want to inquire about'
  const msg = `${prefix} ${topic} at ${business?.legalName || BUSINESS.legalName} (${business?.shortLocation || 'Bariatu, Ranchi'}).`
  return `https://wa.me/${num}?text=${encodeURIComponent(msg)}`
}

// Structured 5 Main Product Categories:
// 1. Profile (uPVC / Aluminium)
// 2. Windows (uPVC / Aluminium)
// 3. Hardware (uPVC / Aluminium)
// 4. ACP (uPVC / Aluminium)
// 5. Machines & Tools (Direct — no uPVC/Aluminium split)
export const PRODUCT_CATEGORIES = [
  {
    id: 'profile',
    label: 'Profiles & Sections',
    shortLabel: 'Profile',
    badge: 'uPVC · Aluminium · GI Core',
    hasSplit: true,
    thumb: '/assets/profiles/upvc-cutaway-dgu.png',
    subtitle:
      'Lead-free multi-chamber uPVC extrusion profiles, GI steel reinforcement bars, and precision 6063 architectural aluminium sections.',
    subCategories: [
      {
        id: 'profile-upvc',
        type: 'upvc',
        label: 'uPVC Profiles & GI Steel Cores',
        items: [
          {
            code: '60XK · 60PKD · 60DK',
            name: '60 Casement Small, D & Large uPVC Frames',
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
            name: 'White & Woodgrain uPVC Foil Profiles',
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
        label: 'Aluminium Architectural Sections & Channels',
        items: [
          {
            code: '6063-SLIM',
            name: '6063 Architectural Aluminium Frame & Track Profiles',
            spec: 'Heavy-Gauge Mill, Anodized Silver & Powder-Coated Framing Extrusions',
            price: '6063 Alloy',
            img: '/assets/profiles/gi-reinforcement-channels.png',
          },
          {
            code: 'ALU-LOUVER-SEC',
            name: 'Aluminium Louver & Rectangular Partition Box Sections',
            spec: '38mm / 50mm / 75mm Structural Sections for Commercial Shopfronts',
            price: 'Mill / Coated',
            img: '/assets/profiles/sheet-louver-sliding.jpg',
          },
          {
            code: 'ALU-THM-BAR',
            name: 'Thermal-Break Aluminium Sash & Glazing Profile Bars',
            spec: 'Supports 5mm–24mm Toughened & DGU Acoustic Glass Assemblies',
            price: 'Custom Cut',
            img: '/assets/profiles/upvc-cutaway-dgu.png',
          },
        ],
      },
    ],
  },
  {
    id: 'windows',
    label: 'Windows & Doors',
    shortLabel: 'Windows',
    badge: 'uPVC & Aluminium Systems',
    hasSplit: true,
    thumb: '/assets/photos/upvc-patio-door-hero.jpg',
    subtitle:
      'Sound-insulated uPVC and slimline aluminium casement, 2/3-track sliding windows, French patio doors, and ventilation louvers.',
    subCategories: [
      {
        id: 'windows-upvc',
        type: 'upvc',
        label: 'uPVC Casement, Sliding & Patio Windows',
        items: [
          {
            code: '60WKCS2 · DGU',
            name: '5-Chamber uPVC Casement Windows (DGU Ready)',
            spec: 'Out-Swing & In-Swing · 24mm/28mm Double Glazing · Multi-Point Seal',
            price: 'ISO 9001',
            img: '/assets/profiles/upvc-cutaway-dgu.png',
          },
          {
            code: 'PATIO-UPVC-3T',
            name: 'uPVC Multi-Track Sliding Windows & French Patio Doors',
            spec: 'Smooth Dual Rollers + Pleated SS 304 Fly Mesh Track Option',
            price: 'Custom Fit',
            img: '/assets/photos/upvc-patio-door-hero.jpg',
          },
          {
            code: '30WZZST · LOUVER',
            name: 'uPVC Fixed Grille, Bathroom Louver & Top-Hung Ventilators',
            spec: 'Watertight Sash Overlap with Built-in Storm Drainage Channels',
            price: 'Made to Size',
            img: '/assets/profiles/sheet-louver-sliding.jpg',
          },
        ],
      },
      {
        id: 'windows-aluminium',
        type: 'aluminium',
        label: 'Aluminium Slimline Windows & Facade Doors',
        items: [
          {
            code: 'ALU-SLIDE-WIN',
            name: 'Slimline Architectural Aluminium 2 & 3 Track Sliding Windows',
            spec: 'Minimal Sightline Frames · Heavy Duty Bearings · Anodized & Black Matt',
            price: 'Heavy Series',
            img: '/assets/photos/upvc-patio-door-hero.jpg',
          },
          {
            code: 'ALU-CASEM-DOOR',
            name: 'Commercial Aluminium Casement & Partition Doors',
            spec: '100mm Mortise Cross Key Lock & Heavy Tower Bolt Compatible',
            price: '6063 Extrusion',
            img: '/assets/hardware/louver-brackets-hardware.png',
          },
          {
            code: 'ALU-VENTS',
            name: 'Aluminium Exhaust, Frosted Louver & Shopfront Windows',
            spec: 'Rust-Free Exterior Construction for Apartments & Commercial Complexes',
            price: 'Bariatu Stock',
            img: '/assets/photos/hardware-lineup-banner.jpg',
          },
        ],
      },
    ],
  },
  {
    id: 'hardware',
    label: 'Hardware & Fittings',
    shortLabel: 'Hardware',
    badge: 'Rollers · Locks · Handles · Silicone',
    hasSplit: true,
    thumb: '/assets/photos/hardware-lineup-banner.jpg',
    subtitle:
      'Original A-1 Almino™, Velfit, Euroking, Shailesh & MU hardware — rollers, multi-point espags, handles, mortise locks, mesh & silicone.',
    subCategories: [
      {
        id: 'hardware-upvc',
        type: 'upvc',
        label: 'uPVC Rollers, Latches, Mesh & Sealants',
        items: [
          {
            code: 'A1-RL-16MM',
            name: 'A-1 Almino™ 16mm & Euroking Heavy uPVC Rollers',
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
            price: '₹88 / pc',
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
        label: 'Aluminium Handles, Bolts & 100mm Locks',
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
            price: '₹32.50 / pc',
            img: '/assets/hardware/sds-csk-screws.png',
          },
          {
            code: 'SHAILESH-SL',
            name: 'Shailesh Aluminium Window Latches & Louver Brackets',
            spec: 'Complete Sliding Flush Locks, Corner Cleats & Heavy Hinges',
            price: 'Wholesale',
            img: '/assets/hardware/shailesh-sliding-locks.png',
          },
        ],
      },
    ],
  },
  {
    id: 'acp',
    label: 'ACP Cladding (Exterior & Interior)',
    shortLabel: 'ACP',
    badge: 'From ₹55 / sq.ft · Wood, Marble & 3D',
    hasSplit: true,
    thumb: '/assets/acp/exterior-acp-55-colorchart.jpg',
    subtitle:
      'Weatherproof exterior facade Aluminium Composite Panels (starting ₹55/sq.ft) plus luxury interior woodgrain, 3D & marble ACP laminates.',
    subCategories: [
      {
        id: 'acp-aluminium',
        type: 'aluminium',
        label: 'Aluminium Exterior Facade ACP Panels (₹55+)',
        items: [
          {
            code: 'ACP-55-EXT',
            name: 'Exterior Solid & Glossy ACP Panels (20+ Shades)',
            spec: 'Orange, Signal Blue, Bright Silver, Glossy Black/White, Burgundy',
            price: '₹55 / sq.ft.',
            img: '/assets/acp/exterior-acp-55-colorchart.jpg',
          },
          {
            code: 'ACP-WALNUT',
            name: 'Royal Teak, Baltic Pine & Walnut Woodgrain ACP',
            spec: 'ISO 9001:2015 6063 Alloy · Termite Proof & Weather Resistant',
            price: '₹55+ / sq.ft.',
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
        id: 'acp-upvc',
        type: 'upvc',
        label: 'Interior Designer Marble, Botanical & Laminates',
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
            spec: 'Washable Stain-Free Interior Core · Matches uPVC Trim Accents',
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
    label: 'Machines & Tools',
    shortLabel: 'Machines',
    badge: 'CNC Welders · Cleaners · Hand Tools',
    hasSplit: false,
    thumb: '/assets/machines/single-head-welder.jpg',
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

// Flat visual reel / moving gallery of authentic folder photos for Home Auto-Shuffler
export const MOVING_GALLERY_PHOTOS = [
  { id: 'mg-1', title: '5-Chamber uPVC Profile', category: 'Profile · uPVC', price: 'GI Steel Core', img: '/assets/profiles/upvc-cutaway-dgu.png' },
  { id: 'mg-2', title: 'Exterior ACP Panels', category: 'ACP · Aluminium', price: '₹55 / sq.ft.', img: '/assets/acp/exterior-acp-55-colorchart.jpg' },
  { id: 'mg-3', title: 'A-1 Almino™ 16mm Roller', category: 'Hardware · uPVC', price: 'Noise Free', img: '/assets/hardware/a1-almino-16mm-upvc-roller.jpg' },
  { id: 'mg-4', title: '3D Copper Star ACP', category: 'ACP · Aluminium', price: 'Designer ACP', img: '/assets/acp/acp-3d-copper-star.jpg' },
  { id: 'mg-5', title: 'Velfit RB-1205 Latch', category: 'Hardware · uPVC', price: '5-Yr Warranty', img: '/assets/hardware/velfit-rb1205-latch.jpg' },
  { id: 'mg-6', title: 'Aluminium Bolts & Handles', category: 'Hardware · Aluminium', price: '6063 Alloy', img: '/assets/hardware/a1-almino-bolt-and-handle-combo.jpg' },
  { id: 'mg-7', title: 'Single Head Welder SHZ01-140', category: 'Machines & Tools', price: 'CNC Fusion', img: '/assets/machines/single-head-welder.jpg' },
  { id: 'mg-8', title: '6" L-Drop & WP-789 Silicone', category: 'Hardware · uPVC', price: '₹32.50 / ₹88', img: '/assets/hardware/ldrop-euroking-silicone-rates.jpg' },
  { id: 'mg-9', title: 'Walnut Woodgrain ACP', category: 'ACP · Aluminium', price: 'Weather Proof', img: '/assets/acp/acp-walnut-woodgrain.jpg' },
  { id: 'mg-10', title: 'Black Gold Marble ACP', category: 'ACP · Interior', price: 'Gloss Stone', img: '/assets/acp/acp-black-gold-marble.jpg' },
  { id: 'mg-11', title: '100mm Mortise Cross Locks', category: 'Hardware · Aluminium', price: 'Full SS / Brass', img: '/assets/hardware/mortise-100mm-locks.png' },
  { id: 'mg-12', title: 'SS 304 Wire Mesh Rolls', category: 'Hardware · uPVC', price: '3–5 ft × 100 ft', img: '/assets/hardware/wire-mesh-studio.png' },
  { id: 'mg-13', title: 'Double Head Welder', category: 'Machines & Tools', price: 'Factory Line', img: '/assets/machines/double-head-welder.jpg' },
  { id: 'mg-14', title: 'Virgin EPDM Gasket Coils', category: 'Hardware · uPVC', price: 'Type K / O / E / L', img: '/assets/hardware/virgin-epdm-gasket-coils.jpg' },
  { id: 'mg-15', title: 'Shailesh Sliding Latches', category: 'Hardware · Aluminium', price: 'Window Locks', img: '/assets/hardware/shailesh-sliding-locks.png' },
  { id: 'mg-16', title: 'uPVC Patio French Door', category: 'Windows · uPVC', price: 'Multi-Point', img: '/assets/photos/upvc-patio-door-hero.jpg' },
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
    a: 'We organize our range into 5 main categories: Profile (uPVC & Aluminium), Windows (uPVC & Aluminium), Hardware (uPVC & Aluminium), ACP (Exterior & Interior panels from ₹55/sq.ft), and Machines & Tools (CNC & manual welding machinery).',
  },
]
