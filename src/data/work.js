const play = (name, id, region = 'MX') => ({
  name, store: 'Google Play', url: 'https://play.google.com/store/apps/details?id=' + id + (region ? '&gl=' + region : ''),
})

export const jobs = [
  {
    name: 'Solvedex',
    period: { es: 'Mar 2026 – Actualidad', en: 'Mar 2026 – Present', de: 'März 2026 – heute' },
    role: 'Software Engineer',
    description: {
      es: 'Desarrollo ReadyPoint, el punto de venta Android de Talus. Trabajo en el catálogo, el carrito y los pagos con efectivo, cheque, tarjeta y Tap to Pay, además del historial de transacciones, los recibos y los reembolsos.',
      en: 'I build ReadyPoint, the Android point of sale for Talus. I work on the catalog, cart, cash, check and card payments, Tap to Pay, transaction history, receipts and refunds.',
      de: 'Ich entwickle ReadyPoint, das Android-Kassensystem von Talus. Ich arbeite an Katalog, Warenkorb, Bar-, Scheck- und Kartenzahlungen, Tap to Pay, Transaktionsverlauf, Belegen und Rückerstattungen.',
    },
    tech: ['Kotlin', 'Jetpack Compose', 'Hilt', 'Retrofit', 'JUnit'],
    links: [{ name: 'Talus ReadyPoint', url: 'https://taluspay.com/news/talus-launches-readypoint-all-in-one-smart-mpos-solution' }],
  },
  {
    name: 'Bambú Tech Services',
    period: { es: 'Oct 2024 – Mar 2026', en: 'Oct 2024 – Mar 2026', de: 'Okt. 2024 – März 2026' },
    role: 'Android Developer',
    description: {
      es: 'Lideré el desarrollo Android de Farmacias San Pablo y RadioShack México, y la parte técnica de Circle K Business. Desarrollé la venta e impresión de boletos del Tren Interoceánico en terminales Verifone X990. También participé en el desarrollo Android de Office Depot México y trabajé en los dos portales de Essad Signguard Pro y el mantenimiento de Alsuper y Woolworth.',
      en: 'I led Android development for Farmacias San Pablo and RadioShack México and served as tech lead for Circle K Business. I built ticket sales and printing on Verifone X990 terminals for Tren Interoceánico. I also contributed to the Office Depot México Android app and worked on both Essad Signguard Pro portals and maintenance for Alsuper and Woolworth.',
      de: 'Ich leitete die Android-Entwicklung für Farmacias San Pablo und RadioShack México sowie die technische Umsetzung von Circle K Business. Für den Tren Interoceánico entwickelte ich den Fahrkartenverkauf und -druck auf Verifone-X990-Terminals. Außerdem arbeitete ich an der Android-App von Office Depot México, an beiden Portalen von Essad Signguard Pro sowie der Wartung von Alsuper und Woolworth.',
    },
    privateProjects: {
      es: 'SIDI para la Fiscalía de Baja California y el sistema web de gestión de abogados.',
      en: 'SIDI for the Baja California Prosecutor’s Office and a web application for lawyer management.',
      de: 'SIDI für die Staatsanwaltschaft von Baja California und eine Webanwendung zur Anwaltsverwaltung.',
    },
    tech: ['Kotlin', 'MVVM', 'Firebase', 'Angular 21', 'AWS'],
    links: [
      play('San Pablo Farmacia', 'mx.com.farmaciasanpablo'),
      play('RadioShack México', 'com.officedepot.radioshack'),
      play('Office Depot México', 'com.grupogigante.officedepot'),
      play('Alsuper', 'com.exosfera.alsuper'),
      play('Del Sol / Woolworth', 'gcc.com.delsolandroid'),
    ],
  },
  {
    name: 'Comisión Municipal de Seguridad Ciudadana',
    role: 'Software Engineer',
    period: { es: 'Oct 2022 – Oct 2024', en: 'Oct 2022 – Oct 2024', de: 'Okt. 2022 – Okt. 2024' },
    description: {
      es: 'Lideré el desarrollo del backend para la Policía de Morelia. Construí APIs e interfaces para gestionar infracciones, asistencia y asignación de equipo, y trabajé en sistemas de biometría, análisis delictivo y monitoreo de drones.',
      en: 'I led backend development for the Morelia Police Department. I built APIs and interfaces for traffic violations, attendance and equipment allocation, and worked on biometrics, crime analysis and drone monitoring.',
      de: 'Ich leitete die Backend-Entwicklung für die Polizei von Morelia. Ich erstellte APIs und Oberflächen für Verkehrsverstöße, Anwesenheit und Geräteverwaltung und arbeitete an Biometrie, Kriminalitätsanalyse und Drohnenüberwachung.',
    },
    tech: ['Node.js', 'React', 'JavaScript', 'PostgreSQL'],
    private: true,
  },
]

export const projects = [
  {
    name: 'Good Habits', period: '03/2025 – 09/2026', icon: 'check-double',
    description: {
      es: 'Diseñé y publiqué en Google Play una app de hábitos que funciona sin conexión, con recordatorios y una versión para Wear OS. Desarrollé la API de sincronización y lideré la adaptación nativa a iOS.',
      en: 'I designed and released an offline-first habit tracker on Google Play with reminders and a Wear OS companion. I built the sync API and led the native iOS port.',
      de: 'Ich entwickelte und veröffentlichte eine offline nutzbare App für Gewohnheiten mit Erinnerungen und Wear-OS-Anbindung. Ich erstellte die Synchronisierungs-API und leitete die native iOS-Portierung.',
    },
    tech: ['Kotlin', 'SwiftUI', 'Spring Boot', 'Cloud Run'],
    links: [
      { name: 'getgoodhabits.app', url: 'https://getgoodhabits.app/' },
      play('Google Play', 'com.dancymule.goodhabits'),
      { name: 'App Store', store: 'App Store', url: 'https://apps.apple.com/mx/app/good-habits-recordatorios/id6822897834' },
    ],
  },
  {
    name: 'Taluspay (Jobox)', icon: 'store',
    description: {
      es: 'Participé en el desarrollo de la aplicación Android de Taluspay, antes conocida como Jobox.',
      en: 'I contributed to the Taluspay Android app, formerly Jobox.',
      de: 'Ich arbeitete an der Android-App von Taluspay, ehemals Jobox.',
    },
    tech: ['Android'],
    links: [play('Google Play', 'us.jobox.app', null)],
  },
  {
    name: 'TecNM Posgrados', period: '12/2025 – 04/2026', icon: 'graduation-cap',
    description: {
      es: 'Desarrollé el sistema de registro de posgrados para los planteles del TecNM, con permisos por rol y un proceso de aprobación entre la subdirección académica y la DEPI.',
      en: 'I built a graduate program registry for TecNM campuses with role-based permissions and an approval workflow between academic management and DEPI.',
      de: 'Ich entwickelte ein Register für weiterführende Studiengänge der TecNM-Standorte mit rollenbasierten Rechten und einem Freigabeprozess zwischen akademischer Leitung und DEPI.',
    },
    tech: ['Java 17', 'Spring Boot', 'React', 'Supabase'],
    private: true,
    links: [{ name: 'DPII · TecNM', url: 'https://www.dpii-metricas-tecnm.mx/' }],
  },
  {
    name: 'Unlimited Circuits', period: '2024', icon: 'microchip',
    description: {
      es: 'Lideré el desarrollo de la tienda Android 100% Calvillense y del sitio de Unlimited Circuits. También desarrollé la app TestiCOOLS para Android.',
      en: 'I led development of the 100% Calvillense Android store and the Unlimited Circuits website. I also developed the TestiCOOLS Android app.',
      de: 'Ich leitete die Entwicklung der Android-Shop-App 100% Calvillense und der Website von Unlimited Circuits. Außerdem entwickelte ich die Android-App TestiCOOLS.',
    },
    tech: ['Compose', 'Firebase', 'Laravel', 'React'],
    links: [{ name: 'Unlimited Circuits', url: 'https://www.unlimitedcircuits.com/' },
      play('100% Calvillense', 'com.unlimitedcircuits.calvillense'), play('TestiCOOLS', 'com.testicools')],
  },
  {
    name: 'Setenal', period: '2023', icon: 'truck',
    description: {
      es: 'Construí un módulo que recopila datos de rendimiento y ubicación de camiones Daimler, Volvo y Mack y los transmite por Bluetooth.',
      en: 'I built a module that collects performance and location data from Daimler, Volvo and Mack trucks and transmits it over Bluetooth.',
      de: 'Ich baute ein Modul, das Leistungs- und Standortdaten von Daimler-, Volvo- und Mack-Lkw erfasst und über Bluetooth überträgt.',
    },
    tech: ['Arduino', 'Bluetooth'],
  },
  {
    name: 'Filament Go', period: '2023', icon: 'cubes',
    description: {
      es: 'Lideré el desarrollo de una tienda de impresión 3D que permite visualizar modelos, cotizar según el material, pagar y seguir los pedidos.',
      en: 'I led development of a 3D printing store with model previews, material-based quotes, online payments and order tracking.',
      de: 'Ich leitete die Entwicklung eines 3D-Druck-Shops mit Modellvorschau, materialabhängiger Preisberechnung, Zahlung und Auftragsverfolgung.',
    },
    tech: ['Laravel', '3D'],
  },
  {
    name: 'FAS · Tecnológico de Morelia', period: '2021 – 2023', icon: 'hand-holding-medical',
    description: {
      es: 'Lideré Bixer y Rehabilitek para apoyar la fisioterapia con sensores y realidad aumentada. Desarrollé el portal de derechos de la niñez con el DIF y el sistema interno de FAS.',
      en: 'I led Bixer and Rehabilitek, using sensors and augmented reality in physiotherapy. I built a children’s rights website with DIF and the internal FAS management system.',
      de: 'Ich leitete Bixer und Rehabilitek für Physiotherapie mit Sensoren und erweiterter Realität. Ich erstellte mit dem DIF eine Website für Kinderrechte sowie die interne FAS-Verwaltung.',
    },
    tech: ['Unity', 'C#', 'C++', 'React', 'Django'],
  },
  {
    name: 'CCENT', period: '2021', icon: 'bolt',
    description: {
      es: 'Desarrollé el sitio del Centro de Capacitación en Electrónica Nikola Tesla para consultar precios de componentes y solicitar información.',
      en: 'I built the website for the Nikola Tesla electronics training center to handle inquiries and display component prices.',
      de: 'Ich entwickelte die Website des Elektronik-Schulungszentrums Nikola Tesla für Anfragen und die Anzeige von Bauteilpreisen.',
    },
    tech: ['PHP'],
  },
]
