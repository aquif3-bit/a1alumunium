export const BUSINESS = {
  legalName: 'A-One Aluminium & Fabrication',
  brandName: 'A-1 Almino™',
  tagline: 'uPVC Profiles · Architectural Aluminium · ACP Panels · Hardware & Machines',
  heroHeadline: 'A-ONE ALUMINIUM',
  heroSubheadline: 'Architectural uPVC Windows, Aluminium Systems, Exterior ACP Panels & Precision Hardware.',
  aboutSummary:
    'M/S A-One Aluminium & Fabrication (A-1 Almino™) is an ISO 9001:2015 certified manufacturer, importer, exporter, and trusted supplier of uPVC casement & sliding profiles, 6063 architectural aluminium hardware, exterior ACP sheets, galvanized steel reinforcements, and automated CNC window fabrication machinery in Bariatu, Ranchi.',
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
  topic = 'uPVC profiles, Aluminium systems, ACP panels & hardware',
  business = BUSINESS
) {
  const num = String(
    business?.whatsappNumber || `91${business?.mobilePhone || '9334510436'}`
  ).replace(/[^\d]/g, '')
  const prefix = business?.whatsappPrefix || 'Hi, I want to inquire about'
  const msg = `${prefix} ${topic} at ${business?.legalName || BUSINESS.legalName} (${business?.shortLocation || 'Bariatu, Ranchi'}).`
  return `https://wa.me/${num}?text=${encodeURIComponent(msg)}`
}

// Structured 2 Major Pillars (uPVC & Aluminium) -> Sub-Categories -> Products
// Also easily expandable in /admin!
export const PRODUCT_CATEGORIES = [
  {
    id: 'upvc',
    label: 'uPVC Systems & Machines',
    shortLabel: 'uPVC',
    badge: 'Profiles · Hardware · CNC Welders',
    subtitle:
      'Lead-free multi-chamber 60 Casement, 55/80/90 Sliding & Louver uPVC profiles, GI steel cores, German-grade hardware, and fabrication machinery.',
    subCategories: [
      {
        id: 'upvc-casement',
        label: '60 Casement Profiles & GI Steel',
        items: [
          {
            code: '60XK · 60PKD · 60DK',
            name: '60 Casement Small, D & Large Frames',
            spec: '2.2–2.3 mm Wall · 0.88–1.167 kg/m · 5.9 m Standard Bar · 6 Pcs/Bag',
            price: '5.9 m Bar',
            img: '/assets/profiles/sheet-60-casement.jpg',
          },
          {
            code: '60WKCS2 · 60NKCSA',
            name: 'Out-Swing & In-Swing Casement Sashes + Cutaway',
            spec: '5-Chamber Thermal Core · 24mm/28mm DGU Glass Ready · Multi-Point Lock',
            price: 'ISO Certified',
            img: '/assets/profiles/upvc-cutaway-dgu.png',
          },
          {
            code: '60ZTD · 60ZHZT · 60DYA',
            name: 'White & Woodgrain uPVC Foil Profiles',
            spec: 'UV-Stabilized Foil · Mullions, Lap Joints & Glazing Beads (1.6mm–2.5mm)',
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
        id: 'upvc-sliding',
        label: '55 / 80 / 90 Sliding & Louver Profiles',
        items: [
          {
            code: 'TL80KH3 · 80TLSH',
            name: '55 & 80 Sliding Frames, Sashes & Interlocks',
            spec: '2.0–2.2 mm Wall · 0.784–1.317 kg/m · Concealed Drainage Channels',
            price: '5.9 m Bar',
            img: '/assets/profiles/sheet-55-80-90-sliding.jpg',
          },
          {
            code: '99TLK · TL112K · 112KB',
            name: '60 & 90 Heavy 3-Track Sliding Mesh Series',
            spec: 'Up to 2.5 mm Wall · 1.62–1.92 kg/m · Wide Sash Span Support',
            price: 'Heavy Duty',
            img: '/assets/profiles/sheet-55-80-90-sliding.jpg',
          },
          {
            code: '30WZZST · BYCLP · 38FG',
            name: 'George Bar, Blind Louver & 38mm Square Pipe',
            spec: '5.9 m Architectural Grille, Punched Square Pipe & Louver Profiles',
            price: 'Louver Series',
            img: '/assets/profiles/sheet-louver-sliding.jpg',
          },
          {
            code: 'PATIO-DOOR-SYS',
            name: 'uPVC French & Patio Door Full Assemblies',
            spec: 'Multi-Point Cylinder Lock · Tempered Double Glazing · Weather Sealed',
            price: 'Custom Fit',
            img: '/assets/photos/upvc-patio-door-hero.jpg',
          },
        ],
      },
      {
        id: 'upvc-hardware',
        label: 'uPVC Rollers, Latches, Mesh & Sealants',
        items: [
          {
            code: 'A1-RL-16MM',
            name: 'A-1 Almino™ 16mm uPVC Sliding Window Roller',
            spec: 'Smooth & Noise-Free Nylon Dual Wheel · Groove & Flat Track Options',
            price: '100 Pcs/Box',
            img: '/assets/hardware/a1-almino-16mm-upvc-roller.jpg',
          },
          {
            code: 'EK-ROLLER',
            name: 'Euroking Heavy Sliding Rollers & Blue Wheel Bearings',
            spec: 'Corrosion-Resistant MS Zinc & SS 201 Body · Adjustable 12–16mm',
            price: 'Wholesale',
            img: '/assets/hardware/euroking-twin-roller.jpg',
          },
          {
            code: 'RB-1205 · RB-137',
            name: 'Velfit Concealed Handle Latches (5-Year Warranty)',
            spec: 'Brown, Black, Ivory & Silver Finish · Anti-Rattle Lock Keeper',
            price: '5-Yr Warranty',
            img: '/assets/hardware/velfit-rb1205-latch.jpg',
          },
          {
            code: 'VELFIT-RB137',
            name: 'Velfit RB-137 & Concealed Flush Handle Set',
            spec: 'Heavy Spring Action · Precision Fit for Sliding uPVC Sashes',
            price: 'In Stock',
            img: '/assets/hardware/velfit-concealed-handle-latch.jpg',
          },
          {
            code: 'EK-WP789',
            name: 'Euroking WP-789 Neutral Silicone (Black / White)',
            spec: 'Neutral Cure Weatherproofing · Unprimed Adhesion on uPVC & ACP',
            price: '₹88 / pc',
            img: '/assets/hardware/ldrop-euroking-silicone-rates.jpg',
          },
          {
            code: 'EK-GP-BRN',
            name: 'Euroking GP Silicone (Brown) & 45L PU Foam',
            spec: '300 ml General Purpose Sealant & 750 ml High-Expansion PU Foam',
            price: '₹85 / pc',
            img: '/assets/hardware/euroking-sealants-pu-foam.jpg',
          },
          {
            code: 'MESH-SS304',
            name: 'SS 304 Wire Mesh Rolls & 3P Weather Strip',
            spec: 'Mesh 3×100 to 5×100 ft · Silicated 3P Strip (4.8×6 to 6×12mm)',
            price: 'Mill Roll',
            img: '/assets/hardware/wire-mesh-studio.png',
          },
          {
            code: 'EPDM-KLE',
            name: 'Virgin EPDM Gaskets (Type K / O / E / L & Mesh Cord)',
            spec: '3mm–6mm Round & Chambered EPDM Glazing Rubbers · Long Elasticity',
            price: 'Virgin Grade',
            img: '/assets/hardware/virgin-epdm-gasket-coils.jpg',
          },
          {
            code: 'ESPAG-SET',
            name: 'Sliding & Casement Multi-Point Espags & Friction Stays',
            spec: 'SS 201 / 304 Friction Stays (8"–24") · Espags (400–1800mm)',
            price: 'SS 304 Grade',
            img: '/assets/hardware/friction-stay-hinge.jpg',
          },
        ],
      },
      {
        id: 'upvc-machines',
        label: 'uPVC Welding Machines & Tools',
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
  {
    id: 'aluminium',
    label: 'Aluminium & ACP Cladding',
    shortLabel: 'Aluminium',
    badge: 'ACP Panels (₹55+) · Handles · Locks',
    subtitle:
      'A-1 Almino™ exterior & designer Aluminium Composite Panels (ACP), extruded 6063 aluminium handles, tower bolts, and architectural locks.',
    subCategories: [
      {
        id: 'alu-acp-solid',
        label: 'Exterior ACP Panels (From ₹55 / sq.ft)',
        items: [
          {
            code: 'ACP-55-EXT',
            name: 'Exterior Solid & Glossy ACP Panels (20+ Shades)',
            spec: 'Orange, Signal Blue, Bright Silver, Glossy Black/White, Coffee, Burgundy',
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
            name: 'Metallic Blue & Brushed Aluminium ACP Sheets',
            spec: 'UV-Stabilized PVDF/PE exterior facade coating · Easy Clean Finish',
            price: 'In Stock',
            img: '/assets/acp/acp-metallic-blue.jpg',
          },
        ],
      },
      {
        id: 'alu-acp-designer',
        label: '3D Geometric, Marble & Designer ACP',
        items: [
          {
            code: 'ACP-3D-STAR',
            name: '3D Copper Star & Geometric Prism ACP',
            spec: 'Dimensional Facade & Showroom Interior Highlighter Collection',
            price: 'Designer Series',
            img: '/assets/acp/acp-3d-copper-star.jpg',
          },
          {
            code: 'ACP-MARBLE',
            name: 'Black & Gold Marble Architectural ACP',
            spec: 'High-Gloss Luxury Stone Vein Look with Featherweight ACP Core',
            price: 'Dealer Rate',
            img: '/assets/acp/acp-black-gold-marble.jpg',
          },
          {
            code: 'ACP-PRISM',
            name: 'Gold Prism & Floral Designer ACP Editions',
            spec: 'Custom Feature Wall & Commercial Signage Composite Sheets',
            price: 'Catalog Series',
            img: '/assets/acp/acp-designer-a-01.jpg',
          },
        ],
      },
      {
        id: 'alu-hardware',
        label: 'Aluminium Handles, Bolts & 100mm Locks',
        items: [
          {
            code: 'A1-TB-HANDLE',
            name: 'A-1 Almino™ Aluminium Tower Bolts & Door Handles',
            spec: 'Heavy-Gauge 6063 Extrusion · Satin Anodized Silver Finish',
            price: 'ISO 9001',
            img: '/assets/hardware/a1-almino-bolt-and-handle-combo.jpg',
          },
          {
            code: 'L-DROP-6',
            name: '6" Premium L-Drop Latch',
            spec: 'Heavy Gauge Stainless Plate with Strike Keeper & Mounting Screws',
            price: '₹32.50 / pc',
            img: '/assets/hardware/ldrop-euroking-silicone-rates.jpg',
          },
          {
            code: 'MORTISE-100MM',
            name: '100mm Mortise Cross Key, Brass Link & Boxer Locks',
            spec: 'Full SS, Regular & Sliding Cross Key 100mm Doors & Windows',
            price: 'All Variants',
            img: '/assets/hardware/mortise-100mm-locks.png',
          },
          {
            code: 'SHAILESH-MU',
            name: 'Shailesh Window Latches, MU Handles & Louver Brackets',
            spec: 'Complete Aluminium Sliding Locks, VHB Tape & Frame Fixing Anchors',
            price: 'Wholesale',
            img: '/assets/hardware/shailesh-sliding-locks.png',
          },
        ],
      },
    ],
  },
]

// Flat visual reel / moving gallery of authentic folder photos for the Hero Marquee / Home Auto-Shuffler
export const MOVING_GALLERY_PHOTOS = [
  { id: 'mg-1', title: '5-Chamber uPVC Cutaway', category: 'uPVC', price: 'GI Steel Core', img: '/assets/profiles/upvc-cutaway-dgu.png' },
  { id: 'mg-2', title: 'Exterior ACP Panels', category: 'Aluminium', price: '₹55 / sq.ft.', img: '/assets/acp/exterior-acp-55-colorchart.jpg' },
  { id: 'mg-3', title: 'A-1 Almino™ 16mm Roller', category: 'uPVC', price: 'Noise Free', img: '/assets/hardware/a1-almino-16mm-upvc-roller.jpg' },
  { id: 'mg-4', title: '3D Copper Star ACP', category: 'Aluminium', price: 'Designer ACP', img: '/assets/acp/acp-3d-copper-star.jpg' },
  { id: 'mg-5', title: 'Velfit RB-1205 Latch', category: 'uPVC', price: '5-Yr Warranty', img: '/assets/hardware/velfit-rb1205-latch.jpg' },
  { id: 'mg-6', title: 'Aluminium Bolts & Handles', category: 'Aluminium', price: '6063 Alloy', img: '/assets/hardware/a1-almino-bolt-and-handle-combo.jpg' },
  { id: 'mg-7', title: 'Single Head Welder SHZ01-140', category: 'uPVC', price: 'CNC Fusion', img: '/assets/machines/single-head-welder.jpg' },
  { id: 'mg-8', title: '6" L-Drop & WP-789 Silicone', category: 'uPVC', price: '₹32.50 / ₹88', img: '/assets/hardware/ldrop-euroking-silicone-rates.jpg' },
  { id: 'mg-9', title: 'Walnut Woodgrain ACP', category: 'Aluminium', price: 'Weather Proof', img: '/assets/acp/acp-walnut-woodgrain.jpg' },
  { id: 'mg-10', title: 'Black Gold Marble ACP', category: 'Aluminium', price: 'Gloss Stone', img: '/assets/acp/acp-black-gold-marble.jpg' },
  { id: 'mg-11', title: '100mm Mortise Cross Locks', category: 'Aluminium', price: 'Full SS / Brass', img: '/assets/hardware/mortise-100mm-locks.png' },
  { id: 'mg-12', title: 'SS 304 Wire Mesh Rolls', category: 'uPVC', price: '3–5 ft × 100 ft', img: '/assets/hardware/wire-mesh-studio.png' },
  { id: 'mg-13', title: 'Double Head Welder', category: 'uPVC', price: 'Factory Line', img: '/assets/machines/double-head-welder.jpg' },
  { id: 'mg-14', title: 'Virgin EPDM Gasket Coils', category: 'uPVC', price: 'Type K / O / E / L', img: '/assets/hardware/virgin-epdm-gasket-coils.jpg' },
  { id: 'mg-15', title: 'Shailesh Sliding Latches', category: 'Aluminium', price: 'Window Locks', img: '/assets/hardware/shailesh-sliding-locks.png' },
  { id: 'mg-16', title: 'uPVC Patio French Door', category: 'uPVC', price: 'Multi-Point', img: '/assets/photos/upvc-patio-door-hero.jpg' },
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
    q: 'What are the main product categories?',
    a: 'We operate across two flagship divisions—uPVC Systems (60 Casement, 55/80/90 Sliding profiles, GI reinforcement, hardware, sealants, SS 304 mesh & welding machines) and Aluminium Systems (Exterior ACP panels starting ₹55/sq.ft, 3D Designer ACP, handles, bolts & mortise locks).',
  },
]
