import type { ProductSection } from "./products";
import type { ProductTranslation } from "./products-de";

export const sectionsEs: Record<ProductSection, { title: string; intro: string }> = {
  "ai-datacenter-cooling": {
    title: "Refrigeración Líquida para Centros de Datos IA",
    intro:
      "Filtros dúplex automáticos 316L electropulidos, skids de retrolavado CDU y cestas de alambre en cuña de 25–100 µm para placas frías de GPU y lazos FWS.",
  },
  "strainer-range": {
    title: "Gama de Filtros Industriales",
    intro:
      "Filtros dúplex, tipo Y forjados, autolimpiantes y de aleaciones resistentes a la corrosión de 1/2\" a 48\", Clase 150# a 2500#.",
  },
  "screen-elements": {
    title: "Elementos de Malla en Cuña",
    intro:
      "Cilindros de alambre en cuña y tubos Johnson suministrados como equipo OEM o repuestos directos compatibles.",
  },
  "custom-packages": {
    title: "Paquetes Skid de Ingeniería",
    intro:
      "Skids de filtración ensamblados en fábrica y probados FAT según el P&ID del cliente para puesta en marcha rápida.",
  },
};

export const productsEs: Record<string, ProductTranslation> = {
  "ai-datacenter-liquid-cooling-duplex-strainer": {
    name: "FILTRO DÚPLEX AUTOMÁTICO PARA CENTRO DE DATOS IA",
    tag: "316L ELECTROPULIDO | 25–100 µm",
    h1: "Filtro Dúplex Automático 316L para Centros de Datos IA",
    shortName: "filtro dúplex automático para refrigeración líquida de IA",
    category: "Filtros Dúplex para Centros de Datos IA",
    material: "Acero inoxidable SS316L electropulido (Ra ≤ 0,4 µm)",
    description:
      "Filtro de cesta dúplex automático en 316L electropulido para lazos de refrigeración direct-to-chip y CDU, con actuador eléctrico desviador y cestas de alambre en cuña de 25–100 µm.",
    answerLead:
      "El filtro dúplex automático 316L para centros de datos de IA combina doble cámara electropulida (Ra ≤ 0,4 µm), válvula desviadora motorizada y cestas de 25–100 µm para líneas DN50–DN300. Protege placas frías de GPU e intercambiadores CDU con conmutación sin interrupción.",
    specs: [
      { label: "CUERPO", value: "SS316L electropulido (Ra ≤ 0,4 µm)" },
      { label: "DIÁMETRO", value: 'DN50–DN300 (2"–12")' },
      { label: "FILTRACIÓN", value: "25–100 µm alambre en cuña" },
      { label: "ACTUADOR", value: "24 V DC / 230 V AC Modbus" },
      { label: "PRESIÓN", value: "PN16 / ASME Clase 150#" },
      { label: "REFRIGERANTE", value: "Glicol PG25 / EG25 y agua DI tratada" },
      { label: "CONEXIONES", value: "ASME B16.5 RF, EN 1092-1 o Tri-Clamp sanitario" },
      { label: "PRUEBAS", value: "Hidrostática 1,5x + fuga de helio + EN 10204 3.1" },
    ],
    useCases: [
      {
        scenario: "Lazos de placas frías GPU direct-to-chip",
        detail:
          "Retiene partículas de elastómero, restos de fundente y óxidos de 25–50 µm antes de que obstruyan los microcanales de servidores de IA.",
      },
      {
        scenario: "Colectores secundarios de CDU por fila",
        detail:
          "Los transmisores de presión diferencial conmutan automáticamente a la cámara de reserva sin caída de caudal térmico.",
      },
      {
        scenario: "Circuitos de glicol PG25 y agua desionizada",
        detail:
          "Superficies 316L electropulidas (Ra ≤ 0,4 µm) y sellos EPDM/FKM curados con peróxido evitan lixiviación iónica y biopelícula.",
      },
      {
        scenario: "Integración con BMS y EPMS",
        detail:
          "Señales Modbus TCP/RTU y 4–20 mA informan carga de cesta, posición de válvula y eventos de cambio en tiempo real.",
      },
    ],
    applications: [
      "Clústeres de Entrenamiento IA",
      "Refrigeración Direct-to-Chip",
      "Lazos Secundarios CDU",
      "Centros de Datos Hiperescala",
      "HPC de Alta Densidad",
    ],
    comparison: {
      caption: "Filtro dúplex automático 316L frente a carcasas de cartuchos desechables",
      oursLabel: "Filtro dúplex automático 316L",
      alternativeLabel: "Carcasa de cartuchos desechables",
      rows: [
        {
          dimension: "Conmutación sin paradas",
          ours: "El desviador motorizado cambia a la cesta en espera al alcanzar el dP fijado sin cortar el flujo.",
          alternative: "Exige aislamiento manual, purga y venteo prolongado durante el cambio de cartuchos.",
        },
        {
          dimension: "Desprendimiento de fibras",
          ours: "Cesta soldada de alambre en cuña 316L con cero migración de fibras ni resinas.",
          alternative: "Los cartuchos de polipropileno pueden soltar fibras y generan residuos recurrentes.",
        },
        {
          dimension: "Estabilidad de caída de presión",
          ours: "Caída limpia inferior a 0,08 bar a caudal nominal, reduciendo el consumo de bombeo CDU.",
          alternative: "Mayor pérdida de carga inicial que aumenta rápidamente al colmatarse.",
        },
        {
          dimension: "Costo de ciclo de vida",
          ours: "Cestas metálicas lavables por ultrasonido reutilizables durante años.",
          alternative: "Compra periódica de cartuchos, pérdida de refrigerante y mano de obra trimestral.",
        },
      ],
    },
    leadLinks: [
      { slug: "cdu-secondary-loop-backwash-skid", anchor: "skid de retrolavado automático CDU" },
      { slug: "cdu-micro-slot-wedge-wire-basket", anchor: "cesta micro-ranura de alambre en cuña para CDU" },
    ],
  },
  "cdu-secondary-loop-backwash-skid": {
    name: "SKID DE RETROLAVADO AUTOMÁTICO CDU",
    tag: "SKID N+1 DOBLE TREN | PLC / MODBUS",
    h1: "Skid Automático de Filtración y Retrolavado para Lazos CDU",
    shortName: "skid de retrolavado automático CDU",
    category: "Skids de Retrolavado para Centros de Datos IA",
    material: "Tubería SS316L sobre bastidor de acero estructural recubierto",
    description:
      "Skid redundante N+1 preensamblado para Sistemas de Agua de Instalaciones (FWS) y circuitos primarios de CDU en centros de datos de IA, con panel PLC y telemetría BMS.",
    answerLead:
      "El skid automático de retrolavado CDU es un módulo SS316L redundante N+1 probado en fábrica (FAT) para 50–1200 m³/h y 25–200 µm con control PLC y Modbus TCP/BACnet. Protege intercambiadores de placas en sistemas FWS y cabeceras CDU.",
    specs: [
      { label: "CAUDAL", value: "50–1200 m³/h" },
      { label: "FILTRACIÓN", value: "25–200 µm retrolavado automático" },
      { label: "REDUNDANCIA", value: "Skid doble tren N+1" },
      { label: "CONTROL", value: "PLC + Modbus TCP / BACnet" },
      { label: "PARTES HÚMEDAS", value: "SS316L decapado, pasivado y soldadura orbital" },
      { label: "VÁLVULAS", value: "Aislamiento y purga eléctricas o neumáticas" },
      { label: "INSTRUMENTACIÓN", value: "Transmisores dP, RTD, interruptor de flujo y venteo" },
      { label: "ENTREGA", value: "100 % probado FAT, hidrostática y lazos verificados" },
    ],
    useCases: [
      {
        scenario: "Cabeceras primarias FWS",
        detail: "Elimina limos de torre de enfriamiento, óxidos de hierro y sólidos antes de los intercambiadores de placas CDU.",
      },
      {
        scenario: "Salas modulares prefabricadas de refrigeración",
        detail: "Un solo izaje con tubería y cableado completados en fábrica para acelerar despliegues de capacidad IA.",
      },
      {
        scenario: "Limpieza en puesta en marcha de lazo cerrado",
        detail: "El retrolavado automático elimina residuos de obra sin sustituir cientos de bolsas desechables.",
      },
      {
        scenario: "Operación crítica desatendida 24/7",
        detail: "La presión diferencial inicia ciclos automáticos mientras la redundancia N+1 garantiza el caudal nominal.",
      },
    ],
    applications: [
      "Sistemas FWS",
      "Intercambiadores Primarios CDU",
      "Campus de IA Hiperescala",
      "Módulos Prefabricados",
      "Agua Helada de Distrito",
    ],
    comparison: {
      caption: "Skid automático de retrolavado CDU frente a bancos de filtros de bolsa",
      oursLabel: "Skid de retrolavado automático",
      alternativeLabel: "Banco manual de filtros de bolsa",
      rows: [
        {
          dimension: "Continuidad operativa",
          ours: "Ciclos autolimpiantes mantienen estable la pérdida de carga sin abrir recipientes.",
          alternative: "Requiere detener carcasas, drenar y cambiar bolsas húmedas manualmente.",
        },
        {
          dimension: "Instalación en obra",
          ours: "Entregado probado FAT con conexiones de brida y bornera única de potencia/BMS.",
          alternative: "Exige soldadura en campo, compra dispersa de válvulas e integración PLC in situ.",
        },
        {
          dimension: "Pérdida de fluido y residuos",
          ours: "Purga breve de mínimo volumen y cero residuos de bolsas desechables.",
          alternative: "Cada cambio vacía la carcasa y genera bolsas contaminadas.",
        },
      ],
    },
    leadLinks: [
      { slug: "ai-datacenter-liquid-cooling-duplex-strainer", anchor: "filtro dúplex automático para refrigeración líquida de IA" },
      { slug: "cdu-micro-slot-wedge-wire-basket", anchor: "cesta micro-ranura de alambre en cuña para CDU" },
    ],
  },
  "cdu-micro-slot-wedge-wire-basket": {
    name: "CESTA MICRO-RANURA DE ALAMBRE EN CUÑA PARA CDU",
    tag: "RANURA 25–100 µm | CERO FIBRAS",
    h1: "Cesta Micro-Ranura 316L Electropulida para Lazos CDU",
    shortName: "cesta micro-ranura de alambre en cuña para CDU",
    category: "Elementos Micro-Ranura para Centros de Datos",
    material: "Acero inoxidable SS316L electropulido",
    description:
      "Cesta de repuesto de alambre en cuña 316L electropulido para filtros de refrigeración líquida direct-to-chip, con precisión de 25–100 µm, cero desprendimiento y limpieza ultrasónica.",
    answerLead:
      "La cesta micro-ranura en SS316L electropulido ofrece filtración continua de 25–100 µm (±5 µm) sin desprendimiento de fibras para filtros CDU. Reutilizable y resistente hasta 10 bar de colapso, se regenera en baño ultrasónico.",
    specs: [
      { label: "MATERIAL", value: "SS316L / Duplex 2205" },
      { label: "RANURA", value: "25–100 µm (±5 µm)" },
      { label: "ACABADO", value: "Electropulido Ra ≤ 0,4 µm" },
      { label: "COLAPSO dP", value: "Hasta 10 bar" },
      { label: "SOLDADURA", value: "Alambre en V soldado por resistencia a varillas" },
      { label: "LIMPIEZA", value: "Apta para retrolavado y baño ultrasónico" },
      { label: "COMPATIBILIDAD", value: "Reemplazo directo OEM para carcasas dúplex/simplex" },
      { label: "CERTIFICADO", value: "EN 10204 3.1 + control de limpieza con agua DI" },
    ],
    useCases: [
      {
        scenario: "Protección de microcanales en placas frías GPU",
        detail: "Ranuras rígidas en V bloquean partículas mayores de 25–50 µm sin riesgo de bypass.",
      },
      {
        scenario: "Actualización de filtros dúplex OEM",
        detail: "Bridas superiores, asas y juntas tóricas fabricadas a medida para carcasas existentes.",
      },
      {
        scenario: "Pulido de glicol y agua desionizada",
        detail: "Pasivada, lavada por ultrasonido y sellada en bolsa limpia libre de aceites.",
      },
    ],
    applications: [
      "Lazos de Placas Frías GPU",
      "Repuestos para Filtros CDU",
      "Circuitos de Glicol Inhibido",
      "Agua de Alta Pureza",
      "Plantas de Semiconductores",
    ],
    comparison: {
      caption: "Cesta micro-ranura de alambre en cuña frente a malla tejida",
      oursLabel: "Cesta micro-ranura en cuña",
      alternativeLabel: "Cesta de malla tejida",
      rows: [
        {
          dimension: "Liberación de sólidos",
          ours: "Contacto en dos puntos en perfil V evita que los finos se incrusten.",
          alternative: "Los cruces del tejido atrapan partículas de forma irreversible.",
        },
        {
          dimension: "Resistencia mecánica",
          ours: "Autoportante hasta 10 bar sin deformación ni colapso de pliegues.",
          alternative: "La malla fina depende de un soporte perforado y se fatiga con golpes de ariete.",
        },
      ],
    },
    leadLinks: [
      { slug: "ai-datacenter-liquid-cooling-duplex-strainer", anchor: "filtro dúplex automático para refrigeración líquida de IA" },
      { slug: "cdu-secondary-loop-backwash-skid", anchor: "skid de retrolavado automático CDU" },
    ],
  },
  "duplex-basket-strainer": {
    name: "FILTRO DE CESTA DÚPLEX 316L",
    tag: '2"–24" ANSI 150#–600# BRIDADO',
    h1: "Filtro de Cesta Dúplex 316L — Bridado ANSI 150#",
    shortName: "filtro de cesta dúplex 316L",
    category: "Filtros de Cesta Dúplex",
    material: "Acero inoxidable SS316L CF8M",
    description:
      "Filtro de cesta dúplex de flujo continuo para tuberías industriales con válvula desviadora rápida, cuerpo 316L y cesta perforada para sólidos de 0,5–6 mm.",
    answerLead:
      'El filtro de cesta dúplex 316L es un equipo de doble cámara en acero inoxidable CF8M con válvula desviadora integral para líneas bridadas ANSI de 2" a 24" (Clase 150#–600#). Permite limpiar la cesta sin detener plantas químicas ni refinerías.',
    specs: [
      { label: "CUERPO", value: "SS316L CF8M" },
      { label: "DIÁMETRO", value: '2"–24"' },
      { label: "CLASE", value: "150#–600#" },
      { label: "MALLA", value: "50–3000 µm" },
      { label: "CONEXIÓN", value: "Brida ANSI B16.5 RF / DIN EN 1092-1" },
      { label: "CESTA", value: "Chapa perforada 0,5–6 mm o revestimiento de malla" },
      { label: "DISEÑO", value: "API 6D / PED 2014/68/EU Módulo H" },
      { label: "PRUEBA", value: "Prueba hidrostática de carcasa a 1,5x presión nominal" },
    ],
    useCases: [
      {
        scenario: "Plantas químicas",
        detail: "Alimentación continua de reactores y agua de enfriamiento 24/7 sin paradas para limpieza.",
      },
      {
        scenario: "Refinerías de petróleo",
        detail: "Protege bombas, medidores e intercambiadores contra escorias y finos de coque.",
      },
      {
        scenario: "Tratamiento de agua",
        detail: "Protege membranas y sistemas de dosificación manteniendo el tren en servicio.",
      },
      {
        scenario: "Generación eléctrica",
        detail: "Filtra agua de enfriamiento y condensado sin reducir carga de planta.",
      },
    ],
    applications: [
      "Plantas Químicas",
      "Refinerías",
      "Tratamiento de Agua",
      "Generación Eléctrica",
      "Pulpa y Papel",
    ],
    comparison: {
      caption: "Filtro de cesta dúplex frente a filtro simplex de una cámara",
      oursLabel: "Filtro de cesta dúplex",
      alternativeLabel: "Filtro de cesta simplex",
      rows: [
        {
          dimension: "Flujo durante limpieza",
          ours: "Ininterrumpido mediante desvío a la cámara de reserva.",
          alternative: "Requiere parada, aislamiento y drenaje total de la línea.",
        },
        {
          dimension: "Tiempo de cambio",
          ours: "Menos de 30 segundos con palanca o reductor sin purga de reinicio.",
          alternative: "Entre 15 y 45 minutos por ciclo incluyendo permiso y arranque.",
        },
      ],
    },
    leadLinks: [
      { slug: "automatic-self-cleaning-strainer", anchor: "filtro autolimpiante automático" },
      { slug: "high-pressure-y-strainer", anchor: "filtro tipo Y de alta presión" },
    ],
  },
  "wedge-wire-screen-element": {
    name: "ELEMENTO DE MALLA DE ALAMBRE EN CUÑA",
    tag: "RANURA CONTINUA 0,05–6 MM",
    h1: "Elemento de Malla de Alambre en Cuña — Cilindro Perfil V",
    shortName: "elemento de malla de alambre en cuña",
    category: "Elementos de Malla en Cuña",
    material: "Acero inoxidable SS316L / SS304",
    description:
      "Alambre de perfil en V soldado a varillas de soporte. Alta área abierta para máximo caudal y diseño antiobstrucción en fluidos con alta carga de sólidos.",
    answerLead:
      "El elemento de malla de alambre en cuña es un cilindro de ranura continua en SS316L o SS304 (DE 25–600 mm, ranura 0,05–6 mm) con hasta 60 % de área abierta para minería, tratamiento de agua y pulpa y papel.",
    specs: [
      { label: "MATERIAL", value: "SS316L / 304" },
      { label: "RANURA", value: "0,05–6 mm" },
      { label: "DIÁMETRO EXT.", value: "25–600 mm" },
      { label: "LONGITUD", value: "A medida hasta 6 m" },
      { label: "PERFIL", value: "Alambre en V soldado a varillas soporte" },
      { label: "ÁREA ABIERTA", value: "Hasta 60 %" },
      { label: "TOLERANCIA", value: "±0,05 mm" },
      { label: "EXTREMOS", value: "Abierto, bridado, roscado o ciego" },
    ],
    useCases: [
      {
        scenario: "Minería y minerales",
        detail: "Deshidratación de pulpas y relaves sin cegamiento por partículas angulares.",
      },
      {
        scenario: "Tratamiento de agua",
        detail: "Tomas de agua, retrolavado y retención de resinas con baja pérdida de carga.",
      },
      {
        scenario: "Pulpa y papel",
        detail: "Recuperación de fibras sin atascos en agua blanca.",
      },
    ],
    applications: [
      "Minería y Minerales",
      "Tratamiento de Agua",
      "Pulpa y Papel",
      "Procesos Químicos",
      "Alimentos y Bebidas",
    ],
    comparison: {
      caption: "Malla de alambre en cuña frente a chapa perforada",
      oursLabel: "Alambre en cuña",
      alternativeLabel: "Chapa perforada",
      rows: [
        {
          dimension: "Área abierta",
          ours: "Hasta 60 % de área abierta en el mismo diámetro.",
          alternative: "Entre 25 % y 40 % por la separación entre perforaciones.",
        },
        {
          dimension: "Obstrucción",
          ours: "La ranura en V se ensancha hacia el interior y deja pasar la partícula.",
          alternative: "Los orificios cilíndricos atrapan sólidos fibrosos.",
        },
      ],
    },
    leadLinks: [
      { slug: "johnson-wedge-wire-screen-tube", anchor: "tubo de malla Johnson en cuña" },
      { slug: "cdu-micro-slot-wedge-wire-basket", anchor: "cesta micro-ranura de alambre en cuña para CDU" },
    ],
  },
  "high-pressure-y-strainer": {
    name: "FILTRO TIPO Y DE ALTA PRESIÓN",
    tag: "CLASE 1500/2500 FORJADO",
    h1: "Filtro Tipo Y de Alta Presión — Cuerpo Forjado Clase 1500/2500",
    shortName: "filtro tipo Y de alta presión",
    category: "Filtros Tipo Y",
    material: "Acero inoxidable SS316L forjado",
    description:
      "Filtro tipo Y con cuerpo forjado para alta presión, asiento integral y conexión de purga para limpieza en línea.",
    answerLead:
      'El filtro tipo Y de alta presión en SS316L forjado cubre tuberías de 1/2" a 4" en Clase 1500 y 2500 con asiento integral y puerto de purga. Protege válvulas de control y bombas en vapor, inyección e hidroprocesamiento.',
    specs: [
      { label: "CUERPO", value: "SS316L forjado" },
      { label: "DIÁMETRO", value: '1/2"–4"' },
      { label: "CLASE", value: "1500#–2500#" },
      { label: "EXTREMOS", value: "SW / NPT / Brida" },
      { label: "ASIENTO", value: "Asiento forjado integral sin junta en el flujo" },
      { label: "MALLA", value: "Perforada 0,8–3 mm, revestimiento opcional" },
      { label: "LIMPIEZA", value: "Puerto de purga para lavado en línea" },
      { label: "PRUEBA", value: "Hidrostática a 1,5x presión nominal" },
    ],
    useCases: [
      {
        scenario: "Generación eléctrica",
        detail: "Líneas de vapor y condensado de alta presión donde no se permiten cuerpos fundidos.",
      },
      {
        scenario: "Petróleo y gas upstream",
        detail: "Filtración en boca de pozo e inyección por encima de Clase 900.",
      },
      {
        scenario: "Desalación por ósmosis inversa",
        detail: "Protección de membranas y recuperadores de energía a 60–80 bar.",
      },
    ],
    applications: [
      "Generación Eléctrica",
      "Petróleo y Gas",
      "Hidroprocesamiento",
      "Inyección Química",
      "Ósmosis Inversa",
    ],
    comparison: {
      caption: "Filtro tipo Y forjado frente a cuerpo fundido",
      oursLabel: "Forjado Clase 1500/2500",
      alternativeLabel: "Filtro Y fundido",
      rows: [
        {
          dimension: "Integridad del cuerpo",
          ours: "Mecanizado desde barra forjada SS316L sin porosidad de fundición.",
          alternative: "Fundición limitada habitualmente a Clase 600.",
        },
        {
          dimension: "Limpieza en línea",
          ours: "Puerto de purga lava la malla sin abrir el límite de presión.",
          alternative: "Exige desmontar la tapa para retirar el tamiz.",
        },
      ],
    },
    leadLinks: [
      { slug: "hastelloy-c276-strainer", anchor: "filtro Hastelloy C276" },
      { slug: "duplex-basket-strainer", anchor: "filtro de cesta dúplex 316L" },
    ],
  },
  "automatic-self-cleaning-strainer": {
    name: "FILTRO AUTOLIMPIANTE AUTOMÁTICO",
    tag: "RETROLAVADO MOTORIZADO",
    h1: "Filtro Autolimpiante Automático — Retrolavado Motorizado",
    shortName: "filtro autolimpiante automático",
    category: "Filtros Autolimpiantes Automáticos",
    material: "Acero inoxidable SS316L",
    description:
      "Actuador eléctrico controlado por presión diferencial o temporizador. Ciclo de retrolavado automático con flujo continuo e integración PLC/SCADA.",
    answerLead:
      'El filtro autolimpiante automático para tuberías de 2" a 48" opera con mallas de 50–2000 µm y actuador de 220/380/480 V gobernado por PLC o presión diferencial, eliminando la limpieza manual en planta.',
    specs: [
      { label: "DIÁMETRO", value: '2"–48"' },
      { label: "CONTROL", value: "PLC / Manual" },
      { label: "MALLA", value: "50–2000 µm" },
      { label: "VOLTAJE", value: "220 / 380 / 480 V" },
      { label: "ACTIVACIÓN", value: "Presostato diferencial o temporizador" },
      { label: "CUERPO", value: "SS316L o acero al carbono con recubrimiento epoxi" },
      { label: "LAVADO", value: "Cepillo motorizado o retrolavado diferencial" },
      { label: "SEÑAL", value: "4–20 mA / contacto seco a SCADA" },
    ],
    useCases: [
      {
        scenario: "Plantas de tratamiento de agua",
        detail: "Prefiltración continua desatendida antes de membranas UF/RO.",
      },
      {
        scenario: "Agua de enfriamiento en centrales",
        detail: "Mantiene caudales estables sin intervención de operarios en cada turno.",
      },
      {
        scenario: "Siderurgia y metalurgia",
        detail: "Retira cascarilla antes de boquillas de aspersión e intercambiadores.",
      },
    ],
    applications: [
      "Tratamiento de Agua",
      "Generación Eléctrica",
      "Pulpa y Papel",
      "Siderurgia",
      "Bombeo Municipal",
    ],
    comparison: {
      caption: "Filtro autolimpiante frente a filtro dúplex manual",
      oursLabel: "Autolimpiante automático",
      alternativeLabel: "Dúplex manual",
      rows: [
        {
          dimension: "Atención del operario",
          ours: "Operación desatendida con inicio y fin de retrolavado automáticos.",
          alternative: "Requiere vigilancia de manómetros, cambio y lavado manual.",
        },
        {
          dimension: "Integración de control",
          ours: "Listo para PLC/SCADA con señales 4–20 mA y alarmas.",
          alternative: "Accionamiento manual sin telemetría.",
        },
      ],
    },
    leadLinks: [
      { slug: "duplex-basket-strainer", anchor: "filtro de cesta dúplex 316L" },
      { slug: "skid-mounted-filtration-package", anchor: "paquete de filtración en skid" },
    ],
  },
  "hastelloy-c276-strainer": {
    name: "FILTRO EN ALEACIÓN HASTELLOY C276",
    tag: "ALEACIÓN ANTICORROSIÓN",
    h1: "Filtro Hastelloy C276 — Construcción en Aleación Resistente a Corrosión",
    shortName: "filtro Hastelloy C276",
    category: "Filtros en Aleaciones Especiales",
    material: "Aleación níquel-molibdeno-cromo Hastelloy C276",
    description:
      "Partes en contacto con el fluido en Hastelloy C276 para servicios químicos agresivos. También disponible en Monel 400, Inconel 625, Alloy 20 y Titanio Gr.2.",
    answerLead:
      'El filtro Hastelloy C276 de 1/2" a 12" (Clase 150#–600#) resiste ácidos, cloruros e hipoclorito donde el acero 316L sufre picaduras o fisuración bajo tensión. Se entrega con certificado EN 10204 3.1 y prueba PMI.',
    specs: [
      { label: "MATERIAL", value: "Hastelloy C276 / Alloy 20" },
      { label: "DIÁMETRO", value: '1/2"–12"' },
      { label: "CLASE", value: "150#–600#" },
      { label: "SERVICIO", value: "Ácidos / Cloruros / Agua de mar" },
      { label: "ALTERNATIVAS", value: "Monel 400, Inconel 625, Alloy 20, Titanio Gr.2" },
      { label: "CERTIFICADO", value: "EN 10204 3.1 con verificación PMI" },
      { label: "FORMATO", value: "Tipo Y, cesta simplex o dúplex" },
      { label: "PRUEBA", value: "Hidrostática a 1,5x presión nominal" },
    ],
    useCases: [
      {
        scenario: "Servicios químicos clorados",
        detail: "Permanece pasivo en cloro húmedo, hipoclorito y salmueras calientes.",
      },
      {
        scenario: "Offshore y agua de mar",
        detail: "Inmune a la corrosión bajo tensión por cloruros en plataformas marinas.",
      },
      {
        scenario: "Manejo de ácidos",
        detail: "Adecuado para ácido sulfúrico, clorhídrico y mezclas ácidas.",
      },
    ],
    applications: [
      "Plantas Químicas",
      "Farmacéutica",
      "Offshore y Marino",
      "Manejo de Ácidos",
      "Desulfuración FGD",
    ],
    comparison: {
      caption: "Hastelloy C276 frente a acero inoxidable 316L",
      oursLabel: "Hastelloy C276",
      alternativeLabel: "Acero inoxidable 316L",
      rows: [
        {
          dimension: "Resistencia a picaduras (PREN)",
          ours: "PREN ~65; alta resistencia frente a cloruros y ácidos.",
          alternative: "PREN ~25; propenso a picaduras y fisuración sobre 60 °C.",
        },
        {
          dimension: "Plazo de entrega",
          ours: "6 a 10 semanas bajo pedido con control PMI.",
          alternative: "4 a 6 semanas desde inventario estándar.",
        },
      ],
    },
    leadLinks: [
      { slug: "high-pressure-y-strainer", anchor: "filtro tipo Y de alta presión" },
      { slug: "duplex-basket-strainer", anchor: "filtro de cesta dúplex 316L" },
    ],
  },
  "skid-mounted-filtration-package": {
    name: "PAQUETE DE FILTRACIÓN MONTADO EN SKID",
    tag: "SISTEMA LISTO PARA CONECTAR | FAT",
    h1: "Paquete de Filtración Montado en Skid — Sistema Dúplex Plug & Play",
    shortName: "paquete de filtración en skid",
    category: "Paquetes de Filtración en Skid",
    material: "Tubería SS316L sobre bastidor de acero al carbono",
    description:
      "Skid completo con filtros dúplex, válvulas de aislamiento, manómetros e interruptor de presión diferencial, probado en fábrica (FAT).",
    answerLead:
      "El paquete de filtración en skid integra filtros dúplex, válvulas, tuberías SS316L e instrumentación sobre un bastidor único. Se entrega probado FAT para comisionar proyectos EPC y de agua en días.",
    specs: [
      { label: "DISEÑO", value: "Según P&ID del cliente" },
      { label: "TUBERÍA", value: "DN50–DN600" },
      { label: "VÁLVULAS", value: "Manuales / Neumáticas" },
      { label: "PRUEBA", value: "FAT completa en fábrica" },
      { label: "INSTRUMENTACIÓN", value: "Manómetros, presostato dP, opción 4–20 mA" },
      { label: "BASTIDOR", value: "Acero galvanizado en caliente o pintura epoxi" },
      { label: "TUBERÍAS", value: "SS316L dimensionadas al caudal de proceso" },
      { label: "DOCUMENTOS", value: "P&ID, plano GA, reporte FAT y EN 10204 3.1" },
    ],
    useCases: [
      {
        scenario: "Proyectos EPC",
        detail: "Sustituye decenas de soldaduras en campo por un único paquete de suministro.",
      },
      {
        scenario: "Instalaciones offshore",
        detail: "Compacto y probado en taller para minimizar horas de trabajo en cubierta.",
      },
      {
        scenario: "Ampliaciones de plantas químicas",
        detail: "Integración rápida en ventanas de parada programadas.",
      },
    ],
    applications: [
      "Proyectos EPC",
      "Tratamiento de Agua",
      "Offshore y Marino",
      "Plantas Químicas",
      "Alimentos y Bebidas",
    ],
    comparison: {
      caption: "Paquete montado en skid frente a montaje en obra",
      oursLabel: "Paquete en skid",
      alternativeLabel: "Montaje tradicional en obra",
      rows: [
        {
          dimension: "Instalación",
          ours: "Un solo izaje y conexiones bridadas alineadas en fábrica.",
          alternative: "Fabricación, soldadura, END y pruebas secuenciales en sitio.",
        },
        {
          dimension: "Pruebas previas",
          ours: "Prueba FAT integral antes del embarque con informe documentado.",
          alternative: "Los fallos de integración aparecen durante el arranque en planta.",
        },
      ],
    },
    leadLinks: [
      { slug: "wedge-wire-screen-element", anchor: "elemento de malla de alambre en cuña" },
      { slug: "cdu-secondary-loop-backwash-skid", anchor: "skid de retrolavado automático CDU" },
    ],
  },
  "johnson-wedge-wire-screen-tube": {
    name: "TUBO DE MALLA JOHNSON EN CUÑA",
    tag: "RANURA 0,05–6 MM | SEGÚN PLANO",
    h1: "Tubo de Malla Johnson de Alambre en Cuña — Elemento Perfilado",
    shortName: "tubo de malla Johnson en cuña",
    category: "Tubos de Malla Johnson",
    material: "Acero inoxidable SS304 / SS316L / Duplex 2205",
    description:
      "Tubo filtrante Johnson con alambre en V para separación sólido-líquido, captación de agua, retención de resinas y control de arena según planos.",
    answerLead:
      "El tubo de malla Johnson en SS304, SS316L o Duplex 2205 (DE 25–600 mm, ranura 0,05–6,0 mm) proporciona una superficie continua antiobstrucción y retrolavable para agua, resinas y pozos petroleros.",
    specs: [
      { label: "MATERIAL", value: "SS304 / SS316L / Duplex 2205" },
      { label: "RANURA", value: "0,05–6,0 mm (±0,05 mm)" },
      { label: "DIÁMETRO", value: "25–600 mm DE" },
      { label: "LONGITUD", value: "Hasta 6000 mm a medida" },
      { label: "PERFIL", value: "Alambre en V soldado sobre varillas axiales" },
      { label: "APLICACIÓN", value: "Agua, petróleo, captura de resina y sólidos" },
      { label: "LIMPIEZA", value: "Retrolavado y limpieza CIP" },
      { label: "CERTIFICADO", value: "Certificado de colada EN 10204 3.1" },
    ],
    useCases: [
      {
        scenario: "Tratamiento y captación de agua",
        detail: "Baja velocidad de entrada y superficie continua de fácil retrolavado.",
      },
      {
        scenario: "Captura de resinas y medios",
        detail: "Tolerancia ±0,05 mm para retener resinas de intercambio iónico y carbón activado.",
      },
      {
        scenario: "Filtración en campos petroleros",
        detail: "Alta resistencia al colapso para control de arena y agua de producción.",
      },
    ],
    applications: ["Tratamiento de Agua", "Campos Petroleros", "Captura de Resinas", "Separación de Sólidos"],
    comparison: {
      caption: "Tubo de malla Johnson frente a tubo de malla tejida",
      oursLabel: "Tubo Johnson en cuña",
      alternativeLabel: "Tubo de malla tejida",
      rows: [
        {
          dimension: "Limpieza",
          ours: "Las ranuras en V expulsan los sólidos sin incrustaciones en el tejido.",
          alternative: "La malla tejida retiene finos y pierde área libre progresivamente.",
        },
        {
          dimension: "Integridad estructural",
          ours: "Cada intersección soldada por resistencia para soportar altas presiones diferenciales.",
          alternative: "Requiere soporte perforado y puede desplazarse bajo sobrepresión.",
        },
      ],
    },
    leadLinks: [
      { slug: "wedge-wire-screen-element", anchor: "elemento de malla de alambre en cuña" },
      { slug: "cdu-micro-slot-wedge-wire-basket", anchor: "cesta micro-ranura de alambre en cuña para CDU" },
    ],
  },
};
