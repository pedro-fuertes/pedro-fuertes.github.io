import type { Language } from './site';

type Section = {
  title: string;
  body: string;
  details?: [string, string][];
  image?: string;
  caption?: string;
};
type Description = {
  name?: string;
  category: string;
  summary: string;
  context: string;
  skills: string[];
  sections: Section[];
  credit: string;
};
export type Project = {
  slug: string;
  name: string;
  year: string;
  cover: string;
  resources: { path: string; en: string; es: string }[];
} & Record<Language, Description>;

const team = 'Álvaro Arenas Nasrawin, Yusuf Coletti de Pablo, Pedro Fuertes Chacón, Daniela Moya Alfonso, Moisés Puerta Díaz, Gemma Miriam Quiles García.';
export const projects: Project[] = [
  {
    slug: 'despensa24', name: 'Despensa 24', year: '2026/27', cover: 'logo.png',
    resources: [
      { path: 'despensa24', en: 'GitHub', es: 'GitHub' },
      { path: 'despensa24/blob/main/docs/Business_Plan_ES.pdf', en: 'Business plan (ES)', es: 'Plan de negocio' },
      { path: 'despensa24/blob/main/docs/Pitch_Deck_ES.pdf', en: 'Pitch deck (ES)', es: 'Presentación' },
    ],
    en: {
      category: 'Business strategy',
      summary: 'A business plan for 24-hour autonomous shops in student residences in Granada.',
      context: 'Business Creation · University of Granada · Team of six',
      skills: ['Market research', 'Financial modelling', 'Retail strategy', 'Public speaking'],
      sections: [
        {
          title: 'What would students buy after hours?',
          body: 'We started with a gap between vending machines and supermarkets. Students could buy a snack late at night, but finding groceries or toiletries meant leaving the residence. We mapped roughly 6,022 residence places in Granada, compared nearby shops and looked at how demand might change during university holidays.',
          image: 'store-layout.png', caption: 'Our proposed 18 m² layout, with an access reader, cameras and shelf sensors.',
        },
        {
          title: 'From checkout to restocking',
          body: 'We proposed giving residences 5% of sales in return for space. A specialist provider would supply the automatic checkout system. We also designed an inventory app concept to help decide when to restock, discount products close to expiry or replace slow sellers.',
          image: 'inventory-app-concept.png', caption: 'Inventory app concept from our pitch deck. The screens illustrate proposed functions.',
        },
        {
          title: 'Would one weekly purchase be enough?',
          body: 'We modelled one €6 purchase per resident per week, adjusting for occupancy. With a 23% contribution margin, a drop of just 7.1% from our year-two sales forecast would wipe out the projected profit.',
          details: [
            ['Financing needed', '€74,000'],
            ['Year 1 projected net loss', '−€5,823'],
            ['Year 2 projected net profit', '€6,239'],
            ['Year 2 break-even sales', '≈ €358,000'],
          ],
        },
        {
          title: 'A pilot before expansion',
          body: 'That narrow margin made demand the first thing to test. We proposed a September 2027 pilot at Livensa Living Cartuja, a 443-place residence, before committing to three more shops. The pilot and financial figures are part of the proposal. We did not open a shop.',
        },
        {
          title: 'Defending the plan together',
          body: 'All six of us worked across the plan, coordinating the financial assumptions with the operating model. We produced a 43-page report and a 36-slide deck. We defended the proposal without a script, rehearsing our handovers to keep pace with slides that advanced automatically.',
          image: 'team-presentation.png', caption: 'Presenting the business plan at the University of Granada.',
        },
      ],
      credit: 'Co-authors · ' + team,
    },
    es: {
      category: 'Estrategia empresarial',
      summary: 'Plan de negocio para tiendas autónomas 24 horas en residencias universitarias de Granada.',
      context: 'Creación de Empresas · Universidad de Granada · Equipo de seis',
      skills: ['Estudio de mercado', 'Planificación financiera', 'Estrategia comercial', 'Defensa oral'],
      sections: [
        {
          title: '¿Qué comprarías cuando cierra el súper?',
          body: 'Por la noche es fácil conseguir un tentempié en una máquina expendedora. Para comprar alimentos básicos o productos de higiene suele hacer falta salir de la residencia. Identificamos unas 6.022 plazas en residencias de Granada, comparamos los comercios cercanos y estudiamos cómo afectarían las vacaciones a la demanda.',
          image: 'store-layout.png', caption: 'Distribución propuesta para un local de 18 m² con lector de acceso, cámaras y sensores en las estanterías.',
        },
        {
          title: 'Del cobro a la reposición',
          body: 'Propusimos ofrecer a las residencias un 5 % de las ventas a cambio del espacio y contratar el sistema de cobro automático a un proveedor especializado. También diseñamos el concepto de una aplicación de inventario para decidir cuándo reponer, rebajar productos próximos a caducar o sustituir los que apenas se venden.',
          image: 'inventory-app-concept.png', caption: 'Boceto de la aplicación de inventario incluido en la presentación.',
        },
        {
          title: '¿Bastaría con una compra semanal?',
          body: 'Partimos de una compra semanal de 6 € por residente y ajustamos las ventas según la ocupación. Con un margen de contribución del 23 %, bastaría con que las ventas del segundo año cayeran un 7,1 % respecto a lo previsto para quedarnos en el punto de equilibrio.',
          details: [
            ['Financiación necesaria', '74.000 €'],
            ['Pérdida neta prevista · Año 1', '−5.823 €'],
            ['Beneficio neto previsto · Año 2', '6.239 €'],
            ['Ventas de equilibrio · Año 2', '≈ 358.000 €'],
          ],
        },
        {
          title: 'Primero, una tienda piloto',
          body: 'Con tan poco margen, la prioridad era comprobar la demanda. Planteamos un piloto en septiembre de 2027 en Livensa Living Cartuja, con 443 plazas, antes de abordar otras tres aperturas. Tanto el piloto como las cifras son previsiones del plan. El proyecto se quedó en la fase de diseño.',
        },
        {
          title: 'La defensa en equipo',
          body: 'Los seis participamos en el conjunto del plan y coordinamos las previsiones financieras con las decisiones operativas. Entregamos una memoria de 43 páginas y una presentación de 36 diapositivas. La defendimos sin guion y con avance automático, lo que nos obligó a ensayar los tiempos y los relevos entre compañeros.',
          image: 'team-presentation.png', caption: 'Defensa del plan de negocio en la Universidad de Granada.',
        },
      ],
      credit: 'Coautores · ' + team,
    },
  },
  {
    slug: 'postgresql-in-practice', name: 'PostgreSQL in Practice', year: '2026', cover: 'order-returns.svg',
    resources: [
      { path: 'postgresql-in-practice', en: 'GitHub', es: 'GitHub' },
      { path: 'postgresql-in-practice/tree/main/exams', en: 'Four exams', es: 'Cuatro exámenes' },
      { path: 'postgresql-in-practice/tree/main/practice', en: 'Practice papers', es: 'Prácticas de examen' },
    ],
    en: {
      category: 'Databases',
      summary: 'Sustained practice in SQL and PL/pgSQL with PostgreSQL, from relational design to analytical queries and database programming.',
      context: 'Bazy Danych · University of Wrocław (UWr), Poland',
      skills: ['SQL and PL/pgSQL', 'Relational design', 'Window functions', 'Recursive queries', 'Triggers and views', 'Query performance'],
      sections: [
        {
          title: "PostgreSQL and the data I worked with",
          body: "I worked consistently with PostgreSQL throughout the course, applying relational theory to several datasets. TPC-H data covered customers, orders, line items, parts and suppliers. Other exercises used job offers, employers and company branches, or scientific articles, authors, journals and conferences.",
        },
        {
          title: "Relational design and data integrity",
          body: "I learned to define tables, choose primary and composite keys, establish foreign keys and enforce integrity constraints. I also worked with cascading updates and restricted deletes to understand how changes affect related records.",
        },
        {
          title: "Queries and data analysis",
          body: "I practised joins, correlated subqueries, set operations, common table expressions (CTEs), grouping and aggregate functions. I worked with dates, text and missing values using IS NULL and COALESCE. Window functions let me compare individual results with group averages, while recursive CTEs let me follow connections between suppliers.",
        },
        {
          title: "Database programming and performance",
          body: "I used views, materialized views, PL/pgSQL functions and triggers to maintain derived information when records changed. I also worked with transactions and ROLLBACK, and used EXPLAIN ANALYZE and psql timing to compare query execution, updates and materialized-view refreshes.",
        },
        {
          title: "Building fluency through regular practice",
          body: "Weekly exercises and sustained practice with past papers helped me develop fluency in SQL and confidence solving database problems independently. The exams took place without internet access, so I had to understand the data model, construct queries and reason through their results using what I had learned.",
        },
      ],
      credit: 'My solutions to four exams and practice papers from 2022–2025. The collection includes my corrections and marks unfinished attempts. The original course datasets are excluded.',
    },
    es: {
      name: 'PostgreSQL en la práctica',
      category: 'Bases de datos',
      summary: 'Práctica continuada de SQL y PL/pgSQL con PostgreSQL, desde el diseño relacional hasta las consultas analíticas y la programación de bases de datos.',
      context: 'Bazy Danych · Universidad de Wrocław (UWr), Polonia',
      skills: ['SQL y PL/pgSQL', 'Diseño relacional', 'Funciones de ventana', 'Consultas recursivas', 'Triggers y vistas', 'Rendimiento de consultas'],
      sections: [
        {
          title: "PostgreSQL y los datos con los que trabajé",
          body: "Trabajé de forma continuada con PostgreSQL durante la asignatura, aplicando la teoría relacional a distintos conjuntos de datos. Con TPC-H manejé clientes, pedidos, líneas de pedido, piezas y proveedores. Otros ejercicios utilizaban ofertas de empleo, empresas y sucursales, o artículos científicos, autores, revistas y congresos.",
        },
        {
          title: "Diseño relacional e integridad de los datos",
          body: "Aprendí a definir tablas, elegir claves primarias y compuestas, establecer claves foráneas y aplicar restricciones de integridad. También trabajé con actualizaciones en cascada y borrados restringidos para entender cómo afectan los cambios a los registros relacionados.",
        },
        {
          title: "Consultas y análisis de datos",
          body: "Practiqué joins, subconsultas correlacionadas, operaciones de conjuntos, expresiones comunes de tabla (CTE), agrupaciones y funciones de agregación. Trabajé con fechas, texto y valores ausentes mediante IS NULL y COALESCE. Las funciones de ventana me permitieron comparar resultados individuales con medias de grupo, y las CTE recursivas, recorrer conexiones entre proveedores.",
        },
        {
          title: "Programación y rendimiento de bases de datos",
          body: "Utilicé vistas, vistas materializadas, funciones en PL/pgSQL y triggers para mantener información derivada cuando cambiaban los registros. También trabajé con transacciones y ROLLBACK, y usé EXPLAIN ANALYZE y la medición de tiempos de psql para comparar consultas, actualizaciones y refrescos de vistas materializadas.",
        },
        {
          title: "Soltura adquirida con práctica constante",
          body: "Los ejercicios semanales y la práctica continuada con exámenes de otros años me ayudaron a ganar soltura con SQL y autonomía para resolver problemas de bases de datos. Los exámenes se realizaban sin acceso a internet, por lo que tenía que comprender el modelo de datos, construir las consultas y razonar sobre sus resultados a partir de lo aprendido.",
        },
      ],
      credit: 'Mis soluciones a cuatro exámenes y a pruebas de otros años, de 2022 a 2025. La colección incluye mis correcciones e identifica los intentos incompletos. Los datos originales del curso quedan fuera del repositorio.',
    },
  },
  {
    slug: 'adventurers', name: 'Adventurers', year: '2024/25', cover: 'assistant-astar-pathfinding.png',
    resources: [{ path: 'adventurers', en: 'GitHub · Selected code', es: 'GitHub · Selección de código' }],
    en: {
      category: 'Artificial intelligence',
      summary: 'Two autonomous agents exploring unknown terrain and planning energy-efficient routes.',
      context: 'Artificial Intelligence · University of Granada',
      skills: ['C++17', 'Graph search', 'Sensor-based mapping', 'Cost modelling'],
      sections: [
        {
          title: 'Exploring without a complete map',
          body: 'I worked on the behaviour of a rescuer and an assistant in a grid-based simulator provided by the university. I used sensor readings to update terrain and elevation maps, and visit counts to favour less explored cells. The agents also needed rules for avoiding obstacles and managing their energy.',
          image: 'reactive-terrain-exploration.png', caption: 'Reactive exploration in the university simulator. The map fills in as the agent observes its surroundings.',
        },
        {
          title: 'The cost of a step',
          body: 'A short route can be expensive. In the assistant’s model, moving across water at the same elevation costs 100 units of energy, while other terrain can cost just one. I represented each search state with position, orientation and footwear, and accounted for turns and changes in elevation when comparing routes.',
          image: 'assistant-astar-pathfinding.png', caption: 'The assistant planning a route with A* in the simulator.',
        },
        {
          title: 'Two ways to plan a route',
          body: 'For the rescuer I used Dijkstra’s algorithm to explore states in order of energy spent. For the assistant I used A*, adding a Manhattan distance estimate to guide the search towards the goal. I checked the resulting paths in simulation scenarios. The public repository contains screenshots and selected C++ excerpts. They depend on the university framework and are incomplete on their own.',
          image: 'rescuer-dijkstra-pathfinding.png', caption: 'Route computed by the rescuer using Dijkstra’s algorithm.',
        },
      ],
      credit: 'The UGR Department of Computer Science and Artificial Intelligence supplied the simulator, its interface, sensors, actions, maps, assets and teaching examples. I built on those examples to work on agent behaviour and search.',
    },
    es: {
      category: 'Inteligencia artificial',
      summary: 'Dos agentes autónomos exploran un entorno desconocido y buscan rutas de bajo consumo energético.',
      context: 'Inteligencia Artificial · Universidad de Granada',
      skills: ['C++17', 'Búsqueda en grafos', 'Mapeo con sensores', 'Modelado de costes'],
      sections: [
        {
          title: 'Explorar sin conocer todo el mapa',
          body: 'Trabajé en el comportamiento de un rescatador y un auxiliar en un simulador por casillas facilitado por la universidad. Usé las lecturas de los sensores para actualizar los mapas de terreno y altura, y contadores de visitas para dar prioridad a las zonas menos exploradas. Los agentes también debían evitar obstáculos y gestionar su energía.',
          image: 'reactive-terrain-exploration.png', caption: 'Exploración reactiva en el simulador de la universidad. El mapa se completa a medida que el agente observa el entorno.',
        },
        {
          title: 'Cuánto cuesta dar un paso',
          body: 'Un atajo puede salir caro. En el modelo del auxiliar, avanzar por agua sin desnivel cuesta 100 unidades de energía, frente a una en otros terrenos. Representé cada estado mediante la posición, la orientación y el calzado. Para comparar rutas también tuve en cuenta el coste de girar y los cambios de altura.',
          image: 'assistant-astar-pathfinding.png', caption: 'Planificación de una ruta con A* para el auxiliar.',
        },
        {
          title: 'Dos formas de planificar la ruta',
          body: 'Para el rescatador utilicé Dijkstra, que explora los estados en orden de energía acumulada. Para el auxiliar usé A* con la distancia de Manhattan como estimación para orientar la búsqueda hacia el destino. Comprobé los recorridos en escenarios del simulador. El repositorio público recoge capturas y fragmentos de C++ que dependen del entorno de la universidad.',
          image: 'rescuer-dijkstra-pathfinding.png', caption: 'Ruta calculada por el rescatador mediante Dijkstra.',
        },
      ],
      credit: 'El Departamento de Ciencias de la Computación e Inteligencia Artificial de la UGR proporcionó el simulador, la interfaz, los sensores, las acciones, los mapas, los recursos gráficos y los ejemplos docentes. Partí de esos ejemplos para trabajar en los comportamientos y las estrategias de búsqueda.',
    },
  },
  {
    slug: 'irrgarten', name: 'Irrgarten', year: '2024–25', cover: 'maze.svg',
    resources: [
      { path: 'irrgarten-java', en: 'GitHub · Java', es: 'GitHub · Java' },
      { path: 'irrgarten-ruby', en: 'GitHub · Ruby', es: 'GitHub · Ruby' },
    ],
    en: {
      category: 'Software engineering',
      summary: 'One turn-based labyrinth game, two implementations in Java and Ruby.',
      context: 'Object-Oriented Programming and Design · University of Granada · Pair project',
      skills: ['Java', 'Ruby', 'Object-oriented design', 'MVC'],
      sections: [
        {
          title: 'One game, two implementations',
          body: 'In this paired assignment we built a game where players race to the exit of a 7 × 7 labyrinth. They fight monsters, collect equipment and can return after defeat as a FuzzyPlayer. The challenge was to keep those rules coherent across two languages and multiple interfaces.',
        },
        {
          title: 'Following a turn through the code',
          body: 'Both implementations use Model–View–Controller. The controller asks the view to display the game state, reads a direction and passes it to the game. The model resolves movement and combat. With those responsibilities separate, Java can run the same game loop with either a Swing window or a text interface.',
          details: [
            ['Model', 'Game, Labyrinth, GameState'],
            ['View', 'TextUI, GameMainWindow (Java)'],
            ['Controller', 'Controller'],
          ],
        },
        {
          title: 'What changes between languages?',
          body: 'In Java, a generic CardDeck handles shuffling and refilling for both weapons and shields. In Ruby, modules organise the code and method overrides change how a resurrected player behaves. For example, FuzzyPlayer first calls the normal movement method and then introduces a probability of taking another direction.',
        },
        {
          title: 'Running the project',
          body: 'Both versions are playable locally. Java supports the keyboard in the console and on-screen controls in Swing. Ruby uses the arrow keys in a terminal. The public editions include later regression checks for equipment use and simulated games, separate from the original coursework.',
        },
      ],
      credit: 'Submitted as a pair project. The repositories are my portfolio copies of our coursework. Both READMEs describe subsequent preparation and credits.',
    },
    es: {
      category: 'Ingeniería del software',
      summary: 'Un juego de laberinto por turnos con dos implementaciones, en Java y Ruby.',
      context: 'Programación y Diseño Orientado a Objetos · Universidad de Granada · Trabajo en pareja',
      skills: ['Java', 'Ruby', 'Diseño orientado a objetos', 'MVC'],
      sections: [
        {
          title: 'Un juego en dos lenguajes',
          body: 'En esta práctica en pareja desarrollamos un juego en el que varios jugadores compiten por salir de un laberinto de 7 × 7. Pueden luchar contra monstruos, conseguir equipo y resucitar como FuzzyPlayer. El reto era mantener la coherencia de las reglas en dos lenguajes y con distintas interfaces.',
        },
        {
          title: 'El recorrido de un turno',
          body: 'Las dos versiones siguen el patrón Modelo–Vista–Controlador. El controlador pide a la vista que muestre el estado de la partida, lee una dirección y se la pasa al juego. El modelo resuelve el movimiento y el combate. En Java, esa separación permite usar el mismo bucle de juego con una ventana Swing o con una interfaz de texto.',
          details: [
            ['Modelo', 'Game, Labyrinth, GameState'],
            ['Vista', 'TextUI, GameMainWindow (Java)'],
            ['Controlador', 'Controller'],
          ],
        },
        {
          title: '¿Qué cambia de un lenguaje a otro?',
          body: 'En Java, la clase genérica CardDeck se encarga de rellenar y barajar tanto el mazo de armas como el de escudos. En Ruby usamos módulos para organizar el código y redefinimos métodos para cambiar el comportamiento al resucitar. Por ejemplo, FuzzyPlayer parte del movimiento normal y añade la posibilidad de tomar otra dirección.',
        },
        {
          title: 'Dos versiones jugables',
          body: 'Ambas se pueden ejecutar en local. En Java se juega con el teclado en consola o con los botones de Swing. En Ruby se usan las flechas del teclado en la terminal. Las ediciones públicas incluyen pruebas de regresión sobre el uso de equipo y partidas simuladas, añadidas después de la entrega académica.',
        },
      ],
      credit: 'Trabajo entregado en pareja. Los repositorios recogen mis copias de la práctica compartida. Los README detallan los cambios posteriores y las atribuciones.',
    },
  },
];
