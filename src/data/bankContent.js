export const navigationLinks = [
  { label: 'Sobre nosotros', hash: '#about-us', isCta: false },
  { label: 'Servicios', hash: '#services', isCta: false },
  { label: 'Contacto', hash: '#contact', isCta: true },
];

export const heroContent = {
  badge: 'Banca especializada para la comunidad universitaria',
  title: 'Tu aliado financiero desde el primer día de clases',
  subtitle:
    'En Banco Universitario acompañamos a estudiantes, docentes y personal académico con soluciones seguras, ágiles y diseñadas para impulsar tus metas.',
  registerButton: 'Regístrese',
  onlineBankingButton: 'Banca en Línea',
};

export const aboutPillars = [
  {
    id: 'mission',
    title: 'Misión',
    icon: 'bi-bullseye',
    description:
      'Brindar servicios financieros accesibles, transparentes y adaptados a la vida académica, facilitando la gestión de recursos y el crecimiento integral de la comunidad universitaria.',
  },
  {
    id: 'vision',
    title: 'Visión',
    icon: 'bi-eye',
    description:
      'Consolidarnos como la institución financiera referente en el ámbito universitario nacional, reconocida por su solidez, cercanía digital y apoyo continuo al talento emergente.',
  },
  {
    id: 'objectives',
    title: 'Objetivos',
    icon: 'bi-check2-square',
    items: [
      'Fomentar la inclusión y educación financiera desde la etapa estudiantil.',
      'Agilizar pagos académicos y becas mediante plataformas digitales seguras.',
      'Respaldar proyectos de investigación y emprendimiento universitario.',
    ],
  },
];

export const bankServices = [
  {
    code: '01',
    icon: 'bi-wallet2',
    title: 'Cuenta Universitaria Cero Comisiones',
    description:
      'Cuenta de ahorros sin costo de mantenimiento para estudiantes activos, con apertura ágil y control total desde tu teléfono.',
  },
  {
    code: '02',
    icon: 'bi-mortarboard',
    title: 'Pago Directo de Matrícula y Aranceles',
    description:
      'Cancela inscripciones, laboratorios y certificaciones al instante con validación automática ante tu facultad.',
  },
  {
    code: '03',
    icon: 'bi-award',
    title: 'Gestión de Becas y Subvenciones',
    description:
      'Recepción puntual y segura de becas académicas, ayudantías de cátedra y fondos de investigación.',
  },
  {
    code: '04',
    icon: 'bi-journal-check',
    title: 'Crédito Educativo Flexible',
    description:
      'Financiamiento con tasas preferenciales para pregrado, posgrado, equipamiento tecnológico e intercambios internacionales.',
  },
  {
    code: '05',
    icon: 'bi-credit-card',
    title: 'Tarjeta de Débito Campus',
    description:
      'Pagos sin contacto en comercios aliados, librerías, comedores universitarios y transporte estudiantil.',
  },
  {
    code: '06',
    icon: 'bi-arrow-left-right',
    title: 'Transferencias Interuniversitarias',
    description:
      'Envío y recepción inmediata de fondos entre cuentas del ecosistema universitario con disponibilidad 24/7.',
  },
];

export const contactInfo = {
  brandDescription:
    'Institución financiera comprometida con el desarrollo académico, la transparencia y el bienestar de nuestra comunidad.',
  phone: '+58 (212) 555-0180',
  phoneHref: 'tel:+582125550180',
  email: 'contacto@bancouniversitario.com',
  emailHref: 'mailto:contacto@bancouniversitario.com',
  socialNote: 'Mantente al día con novedades y avisos institucionales:',
  socialLinks: [
    {
      name: 'Instagram',
      icon: 'bi-instagram',
      url: 'https://instagram.com/bancouniversitario',
      ariaLabel: 'Instagram de Banco Universitario',
    },
    {
      name: 'X',
      icon: 'bi-twitter-x',
      url: 'https://x.com/bancouniversitario',
      ariaLabel: 'X de Banco Universitario',
    },
    {
      name: 'Facebook',
      icon: 'bi-facebook',
      url: 'https://facebook.com/bancouniversitario',
      ariaLabel: 'Facebook de Banco Universitario',
    },
  ],
};

export const modalMessages = {
  register: {
    title: 'Registro de Nuevos Clientes',
    body: 'El módulo de apertura de cuentas digitales de Banco Universitario se habilitará próximamente en esta plataforma. Podrás registrarte con tu carnet universitario y documento de identidad.',
    highlight:
      'Atención presencial y consultas: +58 (212) 555-0180 · contacto@bancouniversitario.com',
  },
  'online-banking': {
    title: 'Acceso a Banca en Línea',
    body: 'El portal transaccional de Banca en Línea está en fase de integración. Desde allí podrás consultar saldos, pagar matrícula y gestionar tus becas de forma segura.',
    highlight:
      'Aviso de seguridad: Banco Universitario nunca solicita claves ni códigos por correo o redes sociales.',
  },
};
