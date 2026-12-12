/**
 * Product catalogue — single source of truth for /products cards and
 * /products/[slug] detail pages.
 *
 * The first four `specs` of each product are the card grid that /products
 * has always rendered (BODY, SIZE, RATING, MESH …). The detail page renders
 * the full array in a real <table>, so extra rows may be appended below the
 * fourth without changing the hub layout.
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

/**
 * Indicative FOB unit price band in USD, used only for the schema.org
 * AggregateOffer. Industrial strainers are quoted per project; the band
 * reflects the size/rating span each product covers.
 */
export interface PriceRange {
  low: number;
  high: number;
}

/** Hub grouping on /products — one H2 section per value. */
export type ProductSection = "strainer-range" | "screen-elements" | "custom-packages";

export interface Product {
  slug: string;
  /** Card title, unchanged from the original inline array. */
  name: string;
  /** Card badge, unchanged from the original inline array. */
  tag: string;
  /** Card body copy, unchanged from the original inline array. */
  description: string;
  specs: ProductSpec[];
  image: string;
  section: ProductSection;
  /** Detail page H1: product name + core category word. */
  h1: string;
  /** Lowercase noun used in prose and FAQ questions, e.g. "duplex basket strainer". */
  shortName: string;
  /** schema.org Product.category. */
  category: string;
  /** schema.org Product.material. */
  material: string;
  keywords: string[];
  /** 40-60 word answer-first lead rendered directly under the H1. */
  answerLead: string;
  useCases: ProductUseCase[];
  /** Environments list rendered as <ul> under the use cases. */
  applications: string[];
  comparison: ProductComparison;
  priceRange: PriceRange;
}

export const products: Product[] = [
  {
    slug: "duplex-basket-strainer",
    shortName: "duplex basket strainer",
    name: "316L DUPLEX BASKET STRAINER",
    tag: '2" ANSI 150# FLANGED',
    description:
      "Industrial pipeline basket strainer with continuous-flow duplex design, quick-switch diverter valve, investment cast 316L body and perforated screen for 0.5-6mm solids.",
    specs: [
      { label: "BODY", value: "SS316L CF8M" },
      { label: "SIZE", value: '2"-24"' },
      { label: "RATING", value: "150#-600#" },
      { label: "MESH", value: "50-3000μ" },
      { label: "CONNECTION", value: "ANSI B16.5 RF flanged / DIN EN 1092-1" },
      { label: "SCREEN", value: "Perforated basket 0.5-6mm, optional mesh lining" },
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
      "pipeline basket strainer",
      "duplex strainer manufacturer",
      "stainless steel duplex strainer price",
      "2 inch duplex basket strainer chemical plant",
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
      {
        scenario: "Flanged pipeline service",
        detail:
          "The flanged basket strainer format fits process piping where an industrial basket strainer must be isolated, opened and cleaned without stopping the parallel chamber.",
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
          dimension: "Maintenance labour",
          ours:
            "Cleaning happens during production with one operator; no shutdown permit or restart checklist.",
          alternative:
            "Every cleaning consumes a scheduled stop, a permit and restart labour on the affected line.",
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
  },
  {
    slug: "wedge-wire-screen-element",
    shortName: "wedge wire screen element",
    name: "WEDGE WIRE SCREEN ELEMENT",
    tag: "CONTINUOUS SLOT 0.1MM-6MM",
    description:
      "Vee-wire profile welded to support rods. High open area for maximum flow. Non-clogging for high-solids streams.",
    specs: [
      { label: "MATERIAL", value: "SS316L/304" },
      { label: "SLOT", value: "0.05-6mm" },
      { label: "OD", value: "25-600mm" },
      { label: "LENGTH", value: "Custom" },
      { label: "PROFILE", value: "Vee-wire V / wedge, welded to support rods" },
      { label: "OPEN AREA", value: "Up to 60%" },
      { label: "TOLERANCE", value: "±0.05mm slot" },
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
      "wedge wire screen for mining",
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
          dimension: "Clogging behaviour",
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
      { label: "SIZE", value: '1/2"-4"' },
      { label: "RATING", value: "1500#-2500#" },
      { label: "END", value: "SW/NPT/FLG" },
      { label: "SEAT", value: "Integral forged seat, no gasket joint in the flow path" },
      { label: "SCREEN", value: "Perforated 0.8-3mm, optional mesh lining" },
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
      "industrial pipeline Y-strainer",
      "pipeline Y strainer",
      "flanged Y strainer",
      "Class 1500 Y-strainer",
      "Class 2500 forged strainer",
      "forged SS316L Y strainer",
      "blow-down Y strainer",
      "high pressure pipeline strainer supplier",
    ],
    answerLead:
      'The high-pressure Y-strainer is a stainless steel Y-strainer and forged SS316L industrial pipeline filter for 1/2" to 4" lines rated Class 1500 to 2500, with an integral seat and a blow-down port for in-line cleaning. It protects pumps, meters and control valves in steam, injection and hydroprocessing service where cast bodies are not permitted.',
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
        scenario: "Water treatment high-pressure RO",
        detail:
          "Reverse-osmosis feed and concentrate lines at 60-80 bar protect membranes and energy-recovery devices from debris.",
      },
      {
        scenario: "Stainless steel pipeline service",
        detail:
          "A stainless steel Y-strainer protects compact process piping where a flanged or threaded inline screen must be cleaned through the blow-down connection.",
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
          dimension: "Relative cost",
          ours:
            "Higher material and machining cost per unit, driven by forged stock and 100% machining.",
          alternative:
            "Lower purchase price at the same nominal size, which is why it dominates low-pressure service.",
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
  },
  {
    slug: "automatic-self-cleaning-strainer",
    shortName: "automatic self-cleaning strainer",
    name: "AUTOMATIC SELF-CLEANING STRAINER",
    tag: "MOTORIZED BACKWASH",
    description:
      "Electric actuator with timer control. Automatic backwash cycle. Continuous flow during cleaning. PLC integration ready.",
    specs: [
      { label: "SIZE", value: '2"-48"' },
      { label: "CONTROL", value: "PLC/Manual" },
      { label: "MESH", value: "50-2000μ" },
      { label: "VOLTAGE", value: "220/380/480V" },
      { label: "TRIGGER", value: "Differential pressure switch or timer" },
      { label: "BODY", value: "SS316L / carbon steel epoxy-coated" },
      { label: "BACKWASH", value: "Motorized brush or differential backflush cycle" },
      { label: "SIGNAL", value: "4-20mA / dry contact to plant SCADA" },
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
      "2 inch to 48 inch automatic strainer",
    ],
    answerLead:
      "The automatic self-cleaning strainer is a motorized backwash filter for 2 inch to 48 inch pipelines, with 50-2000 micron screens and a 220/380/480 V actuator driven by timer or differential pressure. It cleans its own element on a PLC command, so water treatment, cooling and process lines run without manual basket handling.",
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
            "Judgement call from a gauge reading or a fixed maintenance round, which cleans too early or too late.",
        },
        {
          dimension: "Flow during cleaning",
          ours:
            "Continuous — the backwash consumes a small side stream while the main flow keeps passing.",
          alternative:
            "Continuous only while an operator is present to perform the changeover; a missed round means a blinded basket.",
        },
        {
          dimension: "Routine labour",
          ours:
            "Near zero per shift; annual actuator and seal inspection plus periodic screen check.",
          alternative:
            "Recurring basket removal and cleaning labour every shift on high-solids streams.",
        },
        {
          dimension: "Controls integration",
          ours:
            "PLC/SCADA ready with 4-20 mA and dry-contact signals, 220/380/480 V actuator supply.",
          alternative:
            "None — purely manual lever and cover, no status signal to the control room.",
        },
        {
          dimension: "Capital cost",
          ours:
            "Higher upfront cost for the actuator, controls and larger body envelope.",
          alternative:
            "Lower purchase price, with the difference paid back in operating labour over the service life.",
        },
      ],
    },
    priceRange: { low: 2600, high: 48000 },
  },
  {
    slug: "hastelloy-c276-strainer",
    shortName: "Hastelloy C276 strainer",
    name: "HASTELLOY C276 STRAINER",
    tag: "EXOTIC ALLOY CORROSION",
    description:
      "Hastelloy C276 wetted parts. For aggressive chemical service. Also available in Monel, Inconel, and Titanium.",
    specs: [
      { label: "MATERIAL", value: "C276/ALLOY 20" },
      { label: "SIZE", value: '1/2"-12"' },
      { label: "RATING", value: "150#-600#" },
      { label: "SERVICE", value: "Acid/Chloride" },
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
      "exotic alloy basket strainer",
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
        scenario: "Flue gas desulphurisation",
        detail:
          "Limestone-gypsum slurry and wash water combine chlorides with low pH, the exact combination C276 was developed for.",
      },
    ],
    applications: [
      "Chemical Plants",
      "Pharmaceutical",
      "Offshore & Marine",
      "Acid Handling",
      "Flue Gas Desulphurisation",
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
          dimension: "Relative material cost",
          ours:
            "Three to five times the wetted-material cost of 316L, driven by nickel and molybdenum content.",
          alternative:
            "Baseline cost; the default for clean water and non-aggressive chemicals.",
        },
        {
          dimension: "Lead time",
          ours:
            "6 to 10 weeks, because alloy mill stock is not held as shelf inventory.",
          alternative:
            "4 to 6 weeks from standard stock.",
        },
        {
          dimension: "When to specify",
          ours:
            "When 316L shows pitting, SCC, or a measured corrosion rate above 0.1 mm per year.",
          alternative:
            "Whenever the service is proven benign — overspecifying alloy is pure cost with no benefit.",
        },
      ],
    },
    priceRange: { low: 950, high: 9800 },
  },
  {
    slug: "skid-mounted-filtration-package",
    shortName: "skid-mounted filtration package",
    name: "SKID-MOUNTED FILTRATION PACKAGE",
    tag: "PLUG & PLAY SYSTEM",
    description:
      "Complete filtration skid with duplex strainers, isolation valves, pressure gauges, and differential pressure switch.",
    specs: [
      { label: "CONFIG", value: "Custom Design" },
      { label: "PIPE", value: "Any Size" },
      { label: "VALVES", value: "Manual/Pneumatic" },
      { label: "CERT", value: "FAT Tested" },
      { label: "INSTRUMENTATION", value: "Pressure gauges, differential pressure switch, 4-20 mA option" },
      { label: "BASE FRAME", value: "Carbon steel, hot-dip galvanised or painted" },
      { label: "PIPING", value: "SS316L, sized to client P&ID and flow rate" },
      { label: "DOCUMENTATION", value: "P&ID, GA drawing, FAT report, 3.1 material certificates" },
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
      "plug and play filtration system",
      "FAT tested filtration skid",
      "custom strainer package EPC",
    ],
    answerLead:
      "The skid-mounted filtration package is a pre-assembled strainer system on a single base frame, combining duplex strainers, isolation valves, pressure gauges and a differential pressure switch with piping sized to the client's line. It arrives FAT tested for chemical, water treatment and offshore projects that need filtration commissioned in days, not weeks.",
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
          "Limited deck space and costly offshore labour make a compact, factory-tested skid the only practical way to add filtration.",
      },
      {
        scenario: "Chemical plant expansion",
        detail:
          "Brownfield tie-ins get a self-contained package that can be installed during a short shutdown window.",
      },
      {
        scenario: "Food and beverage",
        detail:
          "Hygienic CIP-ready skids with SS316L piping and full material traceability for audit and product-contact compliance.",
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
            "One lift and four tie-in connections; piping, valves and instruments are already assembled and aligned.",
          alternative:
            "Field fabrication, welding, NDT and instrument tubing all happen on site in sequence.",
        },
        {
          dimension: "Site labour",
          ours:
            "Roughly 70% less site labour, since the work moves into a controlled shop environment.",
          alternative:
            "Welding, wiring and loop checks consume site man-hours and crane time.",
        },
        {
          dimension: "Test coverage",
          ours:
            "FAT tested as a complete system before shipment, with a test report covering every joint and instrument loop.",
          alternative:
            "Only site testing; integration faults surface during commissioning, when access is worst.",
        },
        {
          dimension: "Footprint",
          ours:
            "Engineered layout on a common base frame, sized for the available plot and access routes.",
          alternative:
            "Layout dictated by existing space and field routing, often with wasted clearance.",
        },
        {
          dimension: "Schedule risk",
          ours:
            "One delivery milestone and one point of responsibility for the whole filtration scope.",
          alternative:
            "Multiple trades must be sequenced on site, and one delay pushes every downstream task.",
        },
        {
          dimension: "Change handling",
          ours:
            "Design frozen and documented at FAT; later changes are a documented revision, not field rework.",
          alternative:
            "Late changes mean cutting, re-welding and re-testing already-installed pipework.",
        },
      ],
    },
    priceRange: { low: 8500, high: 120000 },
  },
   {
     slug: "johnson-wedge-wire-screen-tube",
     shortName: "Johnson wedge wire screen tube",
     name: "JOHNSON WEDGE WIRE SCREEN TUBE",
     tag: "CUSTOM SLOT | SUPPLIER DATA PENDING",
     description:
       "Fine-mesh wedge wire Johnson screen tube for liquid and solids separation. Slot, diameter, length, material grade and certification are confirmed against the supplier drawing before quotation.",
     specs: [
       { label: "MATERIAL", value: "304 / 316L — supplier confirmation pending" },
       { label: "SLOT", value: "Supplier drawing required" },
       { label: "DIAMETER", value: "Custom — supplier confirmation pending" },
       { label: "LENGTH", value: "Custom — supplier confirmation pending" },
       { label: "PROFILE", value: "V-profile wire and support rods" },
       { label: "APPLICATION", value: "Water, oilfield, resin capture and solids separation" },
       { label: "CLEANING", value: "Backwash or application-specific cleaning" },
       { label: "CERTIFICATION", value: "Supplier confirmation pending" },
     ],
     image: "/images/products/johnson-wedge-wire-screen-tube.webp",
     section: "screen-elements",
     h1: "Johnson Wedge Wire Screen Tube — Profile-Wire Filter Element",
     category: "Johnson Wedge Wire Screen Tubes",
     material: "304 / 316L stainless steel — supplier confirmation pending",
     keywords: [
       "Johnson screen tube",
       "wedge wire screen tube",
       "profile wire filter element",
       "stainless steel wedge wire tube",
       "fine mesh strainer",
       "wedge wire screen for water treatment",
       "oilfield Johnson screen pipe",
     ],
     answerLead:
       "A Johnson wedge wire screen tube is a fine-mesh strainer screen and profile-wire filter element that separates solids from liquid while retaining an open, cleanable slot surface. Final material, slot opening, diameter, length and certification are confirmed from the supplier drawing for each order.",
     useCases: [
       {
         scenario: "Water treatment",
         detail: "Used for intake, dewatering, media retention and solids separation where a cleanable profile-wire surface is required.",
       },
       {
         scenario: "Oilfield filtration",
         detail: "Supplied as a screen-tube format for sand control and produced-water separation, subject to supplier drawing review.",
       },
       {
         scenario: "Resin and media capture",
         detail: "Supports resin capture and process-media retention when the slot and support configuration match the application.",
       },
       {
         scenario: "Fine-mesh strainer service",
         detail: "Provides a cleanable wedge wire screen surface for fine-mesh strainer duty when the supplier-confirmed slot matches the required separation point.",
       },
     ],
     applications: ["Water Treatment", "Oilfield", "Resin Capture", "Solids Separation"],
     comparison: {
       caption: "Johnson wedge wire screen tube compared with woven mesh",
       oursLabel: "Johnson wedge wire screen tube",
       alternativeLabel: "Woven mesh tube",
       rows: [
         {
           dimension: "Cleaning behaviour",
           ours: "Profile-wire slots are designed for cleanable surface filtration; final cleaning method is application-specific.",
           alternative: "Mesh openings can retain fines within the weave and require application-specific cleaning.",
         },
         {
           dimension: "Configuration",
           ours: "Slot, diameter, length, end treatment and material are confirmed from the supplier drawing.",
           alternative: "Standard mesh and tube dimensions may limit the available fit or slot selection.",
         },
       ],
     },
     priceRange: { low: 0, high: 0 },
   },
 ];

export const productSections: { id: ProductSection; title: string; intro: string }[] = [
  {
    id: "strainer-range",
    title: "Strainer Range",
    intro:
      "Duplex, Y-type, automatic and alloy strainers for pipelines from 1/2 inch to 48 inch, rated 150# to 2500#.",
  },
  {
    id: "screen-elements",
    title: "Screen Elements",
    intro:
      "Wedge wire and profile screen elements supplied as drop-in replacements or as original equipment for OEM housings.",
  },
  {
    id: "custom-packages",
    title: "Custom Packages",
    intro:
      "Engineered, factory-tested filtration skids built to a client P&ID, delivered as a single installation package.",
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((product) => product.slug === slug);
}

export function getProductsBySection(section: ProductSection): Product[] {
  return products.filter((product) => product.section === section);
}

/** Number of spec cells the /products card grid has always shown. */
export const CARD_SPEC_COUNT = 4;
