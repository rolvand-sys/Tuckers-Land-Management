export type Language = 'en' | 'es';

export interface ScopeChip {
  label: string;
  line: string;
}

export interface StandardTermItem {
  title: string;
  body: string;
}

export interface TranslationSchema {
  nav: {
    estimator: string;
    schedule: string;
    services: string;
    ourWork: string;
    reviews: string;
    faq: string;
    callNow: string;
    openMenu: string;
    closeMenu: string;
  };
  hero: {
    googleReviewsSuffix: string;
    serviceFocusLabel: string;
    nameLabel: string;
    namePlaceholder: string;
    phoneLabel: string;
    phonePlaceholder: string;
    locationLabel: string;
    locationPlaceholder: string;
    acreageLabel: string;
    acreageOptions: string[];
    submitButton: string;
    validationError: string;
    successTitle: string;
    successMessage: string;
    successReset: string;
  };
  estimator: {
    step1Title: string;
    customAcreageLabel: string;
    customAcreagePlaceholder: string;
    customAcreageHint: string;
    quickPresetsLabel: string;
    acresUnitSingular: string;
    acresUnitPlural: string;
    step2Title: string;
    step3Title: string;
    step3Optional: string;
    outputTitle: string;
    baseClearingLabel: string;
    addonsRowLabel: string;
    perAcreSuffix: string;
    estimateNoteTitle: string;
    estimateNoteBody: string;
    estimateNoteAssistantCta: string;
    estimateNoteCalendarCta: string;
    mobileAddonsShort: string;
    mobileJumpToSummary: string;
    nameLabel: string;
    namePlaceholder: string;
    phoneLabel: string;
    phonePlaceholder: string;
    addressLabel: string;
    addressPlaceholder: string;
    timelineLabel: string;
    timelineOptions: string[];
    lockSubmitButton: string;
    validationError: string;
    confirmedTitle: string;
    confirmedSubtitle: string;
    summaryAcreage: string;
    summaryDensity: string;
    summaryAddons: string;
    noAddonsSelected: string;
    summaryEstimate: string;
    summaryContact: string;
    summaryTimeline: string;
    adjustEstimateAction: string;
  };
  gallery: {
    zoomLabel: string;
    fallbackLabel: string;
    closeLightbox: string;
    prevPhoto: string;
    nextPhoto: string;
  };
  reviews: {
    googleBadge: string;
  };
  footer: {
    contactTitle: string;
    hoursTitle: string;
    serviceAreaTitle: string;
    navigationTitle: string;
    ownerAgendaButton: string;
    contractorToolButton: string;
  };
  contractorTool: {
    pinModalTitle: string;
    pinModalSubtitle: string;
    closePinModal: string;
    pinLabel: string;
    pinError: string;
    unlockButton: string;
    generatorTitle: string;
    fieldQuoteLabel: string;
    downloadPdfButton: string;
    lockButton: string;
    closeGenerator: string;
    tabEdit: string;
    tabPreview: string;
    clientNameLabel: string;
    clientNamePlaceholder: string;
    clientNameFallback: string;
    clientContactLabel: string;
    clientContactPlaceholder: string;
    clientContactFallback: string;
    propertyAddressLabel: string;
    propertyAddressPlaceholder: string;
    propertyAddressFallback: string;
    parcelLocationLabel: string;
    acreageLabel: string;
    acreagePlaceholder: string;
    estimatedAreaPrefix: string;
    tbdLabel: string;
    validForLabel: string;
    validForPlaceholder: string;
    validForPrefix: string;
    validPrefix: string;
    scopeLabel: string;
    tapChipsHint: string;
    scopeChips: ScopeChip[];
    scopePlaceholder: string;
    scopeFallback: string;
    detailedScopeHeading: string;
    totalPriceLabel: string;
    depositPercentLabel: string;
    depositDueLabel: string;
    balanceDueLabel: string;
    termsIncludedNote: string;
    serviceAreaPrefix: string;
    proposalHeading: string;
    quoteNumberPrefix: string;
    issuedLabel: string;
    preparedForLabel: string;
    quoteSummaryHeading: string;
    totalQuotedPriceLabel: string;
    depositDuePrefix: string;
    balanceUponCompletionLabel: string;
    standardTermsHeading: string;
    standardTerms: StandardTermItem[];
    clientSignatureLabel: string;
    dateLabel: string;
    preparedByPrefix: string;
    licensedContractorNote: string;
    authorizedContractorLabel: string;
  };
}

export const translations: Record<Language, TranslationSchema> = {
  en: {
    nav: {
      estimator: 'Estimator',
      schedule: 'Site Visit',
      services: 'Services',
      ourWork: 'Our Work',
      reviews: 'Reviews',
      faq: 'FAQ',
      callNow: 'Call',
      openMenu: 'Open navigation menu',
      closeMenu: 'Close navigation menu',
    },
    hero: {
      googleReviewsSuffix: 'Client Reviews',
      serviceFocusLabel: 'Requested Service',
      nameLabel: 'Your Name',
      namePlaceholder: 'e.g. Jordan Miller',
      phoneLabel: 'Phone Number',
      phonePlaceholder: '(662) 555-0199',
      locationLabel: 'Property Address or City',
      locationPlaceholder: 'e.g. Byhalia, Olive Branch, Hernando or Memphis',
      acreageLabel: 'Service / Project Size',
      acreageOptions: [
        'Land Clearing & Underbrush Removal',
        'Forestry Mulching (1–5+ Acres)',
        'Site Preparation & Precision Grading',
        'Excavation, Dirt Work & Gravel Driveways',
        'Ponds, Culverts & Water Control',
        'Storm Clean-Up & Commercial Brush Cutting',
      ],
      submitButton: 'Get Your Free Estimate',
      validationError: 'Please enter your name, a valid phone number, and property location.',
      successTitle: 'Estimate Request Received',
      successMessage:
        "Thank you! Tucker's Land Management will follow up promptly — or call Bennett directly at (662) 551-6418.",
      successReset: 'Submit another project',
    },
    estimator: {
      step1Title: '1. Select Your Property or Acreage',
      customAcreageLabel: 'Lot Size in Acres (decimals supported, e.g. 1.50)',
      customAcreagePlaceholder: 'e.g. 1.50',
      customAcreageHint: 'Enter any size from 0.25 to 100+ acres, or tap a quick preset below.',
      quickPresetsLabel: 'Quick presets',
      acresUnitSingular: 'Acre',
      acresUnitPlural: 'Acres',
      step2Title: '2. Select Vegetation & Timber Density',
      step3Title: '3. Optional Dirt Work, Gravel & Drainage Add-Ons',
      step3Optional: 'Optional',
      outputTitle: 'Estimated Project Investment',
      baseClearingLabel: 'Land Clearing / Mulching',
      addonsRowLabel: 'Selected Add-Ons',
      perAcreSuffix: '/ acre',
      estimateNoteTitle: 'Important Clarifying Note',
      estimateNoteBody:
        'These figures are preliminary estimated prices only. A free on-site walk-through confirms timber density, terrain, access, and dirt work scope. Book directly with Keyra, our virtual assistant, or using the calendar below.',
      estimateNoteAssistantCta: 'Book with Keyra (Virtual Assistant)',
      estimateNoteCalendarCta: 'Go to Booking Calendar',
      mobileAddonsShort: 'add-ons',
      mobileJumpToSummary: 'View Summary',
      nameLabel: 'Full Name',
      namePlaceholder: 'e.g. Jordan Miller',
      phoneLabel: 'Phone Number',
      phonePlaceholder: '(662) 555-0142',
      addressLabel: 'Property Address / City',
      addressPlaceholder: 'Byhalia / Olive Branch / Hernando / Oxford / Memphis',
      timelineLabel: 'Preferred Timeline',
      timelineOptions: [
        'As soon as possible (This week)',
        'Within 2 – 4 weeks',
        'Planning / Future project (1–3 months)',
      ],
      lockSubmitButton: 'Lock In Estimate & Request Site Visit',
      validationError: 'Please enter your name, a valid 7+ digit phone number, and property address.',
      confirmedTitle: 'Estimate Locked & Logged',
      confirmedSubtitle:
        "Tucker's Land Management will review your property specs and reach out promptly to coordinate your free on-site walk-through.",
      summaryAcreage: 'Property Size',
      summaryDensity: 'Density',
      summaryAddons: 'Add-Ons',
      noAddonsSelected: 'None selected',
      summaryEstimate: 'Estimated Range',
      summaryContact: 'Contact Details',
      summaryTimeline: 'Timeline',
      adjustEstimateAction: 'Adjust Estimate Parameters',
    },
    gallery: {
      zoomLabel: 'Enlarge project photo',
      fallbackLabel: "Tucker's Land Management",
      closeLightbox: 'Close photo viewer',
      prevPhoto: 'Previous photo',
      nextPhoto: 'Next photo',
    },
    reviews: {
      googleBadge: 'Verified Client',
    },
    footer: {
      contactTitle: 'Contact & Base',
      hoursTitle: 'Operating Hours',
      serviceAreaTitle: 'Service Area',
      navigationTitle: 'Quick Links',
      ownerAgendaButton: 'Owner Agenda',
      contractorToolButton: 'Field Quote PDF',
    },
    contractorTool: {
      pinModalTitle: 'Contractor Field Quote Access',
      pinModalSubtitle: 'Enter your 4-digit PIN to create or print a client proposal PDF.',
      closePinModal: 'Close PIN dialog',
      pinLabel: 'Contractor PIN',
      pinError: 'Invalid contractor PIN. Please verify and try again.',
      unlockButton: 'Unlock Field Quote Tool',
      generatorTitle: 'Field Quote & Proposal Builder',
      fieldQuoteLabel: 'Field Quote',
      downloadPdfButton: 'Print / Save PDF',
      lockButton: 'Lock Tool',
      closeGenerator: 'Close quote builder',
      tabEdit: 'Edit Details',
      tabPreview: 'Proposal Preview',
      clientNameLabel: 'Client Name',
      clientNamePlaceholder: 'e.g. Jordan Miller',
      clientNameFallback: 'Property Owner',
      clientContactLabel: 'Client Phone / Email',
      clientContactPlaceholder: '(662) 555-0188',
      clientContactFallback: 'Phone / Email on file',
      propertyAddressLabel: 'Property Address / City',
      propertyAddressPlaceholder: 'Byhalia / Olive Branch / Hernando, MS',
      propertyAddressFallback: 'Property location TBD',
      parcelLocationLabel: 'Project Site',
      acreageLabel: 'Lot / Scope Summary',
      acreagePlaceholder: 'e.g. 2 Acres Forestry Mulching + Gravel Driveway',
      estimatedAreaPrefix: 'Project Scope',
      tbdLabel: 'TBD',
      validForLabel: 'Quote Valid For',
      validForPlaceholder: '14 Days',
      validForPrefix: 'Valid for',
      validPrefix: 'Valid',
      scopeLabel: 'Scope of Work',
      tapChipsHint: 'Tap chips to insert',
      scopeChips: [
        {
          label: 'Forestry Mulching',
          line: '• Single-pass forestry mulching grinding thick brush and saplings into clean topsoil mulch without burn piles.',
        },
        {
          label: 'Land Clearing',
          line: '• Full clearing of designated acreage, stump extraction, and clean perimeter shaping.',
        },
        {
          label: 'Grading & House Pad',
          line: '• Site preparation, rough & finish grading, foundation pad compaction, and drainage slope shaping.',
        },
        {
          label: 'Gravel Driveway',
          line: '• Sub-base prep, crushed gravel hauling, spreading, and crowning for durable driveway access.',
        },
        {
          label: 'Ponds & Culverts',
          line: '• Pond excavation with finished banks, drainage ditching, and driveway culvert installation.',
        },
        {
          label: 'Storm Clean-Up',
          line: '• Downed tree cutting, ice/wind debris extraction, and complete property restoration.',
        },
      ],
      scopePlaceholder:
        'Describe land clearing, forestry mulching, grading, dirt work, gravel driveways, ponds, culverts, or storm clean-up...',
      scopeFallback:
        'Land clearing, forestry mulching, and precision earthwork per on-site evaluation.',
      detailedScopeHeading: 'Detailed Scope of Work',
      totalPriceLabel: 'Total Quoted Price ($)',
      depositPercentLabel: 'Deposit (%)',
      depositDueLabel: 'Deposit Due',
      balanceDueLabel: 'Balance Upon Completion',
      termsIncludedNote:
        'Standard North Mississippi & West Tennessee land clearing and earthwork terms included automatically.',
      serviceAreaPrefix: 'Service Area',
      proposalHeading: 'Written Estimate & Proposal',
      quoteNumberPrefix: 'Quote #',
      issuedLabel: 'Issued',
      preparedForLabel: 'Prepared For',
      quoteSummaryHeading: 'Investment Summary',
      totalQuotedPriceLabel: 'Total Quoted Investment',
      depositDuePrefix: 'Deposit Due to Schedule',
      balanceUponCompletionLabel: 'Balance Due Upon Completion',
      standardTermsHeading: 'Standard Land Management Terms',
      standardTerms: [
        {
          title: 'Utilities & Underground Hazards:',
          body: 'Client will mark or disclose private water lines, septic tanks, drainfields, wells, buried wiring, concrete, or culverts prior to mobilization.',
        },
        {
          title: 'Selective Tree Protection & Earthwork:',
          body: 'Designated shade trees marked by client remain protected. Forestry mulching, stump extraction, culvert installs, fill dirt, or rock hauling apply where specified above.',
        },
        {
          title: 'Boundaries & Property Access:',
          body: 'Client confirms property boundary lines, equipment gate clearance, and any county, municipal, or HOA approvals if required.',
        },
        {
          title: 'Weather & Payment Terms:',
          body: 'Scheduling may adjust after heavy rain or wet ground to avoid ruts. Final balance is due upon completion and customer walk-through.',
        },
      ],
      clientSignatureLabel: 'Client Signature',
      dateLabel: 'Date',
      preparedByPrefix: 'Prepared by',
      licensedContractorNote:
        "Tucker's Land Management, LLC · Byhalia, MS 38611 · (662) 551-6418",
      authorizedContractorLabel: 'Authorized Owner / Estimator',
    },
  },
  es: {
    nav: {
      estimator: 'Cotizador',
      schedule: 'Agendar Visita',
      services: 'Servicios',
      ourWork: 'Trabajos',
      reviews: 'Reseñas',
      faq: 'Preguntas',
      callNow: 'Llamar',
      openMenu: 'Abrir menú de navegación',
      closeMenu: 'Cerrar menú de navegación',
    },
    hero: {
      googleReviewsSuffix: 'Reseñas Verificadas',
      serviceFocusLabel: 'Servicio Solicitado',
      nameLabel: 'Tu Nombre',
      namePlaceholder: 'Ej. Alejandro Torres',
      phoneLabel: 'Número de Teléfono',
      phonePlaceholder: '(662) 555-0199',
      locationLabel: 'Dirección o Ciudad de la Propiedad',
      locationPlaceholder: 'Ej. Byhalia, Olive Branch, Hernando o Memphis',
      acreageLabel: 'Servicio / Tamaño del Proyecto',
      acreageOptions: [
        'Limpieza de Terrenos y Sotobosque',
        'Triturado Forestal / Mulching (1–5+ Acres)',
        'Preparación de Sitio y Nivelación',
        'Excavación, Tierra y Caminos de Grava',
        'Estanques, Alcantarillas y Drenaje',
        'Limpieza de Tormentas y Corte Comercial',
      ],
      submitButton: 'Solicitar Cotización Gratis',
      validationError: 'Por favor ingresa tu nombre, un teléfono válido y la ubicación de la propiedad.',
      successTitle: 'Solicitud Recibida',
      successMessage:
        "¡Gracias! Tucker's Land Management se comunicará muy pronto — o llámanos directo al (662) 551-6418.",
      successReset: 'Enviar otro proyecto',
    },
    estimator: {
      step1Title: '1. Selecciona el Tamaño de Tu Terreno',
      customAcreageLabel: 'Tamaño en acres (admite decimales, ej. 1.50)',
      customAcreagePlaceholder: 'Ej. 1.50',
      customAcreageHint: 'Escribe cualquier medida desde 0.25 hasta 100+ acres, o toca un tamaño rápido abajo.',
      quickPresetsLabel: 'Tamaños rápidos',
      acresUnitSingular: 'Acre',
      acresUnitPlural: 'Acres',
      step2Title: '2. Densidad de Vegetación y Madera',
      step3Title: '3. Grava, Estanques y Obras Opcionales',
      step3Optional: 'Opcional',
      outputTitle: 'Inversión Estimada del Proyecto',
      baseClearingLabel: 'Limpieza y Desbroce Forestal',
      addonsRowLabel: 'Adicionales Seleccionados',
      perAcreSuffix: '/ acre',
      estimateNoteTitle: 'Nota Aclaratoria',
      estimateNoteBody:
        'Estos valores son únicamente precios estimados. Confirmamos densidad, topografía, accesos y tierra gratis en sitio. Agenda directo con Keyra, nuestra asistente virtual, o en el calendario abajo.',
      estimateNoteAssistantCta: 'Reservar con Keyra (Asistente Virtual)',
      estimateNoteCalendarCta: 'Ir al Calendario de Reservas',
      mobileAddonsShort: 'extras',
      mobileJumpToSummary: 'Ver Resumen',
      nameLabel: 'Nombre Completo',
      namePlaceholder: 'Ej. Alejandro Torres',
      phoneLabel: 'Número de Teléfono',
      phonePlaceholder: '(662) 555-0142',
      addressLabel: 'Dirección o Ciudad',
      addressPlaceholder: 'Byhalia / Olive Branch / Hernando / Memphis',
      timelineLabel: 'Fecha Deseada',
      timelineOptions: [
        'Lo antes posible (Esta semana)',
        'En 2 – 4 semanas',
        'Planeación / Proyecto futuro (1–3 meses)',
      ],
      lockSubmitButton: 'Fijar Estimado y Solicitar Visita',
      validationError: 'Ingresa tu nombre, teléfono válido de 7+ dígitos y dirección de la propiedad.',
      confirmedTitle: 'Estimado Registrado',
      confirmedSubtitle:
        "Tucker's Land Management revisará los detalles de tu propiedad y te contactará pronto para coordinar tu visita.",
      summaryAcreage: 'Superficie',
      summaryDensity: 'Densidad',
      summaryAddons: 'Adicionales',
      noAddonsSelected: 'Ninguno seleccionado',
      summaryEstimate: 'Rango Estimado',
      summaryContact: 'Datos de Contacto',
      summaryTimeline: 'Plazo',
      adjustEstimateAction: 'Ajustar Parámetros del Estimado',
    },
    gallery: {
      zoomLabel: 'Ampliar foto del proyecto',
      fallbackLabel: "Tucker's Land Management",
      closeLightbox: 'Cerrar visor de fotos',
      prevPhoto: 'Foto anterior',
      nextPhoto: 'Foto siguiente',
    },
    reviews: {
      googleBadge: 'Cliente Verificado',
    },
    footer: {
      contactTitle: 'Contacto y Base',
      hoursTitle: 'Horario de Atención',
      serviceAreaTitle: 'Área de Servicio',
      navigationTitle: 'Navegación',
      ownerAgendaButton: 'Agenda Dueño',
      contractorToolButton: 'PDF Cotización',
    },
    contractorTool: {
      pinModalTitle: 'Acceso para Cotización en Campo',
      pinModalSubtitle: 'Ingresa tu PIN de 4 dígitos para generar e imprimir una propuesta en PDF.',
      closePinModal: 'Cerrar ventana de PIN',
      pinLabel: 'PIN de Contratista',
      pinError: 'PIN incorrecto. Verifica e intenta de nuevo.',
      unlockButton: 'Desbloquear Generador PDF',
      generatorTitle: 'Generador de Propuesta en Campo',
      fieldQuoteLabel: 'Cotización',
      downloadPdfButton: 'Imprimir / Guardar PDF',
      lockButton: 'Bloquear',
      closeGenerator: 'Cerrar generador',
      tabEdit: 'Editar Datos',
      tabPreview: 'Vista Previa PDF',
      clientNameLabel: 'Nombre del Cliente',
      clientNamePlaceholder: 'Ej. Alejandro Torres',
      clientNameFallback: 'Propietario',
      clientContactLabel: 'Teléfono / Correo del Cliente',
      clientContactPlaceholder: '(662) 555-0188',
      clientContactFallback: 'Contacto en archivo',
      propertyAddressLabel: 'Dirección / Ciudad',
      propertyAddressPlaceholder: 'Byhalia / Olive Branch / Hernando, MS',
      propertyAddressFallback: 'Ubicación por confirmar',
      parcelLocationLabel: 'Sitio del Proyecto',
      acreageLabel: 'Área / Alcance',
      acreagePlaceholder: 'Ej. 2 Acres Desbroce Forestal + Camino de Grava',
      estimatedAreaPrefix: 'Alcance del Proyecto',
      tbdLabel: 'Por definir',
      validForLabel: 'Validez de Cotización',
      validForPlaceholder: '14 Días',
      validForPrefix: 'Válida por',
      validPrefix: 'Válida',
      scopeLabel: 'Alcance del Trabajo',
      tapChipsHint: 'Toca para agregar',
      scopeChips: [
        {
          label: 'Desbroce Forestal',
          line: '• Trituración forestal de sotobosque y maleza convirtiéndola en mantillo natural sin quemas.',
        },
        {
          label: 'Limpieza Total',
          line: '• Desmonte completo del área designada, extracción de tocones y perfilado de linderos.',
        },
        {
          label: 'Plataforma y Nivel',
          line: '• Preparación de sitio, nivelación fina, compactación de base para vivienda y drenaje pluvial.',
        },
        {
          label: 'Camino de Grava',
          line: '• Acarreo de grava triturada, tendido, bombeo lateral y compactación para acceso vehicular.',
        },
        {
          label: 'Estanques y Tubos',
          line: '• Excavación de estanque con taludes suaves, cunetas e instalación de alcantarilla.',
        },
        {
          label: 'Limpieza Tormenta',
          line: '• Seccionado y retiro de árboles caídos por tormentas de hielo o viento con restauración.',
        },
      ],
      scopePlaceholder:
        'Describe limpieza de terrenos, desbroce forestal, nivelación, caminos de grava, estanques o tormentas...',
      scopeFallback:
        'Limpieza de terrenos, desbroce forestal y movimiento de tierras según evaluación en sitio.',
      detailedScopeHeading: 'Alcance Detallado del Trabajo',
      totalPriceLabel: 'Precio Total Cotizado ($)',
      depositPercentLabel: 'Anticipo (%)',
      depositDueLabel: 'Anticipo Requerido',
      balanceDueLabel: 'Saldo al Finalizar',
      termsIncludedNote:
        'Incluye términos estándar de limpieza de tierras y excavación en North MS y West TN.',
      serviceAreaPrefix: 'Área de Servicio',
      proposalHeading: 'Estimado y Propuesta Escrita',
      quoteNumberPrefix: 'Cotización #',
      issuedLabel: 'Emitida',
      preparedForLabel: 'Preparado Para',
      quoteSummaryHeading: 'Resumen de Inversión',
      totalQuotedPriceLabel: 'Inversión Total Cotizada',
      depositDuePrefix: 'Anticipo para Agendar',
      balanceUponCompletionLabel: 'Saldo al Completar el Trabajo',
      standardTermsHeading: 'Términos y Condiciones Estándar',
      standardTerms: [
        {
          title: 'Servicios y Obstáculos Subterráneos:',
          body: 'El cliente señalará tuberías de agua, fosas sépticas, pozos, cables enterrados o alcantarillas antes de iniciar maniobras.',
        },
        {
          title: 'Protección de Árboles y Obra:',
          body: 'Los árboles marcados para conservación quedarán protegidos. Desbroce, grava, alcantarillas o relleno aplican según lo cotizado.',
        },
        {
          title: 'Linderos y Acceso:',
          body: 'El cliente confirma límites del predio, acceso para maquinaria pesada y permisos locales cuando apliquen.',
        },
        {
          title: 'Clima y Pago:',
          body: 'La programación puede ajustarse ante lluvia intensa para cuidar el terreno. El saldo vence al concluir y revisar la obra.',
        },
      ],
      clientSignatureLabel: 'Firma del Cliente',
      dateLabel: 'Fecha',
      preparedByPrefix: 'Preparado por',
      licensedContractorNote:
        "Tucker's Land Management, LLC · Byhalia, MS 38611 · (662) 551-6418",
      authorizedContractorLabel: 'Propietario / Estimador Autorizado',
    },
  },
};
