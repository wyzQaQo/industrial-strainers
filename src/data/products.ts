/**
 * Product catalogue — single source of truth for /products cards and
 * /products/[slug] detail pages, including the AI Data Center Liquid Cooling
 * automated duplex strainer and backwash skid line.
 */

export interface ProductSpec {
  label: string;
  value: string;
}

export interface ProductUseCase {
  scenario: string;
  detail: string;
}

export interface ProductComparisonRow {
  dimension: string;
  ours: string;
  alternative: string;
}

export interface ProductComparison {
  caption: string;
  oursLabel: string;
  alternativeLabel: string;
  rows: ProductComparisonRow[];
}

export interface PriceRange {
  low: number;
  high: number;
}

export type ProductSection =
  | "ai-datacenter-cooling"
  | "strainer-range"
  | "screen-elements"
  | "custom-packages";

export interface Product {
  slug: string;
  name: string;
  tag: string;
  description: string;
  specs: ProductSpec[];
  image: string;
  section: ProductSection;
  h1: string;
  shortName: string;
  category: string;
  material: string;
  keywords: string[];
  answerLead: string;
  useCases: ProductUseCase[];
  applications: string[];
  comparison: ProductComparison;
  priceRange: PriceRange;
  isBlueOcean?: boolean;
  /** Lead-paragraph internal links: (targetSlug, anchor) pairs. */
  leadLinks: Array<{ slug: string; anchor: string }>;
}

export const products: Product[] = [
  {
    slug: "ai-datacenter-liquid-cooling-duplex-strainer",
    shortName: "AI data center automated duplex basket strainer",
    name: "AI DATA CENTER AUTOMATED DUPLEX STRAINER",
    tag: "ELECTROPOLISHED 316L | 25–100µm",
    description:
      "Electropolished 316L automated duplex basket strainer engineered for direct-to-chip GPU liquid cooling and CDU loops, featuring electric diverter actuation and 25–100 µm micro-slot wedge wire baskets.",
    specs: [
      { label: "BODY", value: "SS316L Electropolished (Ra ≤ 0.4 µm)" },
      { label: "SIZE", value: 'DN50–DN300 (2"–12")' },
      { label: "FILTRATION", value: "25–100 µm Wedge Wire" },
      { label: "ACTUATOR", value: "24V DC / 230V AC Modbus" },
      { label: "PRESSURE RATING", value: "PN16 / ASME Class 150#" },
      { label: "COOLANT MEDIA", value: "PG25 / EG25 Glycol-Water & Treated DI Water" },
      { label: "CONNECTIONS", value: "ASME B16.5 RF, EN 1092-1, or Sanitary Tri-Clamp" },
      { label: "LEAK & TEST", value: "1.5x Hydrostatic + Helium Vacuum Seat Check + EN 10204 3.1" },
    ],
    image: "/images/products/ai-dc-automated-duplex-strainer.webp",
    section: "ai-datacenter-cooling",
    h1: "AI Data Center Automated Duplex Basket Strainer (316L)",
    category: "AI Data Center Liquid Cooling Strainers",
    material: "Electropolished SS316L stainless steel (Ra ≤ 0.4 µm)",
    keywords: [
      "AI data center liquid cooling duplex strainer",
      "CDU automated duplex basket strainer",
      "direct-to-chip cooling 25 micron strainer",
      "electropolished 316L duplex strainer",
      "data center coolant filtration strainer",
      "zero-downtime CDU basket strainer",
    ],
    answerLead:
      "The AI data center automated duplex basket strainer is a dual-chamber electropolished SS316L filter with an electric diverter valve and 25–100 µm wedge wire baskets for DN50–DN300 liquid cooling loops. It protects GPU cold-plate microchannels and CDU heat exchangers with zero-downtime automatic chamber switchover.",
    useCases: [
      {
        scenario: "Direct-to-chip GPU cold-plate loops",
        detail:
          "Captures 25–50 µm elastomer debris, solder flux residues, and oxide particles before they plug narrow cold-plate microchannels in high-density AI server racks.",
      },
      {
        scenario: "Row-level CDU secondary manifolds",
        detail:
          "Differential pressure transmitters trigger motorized diverter switchover automatically so operators service the standby chamber with zero thermal interruption.",
      },
      {
        scenario: "PG25 & treated deionized water headers",
        detail:
          "Electropolished 316L wetted surfaces (Ra ≤ 0.4 µm) and peroxide-cured EPDM or FKM seals prevent ion leaching and microbial biofilm buildup.",
      },
      {
        scenario: "BMS & EPMS telemetry integration",
        detail:
          "Native Modbus TCP/RTU and 4–20 mA differential pressure signals report basket loading, valve position, and switchover events directly to data center monitoring.",
      },
    ],
    applications: [
      "AI Training Clusters",
      "Direct-to-Chip Cooling",
      "CDU Secondary Loops",
      "Hyperscale Data Centers",
      "High-Density HPC",
    ],
    comparison: {
      caption:
        "AI data center automated duplex basket strainer compared with disposable cartridge housings",
      oursLabel: "Automated 316L duplex strainer",
      alternativeLabel: "Disposable cartridge filter housing",
      rows: [
        {
          dimension: "Zero-downtime switchover",
          ours:
            "Motorized diverter switches cleanly to the standby basket at preset dP with no flow drop to active GPU racks.",
          alternative:
            "Requires manual isolation valving or twin housings plus lengthy venting during element replacement.",
        },
        {
          dimension: "Media shedding & cleanliness",
          ours:
            "Welded 316L wedge wire basket eliminates fibre migration and binder leaching into inhibited glycol coolants.",
          alternative:
            "Pleated polypropylene or depth cartridges can shed fibres and add ongoing consumable waste.",
        },
        {
          dimension: "Pressure drop stability",
          ours:
            "Clean differential pressure stays below 0.08 bar at rated flow, reducing CDU circulation pump power draw.",
          alternative:
            "Higher baseline dP rises sharply as fine pores blind, forcing higher pump head.",
        },
        {
          dimension: "Total lifecycle cost",
          ours:
            "Cleanable ultrasonic-safe metal baskets run for years with zero recurring cartridge disposal.",
          alternative:
            "Repeated cartridge purchases, coolant top-up losses, and maintenance labor every quarter.",
        },
      ],
    },
    priceRange: { low: 3400, high: 28500 },
    isBlueOcean: true,
    leadLinks: [
      { slug: "automatic-self-cleaning-strainer", anchor: "automatic self-cleaning strainer" },
      { slug: "cdu-secondary-loop-backwash-skid", anchor: "CDU automatic backwash filtration skid" },
    ],
  },
  {
    slug: "cdu-secondary-loop-backwash-skid",
    shortName: "CDU automatic backwash filtration skid",
    name: "CDU AUTOMATIC BACKWASH FILTRATION SKID",
    tag: "DUAL-TRAIN SKID | PLC / MODBUS",
    description:
      "Pre-assembled N+1 redundant liquid cooling filtration and automatic backwash skid for hyperscale Facility Water Systems (FWS) and CDU primary loops, complete with PLC panel and BMS telemetry.",
    specs: [
      { label: "FLOW RATE", value: "50–1,200 m³/h" },
      { label: "FILTRATION", value: "25–200 µm Auto Backwash" },
      { label: "REDUNDANCY", value: "N+1 Dual-Train Skid" },
      { label: "CONTROLS", value: "PLC + Modbus TCP / BACnet" },
      { label: "WETTED PARTS", value: "SS316L Pickled, Passivated & Orbitally Welded" },
      { label: "VALVES", value: "Electric / Pneumatic Isolation & Flush Valves" },
      { label: "INSTRUMENTATION", value: "dP Transmitters, RTD Temp, Flow Switch, Air Vent" },
      { label: "DELIVERY", value: "100% FAT Tested, Hydrostatic & Loop Checked" },
    ],
    image: "/images/products/cdu-backwash-filtration-skid.webp",
    section: "ai-datacenter-cooling",
    h1: "CDU Liquid Cooling Automatic Backwash Filtration Skid",
    category: "AI Data Center Backwash Skids",
    material: "SS316L process piping on epoxy-coated structural steel skid",
    keywords: [
      "data center liquid cooling backwash skid",
      "CDU filtration skid package",
      "facility water system FWS backwash strainer",
      "automated duplex filtration skid AI data center",
      "PLC Modbus backwash filtration unit",
      "hyperscale liquid cooling pre-filtration skid",
    ],
    answerLead:
      "The CDU automatic backwash filtration skid is an N+1 redundant, factory-tested SS316L module handling 50–1,200 m³/h at 25–200 µm with PLC-controlled backwash and Modbus TCP/BACnet telemetry. It installs directly into AI data center Facility Water Systems (FWS) and CDU primary headers to protect plate heat exchangers.",
    useCases: [
      {
        scenario: "Facility Water System (FWS) primary headers",
        detail:
          "Removes cooling-tower silt, iron oxide, and biological suspended solids ahead of brazed plate heat exchangers inside row and in-rack CDUs.",
      },
      {
        scenario: "Modular & prefabricated data center rooms",
        detail:
          "Single-lift skid arrives pre-piped, hydro-tested, and pre-wired to cut on-site mechanical installation time during rapid AI capacity rollouts.",
      },
      {
        scenario: "Closed-loop commissioning flush",
        detail:
          "Side-stream automatic backwash cleans construction debris and mill scale during initial commissioning without swapping hundreds of disposable bags.",
      },
      {
        scenario: "Unattended 24/7 mission-critical operation",
        detail:
          "Differential pressure triggers timed backwash cycles automatically while N+1 redundancy guarantees full cooling flow during service.",
      },
    ],
    applications: [
      "Facility Water Systems (FWS)",
      "CDU Primary Heat Exchangers",
      "Hyperscale AI Campuses",
      "Prefabricated Cooling Modules",
      "District Chilled Water",
    ],
    comparison: {
      caption:
        "CDU automatic backwash filtration skid compared with manual bag filter banks",
      oursLabel: "Automatic backwash skid",
      alternativeLabel: "Manual bag filter bank",
      rows: [
        {
          dimension: "Continuous uptime",
          ours:
            "Self-cleaning backwash cycles maintain constant differential pressure without opening pressure vessels.",
          alternative:
            "Operators must shut down individual housings, vent, drain, and swap wet bags manually.",
        },
        {
          dimension: "Commissioning & site labor",
          ours:
            "Delivered FAT-tested as one bolted module with flange tie-ins and single power/BMS termination.",
          alternative:
            "Requires field pipe fitting, separate valve procurement, and on-site PLC panel integration.",
        },
        {
          dimension: "Coolant loss & waste",
          ours:
            "Short high-velocity backflush uses minimal purge volume and generates zero disposable filter bag waste.",
          alternative:
            "Every bag change drains housing volume and produces contaminated consumable bags.",
        },
        {
          dimension: "BMS visibility",
          ours:
            "Real-time differential pressure, backwash count, and alarm status over Modbus TCP or BACnet IP.",
          alternative:
            "Local dial gauges only unless separate transmitters and wiring are engineered on site.",
        },
      ],
    },
    priceRange: { low: 18500, high: 145000 },
    isBlueOcean: true,
    leadLinks: [
      { slug: "cdu-micro-slot-wedge-wire-basket", anchor: "micro-slot wedge wire basket" },
      { slug: "ai-datacenter-liquid-cooling-duplex-strainer", anchor: "AI data center automated duplex basket strainer" },
    ],
  },
  {
    slug: "cdu-micro-slot-wedge-wire-basket",
    shortName: "micro-slot wedge wire basket for CDU loops",
    name: "MICRO-SLOT WEDGE WIRE BASKET FOR CDU LOOPS",
    tag: "25–100µm PRECISION SLOT | ZERO SHEDDING",
    description:
      "Electropolished 316L micro-slot wedge wire replacement basket engineered for direct-to-chip liquid cooling strainers, offering 25–100 µm slot accuracy, zero fibre shedding, and ultrasonic cleanability.",
    specs: [
      { label: "MATERIAL", value: "SS316L / Duplex 2205" },
      { label: "SLOT SIZE", value: "25–100 µm (±5 µm)" },
      { label: "SURFACE", value: "Electropolished Ra ≤ 0.4 µm" },
      { label: "COLLAPSE DP", value: "Up to 10 bar" },
      { label: "WELDING", value: "Continuous V-Wire Resistance Welded to Rods" },
      { label: "CLEANING", value: "In-Situ Backwash & Ultrasonic Bath Ready" },
      { label: "FITMENT", value: "OEM Drop-In for Duplex & Simplex Housings" },
      { label: "DOCUMENTATION", value: "EN 10204 3.1 + DI Rinse Particle Cleanliness Check" },
    ],
    image: "/images/products/cdu-micro-slot-wedge-wire-basket.webp",
    section: "ai-datacenter-cooling",
    h1: "Electropolished 316L Micro-Slot Wedge Wire Basket for CDU Loops",
    category: "Data Center Micro-Slot Wedge Wire Elements",
    material: "Electropolished SS316L stainless steel",
    keywords: [
      "25 micron wedge wire basket data center",
      "electropolished 316L CDU filter basket",
      "micro-slot wedge wire screen liquid cooling",
      "zero-shedding cold plate filter element",
      "OEM replacement duplex strainer basket 50 micron",
    ],
    answerLead:
      "The electropolished 316L micro-slot wedge wire basket delivers 25–100 µm continuous-slot filtration with ±5 µm tolerance and zero fibre shedding for direct-to-chip CDU strainers. Designed as a reusable drop-in element, it withstands up to 10 bar differential pressure and supports ultrasonic cleaning.",
    useCases: [
      {
        scenario: "Cold-plate microchannel protection",
        detail:
          "Rigid V-profile slots stop fine particulates larger than 25–50 µm from reaching narrow GPU cold-plate fins without risking media bypass.",
      },
      {
        scenario: "OEM duplex strainer retrofits",
        detail:
          "Custom flange rings, lift handles, and O-ring bottom seals drop directly into existing stainless steel duplex and simplex housings.",
      },
      {
        scenario: "High-purity glycol & DI water polishing",
        detail:
          "Passivated and ultrasonically cleaned before sealed clean-bag shipment to eliminate machining oil and loose metallic fines.",
      },
      {
        scenario: "Zero-waste service programs",
        detail:
          "Spare baskets swap in seconds during scheduled inspections and restore to like-new open area after ultrasonic rinsing.",
      },
    ],
    applications: [
      "GPU Cold-Plate Loops",
      "CDU Strainer Retrofits",
      "Inhibited Glycol Circuits",
      "High-Purity Water Loops",
      "Semiconductor Facilities",
    ],
    comparison: {
      caption:
        "Electropolished micro-slot wedge wire basket compared with woven wire mesh lining",
      oursLabel: "Micro-slot wedge wire basket",
      alternativeLabel: "Woven wire mesh basket",
      rows: [
        {
          dimension: "Particle release & clogging",
          ours:
            "Two-point V-slot contact prevents particles from wedging deep into the element, enabling quick backflush.",
          alternative:
            "Interlaced wire pockets trap fines permanently and lose open area after repeated cleaning.",
        },
        {
          dimension: "Mechanical strength",
          ours:
            "Self-supporting welded profile wires hold up to 10 bar differential pressure without tearing or pleat collapse.",
          alternative:
            "Fine woven mesh relies on perforated backing and can fatigue or delaminate under pressure surges.",
        },
        {
          dimension: "Surface cleanliness",
          ours:
            "Electropolished Ra ≤ 0.4 µm finish minimizes corrosion sites and biofilm attachment in cooling loops.",
          alternative:
            "Wire intersections create crevices that harbor corrosion deposits and are difficult to flush clean.",
        },
        {
          dimension: "Service life",
          ours:
            "Reusable stainless assembly lasting 5–10+ years across repeated ultrasonic cleaning cycles.",
          alternative:
            "Frequently replaced once fine mesh blinds or distorts during manual scrubbing.",
        },
      ],
    },
    priceRange: { low: 140, high: 2400 },
    isBlueOcean: true,
    leadLinks: [
      { slug: "ai-datacenter-liquid-cooling-duplex-strainer", anchor: "AI data center automated duplex basket strainer" },
      { slug: "cdu-secondary-loop-backwash-skid", anchor: "CDU automatic backwash filtration skid" },
    ],
  },
  {
    slug: "duplex-basket-strainer",
    shortName: "duplex basket strainer",
    name: "316L DUPLEX BASKET STRAINER",
    tag: '2" ANSI 150# FLANGED',
    description:
      "Industrial pipeline basket strainer with continuous-flow duplex design, quick-switch diverter valve, investment cast 316L body and perforated screen for 0.5–6 mm solids.",
    specs: [
      { label: "BODY", value: "SS316L CF8M" },
      { label: "SIZE", value: '2"–24"' },
      { label: "RATING", value: "150#–600#" },
      { label: "MESH", value: "50–3000 µm" },
      { label: "CONNECTION", value: "ANSI B16.5 RF flanged / DIN EN 1092-1" },
      { label: "SCREEN", value: "Perforated basket 0.5–6 mm, optional mesh lining" },
      { label: "DESIGN CODE", value: "API 6D / PED 2014/68/EU Module H" },
      { label: "TEST", value: "Hydrostatic shell test at 1.5x rated pressure" },
    ],
    image: "/images/products/316l-duplex-basket-strainer.webp",
    section: "strainer-range",
    h1: '316L Duplex Basket Strainer — ANSI 150# Flanged',
    category: "Duplex Basket Strainers",
    material: "SS316L CF8M stainless steel",
    keywords: [
      "316L duplex basket strainer",
      "ANSI 150# flanged duplex strainer",
      "continuous flow basket strainer",
      "industrial pipeline basket strainer",
      "flanged basket strainer",
      "duplex strainer manufacturer",
    ],
    answerLead:
      'The 316L duplex basket strainer is an industrial pipeline basket strainer: a two-chamber filter with an integral diverter valve, built in CF8M stainless steel for 2" to 24" ANSI flanged lines rated 150# to 600#. It serves chemical plants, refineries and water treatment plants that cannot stop flow to clean a screen.',
    useCases: [
      {
        scenario: "Chemical plants",
        detail:
          "Continuous reactor feed and cooling-water loops run 24/7, so the standby chamber is cleaned while the process line stays in service.",
      },
      {
        scenario: "Oil refineries",
        detail:
          "Installed upstream of pumps, meters and heat exchangers to catch weld slag and coke fines without a unit shutdown for basket cleaning.",
      },
      {
        scenario: "Water treatment plants",
        detail:
          "Protects membranes, dosing skids and flow meters on raw-water and backwash lines where a stop interrupts the whole treatment train.",
      },
      {
        scenario: "Power generation",
        detail:
          "Filters cooling water and auxiliary steam-condensate lines, where a manual strainer cleaning would force a load reduction.",
      },
      {
        scenario: "Pulp and paper mills",
        detail:
          "Handles white-water and stock lines carrying fibre that blinds a basket quickly, so changeover happens several times per shift.",
      },
    ],
    applications: [
      "Chemical Plants",
      "Oil Refineries",
      "Water Treatment",
      "Power Generation",
      "Pulp & Paper",
    ],
    comparison: {
      caption:
        "Duplex basket strainer compared with a single basket strainer (simplex)",
      oursLabel: "Duplex basket strainer",
      alternativeLabel: "Single basket strainer (simplex)",
      rows: [
        {
          dimension: "Flow during cleaning",
          ours:
            "Uninterrupted — the diverter valve routes flow to the standby chamber while the dirty basket is serviced.",
          alternative:
            "The line must be shut down and drained before the basket can be opened, so filtration stops.",
        },
        {
          dimension: "Changeover time",
          ours:
            "Under 30 seconds with a single lever or gear-operated diverter; no purge or restart sequence.",
          alternative:
            "15 to 45 minutes per cleaning cycle once isolation, drain, basket removal and restart are counted.",
        },
        {
          dimension: "Footprint",
          ours:
            "Roughly 2 to 2.5 times the face-to-face length of a simplex body, plus cover clearance on both chambers.",
          alternative:
            "Shortest face-to-face dimension of any basket strainer, which suits tight pipe racks.",
        },
        {
          dimension: "Capital cost",
          ours:
            "Higher unit price — two chambers, two baskets and a diverter valve instead of one of each.",
          alternative:
            "Lowest purchase price per unit of any strainer type at the same size and rating.",
        },
        {
          dimension: "Maintenance labor",
          ours:
            "Cleaning happens during production with one operator; no shutdown permit or restart checklist.",
          alternative:
            "Every cleaning consumes a scheduled stop, a permit and restart labor on the affected line.",
        },
        {
          dimension: "Best fit",
          ours:
            "Continuous processes where an unplanned stop costs more than the strainer itself.",
          alternative:
            "Batch, intermittent or non-critical lines that have spare capacity to absorb a stop.",
        },
      ],
    },
    priceRange: { low: 480, high: 12500 },
    leadLinks: [
      { slug: "automatic-self-cleaning-strainer", anchor: "automatic self-cleaning strainer" },
      { slug: "high-pressure-y-strainer", anchor: "high-pressure Y-strainer" },
    ],
  },
  {
    slug: "wedge-wire-screen-element",
    shortName: "wedge wire screen element",
    name: "WEDGE WIRE SCREEN ELEMENT",
    tag: "CONTINUOUS SLOT 0.05–6MM",
    description:
      "Vee-wire profile welded to support rods. High open area for maximum flow. Non-clogging for high-solids streams.",
    specs: [
      { label: "MATERIAL", value: "SS316L / 304" },
      { label: "SLOT", value: "0.05–6 mm" },
      { label: "OD", value: "25–600 mm" },
      { label: "LENGTH", value: "Custom up to 6 m" },
      { label: "PROFILE", value: "Vee-wire V / wedge, welded to support rods" },
      { label: "OPEN AREA", value: "Up to 60%" },
      { label: "TOLERANCE", value: "±0.05 mm slot" },
      { label: "ENDS", value: "Open, flanged, threaded or closed cap" },
    ],
    image: "/images/products/wedge-wire-screen-element.webp",
    section: "screen-elements",
    h1: "Wedge Wire Screen Element — Continuous-Slot Vee-Wire Cylinder",
    category: "Wedge Wire Screen Elements",
    material: "SS316L / SS304 stainless steel",
    keywords: [
      "wedge wire screen element",
      "Vee-wire screen cylinder",
      "continuous slot screen manufacturer",
      "0.05mm slot wedge wire",
      "high open area screen",
    ],
    answerLead:
      "The wedge wire screen element is a continuous-slot Vee-wire cylinder, 25 mm to 600 mm outside diameter, with slot openings from 0.05 mm to 6 mm in SS316L or SS304. It delivers up to 60% open area and non-clogging flow for mining, water treatment and pulp mill streams carrying fibrous or high-solids load.",
    useCases: [
      {
        scenario: "Mining and minerals",
        detail:
          "Screens slurry, tailings and dewatering duty where the V-profile sheds coarse solids instead of blinding the way punched plate does.",
      },
      {
        scenario: "Water treatment",
        detail:
          "Used as intake, backwash and media-retention screens that hold resin or sand while passing a high flow at low pressure drop.",
      },
      {
        scenario: "Pulp and paper",
        detail:
          "Fibre recovery and white-water screening benefit from continuous slots that pass long fibres without wedging them into holes.",
      },
      {
        scenario: "Chemical processing",
        detail:
          "Catalyst retention and resin-bed support screens rely on the ±0.05 mm slot tolerance to keep expensive media in place.",
      },
      {
        scenario: "Food and beverage",
        detail:
          "Starch, sugar and CIP circuits use polished SS316L wedge wire because the smooth slot face is fully cleanable between batches.",
      },
    ],
    applications: [
      "Mining & Minerals",
      "Water Treatment",
      "Pulp & Paper",
      "Chemical Processing",
      "Food & Beverage",
    ],
    comparison: {
      caption: "Wedge wire screen compared with a perforated plate screen",
      oursLabel: "Wedge wire screen",
      alternativeLabel: "Perforated plate screen",
      rows: [
        {
          dimension: "Open area",
          ours:
            "Up to 60% open area on the same outside diameter, because the profile wires are narrow and evenly spaced.",
          alternative:
            "Typically 25% to 40% open area, limited by the minimum ligament between punched holes.",
        },
        {
          dimension: "Clogging behavior",
          ours:
            "The V-shaped slot widens behind the gap, so particles that enter pass through instead of wedging.",
          alternative:
            "Cylindrical holes trap elongated, fibrous and platy solids, and blinding builds from the hole wall inward.",
        },
        {
          dimension: "Pressure drop",
          ours:
            "Lower clean pressure drop at an equal slot size, and the rise as it loads is slower.",
          alternative:
            "Higher clean pressure drop, rising quickly once a fraction of the holes blind over.",
        },
        {
          dimension: "Slot tolerance",
          ours:
            "Continuous slot held to ±0.05 mm along the full length, with no ligament variation.",
          alternative:
            "Hole size is fixed by punch tooling; accuracy depends on tool wear and plate thickness.",
        },
        {
          dimension: "Cleaning and backwash",
          ours:
            "Backflush releases solids cleanly off the smooth V profile with little mechanical work.",
          alternative:
            "Solids lodge in the straight hole wall and usually need brushing or high-pressure jetting.",
        },
        {
          dimension: "Structural strength",
          ours:
            "Profile wire welded to support rods resists differential-pressure spikes without deformation.",
          alternative:
            "Thin plate can deform or tear at the perforation pattern when differential pressure spikes.",
        },
      ],
    },
    priceRange: { low: 35, high: 1800 },
    leadLinks: [
      { slug: "johnson-wedge-wire-screen-tube", anchor: "Johnson wedge wire screen tube" },
      { slug: "cdu-micro-slot-wedge-wire-basket", anchor: "micro-slot wedge wire basket" },
    ],
  },
  {
    slug: "high-pressure-y-strainer",
    shortName: "high-pressure Y-strainer",
    name: "HIGH PRESSURE Y-STRAINER",
    tag: "CLASS 1500/2500 FORGED",
    description:
      "Industrial pipeline Y-strainer with forged body for high-pressure applications. Integral seat design and blow-down connection support in-line cleaning.",
    specs: [
      { label: "BODY", value: "Forged SS316L" },
      { label: "SIZE", value: '1/2"–4"' },
      { label: "RATING", value: "1500#–2500#" },
      { label: "END", value: "SW / NPT / FLG" },
      { label: "SEAT", value: "Integral forged seat, no gasket joint in the flow path" },
      { label: "SCREEN", value: "Perforated 0.8–3 mm, optional mesh lining" },
      { label: "CLEANING", value: "Blow-down port for in-line flushing" },
      { label: "TEST", value: "Hydrostatic shell test at 1.5x rated pressure" },
    ],
    image: "/images/products/high-pressure-y-strainer.webp",
    section: "strainer-range",
    h1: "High-Pressure Y-Strainer — Class 1500/2500 Forged Body",
    category: "Y-Type Strainers",
    material: "Forged SS316L stainless steel",
    keywords: [
      "high pressure Y-strainer",
      "stainless steel y-strainer",
      "Class 1500 Y-strainer",
      "Class 2500 forged strainer",
      "forged SS316L Y strainer",
    ],
    answerLead:
      'The high-pressure Y-strainer is a forged SS316L industrial pipeline filter for 1/2" to 4" lines rated Class 1500 to 2500, with an integral seat and a blow-down port for in-line cleaning. It protects pumps, meters and control valves in steam, injection and hydroprocessing service where cast bodies are not permitted.',
    useCases: [
      {
        scenario: "Power generation",
        detail:
          "High-pressure steam and condensate lines use forged bodies because Class 1500 and 2500 service rules out cast construction.",
      },
      {
        scenario: "Oil and gas upstream",
        detail:
          "Wellhead, choke and injection lines are filtered ahead of metering and control valves at pressures above Class 900.",
      },
      {
        scenario: "Refinery hydroprocessing",
        detail:
          "Hydrogen and high-pressure process lines need a strainer with no gasketed joint in the flow path to avoid leak paths.",
      },
      {
        scenario: "Chemical high-pressure injection",
        detail:
          "Catalyst and additive injection skids use the blow-down port to flush the screen without breaking the pressure boundary.",
      },
      {
        scenario: "High-pressure RO desalination",
        detail:
          "Reverse-osmosis feed and concentrate lines at 60–80 bar protect membranes and energy-recovery devices from debris.",
      },
    ],
    applications: [
      "Power Generation",
      "Oil & Gas Upstream",
      "Refinery Hydroprocessing",
      "Chemical Injection",
      "RO Desalination",
    ],
    comparison: {
      caption: "Forged high-pressure Y-strainer compared with a cast body Y-strainer",
      oursLabel: "Forged Class 1500/2500",
      alternativeLabel: "Cast body Y-strainer",
      rows: [
        {
          dimension: "Body construction",
          ours:
            "Machined from forged SS316L bar stock, so there are no shrinkage-porosity paths through the pressure boundary.",
          alternative:
            "Cast CF8M body; pressure-boundary soundness depends on casting quality and radiography coverage.",
        },
        {
          dimension: "Pressure class",
          ours:
            "Rated Class 1500 and 2500 with an integral forged seat in sizes from 1/2 inch to 4 inch.",
          alternative:
            "Normally limited to Class 600 and below; higher classes are not standard catalogue items.",
        },
        {
          dimension: "Leak paths",
          ours:
            "Integral seat and welded or threaded ends remove the gasketed seat joint from the flow path.",
          alternative:
            "Seat and cover joints rely on gaskets that see the full differential pressure.",
        },
        {
          dimension: "Cleaning method",
          ours:
            "Blow-down port flushes the screen in line, without breaking the pressure boundary or removing the cover.",
          alternative:
            "Cover must be opened and the screen physically removed for cleaning.",
        },
        {
          dimension: "Best fit",
          ours:
            "Small-bore, high-pressure lines where a failure is a safety event, not a maintenance task.",
          alternative:
            "Utility and low-pressure lines where Class 600 is adequate and budget drives the decision.",
        },
      ],
    },
    priceRange: { low: 190, high: 4200 },
    leadLinks: [
      { slug: "hastelloy-c276-strainer", anchor: "Hastelloy C276 strainer" },
      { slug: "duplex-basket-strainer", anchor: "316L duplex basket strainer" },
    ],
  },
  {
    slug: "automatic-self-cleaning-strainer",
    shortName: "automatic self-cleaning strainer",
    name: "AUTOMATIC SELF-CLEANING STRAINER",
    tag: "MOTORIZED BACKWASH",
    description:
      "Electric actuator with timer or differential pressure control. Automatic backwash cycle with continuous flow during cleaning and PLC integration.",
    specs: [
      { label: "SIZE", value: '2"–48"' },
      { label: "CONTROL", value: "PLC / Manual" },
      { label: "MESH", value: "50–2000 µm" },
      { label: "VOLTAGE", value: "220 / 380 / 480 V" },
      { label: "TRIGGER", value: "Differential pressure switch or timer" },
      { label: "BODY", value: "SS316L / carbon steel epoxy-coated" },
      { label: "BACKWASH", value: "Motorized brush or differential backflush cycle" },
      { label: "SIGNAL", value: "4–20 mA / dry contact to plant SCADA" },
    ],
    image: "/images/products/automatic-self-cleaning-strainer.webp",
    section: "strainer-range",
    h1: "Automatic Self-Cleaning Strainer — Motorized Backwash",
    category: "Automatic Self-Cleaning Strainers",
    material: "SS316L stainless steel",
    keywords: [
      "automatic self-cleaning strainer",
      "motorized backwash strainer",
      "PLC controlled strainer",
      "auto backflush filter",
      "self cleaning water strainer",
    ],
    answerLead:
      "The automatic self-cleaning strainer is a motorized backwash filter for 2 inch to 48 inch pipelines, with 50–2000 micron screens and a 220/380/480 V actuator driven by timer or differential pressure. It cleans its own element on a PLC command, so water treatment, cooling and process lines run without manual basket handling.",
    useCases: [
      {
        scenario: "Water treatment plants",
        detail:
          "Intake and pre-membrane filtration runs unattended, with backwash triggered by differential pressure instead of an operator round.",
      },
      {
        scenario: "Power plant cooling water",
        detail:
          "Circulating-water and service-water lines stay clean without a manual crew entering the screen pit each shift.",
      },
      {
        scenario: "Pulp and paper mills",
        detail:
          "High-fibre process water blinds a basket within hours, so an automatic cycle keeps the line running between planned stops.",
      },
      {
        scenario: "Steel and metal processing",
        detail:
          "Scale and mill-scale solids are flushed on a timed cycle before they reach spray nozzles and heat exchangers.",
      },
      {
        scenario: "Municipal and district systems",
        detail:
          "Remote or unmanned pumping stations use the dry contact output to report backwash events to SCADA.",
      },
    ],
    applications: [
      "Water Treatment",
      "Power Generation",
      "Pulp & Paper",
      "Steel & Metal Processing",
      "Municipal Pumping",
    ],
    comparison: {
      caption:
        "Automatic self-cleaning strainer compared with a manually cleaned duplex strainer",
      oursLabel: "Automatic self-cleaning",
      alternativeLabel: "Manual duplex strainer",
      rows: [
        {
          dimension: "Operator attention",
          ours:
            "Unattended — the actuator starts a backwash cycle on its own and returns to filtering when the cycle ends.",
          alternative:
            "An operator must watch differential pressure, switch chambers and physically clean the dirty basket.",
        },
        {
          dimension: "Cleaning trigger",
          ours:
            "Differential-pressure switch or timer, so cleaning happens at the actual loading point rather than a fixed schedule.",
          alternative:
            "Judgment call from a gauge reading or a fixed maintenance round, which cleans too early or too late.",
        },
        {
          dimension: "Flow during cleaning",
          ours:
            "Continuous — the backwash consumes a small side stream while the main flow keeps passing.",
          alternative:
            "Continuous only while an operator is present to perform the changeover; a missed round means a blinded basket.",
        },
        {
          dimension: "Controls integration",
          ours:
            "PLC/SCADA ready with 4–20 mA and dry-contact signals, 220/380/480 V actuator supply.",
          alternative:
            "None — purely manual lever and cover, no status signal to the control room.",
        },
      ],
    },
    priceRange: { low: 2600, high: 48000 },
    leadLinks: [
      { slug: "duplex-basket-strainer", anchor: "316L duplex basket strainer" },
      { slug: "skid-mounted-filtration-package", anchor: "skid-mounted filtration package" },
    ],
  },
  {
    slug: "hastelloy-c276-strainer",
    shortName: "Hastelloy C276 strainer",
    name: "HASTELLOY C276 STRAINER",
    tag: "EXOTIC ALLOY CORROSION",
    description:
      "Hastelloy C276 wetted parts for aggressive chemical service. Also available in Monel 400, Inconel 625, Alloy 20, and Titanium Gr.2.",
    specs: [
      { label: "MATERIAL", value: "C276 / Alloy 20" },
      { label: "SIZE", value: '1/2"–12"' },
      { label: "RATING", value: "150#–600#" },
      { label: "SERVICE", value: "Acid / Chloride" },
      { label: "ALTERNATIVES", value: "Monel 400, Inconel 625, Alloy 20, Titanium Gr.2" },
      { label: "CERTIFICATION", value: "EN 10204 3.1 with PMI verification" },
      { label: "CONFIGURATION", value: "Y-type, basket or duplex body" },
      { label: "TEST", value: "Hydrostatic shell test at 1.5x rated pressure" },
    ],
    image: "/images/products/hastelloy-c276-strainer.webp",
    section: "strainer-range",
    h1: "Hastelloy C276 Strainer — Corrosion-Resistant Alloy Construction",
    category: "Corrosion-Resistant Alloy Strainers",
    material: "Hastelloy C276 nickel-molybdenum-chromium alloy",
    keywords: [
      "Hastelloy C276 strainer",
      "corrosion resistant strainer",
      "nickel alloy strainer manufacturer",
      "Monel Inconel titanium strainer",
      "chloride service strainer",
    ],
    answerLead:
      'The Hastelloy C276 strainer is a corrosion-resistant pipeline filter with nickel-alloy wetted parts for 1/2" to 12" lines rated 150# to 600#, handling acids, chlorides and hypochlorite where 316L pits or stress-cracks. Chemical, pharmaceutical and offshore operators specify it for aggressive media and sour or seawater service.',
    useCases: [
      {
        scenario: "Chlorinated chemical service",
        detail:
          "Wet chlorine, hypochlorite and chloride-rich streams attack 316L by pitting; C276 stays passive in the same duty.",
      },
      {
        scenario: "Pharmaceutical processing",
        detail:
          "Alloy wetted parts avoid iron and corrosion-product contamination of active-ingredient streams, with 3.1 certification and PMI records.",
      },
      {
        scenario: "Offshore and seawater systems",
        detail:
          "Brine, seawater-lift and produced-water lines see chloride stress-corrosion cracking that austenitic stainless cannot survive.",
      },
      {
        scenario: "Acid handling and storage",
        detail:
          "Sulphuric, hydrochloric and mixed-acid transfer lines use C276 where corrosion rates on 316L exceed 0.1 mm per year.",
      },
      {
        scenario: "Flue gas desulphurization",
        detail:
          "Limestone-gypsum slurry and wash water combine chlorides with low pH, the exact combination C276 was developed for.",
      },
    ],
    applications: [
      "Chemical Plants",
      "Pharmaceutical",
      "Offshore & Marine",
      "Acid Handling",
      "Flue Gas Desulphurization",
    ],
    comparison: {
      caption: "Hastelloy C276 strainer compared with a 316L stainless steel strainer",
      oursLabel: "Hastelloy C276",
      alternativeLabel: "316L stainless steel",
      rows: [
        {
          dimension: "Chloride and pitting resistance",
          ours:
            "PREN of roughly 65, so chlorides, hypochlorite and wet chlorine that pit 316L leave the alloy passive.",
          alternative:
            "PREN of roughly 25; pits and crevice-corrodes once chlorides and temperature rise.",
        },
        {
          dimension: "Media compatibility",
          ours:
            "Sulphuric, hydrochloric and mixed acids, seawater, brine, FGD slurry and sour service.",
          alternative:
            "Neutral and mildly corrosive media such as cooling water, clean steam and dilute caustic.",
        },
        {
          dimension: "Stress-corrosion cracking",
          ours:
            "Molybdenum and tungsten content resists chloride SCC in hot, wet service.",
          alternative:
            "Austenitic 316L is susceptible to chloride SCC above roughly 60 °C.",
        },
        {
          dimension: "Lead time",
          ours:
            "6 to 10 weeks, because alloy mill stock is machined to order with PMI verification.",
          alternative:
            "4 to 6 weeks from standard stock.",
        },
      ],
    },
    priceRange: { low: 950, high: 9800 },
    leadLinks: [
      { slug: "high-pressure-y-strainer", anchor: "high-pressure Y-strainer" },
      { slug: "duplex-basket-strainer", anchor: "316L duplex basket strainer" },
    ],
  },
  {
    slug: "skid-mounted-filtration-package",
    shortName: "skid-mounted filtration package",
    name: "SKID-MOUNTED FILTRATION PACKAGE",
    tag: "PLUG & PLAY SYSTEM",
    description:
      "Complete filtration skid with duplex strainers, isolation valves, pressure gauges, and differential pressure switch, FAT tested before shipment.",
    specs: [
      { label: "CONFIG", value: "Custom Design" },
      { label: "PIPE", value: "DN50–DN600" },
      { label: "VALVES", value: "Manual / Pneumatic" },
      { label: "CERT", value: "FAT Tested" },
      { label: "INSTRUMENTATION", value: "Pressure gauges, differential pressure switch, 4–20 mA option" },
      { label: "BASE FRAME", value: "Carbon steel, hot-dip galvanized or epoxy painted" },
      { label: "PIPING", value: "SS316L, sized to client P&ID and flow rate" },
      { label: "DOCUMENTATION", value: "P&ID, GA drawing, FAT report, EN 10204 3.1 certificates" },
    ],
    image: "/images/products/skid-mounted-filtration-package.webp",
    section: "custom-packages",
    h1: "Skid-Mounted Filtration Package — Plug-and-Play Strainer System",
    category: "Filtration Skid Packages",
    material: "SS316L piping on a carbon steel base frame",
    keywords: [
      "skid mounted filtration package",
      "filtration skid manufacturer",
      "duplex strainer skid",
      "FAT tested filtration skid",
      "custom strainer package EPC",
    ],
    answerLead:
      "The skid-mounted filtration package is a pre-assembled strainer system on a single base frame, combining duplex strainers, isolation valves, pressure gauges and a differential pressure switch with piping sized to the client's line. It arrives FAT tested for chemical, water treatment and offshore projects that need filtration commissioned in days.",
    useCases: [
      {
        scenario: "EPC plant projects",
        detail:
          "A single skid replaces dozens of field welds and instrument connections, so the filtration scope ships as one procurement package.",
      },
      {
        scenario: "Water treatment plants",
        detail:
          "Pre-filtration trains arrive pre-piped with isolation valves and a differential pressure switch, ready to tie into the plant header.",
      },
      {
        scenario: "Offshore and marine",
        detail:
          "Limited deck space and costly offshore labor make a compact, factory-tested skid the practical way to add filtration.",
      },
      {
        scenario: "Chemical plant expansion",
        detail:
          "Brownfield tie-ins get a self-contained package that installs within a short turnaround window.",
      },
    ],
    applications: [
      "EPC Projects",
      "Water Treatment",
      "Offshore & Marine",
      "Chemical Plants",
      "Food & Beverage",
    ],
    comparison: {
      caption: "Skid-mounted filtration package compared with a field-built assembly",
      oursLabel: "Skid-mounted package",
      alternativeLabel: "Field-built filtration assembly",
      rows: [
        {
          dimension: "Installation",
          ours:
            "One lift and tie-in connections; piping, valves and instruments are already assembled and aligned.",
          alternative:
            "Field fabrication, welding, NDE and instrument tubing all happen on site in sequence.",
        },
        {
          dimension: "Site labor",
          ours:
            "Substantially less site labor, since fabrication moves into a controlled shop environment.",
          alternative:
            "Welding, wiring and loop checks consume site man-hours and crane time.",
        },
        {
          dimension: "Test coverage",
          ours:
            "FAT tested as a complete system before shipment, with a test report covering every joint and instrument loop.",
          alternative:
            "Only site testing; integration faults surface during commissioning.",
        },
        {
          dimension: "Schedule risk",
          ours:
            "One delivery milestone and one point of responsibility for the whole filtration scope.",
          alternative:
            "Multiple trades must be sequenced on site, and one delay pushes downstream tasks.",
        },
      ],
    },
    priceRange: { low: 8500, high: 120000 },
    leadLinks: [
      { slug: "wedge-wire-screen-element", anchor: "wedge wire screen element" },
      { slug: "cdu-secondary-loop-backwash-skid", anchor: "CDU automatic backwash filtration skid" },
    ],
  },
  {
    slug: "johnson-wedge-wire-screen-tube",
    shortName: "Johnson wedge wire screen tube",
    name: "JOHNSON WEDGE WIRE SCREEN TUBE",
    tag: "CUSTOM SLOT | 0.05–6MM V-WIRE",
    description:
      "Precision V-profile wedge wire Johnson screen tube for liquid-solid separation, water intake, resin retention, and oilfield filtration, built to client drawings.",
    specs: [
      { label: "MATERIAL", value: "SS304 / SS316L / Duplex 2205" },
      { label: "SLOT", value: "0.05–6.0 mm (±0.05 mm)" },
      { label: "DIAMETER", value: "25–600 mm OD" },
      { label: "LENGTH", value: "Up to 6,000 mm Custom" },
      { label: "PROFILE", value: "V-profile surface wire welded to support rods" },
      { label: "APPLICATION", value: "Water intake, oilfield, resin capture and solids separation" },
      { label: "CLEANING", value: "Backwash and CIP flushable continuous-slot surface" },
      { label: "CERTIFICATION", value: "EN 10204 3.1 mill test certificate" },
    ],
    image: "/images/products/johnson-wedge-wire-screen-tube.webp",
    section: "screen-elements",
    h1: "Johnson Wedge Wire Screen Tube — Profile-Wire Filter Element",
    category: "Johnson Wedge Wire Screen Tubes",
    material: "SS304 / SS316L / Duplex 2205 stainless steel",
    keywords: [
      "Johnson screen tube",
      "wedge wire screen tube",
      "profile wire filter element",
      "stainless steel wedge wire tube",
      "wedge wire screen for water treatment",
    ],
    answerLead:
      "A Johnson wedge wire screen tube is a continuous-slot profile-wire filter element in SS304, SS316L, or Duplex 2205 (25–600 mm OD, 0.05–6.0 mm slot) that separates solids from liquid while keeping a cleanable, non-blinding surface for water treatment, resin capture, and oilfield duties.",
    useCases: [
      {
        scenario: "Water treatment",
        detail:
          "Used for intake, dewatering, media retention and solids separation where a cleanable profile-wire surface is required.",
      },
      {
        scenario: "Oilfield filtration",
        detail:
          "Supplied as a welded screen-tube format for sand control and produced-water separation to client well drawings.",
      },
      {
        scenario: "Resin and media capture",
        detail:
          "Retains ion-exchange resin, activated carbon, and catalyst beds with tight ±0.05 mm slot accuracy.",
      },
      {
        scenario: "OEM strainer internals",
        detail:
          "Provides high collapse strength and smooth V-slot release inside self-cleaning and basket strainer housings.",
      },
    ],
    applications: ["Water Treatment", "Oilfield", "Resin Capture", "Solids Separation"],
    comparison: {
      caption: "Johnson wedge wire screen tube compared with woven wire mesh tube",
      oursLabel: "Johnson wedge wire screen tube",
      alternativeLabel: "Woven wire mesh tube",
      rows: [
        {
          dimension: "Cleaning behavior",
          ours:
            "Continuous V-profile slots release solids cleanly during backwash without trapping fines inside wire intersections.",
          alternative:
            "Mesh weaves retain elongated particles inside pockets and blind progressively.",
        },
        {
          dimension: "Mechanical integrity",
          ours:
            "Every surface wire intersection is resistance-welded to axial support rods for high collapse strength.",
          alternative:
            "Woven cloth requires perforated support cylinders and can shift under high differential pressure.",
        },
        {
          dimension: "Customization",
          ours:
            "Slot, OD, length, flow direction (FOTI/FITO), and flange/threaded ends are fabricated to exact drawings.",
          alternative:
            "Standard mesh counts limit slot tolerance and structural end fittings.",
        },
      ],
    },
    priceRange: { low: 45, high: 2200 },
    leadLinks: [
      { slug: "wedge-wire-screen-element", anchor: "wedge wire screen element" },
      { slug: "cdu-micro-slot-wedge-wire-basket", anchor: "micro-slot wedge wire basket" },
    ],
  },
];

export const productSections: {
  id: ProductSection;
  title: string;
  intro: string;
}[] = [
  {
    id: "ai-datacenter-cooling",
    title: "AI Data Center Liquid Cooling",
    intro:
      "Electropolished 316L automated duplex basket strainers, CDU backwash filtration skids, and 25–100 µm zero-shedding wedge wire baskets for GPU cold-plate and FWS loops.",
  },
  {
    id: "strainer-range",
    title: "Industrial Strainer Range",
    intro:
      "Duplex, Y-type, automatic self-cleaning, and corrosion-resistant alloy strainers for pipelines from 1/2 inch to 48 inch, rated Class 150# to 2500#.",
  },
  {
    id: "screen-elements",
    title: "Wedge Wire Screen Elements",
    intro:
      "Continuous-slot Vee-wire and Johnson screen elements supplied as OEM internals or direct drop-in replacements.",
  },
  {
    id: "custom-packages",
    title: "Engineered Skid Packages",
    intro:
      "Factory-assembled, FAT-tested filtration skids built to client P&IDs for rapid commissioning in industrial and EPC projects.",
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((product) => product.slug === slug);
}

export function getProductsBySection(section: ProductSection): Product[] {
  return products.filter((product) => product.section === section);
}

export const CARD_SPEC_COUNT = 4;
