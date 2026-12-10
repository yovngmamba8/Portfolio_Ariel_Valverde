export const translations = {
  es: {
    nav: {
      home: 'Inicio',
      stack: 'Stack',
      projects: 'Proyectos',
      about: 'Sobre Mí',
      certificates: 'Certificados',
      contact: 'Contáctame'
    },
    hero: {
      badge: 'Disponible · Full Stack · QA · Cloud',
      greeting: 'Hola, soy Ariel Valverde',
      titleLine1: 'Ingeniero en Informática',
      titleAccent: 'Full Stack, QA & Cloud',
      description: 'Diseño y construyo aplicaciones web modernas con foco en arquitectura escalable,',
      descriptionEnd: 'aseguramiento de calidad automatizado (QA) y despliegues en la nube. Combinando código limpio, rendimiento y visión de producto.',
      downloadCV: 'Descargar CV',
      viewProjects: 'Ver Proyectos'
    },
    stack: {
      eyebrow: '// stack técnico',
      title: 'Especialización por Pilares',
      fullstack: {
        eyebrow: '01 // FULL STACK',
        title: 'Desarrollo Web & APIs'
      },
      qa: {
        eyebrow: '02 // QA & TESTING',
        title: 'Calidad & Automatización'
      },
      cloud: {
        eyebrow: '03 // CLOUD & INFRA',
        title: 'Despliegue & Redes'
      }
    },
    projects: {
      eyebrow: '// portafolio seleccionado',
      title: 'Proyectos Destacados',
      redcuidar: {
        title: 'RedCuidar — Plataforma de Apoyo Clínico',
        description: 'Plataforma integral de apoyo clínico y humano para cuidadores en casa en Chile, basada en guías oficiales (MINSAL, SENAMA y Ley 21.375). Incluye diagnóstico interactivo con hoja de ruta personalizada, monitor de síntomas ESAS-r con alertas y reporte médico, guía clínica, videoteca, bitácoras PDF, evaluación con constancia descargable, agenda en tiempo real, asistente clínico, autochequeo de desgaste y accesibilidad A+ / alto contraste.',
        linkGithub: 'Ver código en GitHub',
        linkLive: 'Ver Web'
      },
      senatext: {
        title: 'SeñaText — Traductor LSCh a Texto',
        description: 'Plataforma web de accesibilidad digital para traducir Lengua de Señas Chilena (LSCh) a texto en mesones de CESFAM. Arquitectura de 3 capas con Edge Computing (MediaPipe JS + WebRTC), backend IA en FastAPI, Supabase (PostgreSQL + JWT/RBAC), Docker y pruebas automatizadas con Selenium. Rol: Scrum Master, Full Stack & QA.',
        linkGithub: 'Ver código en GitHub',
        linkDemo: 'Ver video demo',
        linkLive: 'Ver Web'
      },
      autoparts: {
        title: 'AutoParts - E-commerce',
        description: 'Plataforma e-commerce de repuestos automotrices en Django con catálogo filtrable, carrito, autenticación, integración de pagos con Mercado Pago y panel administrativo.',
        linkGallery: 'Ver galería y detalles'
      },
      qaAutoparts: {
        title: 'QA AutoParts - Plan de Pruebas',
        description: 'Plan de pruebas integral para la plataforma AutoParts, incluyendo pruebas funcionales, de rendimiento y seguridad.',
        link: 'Ver Documentación'
      },
      finance: {
        title: 'Finanzas Personales - PWA (Demo)',
        description: 'App de control financiero personal actualmente en fase de demo (no es la versión final). Incluye autenticación, dashboard con resumen mensual, gestión de transacciones y sistema de categorías en formato PWA instalable en iOS/Android.',
        linkGithub: 'Ver código en GitHub',
        linkLive: 'Ver Demo'
      },
      encintadosGabriela: {
        title: 'Encintados Gabriela Studio',
        description: 'Plataforma web de catálogo y cotización para estudio de regalos y recuerdos personalizados hechos a mano. Incluye catálogo interactivo, detalles de productos y cotizador directo a WhatsApp.',
        linkGithub: 'Ver código en GitHub',
        linkLive: 'Ver Web'
      }
    },
    senatextPage: {
      back: 'Volver a Proyectos',
      title: 'SeñaText — Traductor de Lengua de Señas Chilena (LSCh) a Texto',
      lead: 'Prototipo web de accesibilidad digital desarrollado como Proyecto APT de Ingeniería en Informática (Duoc UC) para reducir la barrera comunicacional de personas sordas en mesones de atención primaria de salud (CESFAM). Mi rol abarcó Scrum Master, Desarrollo Full Stack y Aseguramiento de Calidad (QA).',
      videoEyebrow: '// demostración funcional',
      videoTitle: 'Funcionamiento en Vivo de SeñaText',
      videoHint: 'Vista Paciente ↔ Vista Funcionario',
      archEyebrow: '// arquitectura de 3 capas',
      archTitle: 'Cómo Funciona por Debajo',
      a1: {
        eyebrow: '01 // EDGE COMPUTING & PRIVACIDAD',
        title: 'Captura Local con MediaPipe JS',
        desc: 'Frontend en React + Vite con vistas separadas para paciente, funcionario y administrador. Extrae coordenadas espaciales 3D (landmarks) localmente vía WebRTC y MediaPipe, protegiendo la privacidad sin enviar video crudo por la red.'
      },
      a2: {
        eyebrow: '02 // INFERENCIA IA & BACKEND',
        title: 'API FastAPI + Deep Learning',
        desc: 'Backend en Python y FastAPI que recibe las coordenadas JSON, ejecuta la inferencia sobre el modelo LSTM / 1D-CNN entrenado en LSCh y aplica un umbral de confianza (Confidence Threshold) antes de mostrar el texto reconocido.'
      },
      a3: {
        eyebrow: '03 // CLOUD, SCRUM & QA',
        title: 'Supabase, Docker y Pruebas Selenium',
        desc: 'Autenticación institucional con Supabase (PostgreSQL + JWT/RBAC), despliegue contenerizado con Docker y liderazgo como Scrum Master, Full Stack y QA con pruebas automatizadas y de rendimiento en Selenium.'
      }
    },
    autopartsPage: {
      back: 'Volver a Proyectos',
      title: 'AutoParts — Plataforma E-commerce de Repuestos Automotrices',
      lead: 'Aplicación web full stack desarrollada en Django para la comercialización de repuestos y accesorios automotrices. El sistema cubre el ciclo completo de compra online: exploración de catálogo con filtros, control dinámico de stock por SKU, carrito persistente, autenticación de clientes, pago real mediante la API de Mercado Pago y panel administrativo para la gestión de inventario y pedidos.',
      archEyebrow: '// arquitectura & alcance',
      archTitle: 'Módulos Principales del Sistema',
      h1: {
        eyebrow: '01 // CATÁLOGO & STOCK',
        title: 'Búsqueda y Control en Tiempo Real',
        desc: 'Catálogo organizado por categorías automotrices (frenos, suspensión, electricidad, accesorios) con buscador instantáneo, código SKU, marca y descuento automático de inventario al comprar.'
      },
      h2: {
        eyebrow: '02 // PAGOS REALES',
        title: 'Integración con Mercado Pago',
        desc: 'Checkout conectado a la API de Mercado Pago con generación de preferencia de pago, redirección segura, validación de pago acreditado y comprobante de compra.'
      },
      h3: {
        eyebrow: '03 // ARQUITECTURA & QA',
        title: 'Backend Django + Pruebas Automatizadas',
        desc: 'Autenticación de usuarios, roles diferenciados (cliente / administrador), panel de gestión CRUD y respaldo mediante un plan de pruebas automatizadas con Selenium y Pytest.'
      }
    },
    autopartsGallery: {
      eyebrow: '// galería · e-commerce',
      title: 'AutoParts — Recorrido Visual',
      subtitle: 'Capturas del flujo completo del e-commerce en Django: desde el catálogo y detalle de repuestos hasta el pago acreditado con Mercado Pago.',
      slides: {
        s1: {
          title: 'Portada & Navegación',
          caption: 'Página principal con banner promocional, categorías de repuestos y sesión de usuario.'
        },
        s2: {
          title: 'Catálogo & Buscador',
          caption: 'Búsqueda en tiempo real por nombre o categoría y acceso rápido para agregar al carrito.'
        },
        s3: {
          title: 'Detalle de Producto',
          caption: 'Ficha técnica con código, marca, control de stock en vivo y selector de cantidad.'
        },
        s4: {
          title: 'Autenticación de Usuarios',
          caption: 'Flujo de inicio de sesión y registro de cuentas para clientes de la tienda.'
        },
        s5: {
          title: 'Resumen & Checkout',
          caption: 'Resumen de compra con totales e integración directa con la pasarela Mercado Pago.'
        },
        s6: {
          title: 'Confirmación de Pago',
          caption: 'Flujo completo de pago acreditado y comprobante validado mediante Mercado Pago.'
        }
      }
    },
    about: {
      eyebrow: '// perfil & trayectoria',
      title: 'Sobre Mí & Trayectoria',
      card1: {
        label: 'Formación',
        value: 'Ing. en Informática'
      },
      card2: {
        label: 'Enfoque',
        value: 'Full Stack · QA · Cloud'
      },
      card3: {
        label: 'Base Técnica',
        value: 'Telecom & Redes'
      },
      p1: 'Ingeniero en Informática del Instituto Profesional',
      p1End: ', con una visión integral del desarrollo: creo firmemente que el buen código no solo debe ser funcional, sino también seguro, escalable y capaz de generar un impacto real en los usuarios.',
      p2Start: 'Mi perfil técnico se enfoca fuertemente en la ',
      p2Highlight: 'calidad de software y el Desarrollo Web',
      p2End: ', a su vez cuento con competencias en el área de Redes, debido a mi formación base como Técnico en Telecomunicaciones. Disfruto el reto de resolver problemas complejos, ya sea generando ideas para la creación de proyectos o ayudando a clientes a aumentar sus ventas a través de soluciones digitales.',
      p3Start: 'Más allá de la terminal, mantengo la constancia, disciplina y trabajo en equipo que he forjado en el ',
      p3Highlight: 'Basquetbol',
      p3End: '. Busco siempre superarme y aportar valor en cada etapa del ciclo de vida de un proyecto.',
      p4Start: 'No me conformo con solo escribir líneas de código; busco entender el producto en su totalidad, desde la visión del usuario hasta la visión de negocio, para asegurar que la solución tecnológica final sea tan robusta por detrás como intuitiva por delante.'
    },
    experience: {
      workTitle: '// experiencia profesional',
      work1: {
        title: 'Práctica Profesional: Workforce Operations | Nebulan',
        date: 'Actualidad',
        description: 'Administración y soporte en el ecosistema Microsoft 365 y Microsoft Entra ID: gestión y optimización de licencias, usuarios, grupos, permisos, Teams, SharePoint y OneDrive. Activación y seguimiento de MFA, auditoría de cuentas inactivas e invitadas, revisión de dominios y DNS, migraciones de equipos mediante Quest, gestión de casos con Microsoft/proveedores y documentación técnica.'
      },
      work2: {
        title: 'Práctica Laboral: Técnico en Telecomunicaciones | Tecnologías KOZ',
        date: 'Sept 2023 - Oct 2023',
        description: 'Análisis y diseño de soluciones tecnológicas. Elaboración de documentación técnica detallada para la resolución de proyectos, aplicando bases sólidas de infraestructura.'
      },
      educationTitle: '// formación académica',
      edu1: {
        title: 'Ingeniería en Informática | Duoc UC',
        date: '2023 - 2026 · Titulado',
        description: 'Diseño, desarrollo y despliegue de soluciones informáticas para la resolución de problemas complejos. Especialización enfocada en el desarrollo Full Stack, calidad de software (QA), Cloud y seguridad de redes, aplicando estándares de la industria en equipos multidisciplinarios.'
      },
      edu2: {
        title: 'Técnico en Telecomunicaciones | Liceo Politécnico Andes (Duoc UC)',
        date: '2019 - 2022',
        description: 'Formación base en programación, programación web, hardware, conectividad de redes y sistemas operativos.'
      }
    },
    footer: {
      echo: 'echo "Built with Astro & Tailwind"',
      copyright: 'Ariel Valverde. Todos los derechos reservados.'
    },
    certificates: {
      eyebrow: '// certificaciones & cursos',
      title: 'Certificados',
      verified: 'Certificado Oficial',
      item1: {
        tag: 'IA Generativa',
        date: 'Dic 2026 · 36 hrs',
        title: 'Usando la IA Generativa',
        issuer: 'Instituto Profesional Duoc UC',
        description: 'Certificación oficial de 36 horas acreditada por la Vicerrectoría Académica de Duoc UC, enfocada en el uso práctico y estratégico de herramientas de Inteligencia Artificial Generativa aplicadas a productividad y desarrollo.'
      },
      item2: {
        tag: 'Ciberseguridad',
        date: 'Oct 2022',
        title: 'Cybersecurity Essentials',
        issuer: 'Cisco Networking Academy',
        description: 'Fundamentos de ciberseguridad, protección de redes, confidencialidad, integridad y disponibilidad de sistemas, mitigación de amenazas y buenas prácticas de defensa en infraestructura tecnológica.'
      },
      item3: {
        tag: 'Ciberseguridad',
        date: 'Dic 2026',
        title: 'Introducción a Ciberseguridad',
        issuer: 'Cisco Networking Academy',
        description: 'Certificación oficial sobre amenazas cibernéticas, protección de datos y privacidad en línea, vulnerabilidades comunes y defensa de organizaciones en entornos digitales modernos.'
      }
    }
  },
  en: {
    nav: {
      home: 'Home',
      stack: 'Stack',
      projects: 'Projects',
      about: 'About Me',
      certificates: 'Certificates',
      contact: 'Contact Me'
    },
    hero: {
      badge: 'Available · Full Stack · QA · Cloud',
      greeting: "Hi, I'm Ariel Valverde",
      titleLine1: 'Computer Engineer',
      titleAccent: 'Full Stack, QA & Cloud',
      description: 'I design and build modern web applications focused on scalable architecture,',
      descriptionEnd: 'automated quality assurance (QA), and cloud deployments. Combining clean code, performance, and product vision.',
      downloadCV: 'Download CV',
      viewProjects: 'View Projects'
    },
    stack: {
      eyebrow: '// tech stack',
      title: 'Core Pillars',
      fullstack: {
        eyebrow: '01 // FULL STACK',
        title: 'Web Development & APIs'
      },
      qa: {
        eyebrow: '02 // QA & TESTING',
        title: 'Quality & Automation'
      },
      cloud: {
        eyebrow: '03 // CLOUD & INFRA',
        title: 'Deployment & Networking'
      }
    },
    projects: {
      eyebrow: '// selected portfolio',
      title: 'Featured Projects',
      redcuidar: {
        title: 'RedCuidar — Home Care Clinical Platform',
        description: 'Comprehensive clinical and human-centered platform supporting family caregivers in Chile, built on official guidelines (MINSAL, SENAMA, and Law 21.375). Features an interactive diagnostic with personalized roadmap, ESAS-r symptom monitor with alerts and medical reports, clinical guides, video library, PDF logs, downloadable certificate assessment, real-time scheduling, clinical assistant, caregiver burnout check, and A+ / high-contrast accessibility.',
        linkGithub: 'View code on GitHub',
        linkLive: 'View Website'
      },
      senatext: {
        title: 'SeñaText — Chilean Sign Language to Text',
        description: 'Digital accessibility web platform translating Chilean Sign Language (LSCh) into real-time text for primary healthcare centers (CESFAM). 3-tier architecture with Edge Computing (MediaPipe JS + WebRTC), FastAPI AI backend, Supabase (PostgreSQL + JWT/RBAC), Docker, and Selenium automated testing. Role: Scrum Master, Full Stack & QA.',
        linkGithub: 'View code on GitHub',
        linkDemo: 'Watch video demo',
        linkLive: 'View Website'
      },
      autoparts: {
        title: 'AutoParts - E-commerce',
        description: 'Django automotive spare parts e-commerce platform with filterable catalog, cart, authentication, Mercado Pago checkout integration, and admin panel.',
        linkGallery: 'View gallery & details'
      },
      qaAutoparts: {
        title: 'QA AutoParts - Test Plan',
        description: 'Comprehensive test plan for the AutoParts platform, including functional, performance, and security testing.',
        link: 'View Documentation'
      },
      finance: {
        title: 'Personal Finance - PWA (Demo)',
        description: 'Personal financial management app currently in demo phase (not the final version). Features authentication, monthly summary dashboard, transaction management, and category system as an installable PWA for iOS/Android.',
        linkGithub: 'View code on GitHub',
        linkLive: 'View Demo'
      },
      encintadosGabriela: {
        title: 'Encintados Gabriela Studio',
        description: 'Showcase and quote requesting web platform for a handmade personalized gifts studio. Features interactive catalog, product details, and direct WhatsApp quote calculator.',
        linkGithub: 'View code on GitHub',
        linkLive: 'View Website'
      }
    },
    senatextPage: {
      back: 'Back to Projects',
      title: 'SeñaText — Chilean Sign Language (LSCh) to Text Translator',
      lead: 'Digital accessibility web prototype built as a Computer Engineering Capstone Project (Duoc UC) to reduce communication barriers for deaf patients at primary healthcare reception desks (CESFAM). My role covered Scrum Master, Full Stack Development, and Quality Assurance (QA).',
      videoEyebrow: '// functional demo',
      videoTitle: 'SeñaText Live Walkthrough',
      videoHint: 'Patient View ↔ Staff View',
      archEyebrow: '// 3-tier architecture',
      archTitle: 'Under the Hood',
      a1: {
        eyebrow: '01 // EDGE COMPUTING & PRIVACY',
        title: 'Local Capture with MediaPipe JS',
        desc: 'React + Vite frontend with dedicated patient, staff, and admin views. Extracts 3D spatial landmarks locally via WebRTC and MediaPipe, preserving patient privacy without streaming raw video over the network.'
      },
      a2: {
        eyebrow: '02 // AI INFERENCE & BACKEND',
        title: 'FastAPI + Deep Learning',
        desc: 'Python and FastAPI backend receiving landmark JSON coordinates, running inference on an LSTM / 1D-CNN model trained on LSCh signs, and applying a Confidence Threshold before displaying recognized words.'
      },
      a3: {
        eyebrow: '03 // CLOUD, SCRUM & QA',
        title: 'Supabase, Docker & Selenium QA',
        desc: 'Institutional authentication with Supabase (PostgreSQL + JWT/RBAC), Dockerized deployment, and leadership as Scrum Master, Full Stack developer, and QA engineer with Selenium automated and performance tests.'
      }
    },
    autopartsPage: {
      back: 'Back to Projects',
      title: 'AutoParts — Automotive Spare Parts E-commerce Platform',
      lead: 'Full-stack Django web application built for selling automotive spare parts and accessories. The platform covers the complete online shopping flow: filterable product catalog, dynamic SKU stock control, persistent shopping cart, customer authentication, real payment integration via Mercado Pago API, and an admin panel for inventory and order management.',
      archEyebrow: '// architecture & scope',
      archTitle: 'Core System Modules',
      h1: {
        eyebrow: '01 // CATALOG & STOCK',
        title: 'Real-Time Search & Inventory',
        desc: 'Catalog organized by automotive categories (brakes, suspension, electrical, accessories) with instant search, SKU codes, brand details, and automatic inventory deduction on purchase.'
      },
      h2: {
        eyebrow: '02 // REAL PAYMENTS',
        title: 'Mercado Pago Integration',
        desc: 'Checkout connected to the Mercado Pago API with payment preference generation, secure redirect flow, approved payment verification, and receipt confirmation.'
      },
      h3: {
        eyebrow: '03 // ARCHITECTURE & QA',
        title: 'Django Backend + Automated QA',
        desc: 'User authentication, customer/admin roles, CRUD management dashboard, and end-to-end quality coverage backed by Selenium and Pytest automated test suites.'
      }
    },
    autopartsGallery: {
      eyebrow: '// gallery · e-commerce',
      title: 'AutoParts — Visual Walkthrough',
      subtitle: 'Screenshots of the complete Django e-commerce flow: from product catalog and detail views to verified Mercado Pago checkout.',
      slides: {
        s1: {
          title: 'Homepage & Navigation',
          caption: 'Main storefront featuring promotional hero banner, spare part categories, and user session.'
        },
        s2: {
          title: 'Catalog & Search',
          caption: 'Real-time search by product name or category with quick add-to-cart actions.'
        },
        s3: {
          title: 'Product Detail',
          caption: 'Technical sheet with SKU, brand, live stock availability, and quantity selector.'
        },
        s4: {
          title: 'User Authentication',
          caption: 'Login and customer account registration flow for storefront shoppers.'
        },
        s5: {
          title: 'Cart Summary & Checkout',
          caption: 'Order summary with totals and direct Mercado Pago payment gateway integration.'
        },
        s6: {
          title: 'Payment Confirmation',
          caption: 'End-to-end approved payment flow and receipt validated via Mercado Pago.'
        }
      }
    },
    about: {
      eyebrow: '// profile & career',
      title: 'About Me & Career',
      card1: {
        label: 'Education',
        value: 'Computer Engineering'
      },
      card2: {
        label: 'Focus',
        value: 'Full Stack · QA · Cloud'
      },
      card3: {
        label: 'Foundation',
        value: 'Telecom & Networking'
      },
      p1: 'Computer Engineer graduated from Instituto Profesional',
      p1End: ', with a holistic vision of development: I firmly believe that good code should not only be functional, but also secure, scalable, and capable of making a real impact on users.',
      p2Start: 'My technical profile is strongly focused on ',
      p2Highlight: 'software quality and Web Development',
      p2End: ', backed by my foundational training as a Telecommunications Technician. I enjoy the challenge of solving complex problems, whether designing new digital products or helping clients grow through technology.',
      p3Start: 'Beyond the terminal, I bring the consistency, discipline, and teamwork forged through ',
      p3Highlight: 'Basketball',
      p3End: '. I always strive to improve and deliver value across every stage of a project lifecycle.',
      p4Start: "I don't settle for just writing lines of code; I seek to understand the product as a whole—from user experience to business goals—to ensure the final solution is as robust on the backend as it is intuitive on the frontend."
    },
    experience: {
      workTitle: '// professional experience',
      work1: {
        title: 'Professional Internship: Workforce Operations | Nebulan',
        date: 'Present',
        description: 'Administration and support across Microsoft 365 and Microsoft Entra ID: license provisioning and optimization, users, groups, permissions, Teams, SharePoint, and OneDrive. MFA rollout and tracking, inactive/guest account audits, domain and DNS checks, workstation migrations via Quest, Microsoft/vendor ticket management, and technical documentation.'
      },
      work2: {
        title: 'Internship: Telecommunications Technician | Tecnologías KOZ',
        date: 'Sept 2023 - Oct 2023',
        description: 'Analysis and design of technological solutions. Creation of detailed technical documentation for project resolution, applying solid infrastructure foundations.'
      },
      educationTitle: '// education',
      edu1: {
        title: 'Computer Engineering | Duoc UC',
        date: '2023 - 2026 · Graduated',
        description: 'Design, development, and deployment of IT solutions for complex problem-solving. Specialization focused on Full Stack development, software quality (QA), Cloud, and network security, applying industry standards in multidisciplinary teams.'
      },
      edu2: {
        title: 'Telecommunications Technician | Liceo Politécnico Andes (Duoc UC)',
        date: '2019 - 2022',
        description: 'Foundational training in programming, web development, hardware, network connectivity, and operating systems.'
      }
    },
    footer: {
      echo: 'echo "Built with Astro & Tailwind"',
      copyright: 'Ariel Valverde. All rights reserved.'
    },
    certificates: {
      eyebrow: '// certifications & courses',
      title: 'Certificates',
      verified: 'Official Certificate',
      item1: {
        tag: 'Generative AI',
        date: 'Dec 2026 · 36 hrs',
        title: 'Using Generative AI',
        issuer: 'Instituto Profesional Duoc UC',
        description: 'Official 36-hour certification accredited by Duoc UC Academic Vice-Rectory, focused on the practical and strategic application of Generative AI tools for productivity and software development.'
      },
      item2: {
        tag: 'Cybersecurity',
        date: 'Oct 2022',
        title: 'Cybersecurity Essentials',
        issuer: 'Cisco Networking Academy',
        description: 'Core cybersecurity principles, network protection, confidentiality, integrity, and availability (CIA), threat mitigation, and defensive best practices across IT infrastructure.'
      },
      item3: {
        tag: 'Cybersecurity',
        date: 'Dec 2026',
        title: 'Introduction to Cybersecurity',
        issuer: 'Cisco Networking Academy',
        description: 'Official certification covering cyber threats, online data protection and privacy, common vulnerabilities, and organizational defense in modern digital environments.'
      }
    }
  }
};
