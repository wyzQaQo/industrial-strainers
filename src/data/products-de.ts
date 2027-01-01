import type { Product, ProductSection } from "./products";

export type ProductTranslation = Pick<
  Product,
  | "name"
  | "tag"
  | "h1"
  | "shortName"
  | "category"
  | "material"
  | "description"
  | "answerLead"
  | "specs"
  | "useCases"
  | "applications"
  | "comparison"
  | "leadLinks"
>;

export const sectionsDe: Record<ProductSection, { title: string; intro: string }> = {
  "ai-datacenter-cooling": {
    title: "KI-Rechenzentrum Flüssigkeitskühlung",
    intro:
      "Elektropolierte 316L Automatik-Doppelfilter, CDU-Rückspül-Skids und faserfreie 25–100 µm Spaltsiebkörbe für GPU-Kühlplatten und FWS-Kreisläufe.",
  },
  "strainer-range": {
    title: "Industrie-Filterprogramm",
    intro:
      "Doppelfilter, Y-Schmutzfänger, Automatikfilter und korrosionsbeständige Legierungsfilter für DN15 bis DN1200 (Class 150# bis 2500#).",
  },
  "screen-elements": {
    title: "Spaltsiebelemente",
    intro:
      "V-Profil-Spaltsiebzylinder und Johnson-Siebrohre als OEM-Erstausrüstung oder passgenaue Ersatzkörbe.",
  },
  "custom-packages": {
    title: "Kundenspezifische Filter-Skids",
    intro:
      "Werksmontierte, FAT-geprüfte Filtrations-Skids nach Kunden-R&I für die schnelle Inbetriebnahme in Anlagen- und EPC-Projekten.",
  },
};

export const productsDe: Record<string, ProductTranslation> = {
  "ai-datacenter-liquid-cooling-duplex-strainer": {
    name: "KI-RECHENZENTRUM AUTOMATIK-DOPPELFILTER",
    tag: "ELEKTROPOLIERT 316L | 25–100 µm",
    h1: "Automatischer 316L Doppelfilter für KI-Flüssigkeitskühlung",
    shortName: "KI-Rechenzentrum Automatik-Doppelfilter",
    category: "KI-Rechenzentrum Flüssigkeitskühlung Doppelfilter",
    material: "Elektropolierter Edelstahl SS316L (Ra ≤ 0,4 µm)",
    description:
      "Elektropolierter 316L Automatik-Doppelfilter für Direct-to-Chip-GPU-Kühlkreise und CDU-Verteiler mit elektrischem Umschaltantrieb und 25–100 µm Spaltsiebkörben.",
    answerLead:
      "Der automatische 316L Doppelfilter für KI-Rechenzentren kombiniert zwei elektropolierte Kammern (Ra ≤ 0,4 µm), einen elektrischen Umschaltantrieb und 25–100 µm Spaltsiebkörbe für DN50–DN300. Er schützt GPU-Kühlplatten und CDU-Wärmetauscher mit unterbrechungsfreier Umschaltung.",
    specs: [
      { label: "GEHÄUSE", value: "SS316L elektropoliert (Ra ≤ 0,4 µm)" },
      { label: "NENNWEITE", value: 'DN50–DN300 (2"–12")' },
      { label: "FILTERFEINHEIT", value: "25–100 µm Spaltsieb" },
      { label: "ANTRIEB", value: "24 V DC / 230 V AC Modbus" },
      { label: "DRUCKSTUFE", value: "PN16 / ASME Class 150#" },
      { label: "KÜHLMITTEL", value: "PG25 / EG25 Glykol-Wasser & DI-Wasser" },
      { label: "ANSCHLÜSSE", value: "DIN EN 1092-1, ASME B16.5 RF oder Tri-Clamp" },
      { label: "PRÜFUNG", value: "1,5x Hydrostatik + Helium-Dichtheitsprüfung + EN 10204 3.1" },
    ],
    useCases: [
      {
        scenario: "Direct-to-Chip GPU-Kühlkreisläufe",
        detail:
          "Hält Elastomerabrieb, Flussmittelreste und Oxidpartikel ab 25–50 µm zurück, bevor enge Mikrokanäle der GPU-Kühlplatten verstopfen.",
      },
      {
        scenario: "Sekundärverteiler an CDU-Einheiten",
        detail:
          "Differenzdrucktransmitter schalten automatisch auf die Reservekammer um, sodass Wartung ohne Unterbrechung der Kühlleistung erfolgt.",
      },
      {
        scenario: "PG25-Glykol- und Reinstwasserkreise",
        detail:
          "Elektropolierte 316L Oberflächen (Ra ≤ 0,4 µm) mit peroxidvernetzten EPDM- oder FKM-Dichtungen verhindern Ionenauswaschung und Biofilm.",
      },
      {
        scenario: "GLT- & BMS-Anbindung",
        detail:
          "Native Modbus TCP/RTU- und 4–20 mA-Signale melden Filterbeladung, Ventilstellung und Umschaltungen direkt an die Gebäudeleittechnik.",
      },
    ],
    applications: [
      "KI-Trainingscluster",
      "Direct-to-Chip-Kühlung",
      "CDU-Sekundärkreise",
      "Hyperscale-Rechenzentren",
      "HPC-Anlagen",
    ],
    comparison: {
      caption: "Automatischer 316L Doppelfilter im Vergleich zu Einweg-Kerzenfiltern",
      oursLabel: "Automatischer 316L Doppelfilter",
      alternativeLabel: "Einweg-Kerzenfiltergehäuse",
      rows: [
        {
          dimension: "Umschaltung ohne Stillstand",
          ours:
            "Der elektrische Antrieb schaltet bei definiertem Differenzdruck stoßfrei auf den Reservekorb um.",
          alternative:
            "Erfordert manuelles Absperren, Entlüften und hohen Bedienaufwand beim Kartuschenwechsel.",
        },
        {
          dimension: "Faserfreiheit & Medienreinheit",
          ours:
            "Geschweißter 316L Spaltsiebkorb ohne Fasermigration oder Bindemittel im Glykol-Kühlmittel.",
          alternative:
            "Polypropylen-Kerzen können Fasern freisetzen und erzeugen laufend Verbrauchsmüll.",
        },
        {
          dimension: "Differenzdruckstabilität",
          ours:
            "Anfangsdruckverlust unter 0,08 bar bei Nenndurchfluss reduziert den Pumpenstrombedarf der CDU.",
          alternative:
            "Höherer Ausgangsdruckverlust mit steilem Anstieg bei beginnender Verblockung.",
        },
        {
          dimension: "Lebenszykluskosten",
          ours:
            "Ultraschallreinigbare Metallkörbe arbeiten über Jahre ohne laufende Nachkaufkosten.",
          alternative:
            "Wiederkehrende Kartuschen-, Kühlmittelverlust- und Wartungskosten jedes Quartal.",
        },
      ],
    },
    leadLinks: [
      { slug: "cdu-secondary-loop-backwash-skid", anchor: "CDU Automatik-Rückspül-Filter-Skid" },
      { slug: "cdu-micro-slot-wedge-wire-basket", anchor: "Mikrospaltsieb-Filterkorb für CDU-Kreise" },
    ],
  },
  "cdu-secondary-loop-backwash-skid": {
    name: "CDU AUTOMATIK-RÜCKSPÜL-SKID",
    tag: "N+1 DOPPELSTRANG | SPS / MODBUS",
    h1: "CDU Automatik-Rückspül-Filter-Skid für KI-Rechenzentren",
    shortName: "CDU Automatik-Rückspül-Filter-Skid",
    category: "KI-Rechenzentrum Rückspül-Skids",
    material: "SS316L Prozessverrohrung auf beschichtetem Grundrahmen",
    description:
      "Werksmontiertes N+1 Rückspül-Filter-Skid für Facility Water Systems (FWS) und CDU-Primärkreise in Hyperscale-Rechenzentren inklusive SPS-Schaltschrank und BMS-Schnittstelle.",
    answerLead:
      "Das CDU Automatik-Rückspül-Skid ist ein werkseitig FAT-geprüftes N+1 SS316L Filtrationsmodul für 50–1.200 m³/h bei 25–200 µm mit SPS-Steuerung und Modbus TCP/BACnet. Es schützt Plattenwärmetauscher in FWS- und CDU-Primärkreisen ohne Betriebsunterbrechung.",
    specs: [
      { label: "DURCHFLUSS", value: "50–1.200 m³/h" },
      { label: "FEINHEIT", value: "25–200 µm Rückspülung" },
      { label: "REDUNDANZ", value: "N+1 Doppelstrang-Skid" },
      { label: "STEUERUNG", value: "SPS + Modbus TCP / BACnet" },
      { label: "MEDIENBERÜHRT", value: "SS316L gebeizt, passiviert & orbitalgeschweißt" },
      { label: "ARMATUREN", value: "Elektrische / pneumatische Absperr- & Spülventile" },
      { label: "INSTRUMENTIERUNG", value: "dP-Transmitter, RTD-Sensor, Strömungswächter, Entlüfter" },
      { label: "AUSLIEFERUNG", value: "100 % FAT-geprüft, hydrostatisch & funktionsgetestet" },
    ],
    useCases: [
      {
        scenario: "Facility Water Systems (FWS) Hauptverteiler",
        detail:
          "Entfernt Kühlturmschlamm, Eisenoxide und Schwebstoffe vor gelöteten Plattenwärmetauschern in Reihen- und Rack-CDUs.",
      },
      {
        scenario: "Modulare & vorgefertigte Rechenzentrums-Technikräume",
        detail:
          "Einteiliger Skid wird fertig verrohrt, druckgeprüft und verdrahtet geliefert und verkürzt die Montagezeit auf der Baustelle deutlich.",
      },
      {
        scenario: "Inbetriebnahmespülung geschlossener Kreise",
        detail:
          "Die automatische Nebenstrom-Rückspülung trägt Montagerückstände und Zunder ohne hunderte Beutelfilterwechsel aus.",
      },
      {
        scenario: "Unbemannter 24/7-Dauerbetrieb",
        detail:
          "Differenzdruckgesteuerte Rückspülzyklen und N+1-Redundanz sichern volle Kühlleistung rund um die Uhr.",
      },
    ],
    applications: [
      "Facility Water Systems (FWS)",
      "CDU-Primärwärmetauscher",
      "Hyperscale-KI-Campus",
      "Vorgefertigte Kühlmodule",
      "Fernkälteanlagen",
    ],
    comparison: {
      caption: "CDU Automatik-Rückspül-Skid im Vergleich zu manuellen Beutelfilter-Batterien",
      oursLabel: "Automatik-Rückspül-Skid",
      alternativeLabel: "Manuelle Beutelfilter-Batterie",
      rows: [
        {
          dimension: "Verfügbarkeit im Dauerbetrieb",
          ours:
            "Selbstreinigende Rückspülzyklen halten den Differenzdruck stabil, ohne Druckbehälter zu öffnen.",
          alternative:
            "Einzelne Gehäuse müssen manuell abgesperrt, entleert und mit neuen Filterbeuteln bestückt werden.",
        },
        {
          dimension: "Baustellenmontage & Inbetriebnahme",
          ours:
            "FAT-geprüft als anschlussfertiges Modul mit definierten Flansch- und BMS-Schnittstellen.",
          alternative:
            "Erfordert Einzelverrohrung, Armaturenbeschaffung und SPS-Integration vor Ort.",
        },
        {
          dimension: "Kühlmittelverlust & Abfall",
          ours:
            "Kurze Rückspülimpulse mit minimalem Spülvolumen und ohne Einweg-Filterbeutelabfall.",
          alternative:
            "Jeder Beutelwechsel verursacht Flüssigkeitsverlust und kontaminierten Abfall.",
        },
        {
          dimension: "BMS-Transparenz",
          ours:
            "Echtzeitdaten zu Differenzdruck, Rückspülzyklen und Störungen über Modbus TCP oder BACnet IP.",
          alternative:
            "Standardmäßig nur lokale Manometer ohne Fernüberwachung.",
        },
      ],
    },
    leadLinks: [
      { slug: "ai-datacenter-liquid-cooling-duplex-strainer", anchor: "KI-Rechenzentrum Automatik-Doppelfilter" },
      { slug: "cdu-micro-slot-wedge-wire-basket", anchor: "Mikrospaltsieb-Filterkorb für CDU-Kreise" },
    ],
  },
  "cdu-micro-slot-wedge-wire-basket": {
    name: "MIKROSPALTSIEB-FILTERKORB FÜR CDU",
    tag: "25–100 µm PRÄZISIONSSPALT | FASERFREI",
    h1: "Elektropolierter 316L Mikrospaltsieb-Filterkorb für CDU-Kühlkreise",
    shortName: "Mikrospaltsieb-Filterkorb für CDU-Kreise",
    category: "Rechenzentrum Mikrospaltsieb-Elemente",
    material: "Elektropolierter Edelstahl SS316L",
    description:
      "Elektropolierter 316L Mikrospaltsieb-Ersatzkorb für Direct-to-Chip-Flüssigkeitskühlung mit 25–100 µm Spaltgenauigkeit, absoluter Faserfreiheit und Ultraschallreinigbarkeit.",
    answerLead:
      "Der elektropolierte 316L Mikrospaltsieb-Filterkorb bietet eine kontinuierliche Spaltweite von 25–100 µm (±5 µm) ohne Faserabgabe für CDU-Doppelfilter. Das wiederverwendbare Element hält bis zu 10 bar Differenzdruck stand und ist ultraschallreinigbar.",
    specs: [
      { label: "WERKSTOFF", value: "SS316L / Duplex 2205" },
      { label: "SPALTWEITE", value: "25–100 µm (±5 µm)" },
      { label: "OBERFLÄCHE", value: "Elektropoliert Ra ≤ 0,4 µm" },
      { label: "DIFFERENZDRUCK", value: "Bis 10 bar Kollapsfestigkeit" },
      { label: "SCHWEISSUNG", value: "Kontinuierliches V-Profil auf Längsstäben" },
      { label: "REINIGUNG", value: "Rückspül- und Ultraschallbad-geeignet" },
      { label: "PASSFORM", value: "OEM-kompatibel für Doppel- & Einfachfilter" },
      { label: "NACHWEISE", value: "EN 10204 3.1 + Reinstwasser-Partikelprüfung" },
    ],
    useCases: [
      {
        scenario: "Schutz von GPU-Kühlplatten-Mikrokanälen",
        detail:
          "Starre V-Spalte halten Feststoffe größer 25–50 µm zuverlässig zurück, ohne dass ein Filtermedium nachgibt.",
      },
      {
        scenario: "Nachrüstung bestehender OEM-Doppelfilter",
        detail:
          "Individuelle Dichtringe, Bügelgriffe und O-Ring-Sitze passen direkt in vorhandene Edelstahlgehäuse.",
      },
      {
        scenario: "Feinfiltration von Glykol & DI-Wasser",
        detail:
          "Passiviert, ultraschallgereinigt und sauber verpackt geliefert — frei von Bearbeitungsölen und Metallspänen.",
      },
      {
        scenario: "Abfallfreie Wartungskonzepte",
        detail:
          "Wechselkörbe lassen sich in Minuten tauschen und im Ultraschallbad auf neuwertigen Durchfluss regenerieren.",
      },
    ],
    applications: [
      "GPU-Kühlplattenkreise",
      "CDU-Filter-Nachrüstung",
      "Inhibierte Glykolkreise",
      "Reinstwasser-Kreisläufe",
      "Halbleiter-Haustechnik",
    ],
    comparison: {
      caption: "Elektropolierter Mikrospaltsiebkorb im Vergleich zu Drahtgewebe",
      oursLabel: "Mikrospaltsiebkorb",
      alternativeLabel: "Drahtgewebe-Auskleidung",
      rows: [
        {
          dimension: "Verstopfungsverhalten",
          ours:
            "Zweipunktkontakt im V-Spalt verhindert tiefes Festsetzen und erlaubt schnelle Rückspülung.",
          alternative:
            "Feinpartikel setzen sich dauerhaft in Gewebekreuzungen fest und senken die freie Fläche.",
        },
        {
          dimension: "Mechanische Festigkeit",
          ours:
            "Selbsttragend geschweißter Spaltsiebzylinder bis 10 bar ohne Verformung.",
          alternative:
            "Feines Gewebe erfordert Stützkörbe und neigt bei Druckstößen zu Rissen.",
        },
        {
          dimension: "Oberflächenhygiene",
          ours:
            "Elektropolierte Oberfläche Ra ≤ 0,4 µm minimiert Korrosionskeime und Belagsbildung.",
          alternative:
            "Gewebespalten bilden Toträume, die sich nur schwer ausspülen lassen.",
        },
        {
          dimension: "Standzeit",
          ours:
            "Wiederverwendbare Edelstahlkonstruktion über 5–10+ Betriebsjahre.",
          alternative:
            "Häufiger Austausch nach Verblockung oder mechanischer Beschädigung beim Bürsten.",
        },
      ],
    },
    leadLinks: [
      { slug: "ai-datacenter-liquid-cooling-duplex-strainer", anchor: "KI-Rechenzentrum Automatik-Doppelfilter" },
      { slug: "cdu-secondary-loop-backwash-skid", anchor: "CDU Automatik-Rückspül-Filter-Skid" },
    ],
  },
  "duplex-basket-strainer": {
    name: "316L DOPPELFILTER (KORBFILTER)",
    tag: 'DN50–DN600 | ANSI 150#–600#',
    h1: "316L Industrie-Doppelfilter — ANSI 150# Flanschausführung",
    shortName: "316L Doppelfilter",
    category: "Industrie-Doppelfilter",
    material: "Edelstahl SS316L CF8M",
    description:
      "Industrieller Doppelkorbfilter für kontinuierlichen Durchfluss mit integriertem Umschaltventil, 316L Feingussgehäuse und Siebkorb für 0,5–6 mm Feststoffe.",
    answerLead:
      "Der 316L Doppelfilter ist ein Zweikammer-Rohrleitungsfilter aus Edelstahl CF8M mit integriertem Umschaltventil für DN50 bis DN600 (Class 150# bis 600#). Chemieanlagen, Raffinerien und Wasserwerke reinigen den Siebkorb ohne Unterbrechung der Hauptleitung.",
    specs: [
      { label: "GEHÄUSE", value: "SS316L CF8M" },
      { label: "NENNWEITE", value: 'DN50–DN600 (2"–24")' },
      { label: "DRUCKSTUFE", value: "Class 150#–600# / PN16–PN100" },
      { label: "FEINHEIT", value: "50–3000 µm" },
      { label: "ANSCHLUSS", value: "ASME B16.5 RF / DIN EN 1092-1 Flansch" },
      { label: "SIEBKORB", value: "Lochblech 0,5–6 mm, optional Gewebe- oder Spaltsieb" },
      { label: "REGELWERK", value: "API 6D / PED 2014/68/EU Modul H" },
      { label: "PRÜFUNG", value: "Hydrostatische Gehäuseprüfung bei 1,5x Nenndruck" },
    ],
    useCases: [
      {
        scenario: "Chemieanlagen",
        detail:
          "Kontinuierliche Reaktorzuläufe und Kühlwasserkreise laufen im 24/7-Betrieb weiter, während die zweite Kammer gereinigt wird.",
      },
      {
        scenario: "Raffinerien",
        detail:
          "Schützt Pumpen, Zähler und Wärmetauscher vor Schweißperlen und Koksfeinanteilen ohne Anlagenabstellung.",
      },
      {
        scenario: "Wasseraufbereitung",
        detail:
          "Sichert Membranen und Dosieranlagen in Rohwasser- und Rückspülleitungen bei ununterbrochenem Betrieb.",
      },
      {
        scenario: "Kraftwerkstechnik",
        detail:
          "Filtriert Kühlwasser- und Kondensatleitungen ohne Leistungsreduktion bei der Filterwartung.",
      },
    ],
    applications: [
      "Chemieanlagen",
      "Raffinerien",
      "Wasseraufbereitung",
      "Kraftwerkstechnik",
      "Zellstoff & Papier",
    ],
    comparison: {
      caption: "Doppelfilter im Vergleich zu einem Einfachkorbfilter",
      oursLabel: "Doppelfilter (Duplex)",
      alternativeLabel: "Einfachfilter (Simplex)",
      rows: [
        {
          dimension: "Durchfluss bei Reinigung",
          ours:
            "Unterbrechungsfrei — das Umschaltventil leitet den Strom während der Reinigung in die zweite Kammer.",
          alternative:
            "Leitung muss abgesperrt und entleert werden, bevor der Deckel geöffnet werden kann.",
        },
        {
          dimension: "Umschaltzeit",
          ours:
            "Unter 30 Sekunden über Handhebel oder Schneckengetriebe ohne Spül- oder Anfahrprozedur.",
          alternative:
            "15 bis 45 Minuten pro Reinigungszyklus inklusive Freischaltung und Wiederanfahren.",
        },
        {
          dimension: "Wartungsaufwand",
          ours:
            "Reinigung im laufenden Betrieb durch einen Bediener ohne Abstellgenehmigung.",
          alternative:
            "Jede Reinigung erfordert ein Wartungsfenster und zusätzlichen Personalaufwand.",
        },
        {
          dimension: "Optimaler Einsatz",
          ours:
            "Kontinuierliche Prozesse, bei denen jeder ungeplante Stillstand hohe Kosten verursacht.",
          alternative:
            "Chargenbetrieb oder Nebenleitungen mit zulässigen Unterbrechungen.",
        },
      ],
    },
    leadLinks: [
      { slug: "automatic-self-cleaning-strainer", anchor: "automatischer Rückspülfilter" },
      { slug: "high-pressure-y-strainer", anchor: "Hochdruck-Y-Schmutzfänger" },
    ],
  },
  "wedge-wire-screen-element": {
    name: "SPALTSIEBELEMENT (V-PROFIL)",
    tag: "SPALTWEITE 0,05–6 MM",
    h1: "Spaltsiebelement — Geschweißter V-Profil-Siebzylinder",
    shortName: "Spaltsiebelement",
    category: "Spaltsiebelemente",
    material: "Edelstahl SS316L / SS304",
    description:
      "V-Profil-Draht auf Längsstäbe geschweißt. Hohe freie Siebfläche für maximalen Durchfluss und verstopfungsfreie Fest-Flüssig-Trennung.",
    answerLead:
      "Das Spaltsiebelement ist ein kontinuierlich gewickelter V-Profil-Zylinder (25–600 mm Außendurchmesser, 0,05–6 mm Spaltweite) aus SS316L oder SS304. Mit bis zu 60 % freier Fläche filtert es feststoffreiche Medien verstopfungsarm.",
    specs: [
      { label: "WERKSTOFF", value: "SS316L / 304" },
      { label: "SPALTWEITE", value: "0,05–6 mm" },
      { label: "AUSSEN-Ø", value: "25–600 mm" },
      { label: "LÄNGE", value: "Bis 6 m nach Maß" },
      { label: "PROFIL", value: "V-Profil-Draht auf Stützstäben geschweißt" },
      { label: "FREIE FLÄCHE", value: "Bis 60 %" },
      { label: "TOLERANZ", value: "±0,05 mm Spaltweite" },
      { label: "ENDEN", value: "Offen, Flansch, Gewinde oder Bodenplatte" },
    ],
    useCases: [
      {
        scenario: "Bergbau & Aufbereitung",
        detail:
          "Entwässert Schlämme und grobe Feststoffe, ohne dass sich Partikel wie in Lochblechen verkeilen.",
      },
      {
        scenario: "Wasseraufbereitung",
        detail:
          "Einlauf-, Rückspül- und Harzfängersiebe mit geringem Druckverlust bei hohem Durchsatz.",
      },
      {
        scenario: "Zellstoff & Papier",
        detail:
          "Faserrückgewinnung und Kreislaufwasser-Filtration ohne Zusetzen durch lange Fasern.",
      },
      {
        scenario: "Chemische Verfahrenstechnik",
        detail:
          "Katalysator- und Harzbett-Stützsiebe mit enger ±0,05 mm Spaltweitentoleranz.",
      },
    ],
    applications: [
      "Bergbau & Mineralien",
      "Wasseraufbereitung",
      "Zellstoff & Papier",
      "Chemieindustrie",
      "Lebensmittel & Getränke",
    ],
    comparison: {
      caption: "Spaltsieb im Vergleich zu Lochblechsieb",
      oursLabel: "Spaltsieb",
      alternativeLabel: "Lochblechsieb",
      rows: [
        {
          dimension: "Freie Siebfläche",
          ours: "Bis zu 60 % freie Fläche bei gleichem Außendurchmesser.",
          alternative: "Typischerweise 25–40 % aufgrund erforderlicher Stegbreiten.",
        },
        {
          dimension: "Verstopfungsneigung",
          ours: "Sich nach innen erweiternder V-Spalt verhindert das Festklemmen von Körnern.",
          alternative: "Zylindrische Stanzlöcher klemmen faserige und längliche Partikel ein.",
        },
        {
          dimension: "Rückspülbarkeit",
          ours: "Glatte Profiloberfläche löst den Filterkuchen sauber per Rückspülung.",
          alternative: "Feststoffe sitzen in der Bohrung fest und erfordern manuelles Bürsten.",
        },
      ],
    },
    leadLinks: [
      { slug: "johnson-wedge-wire-screen-tube", anchor: "Johnson Spaltsiebrohr" },
      { slug: "cdu-micro-slot-wedge-wire-basket", anchor: "Mikrospaltsieb-Filterkorb für CDU-Kreise" },
    ],
  },
  "high-pressure-y-strainer": {
    name: "HOCHDRUCK-Y-SCHMUTZFÄNGER",
    tag: "CLASS 1500/2500 GESCHMIEDET",
    h1: "Geschmiedeter Hochdruck-Y-Schmutzfänger — Class 1500/2500",
    shortName: "Hochdruck-Y-Schmutzfänger",
    category: "Y-Schmutzfänger",
    material: "Geschmiedeter Edelstahl SS316L",
    description:
      "Geschmiedeter Hochdruck-Y-Filter für anspruchsvolle Dampf-, Einspritz- und Prozessleitungen mit integriertem Sitz und Abschlämmanschluss.",
    answerLead:
      'Der geschmiedete Hochdruck-Y-Schmutzfänger aus SS316L deckt DN15 bis DN100 (1/2"–4") in Class 1500 und 2500 ab. Mit integriertem Sitz und Abschlämmstutzen schützt er Regelventile und Pumpen, wo Gussgehäuse nicht zulässig sind.',
    specs: [
      { label: "GEHÄUSE", value: "Geschmiedeter SS316L" },
      { label: "NENNWEITE", value: '1/2"–4" (DN15–DN100)' },
      { label: "DRUCKSTUFE", value: "Class 1500#–2500#" },
      { label: "ANSCHLUSS", value: "SW / NPT / Flansch" },
      { label: "SITZ", value: "Integrierter Schmiedesitz ohne Dichtungsfuge im Strom" },
      { label: "SIEBEINSATZ", value: "Lochblech 0,8–3 mm, optional Feingewebe" },
      { label: "REINIGUNG", value: "Abschlämmanschluss zur Spülung im Betrieb" },
      { label: "PRÜFUNG", value: "Hydrostatische Prüfung bei 1,5x Nenndruck" },
    ],
    useCases: [
      {
        scenario: "Kraftwerks-Dampf- & Kondensatleitungen",
        detail: "Geschmiedete Bauform erfüllt hohe Druck- und Temperaturanforderungen oberhalb Class 900.",
      },
      {
        scenario: "Öl- & Gas-Hochdruckeinspritzung",
        detail: "Schützt Messstrecken und Drosselarmaturen an Bohrloch- und Injektionsleitungen.",
      },
      {
        scenario: "Raffinerie-Hydroprocessing",
        detail: "Minimierte Leckagepfade durch integrierten Sitz und Einschweißenden.",
      },
      {
        scenario: "Hochdruck-Umkehrosmose (RO)",
        detail: "Schützt Membranen und Energierückgewinnung bei 60–80 bar Betriebsdruck.",
      },
    ],
    applications: [
      "Kraftwerkstechnik",
      "Öl & Gas Upstream",
      "Hydroprocessing",
      "Chemische Dosierung",
      "RO-Entsalzung",
    ],
    comparison: {
      caption: "Geschmiedeter Hochdruck-Y-Filter im Vergleich zu Guss-Y-Filter",
      oursLabel: "Geschmiedet Class 1500/2500",
      alternativeLabel: "Gussgehäuse Y-Filter",
      rows: [
        {
          dimension: "Gefüge & Druckfestigkeit",
          ours: "Aus Schmiedeblock gefertigt — frei von Lunkern oder Guss-Porosität.",
          alternative: "Gussgehäuse typischerweise bis Class 600 begrenzt.",
        },
        {
          dimension: "Reinigung",
          ours: "Spülung über Abschlämmstutzen ohne Öffnen der drucktragenden Haube.",
          alternative: "Gehäusedeckel muss demontiert werden.",
        },
      ],
    },
    leadLinks: [
      { slug: "hastelloy-c276-strainer", anchor: "Hastelloy C276 Filter" },
      { slug: "duplex-basket-strainer", anchor: "316L Doppelfilter" },
    ],
  },
  "automatic-self-cleaning-strainer": {
    name: "AUTOMATISCHER RÜCKSPÜLFILTER",
    tag: "MOTORISIERTE SELBSTREINIGUNG",
    h1: "Automatischer selbstreinigender Rückspülfilter mit Elektroantrieb",
    shortName: "automatischer Rückspülfilter",
    category: "Automatische Rückspülfilter",
    material: "Edelstahl SS316L",
    description:
      "Elektrischer Stellantrieb mit Differenzdruck- oder Zeitsteuerung. Automatischer Rückspülzyklus bei kontinuierlichem Hauptstrom und SPS-Anbindung.",
    answerLead:
      'Der automatische selbstreinigende Rückspülfilter für DN50 bis DN1200 (2"–48") arbeitet mit 50–2000 µm Sieben und einem 220/380/480 V Antrieb. Differenzdruck oder Zeitsteuerung lösen die Reinigung vollautomatisch ohne Betriebsunterbrechung aus.',
    specs: [
      { label: "NENNWEITE", value: 'DN50–DN1200 (2"–48")' },
      { label: "STEUERUNG", value: "SPS / Handbetrieb" },
      { label: "FEINHEIT", value: "50–2000 µm" },
      { label: "SPANNUNG", value: "220 / 380 / 480 V" },
      { label: "AUSLÖSUNG", value: "Differenzdruckschalter oder Timer" },
      { label: "GEHÄUSE", value: "SS316L oder beschichteter Kohlenstoffstahl" },
      { label: "REINIGUNG", value: "Motorische Bürste oder Differenzdruck-Rückspülung" },
      { label: "SIGNALE", value: "4–20 mA / potentialfreier Kontakt an SCADA" },
    ],
    useCases: [
      {
        scenario: "Wasseraufbereitungsanlagen",
        detail: "Unbemannte Vorfiltration vor UF/RO-Membranen mit automatischer Differenzdruck-Auslösung.",
      },
      {
        scenario: "Kraftwerks-Kühlwasser",
        detail: "Hält Kühlkreisläufe sauber, ohne manuelles Ziehen schwerer Filterkörbe je Schicht.",
      },
      {
        scenario: "Stahl- & Walzwerke",
        detail: "Entfernt Zunder zuverlässig vor Sprühdüsen und Wärmetauschern.",
      },
    ],
    applications: [
      "Wasseraufbereitung",
      "Kraftwerkstechnik",
      "Zellstoff & Papier",
      "Stahlindustrie",
      "Kommunale Pumpwerke",
    ],
    comparison: {
      caption: "Automatischer Rückspülfilter im Vergleich zu manuellem Doppelfilter",
      oursLabel: "Automatischer Rückspülfilter",
      alternativeLabel: "Manueller Doppelfilter",
      rows: [
        {
          dimension: "Personalaufwand",
          ours: "Vollautomatischer Zyklus ohne manuelles Öffnen oder Reinigen.",
          alternative: "Regelmäßige manuelle Umschaltung und Korbreinigung erforderlich.",
        },
        {
          dimension: "Leittechnik-Anbindung",
          ours: "4–20 mA und Störmeldekontakte direkt für SPS/SCADA.",
          alternative: "Rein mechanisch ohne Rückmeldung an die Leitwarte.",
        },
      ],
    },
    leadLinks: [
      { slug: "duplex-basket-strainer", anchor: "316L Doppelfilter" },
      { slug: "skid-mounted-filtration-package", anchor: "Skid-montiertes Filtrationspaket" },
    ],
  },
  "hastelloy-c276-strainer": {
    name: "HASTELLOY C276 SONDERLEGIERUNGS-FILTER",
    tag: "HOCHKORROSIONSBESTÄNDIGE LEGIERUNG",
    h1: "Hastelloy C276 Industriefilter — Korrosionsbeständige Sonderlegierung",
    shortName: "Hastelloy C276 Filter",
    category: "Sonderlegierungs-Filter",
    material: "Nickel-Molybdän-Chrom-Legierung Hastelloy C276",
    description:
      "Medienberührte Teile in Hastelloy C276 für aggressive Säuren und Chloride. Optional auch in Monel 400, Inconel 625, Alloy 20 und Titan Gr.2.",
    answerLead:
      'Der Hastelloy C276 Filter für DN15 bis DN300 (Class 150#–600#) widersteht Säuren, Chloriden und Hypochlorit, wo 316L Lochfraß oder Spannungsrisskorrosion erleidet. Lieferung inklusive EN 10204 3.1 Zeugnis und PMI-Prüfung.',
    specs: [
      { label: "WERKSTOFF", value: "Hastelloy C276 / Alloy 20" },
      { label: "NENNWEITE", value: '1/2"–12" (DN15–DN300)' },
      { label: "DRUCKSTUFE", value: "Class 150#–600#" },
      { label: "MEDIUM", value: "Säuren / Chloride / Meerwasser" },
      { label: "OPTIONEN", value: "Monel 400, Inconel 625, Alloy 20, Titan Gr.2" },
      { label: "NACHWEISE", value: "EN 10204 3.1 mit PMI-Spektralprüfung" },
      { label: "BAUFORM", value: "Y-Filter, Einfachkorb- oder Doppelfilter" },
      { label: "PRÜFUNG", value: "Hydrostatische Prüfung bei 1,5x Nenndruck" },
    ],
    useCases: [
      {
        scenario: "Chlorierte Chemieprozesse",
        detail: "Beständig gegen feuchtes Chlor, Hypochlorit und chloridreiche Ströme ohne Lochfraß.",
      },
      {
        scenario: "Offshore & Meerwassertechnik",
        detail: "Verhindert chloridinduzierte Spannungsrisskorrosion in heißen Sole- und Meerwasserleitungen.",
      },
      {
        scenario: "Säureförderung & Rauchgasentschwefelung",
        detail: "Geeignet für Schwefel-, Salz- und Mischsäuren bei niedrigem pH-Wert.",
      },
    ],
    applications: [
      "Chemieanlagen",
      "Pharmazeutik",
      "Offshore & Marine",
      "Säurehandling",
      "Rauchgasentschwefelung",
    ],
    comparison: {
      caption: "Hastelloy C276 im Vergleich zu Edelstahl 316L",
      oursLabel: "Hastelloy C276",
      alternativeLabel: "Edelstahl 316L",
      rows: [
        {
          dimension: "Lochfraßbeständigkeit (PREN)",
          ours: "PREN ca. 65 — passiv selbst bei hohen Chloridgehalten und Temperaturen.",
          alternative: "PREN ca. 25 — anfällig für Lochfraß und Spannungsrisskorrosion ab ~60 °C.",
        },
        {
          dimension: "Lieferzeit",
          ours: "6 bis 10 Wochen auftragsbezogen mit PMI-Prüfung.",
          alternative: "4 bis 6 Wochen aus Standard-Lagervorrat.",
        },
      ],
    },
    leadLinks: [
      { slug: "high-pressure-y-strainer", anchor: "Hochdruck-Y-Schmutzfänger" },
      { slug: "duplex-basket-strainer", anchor: "316L Doppelfilter" },
    ],
  },
  "skid-mounted-filtration-package": {
    name: "SKID-MONTIERTES FILTRATIONSPAKET",
    tag: "ANSCHLUSSFERTIGE ANLAGE | FAT",
    h1: "Skid-montiertes Filtrationspaket — Anschlussfertige Doppelfilter-Anlage",
    shortName: "Skid-montiertes Filtrationspaket",
    category: "Filtrations-Skids",
    material: "SS316L Verrohrung auf feuerverzinktem oder beschichtetem Stahlrahmen",
    description:
      "Komplettes Filtrations-Skid mit Doppelfiltern, Absperrarmaturen, Manometern und Differenzdrucküberwachung — vor Auslieferung komplett FAT-geprüft.",
    answerLead:
      "Das Skid-montierte Filtrationspaket vereint Doppelfilter, Absperrarmaturen, Verrohrung und Differenzdruck-Instrumentierung auf einem gemeinsamen Grundrahmen. Jedes Modul verlässt das Werk vollständig FAT-geprüft für eine schnelle Montage auf der Baustelle.",
    specs: [
      { label: "AUSLEGUNG", value: "Nach Kunden-R&I" },
      { label: "ROHRLEITUNG", value: "DN50–DN600" },
      { label: "ARMATUREN", value: "Manuell / Pneumatisch" },
      { label: "PRÜFUNG", value: "100 % FAT-geprüft" },
      { label: "INSTRUMENTIERUNG", value: "Manometer, dP-Schalter, optional 4–20 mA" },
      { label: "RAHMEN", value: "Stahl feuerverzinkt oder epoxidbeschichtet" },
      { label: "MEDIENROHRE", value: "SS316L ausgelegt auf Volumenstrom" },
      { label: "DOKUMENTATION", value: "R&I, Aufstellungsplan, FAT-Bericht, EN 10204 3.1" },
    ],
    useCases: [
      {
        scenario: "EPC-Großprojekte",
        detail: "Ein vorgefertigtes Modul ersetzt dutzende Baustellenschweißnähte und Schnittstellen.",
      },
      {
        scenario: "Offshore-Plattformen",
        detail: "Kompakte Bauweise minimiert Platzbedarf und kostspielige Offshore-Montagezeit.",
      },
      {
        scenario: "Anlagenerweiterungen im Bestand",
        detail: "Einbau innerhalb kurzer Stillstandsfenster durch definierte Flanschanschlüsse.",
      },
    ],
    applications: [
      "EPC-Anlagenbau",
      "Wasseraufbereitung",
      "Offshore & Marine",
      "Chemieanlagen",
      "Lebensmittelindustrie",
    ],
    comparison: {
      caption: "Skid-Paket im Vergleich zur Baustellenmontage",
      oursLabel: "Werksmontiertes Skid-Paket",
      alternativeLabel: "Einzelmontage vor Ort",
      rows: [
        {
          dimension: "Montageaufwand",
          ours: "Ein Hub und definierte Flanschanschlüsse — deutlich geringere Baustellenstunden.",
          alternative: "Schweißen, ZfP, Verkabelung und Druckprüfung in Serie auf der Baustelle.",
        },
        {
          dimension: "Prüfumfang vor Lieferung",
          ours: "Vollständige FAT-Abnahme aller Dichtstellen und Instrumente im Werk.",
          alternative: "Systemfehler zeigen sich erst bei der Inbetriebnahme vor Ort.",
        },
      ],
    },
    leadLinks: [
      { slug: "wedge-wire-screen-element", anchor: "Spaltsiebelement" },
      { slug: "cdu-secondary-loop-backwash-skid", anchor: "CDU Automatik-Rückspül-Filter-Skid" },
    ],
  },
  "johnson-wedge-wire-screen-tube": {
    name: "JOHNSON SPALTSIEBROHR",
    tag: "SPALTWEITE 0,05–6 MM | NACH ZEICHNUNG",
    h1: "Johnson Spaltsiebrohr — Geschweißtes Profildraht-Filterelement",
    shortName: "Johnson Spaltsiebrohr",
    category: "Johnson Spaltsiebrohre",
    material: "Edelstahl SS304 / SS316L / Duplex 2205",
    description:
      "Präzises V-Profil Johnson-Spaltsiebrohr für Fest-Flüssig-Trennung, Wasserentnahme, Harzrückhalt und Ölfeld-Filtration nach Kundenzeichnung.",
    answerLead:
      "Das Johnson Spaltsiebrohr aus SS304, SS316L oder Duplex 2205 (25–600 mm Außendurchmesser, 0,05–6,0 mm Spaltweite) liefert eine verstopfungsarme, rückspülbare Filterfläche für Wasseraufbereitung, Harzbetten und Ölfeldanwendungen.",
    specs: [
      { label: "WERKSTOFF", value: "SS304 / SS316L / Duplex 2205" },
      { label: "SPALTWEITE", value: "0,05–6,0 mm (±0,05 mm)" },
      { label: "DURCHMESSER", value: "25–600 mm Außen-Ø" },
      { label: "LÄNGE", value: "Bis 6.000 mm kundenspezifisch" },
      { label: "PROFIL", value: "V-Profildraht auf Stützstäbe geschweißt" },
      { label: "EINSATZ", value: "Wasserentnahme, Ölfeld, Harzrückhalt, Entwässerung" },
      { label: "REINIGUNG", value: "Rückspül- und CIP-fähige Spaltfläche" },
      { label: "ZEUGNIS", value: "Abnahmeprüfzeugnis EN 10204 3.1" },
    ],
    useCases: [
      {
        scenario: "Wasseraufbereitung & Einlaufbauwerke",
        detail: "Hohe offene Fläche reduziert Einströmgeschwindigkeit und Verblockung.",
      },
      {
        scenario: "Harz- und Katalysatorrückhalt",
        detail: "Enge Spaltweitentoleranz ±0,05 mm hält Ionenaustauscherharz sicher im Behälter.",
      },
      {
        scenario: "Ölfeld-Sandkontrolle",
        detail: "Hohe Kollapsfestigkeit für Produktionswasser und Sandabscheidung nach Zeichnung.",
      },
    ],
    applications: ["Wasseraufbereitung", "Ölfeldtechnik", "Harzrückhalt", "Fest-Flüssig-Trennung"],
    comparison: {
      caption: "Johnson Spaltsiebrohr im Vergleich zu Drahtgeweberohr",
      oursLabel: "Johnson Spaltsiebrohr",
      alternativeLabel: "Drahtgeweberohr",
      rows: [
        {
          dimension: "Reinigungsverhalten",
          ours: "V-Spalte geben Feststoffe bei Rückspülung sauber frei.",
          alternative: "Feinanteile verfangen sich im Drahtgewebe und setzen das Sieb zu.",
        },
        {
          dimension: "Konstruktive Festigkeit",
          ours: "Jede Drahtkreuzung ist vollflächig mit den Stützstäben verschweißt.",
          alternative: "Benötigt zusätzliche Lochblech-Stützrohre bei höherem Differenzdruck.",
        },
      ],
    },
    leadLinks: [
      { slug: "wedge-wire-screen-element", anchor: "Spaltsiebelement" },
      { slug: "cdu-micro-slot-wedge-wire-basket", anchor: "Mikrospaltsieb-Filterkorb für CDU-Kreise" },
    ],
  },
};
