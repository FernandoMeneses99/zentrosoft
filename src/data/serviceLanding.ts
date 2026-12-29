import { SITE_URL } from './site';

export interface ServiceLandingFaq {
  question: string;
  answer: string;
}

export interface ServiceLanding {
  slug: string;
  path: string;
  name: string;
  title: string;
  description: string;
  h1: string;
  h1Accent: string;
  intro: string;
  heroBadge: string;
  keywords: string;
  serviceType: string;
  problems: { title: string; text: string }[];
  includes: string[];
  outcomes: string[];
  faqs: ServiceLandingFaq[];
}

export const serviceLandings: ServiceLanding[] = [
  {
    slug: 'desarrollo-software-a-medida',
    path: '/desarrollo-software-a-medida.html',
    name: 'Desarrollo de software a medida',
    title: 'Desarrollo de Software a Medida en Bogotá | ZentroSoft',
    description:
      'Desarrollamos software a medida para pymes en Bogotá y Colombia. Automatiza procesos, centraliza tu operación y escala con sistemas web hechos para tu negocio.',
    h1: 'Software a medida para',
    h1Accent: 'operar mejor y crecer',
    intro:
      'Diseñamos y desarrollamos sistemas web y plataformas a la medida de tu operación. Desde la idea hasta el lanzamiento, con alcance claro y soporte cercano.',
    heroBadge: 'Software a medida · Bogotá y Colombia',
    keywords:
      'desarrollo de software a medida, empresa de desarrollo de software, software a medida Colombia, desarrollo de sistemas web, automatización de procesos, software empresarial, Bogotá',
    serviceType: 'Desarrollo de Software a Medida',
    problems: [
      {
        title: 'Procesos manuales',
        text: 'Reemplaza hojas de cálculo y tareas repetitivas por flujos automáticos que ahorran tiempo y reducen errores.',
      },
      {
        title: 'Información dispersa',
        text: 'Centraliza ventas, clientes, inventario y reportes en una sola plataforma con datos en tiempo real.',
      },
      {
        title: 'Herramientas que no encajan',
        text: 'Obtén un sistema adaptado a tu negocio, no al revés. Priorizamos lo que realmente necesitas.',
      },
    ],
    includes: [
      'Levantamiento y diagnóstico del proceso',
      'Diseño de la solución y alcance por escrito',
      'Desarrollo web a medida (frontend + backend)',
      'Integraciones con herramientas y APIs',
      'Paneles, reportes y roles de usuario',
      'Pruebas, lanzamiento y capacitación',
      'Soporte y evolución continua',
    ],
    outcomes: [
      'Menos tareas manuales y errores operativos',
      'Visibilidad clara del negocio en tiempo real',
      'Una base tecnológica que escala contigo',
    ],
    faqs: [
      {
        question: '¿Qué es el desarrollo de software a medida?',
        answer:
          'Es la creación de un sistema diseñado específicamente para los procesos de tu empresa. A diferencia de un software genérico, se adapta a tu operación y puede evolucionar con tu negocio.',
      },
      {
        question: '¿Cuánto tarda un proyecto de software a medida?',
        answer:
          'Depende del alcance. Tras un diagnóstico definimos entregables, plazos y precio cerrado por escrito para que tengas claridad antes de iniciar.',
      },
      {
        question: '¿ZentroSoft trabaja con pymes fuera de Bogotá?',
        answer:
          'Sí. Estamos en Bogotá D.C. y acompañamos pymes y emprendedores en toda Colombia de forma remota o presencial.',
      },
    ],
  },
  {
    slug: 'desarrollo-aplicaciones-web',
    path: '/desarrollo-aplicaciones-web.html',
    name: 'Desarrollo de aplicaciones web',
    title: 'Desarrollo de Aplicaciones Web en Colombia | ZentroSoft',
    description:
      'Creamos aplicaciones web escalables y seguras para empresas en Colombia. Plataformas SaaS, sistemas internos y productos digitales listos para crecer.',
    h1: 'Aplicaciones web que',
    h1Accent: 'impulsan tu operación',
    intro:
      'Construimos aplicaciones web rápidas, seguras y escalables: desde sistemas internos hasta plataformas SaaS listas para operar en cualquier dispositivo.',
    heroBadge: 'Aplicaciones web · SaaS · Colombia',
    keywords:
      'desarrollo de aplicaciones web, aplicaciones web Colombia, desarrollo SaaS, plataforma web, empresa de desarrollo web, software empresarial, Bogotá',
    serviceType: 'Desarrollo de Aplicaciones Web',
    problems: [
      {
        title: 'Operación sin sistema',
        text: 'Cuando el negocio crece, WhatsApp y Excel no alcanzan. Una aplicación web centraliza y ordena la operación.',
      },
      {
        title: 'Necesidad de escalar',
        text: 'Creamos plataformas preparadas para más usuarios, más datos y nuevas funcionalidades sin rehacer todo.',
      },
      {
        title: 'Acceso desde cualquier lugar',
        text: 'Tus equipos y clientes acceden desde navegador, con roles y permisos, sin instalaciones complicadas.',
      },
    ],
    includes: [
      'Arquitectura web escalable y segura',
      'Diseño de interfaz enfocado en usabilidad',
      'Desarrollo frontend y backend',
      'Autenticación, roles y permisos',
      'Integraciones con pagos, APIs y servicios',
      'Despliegue en la nube y métricas',
      'Mantenimiento y mejoras evolutivas',
    ],
    outcomes: [
      'Un producto web listo para usar y vender',
      'Procesos digitales accesibles desde cualquier lugar',
      'Tecnología moderna que soporta el crecimiento',
    ],
    faqs: [
      {
        question: '¿Qué tipo de aplicaciones web desarrollan?',
        answer:
          'Desarrollamos plataformas SaaS, sistemas de gestión, portales de clientes, paneles administrativos, aplicaciones internas y productos digitales a medida.',
      },
      {
        question: '¿La aplicación puede crecer con mi negocio?',
        answer:
          'Sí. Diseñamos la arquitectura para escalar en usuarios, módulos e integraciones, evitando rehacer el producto cuando tu operación crece.',
      },
      {
        question: '¿Incluyen soporte después del lanzamiento?',
        answer:
          'Sí. Ofrecemos soporte técnico y mantenimiento para corregir, optimizar y evolucionar la aplicación según tus necesidades.',
      },
    ],
  },
  {
    slug: 'landing-pages-seo',
    path: '/landing-pages-seo.html',
    name: 'Landing pages y SEO',
    title: 'Landing Pages y SEO en Bogotá | ZentroSoft',
    description:
      'Diseñamos landing pages enfocadas en conversión y optimización SEO para pymes en Bogotá y Colombia. Más visibilidad, más contactos, más ventas.',
    h1: 'Landing pages que',
    h1Accent: 'convierten visitas en clientes',
    intro:
      'Creamos páginas de aterrizaje rápidas, claras y optimizadas para SEO. Cada sección está pensada para generar confianza y llevar al visitante a contactarte.',
    heroBadge: 'Landing pages · SEO · Conversión',
    keywords:
      'landing page Colombia, creación de landing pages, diseño de landing page Bogotá, optimización SEO, agencia SEO Colombia, páginas web para pymes',
    serviceType: 'Creación de Landing Pages y Optimización SEO',
    problems: [
      {
        title: 'Visitas que no convierten',
        text: 'Una landing enfocada guía al usuario a una sola acción: cotizar, agendar o escribirte por WhatsApp.',
      },
      {
        title: 'Poca visibilidad en Google',
        text: 'Aplicamos SEO técnico y on-page para que tu negocio aparezca cuando tus clientes buscan lo que ofreces.',
      },
      {
        title: 'Web lenta o desactualizada',
        text: 'Diseñamos páginas rápidas, mobile-first y fáciles de mantener, con métricas para medir resultados.',
      },
    ],
    includes: [
      'Estructura y copy orientado a conversión',
      'Diseño responsive (mobile-first)',
      'SEO on-page: títulos, meta, headings y schema',
      'Optimización de velocidad e imágenes',
      'Integración con WhatsApp y formulario',
      'Google Analytics / Tag Manager con consentimiento',
      'Publicación y soporte post-lanzamiento',
    ],
    outcomes: [
      'Más contactos calificados desde tu web',
      'Mejor posicionamiento para búsquedas locales',
      'Una presencia digital profesional y medible',
    ],
    faqs: [
      {
        question: '¿Qué diferencia una landing page de un sitio web?',
        answer:
          'Una landing page está enfocada en una sola oferta y una sola acción. Es ideal para campañas, servicios o productos donde quieres convertir visitas en contactos.',
      },
      {
        question: '¿Incluye SEO?',
        answer:
          'Sí. Implementamos SEO on-page y técnico: estructura de contenidos, metadatos, rendimiento, datos estructurados e indexación.',
      },
      {
        question: '¿Puedo pedirla aunque no tenga textos o diseño?',
        answer:
          'Sí. Te acompañamos con la estructura, el contenido y el diseño para que la página salga lista para publicar.',
      },
    ],
  },
];

export function getServiceLanding(slug: string): ServiceLanding {
  const page = serviceLandings.find((p) => p.slug === slug);
  if (!page) throw new Error(`Service landing not found: ${slug}`);
  return page;
}

export function serviceLandingJsonLd(page: ServiceLanding) {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        name: page.name,
        serviceType: page.serviceType,
        provider: { '@id': `${SITE_URL}/#organization` },
        areaServed: { '@type': 'Country', name: 'Colombia' },
        url: `${SITE_URL}${page.path}`,
        description: page.description,
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Inicio', item: `${SITE_URL}/` },
          { '@type': 'ListItem', position: 2, name: page.name, item: `${SITE_URL}${page.path}` },
        ],
      },
      {
        '@type': 'FAQPage',
        mainEntity: page.faqs.map((f) => ({
          '@type': 'Question',
          name: f.question,
          acceptedAnswer: { '@type': 'Answer', text: f.answer },
        })),
      },
    ],
  };
}
