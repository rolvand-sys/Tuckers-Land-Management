import type {
  CmsDensityOption,
  CmsPricingConfig,
  DynamicLotEstimateResult,
  SiteCmsData,
} from '../types/cms';

export const TLM_GOOGLE_PROFILE_URL = 'https://share.google/FWTGWCkgbspkKQq5i';
export const TLM_FACEBOOK_URL = 'https://www.facebook.com/profile.php?id=61554269382857';

export const defaultSiteCms: SiteCmsData = {
  templateVersion: '5.2.0',
  updatedAt: '2026-12-30T17:00:00.000Z',
  theme: {
    primaryColor: '#2E724C',
    primaryDarkColor: '#24593B',
    accentColor: '#A7D7BA',
    lightGreenColor: '#6BC28F',
    darkSurfaceColor: '#192B27',
    darkCardColor: '#263F39',
  },
  business: {
    businessName: "Tucker's Land Management, LLC",
    shortName: "Tucker's Land Management",
    brandMonogram: 'TLM',
    ownerName: 'Bennett & Kristen Stone',
    assistantName: 'Keyra',
    primaryKeyword: {
      en: 'Land Clearing, Mulching & Excavation Built to Last.',
      es: 'Limpieza de Terrenos, Desbroce y Excavación Profesional.',
    },
    cityState: 'Byhalia, MS 38611',
    serviceArea:
      'Byhalia, MS · North Mississippi, Memphis & West Tennessee',
    serviceCities: [
      'Byhalia, MS',
      'Olive Branch, MS',
      'Hernando, MS',
      'Nesbit, MS',
      'Holly Springs, MS',
      'Oxford, MS',
      'New Albany, MS',
      'Walls, MS',
      'Potts Camp, MS',
      'DeSoto County, MS',
      'Marshall County, MS',
      'Tate County, MS',
      'Piperton, TN',
      'Moscow, TN',
      'Memphis / Shelby County, TN',
    ],
    phone: '(662) 551-6418',
    phoneHref: 'tel:+16625516418',
    email: 'tuckerslandmanagementllc@gmail.com',
    operatingHours: {
      en: 'Mon–Fri 7:00 AM – 6:00 PM · Sat 9:00 AM – 5:00 PM',
      es: 'Lun–Vie 7:00 AM – 6:00 PM · Sáb 9:00 AM – 5:00 PM',
    },
    googleRating: 5.0,
    googleReviewCount: 0,
    googleRatingLabel: {
      en: 'Google Business · Facebook',
      es: 'Google Business · Facebook',
    },
    logoUrl: '/assets/tlm/logo.png',
    heroImageUrl: '/assets/tlm/01.webp',
    assistantAvatarUrl: '/assets/tlm/keyra-avatar.jpg',
    contractorToolPin: '1234',
  },
  pricing: {
    minimumMobilizationFee: 1100,
    bulkDiscountRate: 0.15,
    lotSizes: [
      {
        id: '0.25',
        acres: 0.25,
        isFivePlus: false,
        isBulkDiscountEligible: false,
        pricingMode: 'fixed',
        labelEn: '1/4 Acre',
        labelEs: '1/4 de Acre',
        subtitleEn: 'Residential lot opening, brush cleanup & fence line clearing',
        subtitleEs: 'Despeje residencial, maleza y limpieza de linderos',
      },
      {
        id: '0.50',
        acres: 0.5,
        isFivePlus: false,
        isBulkDiscountEligible: false,
        pricingMode: 'fixed',
        labelEn: '1/2 Acre',
        labelEs: '1/2 Acre',
        subtitleEn: 'Selective forestry mulching preserving healthy hardwoods & pines',
        subtitleEs: 'Triturado forestal selectivo protegiendo árboles sanos',
      },
      {
        id: '1.00',
        acres: 1.0,
        isFivePlus: false,
        isBulkDiscountEligible: false,
        pricingMode: 'fixed',
        labelEn: '1 Acre',
        labelEs: '1 Acre',
        subtitleEn: 'Full acre clearing, underbrush mulching & house pad grading',
        subtitleEs: 'Acre completo de desbroce, triturado y nivelación base',
      },
      {
        id: '2.00',
        acres: 2.0,
        isFivePlus: false,
        isBulkDiscountEligible: false,
        pricingMode: 'fixed',
        labelEn: '2 Acres',
        labelEs: '2 Acres',
        subtitleEn: 'Pasture reclamation, farm ponds, culverts & gravel driveways',
        subtitleEs: 'Recuperación de potreros, estanques, alcantarillas y caminos',
      },
      {
        id: '5.00',
        acres: 5.0,
        isFivePlus: true,
        isBulkDiscountEligible: true,
        pricingMode: 'perAcre',
        labelEn: '5+ Acres (Bulk)',
        labelEs: '5+ Acres (Descuento)',
        subtitleEn: 'Hunting tracts, farms & commercial acreage · 15% volume savings',
        subtitleEs: 'Fincas amplias, ranchos y lotes comerciales · 15% ahorro',
      },
    ],
    densities: [
      {
        id: 'light',
        icon: 'sprout',
        labelEn: 'Light Brush & Overgrowth',
        labelEs: 'Maleza Ligera y Pasto Alto',
        descriptionEn: 'Tall grass, briars, light saplings & pasture reclamation along fences.',
        descriptionEs: 'Pasto alto, zarzas, brotes pequeños y recuperación de potreros.',
        fixedRates: {
          '0.25': [1100, 1450],
          '0.50': [1350, 1775],
          '1.00': [1750, 2275],
          '2.00': [3100, 4100],
        },
        perAcreRange: [1450, 1950],
      },
      {
        id: 'medium',
        icon: 'trees',
        labelEn: 'Medium Timber & Underbrush',
        labelEs: 'Arbusto Denso y Sotobosque',
        descriptionEn: 'Thick sweetgum/pine saplings, privet hedge & overgrown woodland floor.',
        descriptionEs: 'Vegetación densa, renuevos altos, setos invasivos y monte cerrado.',
        fixedRates: {
          '0.25': [1450, 1925],
          '0.50': [1800, 2400],
          '1.00': [2350, 3100],
          '2.00': [4300, 5650],
        },
        perAcreRange: [1950, 2600],
      },
      {
        id: 'heavy',
        icon: 'treepine',
        labelEn: 'Heavy Woods, Storm Debris & Grubbing',
        labelEs: 'Monte Cerrado, Tormentas y Raíces',
        descriptionEn: 'Dense hardwood canopy, ice-storm timber fallout, root grubbing & earthwork.',
        descriptionEs: 'Arboleda pesada, árboles caídos por tormentas, desraíce y excavación.',
        fixedRates: {
          '0.25': [1850, 2450],
          '0.50': [2300, 3050],
          '1.00': [3050, 4050],
          '2.00': [5750, 7550],
        },
        perAcreRange: [2650, 3550],
      },
    ],
    addons: [
      {
        id: 'pond-culvert',
        icon: 'wrench',
        price: 750,
        labelEn: 'Pond Work, Culverts & Water Control',
        labelEs: 'Estanques, Alcantarillas y Drenaje',
        descriptionEn: 'Culvert pipe installation, ditch shaping, runoff control & pond digging.',
        descriptionEs: 'Instalación de alcantarillas, cunetas, control pluvial y estanques.',
      },
      {
        id: 'stump-storm',
        icon: 'disc',
        price: 650,
        labelEn: 'Storm Clean-Up & Root Extraction',
        labelEs: 'Limpieza de Tormentas y Raíces',
        descriptionEn: 'Downed tree bucking, stump removal, grapple haul-off & brush cutting.',
        descriptionEs: 'Corte y retiro de árboles caídos por tormentas, tocones y raíces.',
      },
      {
        id: 'gravel-driveway',
        icon: 'truck',
        price: 850,
        labelEn: 'Gravel Driveway & Dirt Work Hauling',
        labelEs: 'Camino de Grava y Movimiento de Tierra',
        descriptionEn: 'Crushed stone hauling, driveway base spreading, crowning & compaction.',
        descriptionEs: 'Acarreo de grava, nivelación de caminos de acceso y compactación.',
      },
      {
        id: 'grading-pad',
        icon: 'shovel',
        price: 800,
        labelEn: 'Site Prep, House Pad & Finish Grading',
        labelEs: 'Preparación de Sitio y Plataforma',
        descriptionEn: 'Finish soil grading, drainage slope shaping & build-ready foundation pads.',
        descriptionEs: 'Nivelación de precisión, pendientes de drenaje y base para obra.',
      },
    ],
  },
  sections: {
    hero: {
      trustLine: {
        en: 'Owner-Operated · Byhalia, MS · North Mississippi & Memphis, TN',
        es: 'Operado por Sus Dueños · Byhalia, MS · Norte de MS y Memphis, TN',
      },
      licensedLabel: {
        en: 'Residential, Farm & Commercial Land Management',
        es: 'Proyectos Residenciales, Rurales y Comerciales',
      },
      spanishBadge: {
        en: 'Honest Quotes · Zero Burn Piles Needed',
        es: 'Presupuestos Claros · Acabado Limpio',
      },
      subheadline: {
        en: "Owner-operated in Byhalia, MS by Bennett & Kristen Stone. We clear overgrown acreage cleanly with forestry mulching, excavation, grading, gravel driveways, ponds, culverts, and emergency storm clean-up across North Mississippi, Memphis, and West Tennessee.",
        es: 'Operados directamente en Byhalia, MS por Bennett y Kristen Stone. Transformamos terrenos con desbroce forestal, excavación, nivelación, caminos de grava, estanques, alcantarillas y limpieza de tormentas en el norte de Mississippi, Memphis y oeste de Tennessee.',
      },
      ctaEstimate: {
        en: 'Instant Estimate',
        es: 'Calcular Estimado',
      },
      ctaCall: {
        en: 'Call Now',
        es: 'Llamar Ahora',
      },
      serviceAreaPrefix: {
        en: 'Serving',
        es: 'Cobertura',
      },
      formTitle: {
        en: 'Request Your Free Estimate',
        es: 'Solicita Tu Cotización Gratis',
      },
      formSubtitle: {
        en: 'Share your property details and goals—Bennett & our crew respond fast across North MS & West TN.',
        es: 'Cuéntanos sobre tu propiedad y proyecto—Bennett y nuestro equipo responden rápido en North MS y West TN.',
      },
    },
    estimator: {
      kicker: {
        en: 'Instant Transparent Pricing · Preliminary Ballpark',
        es: 'Estimador Transparente · Referencia Rápida',
      },
      title: {
        en: 'Instant Land Clearing & Site Work Estimator',
        es: 'Calcula Tu Proyecto de Terreno al Instante',
      },
      subtitle: {
        en: 'Enter any acreage size, select brush & timber density, and add dirt work, gravel driveways, culverts, or storm clean-up. 15% volume savings apply automatically at 5+ acres.',
        es: 'Ingresa el tamaño de tu terreno, elige densidad vegetal y suma movimiento de tierra, grava, alcantarillas o limpieza de tormentas. 15% de descuento desde 5 acres.',
      },
      bulkDiscountBadge: {
        en: '15% Volume Discount Applied (5+ Acres)',
        es: '15% de Descuento por Volumen Aplicado',
      },
      disclaimer: {
        en: 'Preliminary ballpark figures include equipment mobilization. Final pricing is confirmed on site based on timber density, terrain, access & dirt work scope.',
        es: 'Los montos son estimados preliminares e incluyen movilización. Confirmamos el precio final gratis en sitio según densidad, topografía, acceso y tierra.',
      },
      lockFormTitle: {
        en: 'Lock Estimate & Book Site Walk-Through',
        es: 'Fija Tu Estimado y Agenda Visita Gratis',
      },
      lockFormSubtitle: {
        en: "Send your property specs directly to Tucker's Land Management.",
        es: "Envía los detalles de tu propiedad directamente a Tucker's Land Management.",
      },
    },
    calendar: {
      kicker: {
        en: 'Live Walk-Through Calendar · Mon–Fri 7–6 · Sat 9–5',
        es: 'Agenda en Vivo · Lun–Vie 7–6 · Sáb 9–5',
      },
      title: {
        en: 'Schedule Your On-Site Evaluation',
        es: 'Agenda Tu Evaluación en Sitio',
      },
      subtitle: {
        en: 'Reserve an open weekday walk-through window with Bennett or call (662) 551-6418 for Saturday appointments and urgent storm clean-up.',
        es: 'Aparta un horario disponible entre semana para recorrer tu terreno con Bennett o llama al (662) 551-6418 para citas en sábado y limpieza urgente tras tormentas.',
      },
    },
    services: {
      kicker: {
        en: 'Clearing · Mulching · Grading · Excavation',
        es: 'Limpieza · Desbroce · Nivelación · Excavación',
      },
      title: {
        en: 'Full-Scope Land Management Services',
        es: 'Servicios Completos para Tu Terreno',
      },
      subtitle: {
        en: 'From forestry mulching without burn permits to precision foundation pads, ponds, culverts, gravel driveways, and ice-storm recovery across Byhalia and the Mid-South.',
        es: 'Desde desbroce forestal sin quemas ni permisos hasta plataformas para vivienda, estanques, alcantarillas, caminos de grava y limpieza por tormentas.',
      },
      requestAction: {
        en: 'Request Quote for This Service',
        es: 'Cotizar Este Servicio',
      },
    },
    gallery: {
      kicker: {
        en: 'Mid-South Field Work · 12 Verified Project Photos',
        es: 'Trabajos Reales · 12 Fotos Verificadas en Campo',
      },
      title: {
        en: "Tucker's Land Management in the Field",
        es: "Tucker's Land Management en Acción",
      },
      subtitle: {
        en: 'Real published jobsite photography across Byhalia, Olive Branch, Hernando, Oxford & the Memphis area—CAT excavators, dozers, forestry mulchers, ponds, gravel drives & storm recovery.',
        es: 'Fotografía real de obras realizadas en Byhalia, Olive Branch, Hernando, Oxford y el área de Memphis: excavadoras, bulldozers, desbrozadoras forestales, estanques y caminos.',
      },
    },
    reviews: {
      kicker: {
        en: '5.0★ Customer Feedback · Byhalia & Mid-South',
        es: '5.0★ Opiniones Verificadas · Byhalia y Mid-South',
      },
      title: {
        en: 'What Property Owners Say About Our Crew',
        es: 'Lo Que Dicen Nuestros Clientes',
      },
      subtitle: {
        en: 'Verified feedback from landowners across Byhalia, North Mississippi & West Tennessee who trust Bennett Stone and the TLM crew.',
        es: 'Reseñas reales de propietarios en Byhalia, norte de Mississippi y oeste de Tennessee atendidos por Bennett Stone y nuestro equipo.',
      },
      leaveReviewNote: {
        en: "Connect with Tucker's Land Management on Google Business & Facebook",
        es: "Conecta con Tucker's Land Management en Google Business y Facebook",
      },
    },
    faq: {
      kicker: {
        en: 'Clear Answers Before We Roll Equipment',
        es: 'Preguntas Frecuentes',
      },
      title: {
        en: 'Frequently Asked Questions',
        es: 'Dudas Comunes Sobre Nuestros Servicios',
      },
      subtitle: {
        en: 'How forestry mulching works, drainage & culvert sizing, storm clean-up turnaround, and the cities we serve.',
        es: 'Cómo funciona el triturado forestal, alcantarillas y drenaje, tiempos de respuesta tras tormentas y ciudades de cobertura.',
      },
    },
    footer: {
      tagline: {
        en: 'Owner-operated by Bennett & Kristen Stone out of Byhalia, MS. Dependable land clearing, forestry mulching, grading, dirt work, gravel driveways, ponds, culverts, and storm clean-up across North Mississippi, Memphis & West Tennessee.',
        es: 'Operado por Bennett y Kristen Stone desde Byhalia, MS. Limpieza de terrenos, desbroce forestal, nivelación, movimiento de tierra, caminos de grava, estanques y limpieza de tormentas en North MS y Memphis.',
      },
      rightsReserved: {
        en: 'All rights reserved.',
        es: 'Todos los derechos reservados.',
      },
    },
    assistant: {
      welcomeEn:
        "Hi! I’m Keyra with Tucker's Land Management in Byhalia, MS. Looking for land clearing, forestry mulching, dirt work, gravel driveways, pond/culvert work, or storm clean-up? Ask me for an estimate or let’s book your walk-through!",
      welcomeEs:
        "¡Hola! Soy Keyra de Tucker's Land Management en Byhalia, MS. ¿Necesitas cotizar limpieza de terrenos, desbroce forestal, nivelación, grava, estanques o limpieza de tormentas? ¡Pregúntame o agendamos tu visita!",
      extraInstructions:
        "Tucker's Land Management, LLC is an owner-operated land clearing, forestry mulching, excavation, grading, and earthwork contractor based in Byhalia, MS (38611), owned and operated by Bennett and Kristen Stone. Phone: (662) 551-6418. Email: tuckerslandmanagementllc@gmail.com. Hours: Monday–Friday 7:00 AM – 6:00 PM, Saturday 9:00 AM – 5:00 PM, Sunday Closed. Service Area: Byhalia, Olive Branch, Hernando, Nesbit, Holly Springs, New Albany, Oxford, Sardis, Potts Camp, Ashland, Walls, DeSoto County, Tate County, Marshall County in North Mississippi, plus Piperton, Moscow, and Shelby County / Memphis in West Tennessee. Services: (1) Land Clearing & Underbrush Removal (hunting land, residential lots, pasture & commercial acreage), (2) Forestry Mulching (grinds brush & saplings on site into nutrient-rich mulch with zero burn piles or hauling fees), (3) Site Preparation & Grading (foundation pads, rough & finish grading, drainage slopes, erosion control), (4) Excavation, Dirt Work & Gravel Driveways (earthmoving, soil leveling, driveway construction & gravel hauling), (5) Ponds, Culverts & Water Control (pond digging, culvert installation, ditching & drainage flow), (6) Storm Clean-Up, Brush Cutting & Commercial Clearing (fast recovery from ice storms and wind damage, downed trees, right-of-way maintenance & structure teardown). Verified Profiles: Google Business (https://share.google/FWTGWCkgbspkKQq5i) and Facebook (https://www.facebook.com/profile.php?id=61554269382857). CRITICAL RULE: NEVER mention or link to tuckerslandmanagement.com or any external website domain—only share our verified Google Business or Facebook profiles.",
    },
  },
  services: [
    {
      id: 'land-clearing',
      number: '01',
      icon: 'layers',
      titleEn: 'Land Clearing & Underbrush Removal',
      titleEs: 'Limpieza de Terrenos y Sotobosque',
      summaryEn:
        'Complete residential lot, hunting land, pasture, and acreage clearing—removing tangled brush, saplings, and unwanted trees safely to open clean, usable property.',
      summaryEs:
        'Despeje integral para lotes residenciales, fincas de caza, potreros y parcelas—removiendo maleza densa y arbolado no deseado para dejar el terreno listo.',
      highlightsEn: [
        'Residential homesites, hunting trails & commercial lots',
        'Selective clearing preserving mature healthy trees',
        'Clean debris stacking or zero-waste processing',
      ],
      highlightsEs: [
        'Lotes habitacionales, senderos y predios comerciales',
        'Limpieza selectiva cuidando árboles sanos',
        'Acabado limpio sin dejar destrozos en el predio',
      ],
    },
    {
      id: 'forestry-mulching',
      number: '02',
      icon: 'trees',
      titleEn: 'Forestry Mulching',
      titleEs: 'Triturado y Desbroce Forestal',
      summaryEn:
        'One-pass forestry mulching grinds invasive brush, saplings, and undergrowth directly into nutrient-rich topsoil mulch—no burning, no haul-off trucks, and natural erosion protection.',
      summaryEs:
        'Nuestra trituradora forestal convierte maleza y arbustos directamente en mantillo orgánico natural—sin quemas, sin acarreo costoso y protegiendo el suelo contra erosión.',
      highlightsEn: [
        'Grinds brush up to canopy edge without ruts',
        'Zero burn permits or unsightly brush piles',
        'Suppresses regrowth & stabilizes topsoil immediately',
      ],
      highlightsEs: [
        'Trituración limpia hasta el lindero sin dañar el terreno',
        'Sin permisos de quema ni montañas de ramas',
        'Control natural de rebrote y erosión',
      ],
    },
    {
      id: 'site-prep-grading',
      number: '03',
      icon: 'shovel',
      titleEn: 'Site Preparation & Precision Grading',
      titleEs: 'Preparación de Sitio y Nivelación',
      summaryEn:
        'Get construction-ready fast with compacted house and shop pads, lot leveling, slope shaping, and positive drainage grading engineered for North Mississippi soils.',
      summaryEs:
        'Preparamos tu terreno para construir con plataformas compactadas para vivienda o bodega, nivelación precisa y pendientes adecuadas para desagüe pluvial.',
      highlightsEn: [
        'New home, shop & barn foundation pad prep',
        'Drainage crowning & erosion-control finish slopes',
        'Rough and finish grading for builders & homeowners',
      ],
      highlightsEs: [
        'Plataformas listas para casas, talleres y galpones',
        'Pendientes técnicas para evitar encharcamientos',
        'Nivelación gruesa y fina para constructores',
      ],
    },
    {
      id: 'excavation-gravel',
      number: '04',
      icon: 'truck',
      titleEn: 'Excavation, Dirt Work & Gravel Driveways',
      titleEs: 'Excavación, Tierra y Caminos de Grava',
      summaryEn:
        'Heavy CAT excavators, dozers, and track loaders handling fill dirt moving, clay shaping, gravel hauling, long farm lanes, and durable rock driveways built to hold up.',
      summaryEs:
        'Excavadoras CAT, bulldozers y cargadoras para movimiento de tierra, conformación de accesos, acarreo de grava y caminos rurales durables.',
      highlightsEn: [
        'Long rural & residential gravel driveway builds',
        'Bulk dirt hauling, cut-and-fill & pad compaction',
        'Stump extraction, trenching & earthmoving',
      ],
      highlightsEs: [
        'Construcción y nivelación de caminos de grava',
        'Corte, relleno y compactación de suelos',
        'Extracción de tocones, zanjas y excavación pesada',
      ],
    },
    {
      id: 'ponds-culverts',
      number: '05',
      icon: 'wrench',
      titleEn: 'Ponds, Culverts & Water Control',
      titleEs: 'Estanques, Alcantarillas y Drenaje',
      summaryEn:
        'Custom residential and pasture pond excavation, driveway culvert installation, ditch cutting, and targeted water-flow reshaping that keeps property entrances dry.',
      summaryEs:
        'Excavación de estanques en fincas, instalación de alcantarillas en accesos, zanjas pluviales y control hidráulico para mantener tu entrada firme y seca.',
      highlightsEn: [
        'Farm & recreational pond excavation & bank shaping',
        'Heavy-duty driveway culvert pipe installation',
        'Swale, ditch & storm-runoff remediation',
      ],
      highlightsEs: [
        'Excavación de estanques y perfilado de bordes',
        'Colocación de tuberías de alcantarilla en accesos',
        'Zanjas y canales para escurrimiento de lluvia',
      ],
    },
    {
      id: 'storm-cleanup',
      number: '06',
      icon: 'cloud-lightning',
      titleEn: 'Storm Clean-Up & Commercial Brush Cutting',
      titleEs: 'Limpieza de Tormentas y Corte Comercial',
      summaryEn:
        'Fast, dependable response after ice storms and severe winds—cutting downed timber, clearing blocked driveways, hauling heavy debris, and maintaining commercial easements & ROWs.',
      summaryEs:
        'Respuesta rápida tras tormentas de hielo o vientos fuertes: corte y retiro de árboles caídos, despeje de accesos, limpieza de lotes y mantenimiento de derechos de vía.',
      highlightsEn: [
        'Ice-storm & wind-damage downed tree recovery',
        'Fence line, utility easement & roadside brush cutting',
        'Barn/outbuilding cleanup & commercial lot maintenance',
      ],
      highlightsEs: [
        'Recuperación rápida tras tormentas de hielo y viento',
        'Limpieza de cercas, servidumbres y derechos de vía',
        'Desmonte de estructuras viejas y lotes comerciales',
      ],
    },
  ],
  workPhotos: [
    {
      id: 'tlm-excavation-fleet',
      url: '/assets/tlm/01.webp',
      titleEn: 'Full Excavation, Dozer & Skid-Steer Fleet',
      titleEs: 'Flota Completa de Excavación y Nivelación',
      locationEn: 'Byhalia, MS',
      locationEs: 'Byhalia, MS',
      captionEn:
        'Finish grading a large residential site at sunset with our dozer, hydraulic track excavator, and CAT track loader.',
      captionEs:
        'Nivelación final de un lote amplio al atardecer con nuestro bulldozer, excavadora hidráulica y cargadora sobre orugas CAT.',
    },
    {
      id: 'tlm-dual-mulchers',
      url: '/assets/tlm/02.webp',
      titleEn: 'Dual CAT 299D3 Forestry Mulchers',
      titleEs: 'Doble Desbrozadora Forestal CAT 299D3',
      locationEn: 'North Mississippi',
      locationEs: 'Norte de Mississippi',
      captionEn:
        'Two high-flow CAT forestry mulchers tackling dense hardwood underbrush side by side with zero burn piles.',
      captionEs:
        'Dos cargadoras CAT equipadas con cabezales ShearEx triturando sotobosque denso sin necesidad de quemas.',
    },
    {
      id: 'tlm-aerial-pond',
      url: '/assets/tlm/03.jpg',
      titleEn: 'Residential & Acreage Pond Excavation',
      titleEs: 'Excavación de Estanque en Propiedad Rural',
      locationEn: 'Marshall County, MS',
      locationEs: 'Condado de Marshall, MS',
      captionEn:
        'Aerial view of a cleanly dug property pond with rip-rap drainage outlet and smoothly sloped banks.',
      captionEs:
        'Vista aérea de estanque recién excavado con desfogue estabilizado en piedra y taludes bien perfilados.',
    },
    {
      id: 'tlm-barn-mulching',
      url: '/assets/tlm/04.jpg',
      titleEn: 'Farmstead & Silo Perimeter Mulching',
      titleEs: 'Limpieza de Finca Rural y Perímetros',
      locationEn: 'DeSoto County, MS',
      locationEs: 'Condado de DeSoto, MS',
      captionEn:
        'CAT 275XE with ShearEx forestry mulcher head clearing heavy brush right up to historic farm silos and timber.',
      captionEs:
        'CAT 275XE con trituradora forestal limpiando maleza cerrada alrededor de silos y construcciones rurales sin dañarlas.',
    },
    {
      id: 'tlm-pine-driveway',
      url: '/assets/tlm/05.jpg',
      titleEn: 'Cleared Pine Corridor & Gravel Driveway',
      titleEs: 'Camino de Grava y Apertura Entre Pinos',
      locationEn: 'Byhalia / Olive Branch, MS',
      locationEs: 'Byhalia / Olive Branch, MS',
      captionEn:
        'Overhead view of a newly cut forest access lane, compacted gravel driveway, and cleared building clearing.',
      captionEs:
        'Vista aérea de brecha abierta en bosque de pinos, camino compactado con grava y claro listo para construir.',
    },
    {
      id: 'tlm-finish-pad',
      url: '/assets/tlm/06.jpg',
      titleEn: 'Building Pad Grading & Soil Leveling',
      titleEs: 'Nivelación de Plataforma para Construcción',
      locationEn: 'Hernando, MS',
      locationEs: 'Hernando, MS',
      captionEn:
        'CAT 299D3 bucket-grading fresh red clay into a clean, uniform foundation pad with positive runoff slope.',
      captionEs:
        'Cargadora CAT nivelando terreno arcilloso para lograr una plataforma uniforme con pendiente correcta de drenaje.',
    },
    {
      id: 'tlm-before-after',
      url: '/assets/tlm/07.jpg',
      titleEn: 'Before & After Brush Clearing Transformation',
      titleEs: 'Antes y Después de Limpieza de Terreno',
      locationEn: 'North Mississippi',
      locationEs: 'Norte de Mississippi',
      captionEn:
        'Head-high briars and thick underbrush transformed into clean, park-like acreage ready to mow and enjoy.',
      captionEs:
        'Terreno invadido por zarzas altas y matorrales convertido en pradera limpia lista para disfrutar y mantener.',
    },
    {
      id: 'tlm-cat-dozer',
      url: '/assets/tlm/08.webp',
      titleEn: 'Heavy Dozer Site Clearing & Earthwork',
      titleEs: 'Desmonte y Movimiento de Tierra con Bulldozer',
      locationEn: 'Holly Springs, MS',
      locationEs: 'Holly Springs, MS',
      captionEn:
        'Dozer pushing stumps and grading clay across multi-acre clearing work prior to construction mobilization.',
      captionEs:
        'Bulldozer empujando tierra roja y emparejando parcelas amplias previas al arranque de construcción.',
    },
    {
      id: 'tlm-cat309-excavator',
      url: '/assets/tlm/09.webp',
      titleEn: 'CAT 309 Excavator Clearing & Stump Pulling',
      titleEs: 'Excavadora CAT 309 en Desmonte y Raíces',
      locationEn: 'Oxford / Sardis, MS',
      locationEs: 'Oxford / Sardis, MS',
      captionEn:
        'CAT 309 hydraulic excavator with thumb grapple pulling heavy stumps and grading open timberland.',
      captionEs:
        'Excavadora hidráulica CAT 309 con pinza retirando tocones y nivelando terreno recién desmontado.',
    },
    {
      id: 'tlm-dual-excavators',
      url: '/assets/tlm/10.webp',
      titleEn: 'Large Acreage Earthmoving & Drainage Prep',
      titleEs: 'Movimiento de Tierras en Grandes Parcelas',
      locationEn: 'Piperton / Shelby County, TN',
      locationEs: 'Piperton / Condado de Shelby, TN',
      captionEn:
        'Dual track excavators working side by side on broad site preparation, root grubbing, and contour grading.',
      captionEs:
        'Dos excavadoras sobre orugas trabajando juntas en desraíce profundo, cortes de nivel y drenaje pluvial.',
    },
    {
      id: 'tlm-selective-pines',
      url: '/assets/tlm/11.webp',
      titleEn: 'Selective Pine Stand Understory Mulching',
      titleEs: 'Desbroce Selectivo Conservando Pinos Maduros',
      locationEn: 'Nesbit, MS',
      locationEs: 'Nesbit, MS',
      captionEn:
        'Cleaned backyard pine stand—removing dense brush while keeping tall shade pines standing cleanly above turf.',
      captionEs:
        'Limpieza de sotobosque tras vivienda dejando todos los pinos altos intactos sobre un piso limpio con mantillo.',
    },
    {
      id: 'tlm-storm-cleanup',
      url: '/assets/tlm/12.webp',
      titleEn: 'Ice Storm & Fallen Tree Clean-Up',
      titleEs: 'Limpieza Urgente Tras Tormentas de Hielo',
      locationEn: 'Byhalia & Mid-South',
      locationEs: 'Byhalia y Mid-South',
      captionEn:
        'Precision bucking and removal of storm-felled timber alongside homes and driveways with prompt site recovery.',
      captionEs:
        'Seccionado y retiro seguro de árboles derribados por tormentas junto a casas y entradas sin daños adicionales.',
    },
  ],
  reviews: [
    {
      id: 'tlm-rev-1',
      author: 'Paul Parsels',
      locationEn: 'North Mississippi',
      locationEs: 'Norte de Mississippi',
      serviceEn: 'Land Clearing & Site Service',
      serviceEs: 'Limpieza y Manejo de Terreno',
      rating: 5,
      dateEn: '',
      dateEs: '',
      textEn:
        "I really cannot say enough good things about the crew at Tucker's Land Management. Prompt replies when I had questions, extremely fair pricing and exceeded expectations on the work we agreed to be done. This kind of customer service and attention to detail doesnt come around very often in todays world. I would highly recommend to anyone to use this company. Thanks again TLM!",
      textEs:
        "No tengo palabras suficientes para destacar al equipo de Tucker's Land Management. Respuestas rápidas ante cada duda, precios sumamente justos y superaron nuestras expectativas en todo lo acordado. Ese nivel de atención y cuidado al detalle no se ve todos los días. ¡Gracias de nuevo, TLM!",
    },
    {
      id: 'tlm-rev-2',
      author: 'Mitchell Pannel',
      locationEn: 'Mid-South',
      locationEs: 'Región Mid-South',
      serviceEn: 'Land Management & Scheduling',
      serviceEs: 'Limpieza y Seguimiento',
      rating: 5,
      dateEn: '',
      dateEs: '',
      textEn:
        'Tucker’s did a great job. The whole process was smooth. They kept me up to date on timing and scheduling throughout. Highly recommend!!!',
      textEs:
        'Tucker’s hizo un trabajo excelente. Todo el proceso fue muy fluido y me mantuvieron informado sobre tiempos y programación en cada paso. ¡Totalmente recomendados!',
    },
    {
      id: 'tlm-rev-3',
      author: 'Anthony Green',
      locationEn: 'North Mississippi',
      locationEs: 'Norte de Mississippi',
      serviceEn: 'Crew Dispatch & Field Work',
      serviceEs: 'Limpieza y Acabado en Campo',
      rating: 5,
      dateEn: '',
      dateEs: '',
      textEn:
        'I highly recommend Tucker’s Land Management. The communication between Dispatch and myself was A1. Bennett and his crews mate are stand up guys who do amazing work. They don’t play around with time. They work until your satisfied.',
      textEs:
        'Recomiendo ampliamente a Tucker’s Land Management. La comunicación fue de primera. Bennett y su equipo son gente honesta y trabajadora que hace una labor increíble y no para hasta dejarte completamente satisfecho.',
    },
    {
      id: 'tlm-rev-4',
      author: 'Michael Estevez',
      locationEn: 'Mississippi',
      locationEs: 'Mississippi',
      serviceEn: 'Ice Storm Clean-Up',
      serviceEs: 'Limpieza Tras Tormenta de Hielo',
      rating: 5,
      dateEn: '',
      dateEs: '',
      textEn:
        'Highly Recommend, my property in Mississippi was damaged badly due to the ice storm. Tuckers came through and cleaned up the mess. They took there time and did the job correctly. They were very efficient and great attention to detail. Appreciate the great service!',
      textEs:
        'Muy recomendados: mi propiedad en Mississippi quedó muy dañada por la tormenta de hielo y Tuckers dejó todo impecable. Se tomaron el tiempo para hacerlo bien desde el inicio, con gran eficiencia y detalle. ¡Agradezco mucho el servicio!',
    },
    {
      id: 'tlm-rev-5',
      author: 'Chad Cregar',
      locationEn: 'Byhalia & Surrounding Area',
      locationEs: 'Byhalia y Alrededores',
      serviceEn: 'Storm Recovery & Yard Clearing',
      serviceEs: 'Recuperación Post-Tormenta',
      rating: 5,
      dateEn: '',
      dateEs: '',
      textEn:
        'Tucker’s Land Management made our yard look even better than it did before the Ice Storm. I would recommend them any day of week for all your land management needs. Bennett and his crew are top notch.',
      textEs:
        'Tucker’s Land Management dejó nuestro terreno incluso mejor que antes de la tormenta de hielo. Los recomendaría cualquier día de la semana para cualquier trabajo de tierras. Bennett y su equipo son de primer nivel.',
    },
    {
      id: 'tlm-rev-6',
      author: 'Susan Lewis',
      locationEn: 'North Mississippi',
      locationEs: 'Norte de Mississippi',
      serviceEn: 'Storm Land Clean-Up',
      serviceEs: 'Limpieza Integral de Propiedad',
      rating: 5,
      dateEn: '',
      dateEs: '',
      textEn:
        'Tucker is a very professional operation. They gave a quote on our land clean up after the ice storm and did what they said they would. We were always updated about the status of the our job, when they would arrive and when they would leave. The result of their work is outstanding!! Great group of people to work with, we highly recommend!!',
      textEs:
        'Una empresa sumamente profesional. Nos dieron presupuesto para limpiar nuestro terreno tras la tormenta de hielo y cumplieron al pie de la letra, avisándonos siempre horarios de llegada, salida y avance. ¡El resultado fue sobresaliente!',
    },
  ],
  faqs: [
    {
      id: 'faq-1',
      questionEn: 'What makes forestry mulching better than bulldozing & burning?',
      questionEs: '¿Por qué elegir desbroce forestal en lugar de quemar maleza?',
      answerEn:
        'Forestry mulching grinds brush, vines, and small trees right into an even layer of nutrient-rich mulch on site. There are no massive brush piles to haul off, no smoke or burn permits required, and the mulch layer protects slopes against erosion immediately.',
      answerEs:
        'El desbroce forestal tritura arbustos y maleza directamente sobre el terreno convirtiéndolos en mantillo orgánico. Evitas montañas de escombro, permisos de quema y proteges el suelo contra la erosión desde el primer día.',
    },
    {
      id: 'faq-2',
      questionEn: 'Can you selectively clear undergrowth while saving healthy hardwood & pine trees?',
      questionEs: '¿Pueden limpiar la maleza baja conservando árboles sanos?',
      answerEn:
        'Yes. With precision skid-steer forestry mulchers and compact track loaders we maneuver cleanly around mature oaks, pines, and landmark shade trees you want to keep—opening sightlines, trails, and lawns underneath.',
      answerEs:
        'Sí. Con trituradoras forestales maniobrables trabajamos con precisión alrededor de robles y pinos sanos que quieras preservar, despejando únicamente el sotobosque cerrado.',
    },
    {
      id: 'faq-3',
      questionEn: 'Do you handle grading, gravel driveways, culverts, and farm ponds?',
      questionEs: '¿Realizan nivelación, caminos de grava, alcantarillas y estanques?',
      answerEn:
        'Yes. Beyond land clearing, we run excavators, dozers, and haul rigs for house/shop pad site prep, dirt work, gravel driveway construction, drainage culvert installs, and custom property ponds.',
      answerEs:
        'Sí. Además de limpieza y desbroce, contamos con excavadoras, bulldozer y equipo de acarreo para preparar plataformas de construcción, instalar alcantarillas pluviales, construir caminos de grava y excavar estanques.',
    },
    {
      id: 'faq-4',
      questionEn: 'Do you offer emergency ice-storm and wind-damage clean-up?',
      questionEs: '¿Atienden emergencias por tormentas de hielo o árboles caídos?',
      answerEn:
        'Yes. Storm clean-up is one of our specialties across Byhalia, North Mississippi, and Memphis. Call (662) 551-6418 directly for priority driveway clearing, fallen timber removal, and complete yard restoration.',
      answerEs:
        'Sí. Atendemos daños por tormentas de hielo y viento en Byhalia, el norte de Mississippi y el área de Memphis. Llama al (662) 551-6418 para despeje prioritario de accesos y árboles caídos.',
    },
    {
      id: 'faq-5',
      questionEn: 'What cities and counties do you serve around Byhalia, MS?',
      questionEs: '¿Qué ciudades y áreas cubren desde Byhalia, MS?',
      answerEn:
        'From Byhalia, MS (38611), we serve Olive Branch, Hernando, Nesbit, Holly Springs, New Albany, Oxford, Sardis, Potts Camp, Ashland, and Walls across DeSoto, Marshall & Tate Counties—plus Piperton, Moscow, and Shelby County / Memphis, TN.',
      answerEs:
        'Desde nuestra base en Byhalia, MS (38611), cubrimos Olive Branch, Hernando, Nesbit, Holly Springs, New Albany, Oxford, Sardis, Potts Camp, Ashland y Walls en North MS, además de Piperton, Moscow y Memphis/Shelby County en West TN.',
    },
    {
      id: 'faq-6',
      questionEn: 'What are your operating hours and how do estimates work?',
      questionEs: '¿Cuál es su horario y cómo funcionan los presupuestos?',
      answerEn:
        'We operate Monday–Friday 7:00 AM – 6:00 PM and Saturday 9:00 AM – 5:00 PM (Closed Sunday). Use our instant estimator above, reserve a weekday walk-through slot online, chat with Keyra, or call Bennett at (662) 551-6418.',
      answerEs:
        'Atendemos de lunes a viernes de 7:00 AM a 6:00 PM y sábados de 9:00 AM a 5:00 PM. Puedes usar nuestro calculador arriba, agendar visita en línea, chatear con Keyra o llamar al (662) 551-6418.',
    },
  ],
};

export function interpolateClearingRangeForAcres(
  pricing: CmsPricingConfig,
  density: CmsDensityOption,
  rawAcres: number
): [number, number] {
  const safeAcres = Math.min(500, Math.max(0.05, Number(rawAcres) || 1));

  const anchors: Array<{ acres: number; range: [number, number] }> = [];
  for (const lot of pricing.lotSizes) {
    if (!lot.isFivePlus && lot.pricingMode === 'fixed' && density.fixedRates[lot.id]) {
      anchors.push({
        acres: lot.acres,
        range: density.fixedRates[lot.id],
      });
    }
  }
  anchors.sort((a, b) => a.acres - b.acres);

  if (anchors.length === 0) {
    const min = Math.max(
      pricing.minimumMobilizationFee,
      Math.round((safeAcres * density.perAcreRange[0]) / 25) * 25
    );
    const max = Math.max(min, Math.round((safeAcres * density.perAcreRange[1]) / 25) * 25);
    return [min, max];
  }

  for (const anchor of anchors) {
    if (Math.abs(safeAcres - anchor.acres) < 0.001) {
      return [anchor.range[0], anchor.range[1]];
    }
  }

  if (safeAcres < anchors[0].acres) {
    const ratio = safeAcres / anchors[0].acres;
    const min = Math.max(
      pricing.minimumMobilizationFee,
      Math.round((anchors[0].range[0] * ratio) / 25) * 25
    );
    const max = Math.max(
      min,
      Math.round((anchors[0].range[1] * ratio) / 25) * 25
    );
    return [min, max];
  }

  const lastAnchor = anchors[anchors.length - 1];
  if (safeAcres <= lastAnchor.acres) {
    for (let i = 0; i < anchors.length - 1; i++) {
      const low = anchors[i];
      const high = anchors[i + 1];
      if (safeAcres >= low.acres && safeAcres <= high.acres) {
        const t = (safeAcres - low.acres) / Math.max(0.001, high.acres - low.acres);
        const min = Math.round((low.range[0] + t * (high.range[0] - low.range[0])) / 25) * 25;
        const max = Math.round((low.range[1] + t * (high.range[1] - low.range[1])) / 25) * 25;
        return [Math.max(pricing.minimumMobilizationFee, min), Math.max(min, max)];
      }
    }
  }

  const extraAcres = safeAcres - lastAnchor.acres;
  const minRaw = lastAnchor.range[0] + extraAcres * density.perAcreRange[0];
  const maxRaw = lastAnchor.range[1] + extraAcres * density.perAcreRange[1];
  const minRounded = Math.max(
    pricing.minimumMobilizationFee,
    Math.round(minRaw / 25) * 25
  );
  const maxRounded = Math.max(minRounded, Math.round(maxRaw / 25) * 25);
  return [minRounded, maxRounded];
}

export function calculateCustomAcreageEstimate(
  pricing: CmsPricingConfig,
  rawAcres: number,
  densityId: string,
  addonIds: string[]
): DynamicLotEstimateResult {
  const safeAcres = Math.min(500, Math.max(0.05, Number(rawAcres) || 1));
  const density =
    pricing.densities.find((d) => d.id === densityId) ?? pricing.densities[0];

  const [baseMin, baseMax] = interpolateClearingRangeForAcres(pricing, density, safeAcres);
  const hasBulkDiscount = safeAcres >= 5 - 0.001;

  const discountMin = hasBulkDiscount ? Math.round(baseMin * pricing.bulkDiscountRate) : 0;
  const discountMax = hasBulkDiscount ? Math.round(baseMax * pricing.bulkDiscountRate) : 0;

  const clearingMin = Math.max(pricing.minimumMobilizationFee, baseMin - discountMin);
  const clearingMax = Math.max(clearingMin, baseMax - discountMax);

  const addonsTotal = addonIds.reduce((sum, id) => {
    const found = pricing.addons.find((item) => item.id === id);
    return sum + (found?.price ?? 0);
  }, 0);

  return {
    baseMin,
    baseMax,
    discountMin,
    discountMax,
    clearingMin,
    clearingMax,
    addonsTotal,
    totalMin: clearingMin + addonsTotal,
    totalMax: clearingMax + addonsTotal,
    hasBulkDiscount,
    isFivePlus: hasBulkDiscount,
    isPerAcreRate: safeAcres >= 5 - 0.001,
    perAcreRange: density.perAcreRange,
  };
}

export function calculateDynamicLotEstimate(
  pricing: CmsPricingConfig,
  lotSizeId: string,
  densityId: string,
  addonIds: string[]
): DynamicLotEstimateResult {
  const matchedLot = pricing.lotSizes.find((l) => l.id === lotSizeId);
  return calculateCustomAcreageEstimate(
    pricing,
    matchedLot?.acres ?? 1,
    densityId,
    addonIds
  );
}

export function createStarterTemplateCms(): SiteCmsData {
  const base = structuredClone(defaultSiteCms);
  base.updatedAt = new Date().toISOString();
  base.business.businessName = 'Your Land Clearing Co.';
  base.business.shortName = 'Your Land Co.';
  base.business.brandMonogram = 'YLC';
  base.business.ownerName = 'Owner Name';
  base.business.assistantName = 'Keyra';
  base.business.cityState = 'Your City, MS';
  base.business.serviceArea = 'Your County & Surrounding Region';
  base.business.serviceCities = ['Your City', 'Nearby Town', 'County Area'];
  base.business.phone = '(555) 000-0000';
  base.business.phoneHref = 'tel:+15550000000';
  base.business.email = '';
  base.business.logoUrl = '';
  base.business.heroImageUrl = '';
  base.business.assistantAvatarUrl = '';
  return base;
}
