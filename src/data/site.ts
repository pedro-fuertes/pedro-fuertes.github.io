export const profiles = {
  GitHub: 'https://github.com/pedro-fuertes',
  LinkedIn: 'https://www.linkedin.com/in/pedrofuerteschacon',
};
export const contact = {
  email: 'pedrofuertescha475@gmail.com',
};
export type Language = 'en' | 'es';
export const root = import.meta.env.BASE_URL;
export function url(lang: Language, slug?: string) {
  return root + (lang === 'es' ? 'es/' : '') + (slug ? 'projects/' + slug + '/' : '');
}

export const copy = {
  en: {
    nav: {home: 'Home', projects: 'Projects', about: 'About', contact: 'Contact'},
    skip: 'Skip to content', menu: 'Menu', dark: 'Dark mode', language: 'Language',
    heading: 'Computer Engineering & Business Administration',
    focus: 'Connecting technology, data and business.', view: 'View projects',
    projects: 'Selected projects', grid: 'Grid view', list: 'List view',
    about: 'About me',
    intro: 'Technology has fascinated me for as long as I can remember. As I grew older, I also became interested in economics and how businesses work.',
    bio: [
      'I wanted to study something that brought those interests together. The double degree in Computer Engineering and Business Administration at the University of Granada offered that combination and is why I chose this path.',
      'I enjoy finding solutions to problems. Computing gives me the tools to tackle technical questions, work confidently with databases and develop software to automate tasks and analyse data. I’m also interested in using AI to spot patterns worth investigating. My business studies help me put those findings in context, understand the people and processes involved and consider their practical and financial implications.',
      'I enjoy working in a team and learning from people who approach a problem differently. I’m adaptable and also enjoy learning independently. My year in Wrocław gave me the chance to study in a different academic environment, work with new people and become more independent.',
    ],
    education: 'Education & international experience',
    university: 'University of Granada', degree: 'Double degree in Computer Engineering and Business Administration · Final year',
    exchange: 'Full-year Erasmus exchange in Poland', english: 'English · C1',
    school: 'Colegio Británico de Córdoba', schooling: 'Primary, secondary and pre-university education',
    skills: 'Skills in practice',
    groups: [
      ['Data & databases', 'SQL, PostgreSQL and PL/pgSQL. Relational design, data integrity, analytical queries and query performance.'],
      ['Software development', 'Java, Ruby and C++17. Object-oriented programming, MVC, task automation and testing.'],
      ['Artificial intelligence', 'Sensor-based mapping, state-space modelling and route planning with Dijkstra and A*.'],
      ['Business & finance', 'Market research, business strategy, operational planning, cash flow forecasts, break-even and sensitivity analysis.'],
      ['Communication & collaboration', 'Teamwork, oral presentations, independent learning and adapting to an international academic environment.'],
    ],
    contact: 'Get in touch', emailCta: 'Send me an email',
    invitation: 'Have a project in mind or a question about my work? I’d be happy to talk.',
    top: 'Back to top', next: 'Next project', back: 'All projects', cv: 'Download CV',
    skillsUsed: 'Skills applied', links: 'Project resources',
  },
  es: {
    nav: {home: 'Inicio', projects: 'Proyectos', about: 'Sobre mí', contact: 'Contacto'},
    skip: 'Ir al contenido', menu: 'Menú', dark: 'Modo oscuro', language: 'Idioma',
    heading: 'Ingeniería Informática y Administración y Dirección de Empresas',
    focus: 'Conectando tecnología, datos y empresa.', view: 'Ver proyectos',
    projects: 'Proyectos destacados', grid: 'Vista en cuadrícula', list: 'Vista en lista',
    about: 'Sobre mí',
    intro: 'La tecnología me ha apasionado desde siempre. Con el tiempo también empecé a interesarme por la economía y por cómo funcionan las empresas.',
    bio: [
      'Buscaba una formación que combinara ambos intereses. Encontré esa unión en el Doble Grado en Ingeniería Informática y Administración y Dirección de Empresas de la Universidad de Granada, y por eso decidí estudiarlo.',
      'Disfruto buscando soluciones a problemas. La informática me da herramientas para responder a preguntas técnicas, trabajar con bases de datos y desarrollar software para automatizar tareas y analizar datos. También me interesa usar la IA para detectar patrones que merezca la pena investigar. La formación en ADE me ayuda a situar esos resultados en un contexto más amplio, entender a las personas y los procesos implicados y valorar sus consecuencias prácticas y económicas.',
      'Me gusta trabajar en equipo y aprender de quienes ven un problema de otra manera. Soy adaptable y también disfruto aprendiendo de forma autónoma. Mi año en Wrocław me permitió estudiar en un entorno académico diferente, colaborar con nuevas personas y ganar autonomía.',
    ],
    education: 'Formación y experiencia internacional',
    university: 'Universidad de Granada', degree: 'Doble Grado en Ingeniería Informática y Administración y Dirección de Empresas · Último curso',
    exchange: 'Erasmus de curso completo en Polonia', english: 'Inglés · C1',
    school: 'Colegio Británico de Córdoba', schooling: 'Educación Primaria, ESO y Bachillerato',
    skills: 'Competencias en la práctica',
    groups: [
      ['Datos y bases de datos', 'SQL, PostgreSQL y PL/pgSQL. Diseño relacional, integridad de datos, consultas analíticas y rendimiento.'],
      ['Desarrollo de software', 'Java, Ruby y C++17. Programación orientada a objetos, MVC, automatización de tareas y pruebas.'],
      ['Inteligencia artificial', 'Creación de mapas con sensores, modelado de estados y planificación de rutas con Dijkstra y A*.'],
      ['Empresa y finanzas', 'Estudio de mercado, estrategia empresarial, planificación operativa, previsiones de tesorería, punto muerto y análisis de sensibilidad.'],
      ['Comunicación y colaboración', 'Trabajo en equipo, defensa oral, aprendizaje autónomo y adaptación a un entorno académico internacional.'],
    ],
    contact: 'Contacto', emailCta: 'Enviar un email',
    invitation: 'Si tienes un proyecto en mente o quieres saber más sobre mi trabajo, me encantará hablar contigo.',
    top: 'Volver arriba', next: 'Siguiente proyecto', back: 'Todos los proyectos', cv: 'Descargar CV',
    skillsUsed: 'Competencias aplicadas', links: 'Recursos del proyecto',
  },
};
