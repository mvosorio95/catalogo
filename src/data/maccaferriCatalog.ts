/**
 * ============================================================================
 * BASE DE DATOS EDITABLE — MACCAFERRI REPÚBLICA DOMINICANA
 * ============================================================================
 * INSTRUCCIONES PARA EL VENDEDOR / DISTRIBUIDOR:
 * 1. Edita primero DISTRIBUTOR_CONFIG con tu empresa, WhatsApp, correo y dirección.
 * 2. Busca "[COMPLETAR]" o "[COMPLETAR CON CATÁLOGO]" para llenar las cifras
 *    exactas del catálogo oficial vigente en República Dominicana.
 * 3. Para cambiar las fotos de proyectos o productos, reemplaza las rutas en
 *    `imagePath` o `galleryPlaceholders` por tus imágenes reales en `/public/img/`.
 * 4. No es necesario tocar ningún componente visual para actualizar textos o precios.
 * ============================================================================
 */

export type ReadingLevel = 'simple' | 'tecnico';

export type ProductCategory =
  | 'Contención'
  | 'Hidráulica'
  | 'Geosintéticos'
  | 'Control de Erosión'
  | 'Caída de Rocas'
  | 'Especialidades y Accesorios';

export interface SpecRow {
  param: string;
  value: string;
  standard?: string;
}

export interface InstallStep {
  stepNumber: number;
  title: string;
  simpleDesc: string;
  techDesc: string;
}

export interface MaccaferriProduct {
  id: string;
  commercialName: string;
  genericName: string;
  category: ProductCategory;
  applications: string[];
  workTypes: string[];
  imagePath?: string;
  imageAlt: string;
  diagramType:
    | 'gabion'
    | 'reno'
    | 'terramesh'
    | 'greenterramesh'
    | 'geogrid'
    | 'geotextile'
    | 'geocells'
    | 'macmat'
    | 'rockfall'
    | 'marine'
    | 'accessories';
  simple: {
    whatIs: string;
    whatFor: string;
    keyBenefits: string[];
    limitations: string[];
    drApplications: string[];
    maintenance: string;
  };
  technical: {
    whatIs: string;
    whatFor: string;
    keyBenefits: string[];
    limitations: string[];
    drApplications: string[];
    specsTable: SpecRow[];
    maintenance: string;
  };
  installationSteps: InstallStep[];
  relatedIds: string[];
  galleryPlaceholders: string[];
  sellerNotes: string[];
}

export interface TerritoryPoint {
  id: string;
  regionName: string;
  provinceExamples: string;
  x: number; // Coordenada X relativa sobre el mapa SVG (0 - 800)
  y: number; // Coordenada Y relativa sobre el mapa SVG (0 - 460)
  isIllustrativeOnly: boolean;
  commonProblem: string;
  climateOrSoilNote: string;
  recommendedProductIds: string[];
  illustrativeExample: string;
}

export interface SolutionProblem {
  id: string;
  label: string;
  plainContext: string;
  recommendedIds: string[];
  engineeringReason: string;
  avoidNote: string;
}

export interface CaseStudyPlaceholder {
  id: string;
  title: string;
  location: string;
  statusTag: string;
  imagePath?: string;
  imagePlaceholderText: string;
  challenge: string;
  solutionUsed: string;
  resultMetric: string;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  feedbackCorrect: string;
  feedbackIncorrect: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answerSimple: string;
  answerTech: string;
}

export interface DownloadResource {
  id: string;
  title: string;
  category: string;
  fileNote: string;
  placeholderUrl: string;
}

// ----------------------------------------------------------------------------
// 1. DATOS DEL DISTRIBUIDOR EN REPÚBLICA DOMINICANA (EDITAR AQUÍ)
// ----------------------------------------------------------------------------
export const DISTRIBUTOR_CONFIG = {
  companyName: '[COMPLETAR: Nombre del Distribuidor Autorizado en RD]',
  brandSubtitle: 'Soluciones de Ingeniería Civil, Geosintéticos y Gaviones en República Dominicana',
  phoneDisplay: '+1 (809) 000-0000 [COMPLETAR]',
  whatsappNumber: '18090000000', // Formato internacional sin '+' ni guiones para wa.me
  email: 'cotizaciones@[COMPLETAR-DOMINIO].com.do',
  address: 'Santo Domingo, República Dominicana [COMPLETAR DIRECCIÓN DE OFICINA/ALMACÉN]',
  businessHours: 'Lunes a viernes, 8:00 a. m. – 5:00 p. m. [COMPLETAR]',
  catalogVersionNote: 'Basado en líneas oficiales Maccaferri. Verificar stock local antes de licitar.',
};

// ----------------------------------------------------------------------------
// 2. CATÁLOGO COMPLETO DE PRODUCTOS MACCAFERRI (11 LÍNEAS)
// ----------------------------------------------------------------------------
export const MACCAFERRI_PRODUCTS: MaccaferriProduct[] = [
  {
    id: 'gaviones-caja',
    commercialName: 'Gaviones en Caja Maccaferri®',
    genericName: 'Muro de gravedad modular en malla hexagonal de doble torsión rellena de piedra',
    category: 'Contención',
    applications: ['Muros de contención', 'Estabilización de taludes', 'Estribos de puentes', 'Cañadas urbanas'],
    workTypes: ['Carreteras', 'Ríos y cañadas', 'Edificaciones y hoteles', 'Urbanizaciones'],
    imagePath: '/src/assets/images/hero_gabion_retaining_wall_1796647792409.jpg',
    imageAlt: 'Muro de contención escalonado con gaviones en caja estabilizando talud de carretera',
    diagramType: 'gabion',
    simple: {
      whatIs:
        'Son jaulas rectangulares hechas con alambre de acero tejido en forma de hexágonos (malla de doble torsión) que se llenan en la obra con piedra resistente para formar muros sólidos pero flexibles.',
      whatFor:
        'Sirven para sostener tierra en taludes y carreteras, evitar derrumbes y proteger orillas de ríos o cañadas sin que la presión del agua tumbe el muro.',
      keyBenefits: [
        'Dejan pasar el agua libremente (no acumulan presión hidráulica detrás del muro).',
        'Si el terreno se asienta un poco, el muro se acomoda sin agrietarse como el concreto.',
        'La malla de doble torsión no se desteje si un alambre llega a cortarse por un golpe.',
        'Aprovechan piedra disponible cerca de la obra y reducen el uso de formaletas.',
      ],
      limitations: [
        'No se recomiendan donde no haya piedra sana y durable (que no se deshaga con el agua).',
        'Ocupan más ancho en la base que un muro delgado de concreto armado (trabajan por peso propio).',
        'En zonas con agua muy salina o ácida debe especificarse recubrimiento polímero adicional (PVC / PoliMac®).',
      ],
      drApplications: [
        'Muros de sostenimiento en carreteras de montaña (Cordillera Central, Samaná, Ocoa, Barahona).',
        'Encauzamiento de cañadas y protección de puentes en Santo Domingo y Santiago.',
        'Contención de terrazas en proyectos turísticos y residenciales.',
      ],
      maintenance:
        'Inspección visual después de crecidas fuertes o huracanes para revisar si hubo golpes de troncos o socavación en la base.',
    },
    technical: {
      whatIs:
        'Estructuras prismáticas modulares fabricadas con malla metálica hexagonal de doble torsión (tipo 8×10 cm según estándar), divididas internamente por diafragmas cada metro para formar muros de gravedad permeables y monolíticos.',
      whatFor:
        'Construcción de muros de gravedad por peso propio, protección de estribos de puentes, obras hidráulicas longitudinales y revestimientos estructurales en suelos con deformabilidad moderada.',
      keyBenefits: [
        'Alta permeabilidad intrínseca (índice de vacíos aprox. 30–35% según acomodo de piedra), disipando presiones hidrostáticas.',
        'Comportamiento dúctil ante asentamientos diferenciales y solicitaciones sísmicas propias de la isla La Española.',
        'Seguridad mecánica por doble torsión: evita el deshilachado progresivo ante roturas puntuales.',
        'Recubrimientos Galmac® (aleación Zn-5%Al o Zn-10%Al según catálogo) y polímero extruido (PVC / PoliMac®) para ambientes agresivos.',
      ],
      limitations: [
        'Requiere verificación de estabilidad global, deslizamiento, vuelco y capacidad portante del suelo de cimentación por ingeniero geotécnico.',
        'No apto cuando la disponibilidad de espacio horizontal impide el ancho de base de un muro de gravedad (evaluar Terramesh® o concreto).',
        'El relleno pétreo debe cumplir peso específico, granulometría (típicamente 1.2–2× la abertura de malla) y resistencia al desgaste; no usar roca friable o lutitas expansivas.',
      ],
      drApplications: [
        'Estabilización de cortes viales en MOPC y caminos vecinales del Cibao y Sur.',
        'Defensas ribereñas en cuencas del Yaque del Norte, Ozama, Yuna, Nizao y Haina.',
        'Obras de drenaje transversal, cabezales de alcantarillas y terrazas hoteleras.',
      ],
      specsTable: [
        { param: 'Tipo de malla', value: 'Hexagonal doble torsión (típicamente 8×10 cm)', standard: 'ASTM A975 / EN 10223-3' },
        { param: 'Diámetro de alambre base', value: '2.7 mm (malla) / 3.4 mm (borde) [CONFIRMAR EN CATÁLOGO RD]', standard: 'ASTM A975 / EN 10223-3' },
        { param: 'Recubrimiento metálico', value: 'Galmac® (aleación Zn-Al) o Galvanizado pesado', standard: 'ASTM A856 / EN 10244-2' },
        { param: 'Recubrimiento polímero (opcional)', value: 'PVC o PoliMac® (espesor nominal ~0.5 mm)', standard: 'ASTM A975 Estilo 3' },
        { param: 'Dimensiones modulares usuales', value: 'Largos 2, 3, 4 m × Ancho 1 m × Altos 0.5 y 1.0 m [CONFIRMAR STOCK RD]', standard: 'Catálogo Maccaferri' },
        { param: 'Vida útil de diseño estimada', value: '[COMPLETAR CON CATÁLOGO según ambiente y recubrimiento]', standard: 'ISO 9223 / EN 10223-3' },
      ],
      maintenance:
        'Inspección periódica post-eventos ciclónicos (socavación de pie, integridad de atirantados frontales y estado del filtro geotextil trasdós).',
    },
    installationSteps: [
      { stepNumber: 1, title: 'Preparación y nivelación de la base', simpleDesc: 'Se limpia, nivela y compacta el terreno donde apoyará el muro.', techDesc: 'Excavación a cota de cimentación, verificación de capacidad portante y colocación de cama niveladora o colchoneta antisocavación.' },
      { stepNumber: 2, title: 'Despliegue y armado de cajas', simpleDesc: 'Se abren los paquetes planos y se levantan las paredes de la canasta en el sitio.', techDesc: 'Desplegado sobre superficie plana, levantamiento de paneles laterales y diafragmas eliminando dobleces de transporte.' },
      { stepNumber: 3, title: 'Cosido de aristas y unión entre módulos', simpleDesc: 'Se cosen las esquinas con alambre o grapas para que la caja quede firme.', techDesc: 'Cosido continuo con alambre de amarre o anillos metálicos (C-rings) certificados cumpliendo espaciamiento máximo de norma.' },
      { stepNumber: 4, title: 'Colocación de filtro geotextil', simpleDesc: 'Se pone una tela técnica detrás del muro para que pase el agua pero no se escape la tierra.', techDesc: 'Instalación de geotextil no tejido MacTex® en el trasdós (y base si aplica) para evitar migración de finos y colmatación.' },
      { stepNumber: 5, title: 'Llenado con piedra y tensores', simpleDesc: 'Se acomoda piedra dura dentro de la caja y se colocan alambres internos para que no se abulte.', techDesc: 'Llenado por capas (~0.33 m), colocación de tirantes horizontales internos (bracing) en caras vistas y acomodo manual frontal.' },
      { stepNumber: 6, title: 'Cierre de tapa y relleno posterior', simpleDesc: 'Se cierra la tapa bien tensada, se cose y se compacta la tierra detrás del muro.', techDesc: 'Tensado y cosido de tapa al borde superior y diafragmas, seguido de relleno granular compactado en capas tras el geotextil.' },
    ],
    relatedIds: ['colchonetas-reno', 'geotextiles', 'accesorios'],
    galleryPlaceholders: [
      'Foto principal actual: imagen ilustrativa de muro escalonado — Reemplazar con foto real de obra en RD.',
      'Reemplazar con foto real: detalle de cosido de aristas y colocación de piedra en obra.',
      'Reemplazar con foto real: muro de gaviones trabajando tras crecida de río en RD.',
    ],
    sellerNotes: [
      'Recalca al cliente que el gavión NO falla por presión de agua porque es 100% drenante.',
      'En RD, pregunta siempre si el proyecto está cerca de costa o agua ácida/contaminada para cotizar PVC o PoliMac® en lugar de solo galvanizado.',
      'Nunca vendas la caja sin cotizar el geotextil MacTex® trasero y las grapas/alambre: sin filtro se lava el suelo detrás del muro.',
    ],
  },
  {
    id: 'colchonetas-reno',
    commercialName: 'Colchonetas Reno® (Reno Mattress®)',
    genericName: 'Revestimiento flexible de bajo espesor en malla doble torsión para canales y cauces',
    category: 'Hidráulica',
    applications: ['Protección de cauces y ríos', 'Canales de drenaje', 'Base antisocavación', 'Protección de pilas de puente'],
    workTypes: ['Ríos y cañadas', 'Carreteras', 'Puentes y alcantarillas', 'Agricultura'],
    imagePath: '/src/assets/images/river_reno_mattress_protection_1796647793490.jpg',
    imageAlt: 'Colchonetas Reno protegiendo margen de río y estribo de puente contra erosión hidráulica',
    diagramType: 'reno',
    simple: {
      whatIs:
        'Son módulos anchos y delgados (como un colchón de piedra dentro de malla hexagonal) divididos en varios compartimientos para cubrir orillas de ríos, canales y fondos donde corre mucha agua.',
      whatFor:
        'Evitan que la corriente fuerte de ríos, cañadas o lluvias intensas se lleve la tierra de las orillas y socave las bases de puentes o muros.',
      keyBenefits: [
        'Cubren grandes áreas rápido usando menos piedra que un muro grueso.',
        'Resisten corrientes veloces de crecidas tropicales sin partirse.',
        'Se amoldan a curvas de ríos y taludes inclinados.',
        'Permiten que con el tiempo crezca vegetación entre las piedras, integrándose al paisaje.',
      ],
      limitations: [
        'No son muros para sostener grandes alturas de tierra por sí solas (funcionan como revestimiento, no como muro de gravedad vertical).',
        'Necesitan siempre geotextil o filtro granular debajo para que el agua no succione la tierra fina del fondo.',
        'Si el río arrastra grandes cantos rodados o troncos a muy alta energía, debe evaluarse espesor mayor y recubrimiento polímero.',
      ],
      drApplications: [
        'Revestimiento de márgenes en ríos como Ozama, Yaque del Norte, Yuna, Haina y Camú.',
        'Delantal antisocavación al pie de muros de gaviones y estribos de puentes.',
        'Canales pluviales en desarrollos hoteleros (Punta Cana / Bávaro) y fincas agrícolas.',
      ],
      maintenance:
        'Revisar bordes de arranque (zanjas de anclaje) y zonas de transición después de tormentas tropicales.',
    },
    technical: {
      whatIs:
        'Unidades multicelda de malla hexagonal de doble torsión (abertura típica 6×8 cm) de gran superficie en planta y bajo espesor (0.17, 0.23, 0.30 o 0.50 m según catálogo), con diafragmas internos cada 1.0 m.',
      whatFor:
        'Revestimiento hidráulico flexible contra erosión por flujo de alta velocidad, protección contra socavación local en estribos/pilas y estabilización de riberas y canales.',
      keyBenefits: [
        'Abertura de malla más cerrada (6×8 cm) que permite el uso de piedra de menor tamaño y mejor confinamiento hidráulico.',
        'Alta resistencia al esfuerzo cortante hidráulico crítico comparado con escollera suelta del mismo tamaño de piedra.',
        'Flexibilidad para acompañar asentamientos de fondo sin perder continuidad del revestimiento.',
        'Disponibles con recubrimiento Galmac® + polímero (PVC / PoliMac®) para resistencia a abrasión por sedimentos y salinidad.',
      ],
      limitations: [
        'El espesor de la colchoneta y el tamaño D50 de la piedra deben ser calculados según velocidad del flujo y esfuerzo cortante de diseño.',
        'En taludes muy empinados (>1V:1.5H) requieren anclaje en la coronación o diseño escalonado.',
        'Imprescindible colocar geotextil no tejido o filtro graduado bajo toda la superficie.',
      ],
      drApplications: [
        'Obras de control de inundaciones y encauzamiento en cuencas dominicanas.',
        'Protección de salidas de alcantarillas viales contra socavación regresiva.',
        'Canales de desvío en proyectos hidroeléctricos y mineros.',
      ],
      specsTable: [
        { param: 'Abertura de malla estándar', value: '6×8 cm doble torsión [CONFIRMAR EN CATÁLOGO]', standard: 'ASTM A975 / EN 10223-3' },
        { param: 'Espesores nominales típicos', value: '0.17 m, 0.23 m, 0.30 m (0.50 m según serie) [CONFIRMAR STOCK RD]', standard: 'Catálogo Maccaferri' },
        { param: 'Dimensiones en planta usuales', value: '3×2 m, 4×2 m, 5×2 m, 6×2 m [CONFIRMAR STOCK RD]', standard: 'Catálogo Maccaferri' },
        { param: 'Diámetro alambre malla', value: '2.0 – 2.2 mm + polímero (según versión) [COMPLETAR CON CATÁLOGO]', standard: 'ASTM A975 / EN 10223-3' },
        { param: 'Recubrimiento recomendado en cauces', value: 'Galmac® + PVC o PoliMac® (alta resistencia a abrasión)', standard: 'ASTM A975' },
        { param: 'Tamaño de piedra de relleno', value: 'Aprox. 80–150 mm, sana, densa y angular/canto duro', standard: 'Recomendación técnica' },
      ],
      maintenance:
        'Inspección de anclajes perimetrales y posibles deformaciones por socavación extrema en crecidas extraordinarias.',
    },
    installationSteps: [
      { stepNumber: 1, title: 'Perfilado del talud o cauce', simpleDesc: 'Se empareja el terreno y se excavan zanjas arriba y abajo para enterrar los bordes.', techDesc: 'Conformación geométrica del talud/lecho y excavación de trincheras de anclaje en corona y pie.' },
      { stepNumber: 2, title: 'Extendido del geotextil filtro', simpleDesc: 'Se coloca la tela filtrante con buen solape para que el agua no lave la tierra.', techDesc: 'Instalación de geotextil MacTex® con traslapes mínimos de 30–50 cm según dirección del flujo.' },
      { stepNumber: 3, title: 'Armado en sitio de colchonetas', simpleDesc: 'Se abren las unidades y se levantan las divisiones internas cada metro.', techDesc: 'Despliegue y ensamblaje de los compartimientos con alambre o anillos certificados antes de posicionar en el talud.' },
      { stepNumber: 4, title: 'Fijación entre unidades y anclaje', simpleDesc: 'Se amarran unas colchonetas con otras formando una alfombra continua.', techDesc: 'Cosido continuo entre unidades adyacentes y fijación con estacas o trinchera de anclaje cuando el talud lo requiere.' },
      { stepNumber: 5, title: 'Llenado uniforme con piedra', simpleDesc: 'Se llena cada celda dejando la piedra bien apretada hasta el borde.', techDesc: 'Relleno progresivo desde el pie hacia arriba, asegurando sobreelevación mínima (2–3 cm) para compensar acomodo.' },
      { stepNumber: 6, title: 'Cierre de tapa continua', simpleDesc: 'Se coloca y cose la tapa bien firme sobre todos los tabiques internos.', techDesc: 'Cierre y cosido de la tapa a los bordes y diafragmas superiores para garantizar confinamiento rígido del pétreo.' },
    ],
    relatedIds: ['gaviones-caja', 'geotextiles', 'accesorios'],
    galleryPlaceholders: [
      'Foto principal actual: imagen ilustrativa de protección fluvial — Reemplazar con foto real en RD.',
      'Reemplazar con foto real: detalle de colchoneta instalada al pie de puente como delantal antisocavación.',
    ],
    sellerNotes: [
      'A diferencia del gavión caja, la malla de la Colchoneta Reno es más fina (6×8 cm), así que necesita piedra más pequeña (3" a 6"), lo que suele ser más rápido de acomodar.',
      'Siempre ofrece la versión con recubrimiento polímero (PVC/PoliMac®) si el río arrastra arena/grava fuerte o está cerca de la costa.',
    ],
  },
  {
    id: 'terramesh',
    commercialName: 'Sistema Terramesh®',
    genericName: 'Sistema modular de suelo mecánicamente estabilizado con paramento frontal en gavión',
    category: 'Contención',
    applications: ['Muros altos de contención', 'Terraplenes viales', 'Estribos de puentes', 'Ampliación de carreteras'],
    workTypes: ['Carreteras', 'Puentes y alcantarillas', 'Minería', 'Urbanizaciones'],
    imageAlt: 'Diagrama técnico del Sistema Terramesh de suelo reforzado con paramento pétreo',
    diagramType: 'terramesh',
    simple: {
      whatIs:
        'Es un sistema que combina una cara frontal parecida a un gavión con una cola larga de malla que se entierra hacia atrás dentro del relleno compactado, haciendo que la propia tierra compactada ayude a sostener el muro.',
      whatFor:
        'Permite construir muros muy altos en carreteras, puentes y laderas gastando mucha menos piedra y dinero que un muro macizo tradicional.',
      keyBenefits: [
        'Consume solo una franja frontal de piedra (la parte trasera se rellena con suelo seleccionado compactado).',
        'Aguanta alturas grandes donde un muro de concreto saldría sumamente costoso.',
        'Mantiene el aspecto natural de piedra y drena perfectamente el agua.',
        'Soporta asentamientos en terrenos blandos sin fisurarse.',
      ],
      limitations: [
        'Necesita espacio detrás del muro para excavar y tender las colas de refuerzo (típicamente 0.6 a 0.8 veces la altura del muro).',
        'No es recomendable cuando se trabaja pegado a una pared rocosa existente sin espacio para excavar atrás (ahí conviene muro de gravedad o anclajes).',
        'El suelo de relleno estructural debe compactarse por capas y cumplir calidad geotécnica.',
      ],
      drApplications: [
        'Muros altos en autopistas y carreteras de montaña (ej. Circunvalaciones, carreteras hacia el Cibao y Sur).',
        'Terraplenes de aproximación a pasos a desnivel y puentes.',
        'Plataformas industriales y patios de maniobra en terreno inclinado.',
      ],
      maintenance:
        'Verificar que los drenajes superiores (cunetas de coronación) no se tapen para evitar saturación indebida del relleno.',
    },
    technical: {
      whatIs:
        'Elemento prefabricado continuo de malla hexagonal doble torsión (8×10 cm) que integra la fachada de gavión (típicamente 0.5–1.0 m de espesor) y el paño de refuerzo horizontal en un solo componente, combinable con geomallas ParaGrid®/MacGrid® para muros de gran altura.',
      whatFor:
        'Estructuras de Suelo Mecánicamente Estabilizado (MSE) para contención de terraplenes viales, estribos reforzados, rampas de acceso y plataformas en laderas.',
      keyBenefits: [
        'Continuidad mecánica entre la fachada y el refuerzo de suelo (elimina fallas de conexión paramento-refuerzo).',
        'Reducción significativa del volumen de piedra de cantera frente a un gavión de gravedad equivalente.',
        'Ductilidad sísmica superior frente a muros rígidos de concreto armado o paneles prefabricados sin refuerzo continuo.',
        'Excelente drenaje en el plano frontal sin presión hidrostática sobre el paramento.',
      ],
      limitations: [
        'Exige longitud de excavación posterior suficiente para acomodar la longitud de empotramiento del refuerzo.',
        'Requiere relleno estructural granular o friccionante compactado (control de densidad Proctor en obra) y drenaje de trasdós si hay nivel freático.',
        'Diseño obligatorio por ingeniero geotécnico verificando estabilidad interna, externa y global.',
      ],
      drApplications: [
        'Obras de gran altura del MOPC y concesiones viales.',
        'Plataformas de carga en minería y presas de relaves.',
        'Recuperación de vías afectadas por deslizamientos tras huracanes.',
      ],
      specsTable: [
        { param: 'Malla de fachada y cola', value: 'Hexagonal doble torsión 8×10 cm', standard: 'ASTM A975 / EN 10223-3' },
        { param: 'Recubrimiento', value: 'Galmac® + polímero (PVC / PoliMac®) recomendado para vida útil larga', standard: 'ASTM A975 / EN 10244-2' },
        { param: 'Altura típica de módulo frontal', value: '0.50 m o 1.00 m [CONFIRMAR EN CATÁLOGO RD]', standard: 'Catálogo Maccaferri' },
        { param: 'Longitud de cola de refuerzo', value: '3.0 m, 4.0 m, 5.0 m+ (o combinada con geomalla) [COMPLETAR CON CATÁLOGO]', standard: 'Según diseño geotécnico' },
        { param: 'Compactación del relleno', value: 'Capas de 0.25–0.30 m hasta ≥95% Proctor Estándar/Modificado según proyecto', standard: 'ASTM D698 / D1557' },
      ],
      maintenance:
        'Limpieza periódica de cunetas de coronación y subdrenes para mantener el macizo reforzado libre de infiltraciones concentradas.',
    },
    installationSteps: [
      { stepNumber: 1, title: 'Excavación y nivelación de plataforma', simpleDesc: 'Se excava el espacio necesario hacia atrás para apoyar tanto la cara como la cola de malla.', techDesc: 'Preparación de base de cimentación en toda la longitud del refuerzo y colocación de geotextil/subdrenaje si aplica.' },
      { stepNumber: 2, title: 'Armado de la unidad frontal', simpleDesc: 'Se arma la caja delantera y se estira la malla trasera sobre el piso plano.', techDesc: 'Ensamble de la fachada en caja con diafragmas y extensión plana del paño de refuerzo hacia el trasdós.' },
      { stepNumber: 3, title: 'Llenado de piedra en la fachada', simpleDesc: 'Se llena solo la franja delantera con piedra limpia y se coloca geotextil detrás de la piedra.', techDesc: 'Relleno pétreo de la celda frontal con tirantes internos y colocación de geotextil filtro MacTex® en el respaldo de la piedra.' },
      { stepNumber: 4, title: 'Relleno y compactación por capas', simpleDesc: 'Se coloca tierra seleccionada sobre la malla trasera y se compacta con rodillo o pisón.', techDesc: 'Extendido y compactación controlada de relleno estructural sobre el paño de refuerzo (y geomalla secundaria si el diseño lo indica).' },
      { stepNumber: 5, title: 'Colocación del siguiente nivel', simpleDesc: 'Se repite el proceso hacia arriba escalonando o alineando según el plano.', techDesc: 'Montaje de nivel superior cosido al inferior y repetición del ciclo hasta alcanzar la cota final.' },
    ],
    relatedIds: ['geomallas', 'green-terramesh', 'geotextiles'],
    galleryPlaceholders: [
      'Reemplazar con foto real: vista de obra con muro Terramesh® en ejecución mostrando cola de malla y relleno compactado.',
      'Reemplazar con foto real: muro Terramesh® terminado en carretera o paso elevado en RD.',
    ],
    sellerNotes: [
      'Cuando un cliente te pida un muro de gaviones de más de 4 o 5 metros de altura, muéstrale que Terramesh® suele bajar muchísimo el costo de piedra y transporte frente a un gavión macizo.',
      'Recuerda validar con el ingeniero si hay espacio detrás para excavar las colas (0.7H aprox.).',
    ],
  },
  {
    id: 'green-terramesh',
    commercialName: 'Green Terramesh® (Terramesh Verde)',
    genericName: 'Sistema de suelo reforzado con paramento inclinado vegetado para muros verdes',
    category: 'Contención',
    applications: ['Muros verdes y paisajismo', 'Taludes viales ecológicos', 'Resorts y hoteles', 'Integración ambiental'],
    workTypes: ['Edificaciones y hoteles', 'Carreteras', 'Urbanizaciones', 'Minería'],
    imagePath: '/src/assets/images/green_terramesh_highway_slope_1796647793443.jpg',
    imageAlt: 'Talud estabilizado con sistema Green Terramesh vegetado junto a carretera costera',
    diagramType: 'greenterramesh',
    simple: {
      whatIs:
        'Es la versión ecológica del Terramesh®: en lugar de piedra al frente, tiene una cara inclinada recubierta con malla y manta retenedora donde se siembra grama o vegetación para que el muro termine luciendo como una loma verde.',
      whatFor:
        'Sostiene taludes empinados en carreteras, hoteles y urbanizaciones donde se busca resistencia estructural pero con acabado natural de jardín en vez de concreto o piedra gris.',
      keyBenefits: [
        'Se cubre completamente de vegetación tropical (ideal para hoteles, residenciales y carreteras panorámicas).',
        'No necesita piedra cara de frente, solo tierra vegetal en la cara y suelo compactado atrás.',
        'Reduce el calor reflejado (efecto isla de calor) frente a muros grises de concreto.',
        'Excelente estabilidad estructural con ángulo inclinado configurable (típicamente 45° a 70°).',
      ],
      limitations: [
        'Requiere riego o temporada de lluvia inicial hasta que la vegetación prenda y cubra la cara.',
        'No es adecuado en zonas permanentemente sumergidas bajo corrientes rápidas de ríos (ahí usar piedra con Terramesh® o Reno®).',
        'En clima muy seco (ej. partes del Suroeste) debe elegirse vegetación nativa resistente a sequía o sistema de riego.',
      ],
      drApplications: [
        'Taludes paisajísticos en hoteles y villas de Punta Cana, Bávaro, Casa de Campo, Samaná y Puerto Plata.',
        'Cortes y terraplenes verdes en carreteras turísticas y circunvalaciones.',
        'Rehabilitación ambiental de taludes en minas (Bonao, Cotuí).',
      ],
      maintenance:
        'Riego durante los primeros meses de establecimiento vegetal y poda ocasional según diseño paisajístico.',
    },
    technical: {
      whatIs:
        'Módulo preensamblado de suelo reforzado con fachada inclinada (ángulos estándar comúnmente 45°, 60° o 70°) conformada por malla doble torsión reforzada con geomanta/geoestera frontal preinstalada y puntales metálicos triangulares.',
      whatFor:
        'Estabilización de taludes empinados y muros de contención vegetados que requieren integración paisajística o mitigación de impacto visual manteniendo factores de seguridad geotécnicos altos.',
      keyBenefits: [
        'Cara frontal pre-equipada con manta de retención de finos (ej. geomanta o fibra biodegradable/sintética) que retiene el suelo orgánico hasta el enraizamiento.',
        'Ligereza y velocidad de montaje: los módulos llegan plegados con puntales de ángulo fijo listos para abrir y asegurar.',
        'Combinable con geomallas ParaGrid® o MacGrid® para grandes alturas de diseño.',
        'Acero con Galmac® + polímero de alta durabilidad bajo cobertura vegetal.',
      ],
      limitations: [
        'No diseñado para exposición continua a flujo hidráulico de alta velocidad en el pie sin protección de piedra/colchoneta previa.',
        'El éxito estético depende de la selección agronómica de semillas, hidrosiembra o tepes adaptados al microclima local.',
        'Requiere espacio posterior para la longitud de refuerzo y compactación de capas.',
      ],
      drApplications: [
        'Taludes viales de acceso a zonas costeras y montañosas.',
        'Terrazas escalonadas con cobertura verde en proyectos turísticos y residenciales de lujo.',
        'Cierre ambiental de escombreras mineras y canteras.',
      ],
      specsTable: [
        { param: 'Ángulos de paramento estándar', value: 'Típicamente 45°, 60° o 70° [CONFIRMAR DISPONIBILIDAD RD]', standard: 'Catálogo Maccaferri' },
        { param: 'Malla estructural', value: 'Doble torsión 8×10 cm con Galmac® + PVC/PoliMac®', standard: 'ASTM A975 / EN 10223-3' },
        { param: 'Componente retenedor frontal', value: 'Geomanta / manta antierosión incorporada de fábrica', standard: 'Catálogo Maccaferri' },
        { param: 'Altura de módulo', value: 'Aprox. 0.50 – 0.70 m según ángulo [COMPLETAR CON CATÁLOGO]', standard: 'Catálogo Maccaferri' },
        { param: 'Métodos de revegetación', value: 'Hidrosiembra, siembra directa con suelo orgánico, esquejes o grama en tepes', standard: 'Práctica agronómica' },
      ],
      maintenance:
        'Asegurar humedad durante la germinación inicial (primeras 6–12 semanas); luego mantenimiento mínimo de jardinería.',
    },
    installationSteps: [
      { stepNumber: 1, title: 'Despliegue y fijación de puntales', simpleDesc: 'Se abre la unidad en el piso y se colocan las varillas triangulares que dan la inclinación.', techDesc: 'Apertura de módulos Green Terramesh® y aseguramiento de los tirantes triangulares internos según ángulo de diseño.' },
      { stepNumber: 2, title: 'Alineación del frente', simpleDesc: 'Se colocan los módulos en fila bien alineados y cosidos unos con otros.', techDesc: 'Alineación topográfica de la primera hilada y cosido continuo entre módulos contiguos.' },
      { stepNumber: 3, title: 'Colocación de tierra vegetal al frente', simpleDesc: 'En los primeros 20-30 cm pegados a la malla frontal se pone tierra negra fértil con abono.', techDesc: 'Colocación de sustrato orgánico vegetal en la zona frontal tras la geomanta retenedora.' },
      { stepNumber: 4, title: 'Relleno estructural y compactación', simpleDesc: 'Detrás de la tierra vegetal se rellena con material granular compactado por capas.', techDesc: 'Extendido y compactación controlada de relleno estructural sobre el paño de refuerzo hasta nivel superior del módulo.' },
      { stepNumber: 5, title: 'Siembra o hidrosiembra', simpleDesc: 'Se siembra grama o se aplica hidrosiembra en la cara inclinada para que reverdezca.', techDesc: 'Aplicación de hidrosiembra, semillas nativas o tepes a medida que avanzan los niveles o al concluir el muro.' },
    ],
    relatedIds: ['terramesh', 'geoesteras-macmat', 'geomallas'],
    galleryPlaceholders: [
      'Foto principal actual: imagen ilustrativa de talud vegetado — Reemplazar con foto real en RD.',
      'Reemplazar con foto real: comparativa recién instalado vs. 6 meses después completamente verde.',
    ],
    sellerNotes: [
      'A arquitectos y desarrolladores hoteleros en Punta Cana o Samaná les encanta porque reemplaza paredes grises de concreto por taludes verdes vivos.',
      'Menciona siempre que si el proyecto tiene época seca, hay que incluir hidrosiembra o riego temporal los primeros 60 días.',
    ],
  },
  {
    id: 'geomallas',
    commercialName: 'Geomallas (MacGrid® / ParaGrid® / ParaLink®)',
    genericName: 'Estructuras poliméricas de refuerzo de suelos para carreteras, bases y muros',
    category: 'Geosintéticos',
    applications: ['Refuerzo de bases viales', 'Suelos blandos', 'Muros de suelo reforzado', 'Patios de contenedores'],
    workTypes: ['Carreteras', 'Urbanizaciones', 'Minería', 'Puertos y logística'],
    imageAlt: 'Representación técnica de geomalla biaxial/uniaxial trabajando dentro de base vial y muro reforzado',
    diagramType: 'geogrid',
    simple: {
      whatIs:
        'Son mallas plásticas de ingeniería muy resistentes (parecidas a una rejilla rígida o tejida) que se colocan entre capas de grava o tierra para darle fuerza de tensión al suelo.',
      whatFor:
        'Evitan que las calles y parqueos se hundan sobre suelos blandos o fangosos, permiten ahorrar espesor de material de relleno y refuerzan muros altos.',
      keyBenefits: [
        'Aumentan la capacidad de carga de carreteras y caminos sobre barro o arcilla blanda.',
        'Reducen el espesor de grava importada necesaria, ahorrando camiones y tiempo.',
        'Alargan la vida útil del pavimento disminuyendo baches y roderas.',
        'Resisten la humedad del suelo sin oxidarse.',
      ],
      limitations: [
        'No deben quedar expuestas al sol de forma permanente (el relleno debe cubrirlas pronto).',
        'No reemplazan a un geotextil si el problema principal es separación de lodo fino con grava limpia (a menudo trabajan juntos o con geotextil compuesto).',
        'Elegir biaxial vs. uniaxial depende de si el esfuerzo viene en todas direcciones (vías) o en una dirección principal (muros).',
      ],
      drApplications: [
        'Caminos y carreteras sobre arcillas expansivas o suelos blandos del Cibao, Bajo Yuna y zonas costeras.',
        'Plataformas portuarias, naves industriales y patios de carga pesada.',
        'Refuerzo interno de muros Terramesh® y taludes altos.',
      ],
      maintenance:
        'No requieren mantenimiento una vez cubiertas dentro de la estructura del pavimento o muro.',
    },
    technical: {
      whatIs:
        'Geosintéticos planos con aberturas regulares fabricados en poliéster de alta tenacidad recubierto (ej. ParaGrid®, ParaLink®, MacGrid® WG) o polipropileno/fibra de vidrio (MacGrid® EG/AR), diseñados para trabazón mecánica con agregados y transferencia de esfuerzos de tracción.',
      whatFor:
        'Estabilización de subrasantes blandas, reducción de espesores de capa base granular, refuerzo de sobrecapas asfálticas (control de reflexión de fisuras) y refuerzo primario de taludes y muros MSE.',
      keyBenefits: [
        'Interacción mecánica directa (traba de agregado en aberturas o fricción superficial) que confina lateralmente el material granular.',
        'Amplia gama de resistencias a la tracción (desde estabilización biaxial hasta ultra-altas resistencias uniaxiales como ParaLink®).',
        'Baja fluencia (creep) bajo cargas sostenidas a largo plazo en líneas de poliéster revestido.',
        'Compatibilidad con programas de diseño geotécnico Maccaferri (ej. MacStars®).',
      ],
      limitations: [
        'Exposición UV limitada durante instalación; cubrir dentro del plazo recomendado por ficha técnica.',
        'Exige especificación correcta de factores de reducción (daño de instalación, fluencia, degradación química/biológica).',
        'Sobre subrasantes muy blandas (CBR < 2–3%) se recomienda acompañar con geotextil separador MacTex®.',
      ],
      drApplications: [
        'Mejoramiento de subrasantes en carreteras nacionales y vías rurales agrícolas.',
        'Patios logísticos y zonas francas en Santo Domingo, Santiago, Haina y Caucedo.',
        'Refuerzo basal de terraplenes sobre suelos compresibles o turbas costeras.',
      ],
      specsTable: [
        { param: 'Líneas principales', value: 'MacGrid® WG (PET tejido), MacGrid® EG (PP biaxial), ParaGrid® / ParaLink® (tiras PET en vaina PE)', standard: 'Catálogo Maccaferri' },
        { param: 'Tipo de esfuerzo', value: 'Biaxial (vías/plataformas) | Uniaxial (muros y taludes) | Fibra de vidrio (asfalto)', standard: 'ASTM D6637 / ISO 10319' },
        { param: 'Resistencia nominal a tracción', value: 'Desde ~20 kN/m hasta >1000 kN/m según serie [COMPLETAR CON CATÁLOGO]', standard: 'ASTM D6637' },
        { param: 'Ancho y largo de rollo', value: '[COMPLETAR CON CATÁLOGO según modelo disponible en RD]', standard: 'Catálogo Maccaferri' },
        { param: 'Vida útil en suelo', value: 'Diseños estructurales hasta 60–120 años según polímero y pH del suelo [CONFIRMAR]', standard: 'ISO/TR 20432' },
      ],
      maintenance:
        'Ninguno una vez confinada y compactada dentro del paquete estructural.',
    },
    installationSteps: [
      { stepNumber: 1, title: 'Limpieza de subrasante', simpleDesc: 'Se retiran troncos, piedras filosas y se nivela el terreno base.', techDesc: 'Desbroce y perfilado de subrasante eliminando objetos punzantes; colocación de geotextil separador si CBR es muy bajo.' },
      { stepNumber: 2, title: 'Desenrollado en dirección de carga', simpleDesc: 'Se estira el rollo bien tenso sin arrugas en el sentido que indica el plano.', techDesc: 'Extendido longitudinal en dirección principal de esfuerzo (muros) o eje vial, respetando traslapes especificados.' },
      { stepNumber: 3, title: 'Fijación temporal y traslape', simpleDesc: 'Se sujeta con grapas o un poco de grava para que el viento o los camiones no la muevan.', techDesc: 'Traslape mínimo de 30–60 cm en vías (sin traslape en dirección primaria de muro) y fijación con pines o lastre.' },
      { stepNumber: 4, title: 'Vertido y compactación del agregado', simpleDesc: 'El equipo empuja la grava hacia adelante sin rodar directamente sobre la malla desnuda.', techDesc: 'Avance de equipo sobre capa mínima de 15–20 cm de material granular suelto antes de compactar; prohibido tránsito directo sobre geomalla.' },
    ],
    relatedIds: ['geotextiles', 'terramesh', 'green-terramesh'],
    galleryPlaceholders: [
      'Reemplazar con foto real: rollos de geomalla extendidos en base de carretera o parqueo en RD.',
      'Reemplazar con foto real: colocación de agregado sobre geomalla biaxial en suelo blando.',
    ],
    sellerNotes: [
      'Si el contratista está rellenando un lodazal votando camión tras camión de caliche que se lo traga el barro, la combinación Geotextil + Geomalla le ahorra dinero real desde el primer día.',
      'Siempre pregunta: ¿Es para carretera/parqueo (biaxial), muro (uniaxial) o bacheo/repavimentación asfáltica (fibra de vidrio)?',
    ],
  },
  {
    id: 'geotextiles',
    commercialName: 'Geotextiles MacTex®',
    genericName: 'Telas geotécnicas permeables para separación, filtración y drenaje de suelos',
    category: 'Geosintéticos',
    applications: ['Filtro tras gaviones', 'Drenajes franceses', 'Separación de suelos', 'Protección de geomembranas'],
    workTypes: ['Carreteras', 'Ríos y cañadas', 'Edificaciones y hoteles', 'Minería'],
    imageAlt: 'Esquema técnico de geotextil no tejido actuando como filtro permeable entre suelo y piedra',
    diagramType: 'geotextile',
    simple: {
      whatIs:
        'Es una tela técnica muy resistente (tejida o tipo fieltro no tejido) que deja pasar el agua sin taparse, pero impide que la tierra o el lodo se mezclen con la piedra o se escapen.',
      whatFor:
        'Es indispensable detrás de gaviones y debajo de colchonetas, en drenajes de canchas o sótanos, y debajo de calles para que el barro no contamine la grava buena.',
      keyBenefits: [
        'Evita que la lluvia lave la tierra detrás de los muros y los haga colapsar o hundirse.',
        'Sustituye capas gruesas de arena y grava graduada de filtro con instalación rapidísima.',
        'Mantiene limpias las piedras de drenajes franceses y carreteras.',
        'Viene en varios gramajes según el peso de las piedras o el trabajo a realizar.',
      ],
      limitations: [
        'No debe dejarse al sol directo durante semanas (los rayos UV degradan el polímero).',
        'Usar un gramaje demasiado liviano debajo de piedras grandes y angulares puede rasgarlo al tirar la piedra.',
        'En suelos muy arcillosos con partículas ultra finas o flujo bidireccional hay que verificar la abertura de poro (AOS) para evitar colmatación.',
      ],
      drApplications: [
        'Filtro obligatorio en todos los proyectos de gaviones y colchonetas Reno® en RD.',
        'Subdrenajes en carreteras, estadios, campos de golf y parqueos en zonas lluviosas.',
        'Separación de subrasante arcillosa y base granular en urbanizaciones.',
      ],
      maintenance:
        'No requiere mantenimiento una vez cubierto correctamente por el relleno o estructura.',
    },
    technical: {
      whatIs:
        'Geotextiles no tejidos punzonados por agujas (series MacTex® N / H en polipropileno o poliéster) y geotextiles tejidos de alto módulo (MacTex® W), formulados para funciones de filtración hidráulica, separación mecánica, drenaje en el plano y protección.',
      whatFor:
        'Reemplazo técnico de filtros granulares tradicionales en obras hidráulicas y de contención, separación subrasante-subbase, subdrenajes pluviales y protección mecánica de láminas impermeables.',
      keyBenefits: [
        'Permeabilidad normal al plano elevada con tamaño de abertura aparente (AOS) calibrado para retener partículas de suelo sin taponarse.',
        'Alta resistencia al punzonamiento CBR y rasgado trapezoidal para soportar caída de piedra controlada.',
        'Inercia química frente a suelos alcalinos y ácidos comunes en obra civil.',
        'Uniformidad industrial verificable mediante ensayos ASTM/ISO por lote.',
      ],
      limitations: [
        'Sensibilidad a radiación UV prolongada: cubrir dentro de 14–30 días máximo según ficha técnica.',
        'No cumple función de refuerzo estructural primario de muros altos (para ello usar geomallas o geotextiles tejidos de alta tenacidad certificados).',
        'En contacto con enrocado pesado (escollera) requiere alto gramaje (≥300–500 g/m² según peso de roca) o capa intermedia.',
      ],
      drApplications: [
        'Respaldo filtrante de muros de gaviones y revestimientos Reno®.',
        'Trincheras drenantes en taludes saturados de la Cordillera Central y Nordeste.',
        'Capas de protección en rellenos sanitarios y depósitos mineros.',
      ],
      specsTable: [
        { param: 'Tipos principales', value: 'MacTex® N / H (No tejido) y MacTex® W (Tejido)', standard: 'Catálogo Maccaferri' },
        { param: 'Polímero', value: 'Polipropileno (PP) o Poliéster (PET) virgen estabilizado UV', standard: 'ASTM D4355' },
        { param: 'Masa por unidad de área (gramaje)', value: 'Típicamente 130 a 500+ g/m² (ej. 150–200 g/m² usual en gaviones estándar) [CONFIRMAR STOCK RD]', standard: 'ASTM D5261 / ISO 9864' },
        { param: 'Resistencia al punzonamiento CBR', value: '[COMPLETAR CON CATÁLOGO según modelo MacTex®]', standard: 'ASTM D6241 / ISO 12236' },
        { param: 'Tamaño de abertura aparente (AOS)', value: '[COMPLETAR CON CATÁLOGO según modelo MacTex®]', standard: 'ASTM D4751' },
      ],
      maintenance:
        'Proteger de exposición solar y daños mecánicos antes del tapado; sin mantenimiento posterior en servicio.',
    },
    installationSteps: [
      { stepNumber: 1, title: 'Retiro de aristas cortantes', simpleDesc: 'Se alisa el terreno quitando raíces o piedras muy filosas que puedan romper la tela.', techDesc: 'Preparación superficial libre de irregularidades abruptas o elementos punzantes.' },
      { stepNumber: 2, title: 'Despliegue sin tensión excesiva', simpleDesc: 'Se coloca pegado al terreno o detrás del muro sin dejar bolsas de aire.', techDesc: 'Extendido holgado en contacto íntimo con el suelo natural para evitar puenteos al cargar la piedra.' },
      { stepNumber: 3, title: 'Traslape o costura', simpleDesc: 'Se montan un paño sobre otro al menos 30 centímetros (o más bajo agua).', techDesc: 'Solape mínimo 30–50 cm (hasta 100 cm bajo agua o suelos muy blandos) o unión cosida según especificación.' },
      { stepNumber: 4, title: 'Tapado cuidadoso', simpleDesc: 'Se cubre rápido con grava o piedra sin dejarlo meses al sol.', techDesc: 'Colocación de material granular o relleno evitando caída libre de roca pesada desde gran altura.' },
    ],
    relatedIds: ['gaviones-caja', 'colchonetas-reno', 'geomallas'],
    galleryPlaceholders: [
      'Reemplazar con foto real: rollo de geotextil MacTex® instalado detrás de un muro de gaviones.',
      'Reemplazar con foto real: construcción de trinchera de subdrenaje envuelta en geotextil.',
    ],
    sellerNotes: [
      'Es el producto de venta cruzada más fácil y necesario: el 95% de las cotizaciones de gaviones y colchonetas deben llevar geotextil MacTex®.',
      'No vendas "la tela más barata" si van a tirar piedra grande encima; sube a gramaje de 200 g/m² o superior según tamaño de roca.',
    ],
  },
  {
    id: 'geoceldas',
    commercialName: 'Geoceldas y Confinamiento Celular (MacWeb® / Sistemas Celulares)',
    genericName: 'Paneles celulares tridimensionales tipo panal para confinamiento de grava, suelo o concreto',
    category: 'Geosintéticos',
    applications: ['Caminos rurales y accesos', 'Protección superficial de taludes', 'Canales con relleno vegetal o concreto', 'Patios en suelo blando'],
    workTypes: ['Carreteras', 'Agricultura', 'Urbanizaciones', 'Minería'],
    imageAlt: 'Diagrama de geocelda tridimensional tipo panal confinando relleno granular sobre talud o camino',
    diagramType: 'geocells',
    simple: {
      whatIs:
        'Es una estructura plegable hecha de tiras plásticas soldadas que, al abrirse en obra, forma un panal de abejas tridimensional donde se mete grava, tierra vegetal o concreto.',
      whatFor:
        'Impide que la grava se riegue a los lados en caminos de tierra o rampas empinadas, y sujeta la tierra negra sobre taludes inclinados donde normalmente la lluvia se la llevaría.',
      keyBenefits: [
        'Permite construir caminos firmes usando piedra local o caliche de menor calidad.',
        'Evita roderas y deslaves en pendientes fuertes de fincas, minas o proyectos ecoturísticos.',
        'Se transporta plegada ocupando poquísimo espacio en camión y se abre rápido.',
        'Sirve tanto para taludes verdes (con tierra negra) como para canales (rellena de concreto o grava).',
      ],
      limitations: [
        'Consultar disponibilidad y tiempo de entrega en República Dominicana antes de comprometer cronogramas urgentes [VERIFICAR STOCK RD].',
        'En taludes muy empinados necesita estacas en J o tendones de anclaje en la parte superior para no deslizarse por su propio peso.',
        'No sustituye un muro de contención estructural profundo si el deslizamiento viene desde abajo del talud.',
      ],
      drApplications: [
        'Caminos de acceso en montañas, fincas agrícolas y parques eólicos/solares.',
        'Control de erosión en taludes de carreteras o canales revestidos in situ.',
        'Estacionamientos ecológicos permeables con grava o grama.',
      ],
      maintenance:
        'Revisión ocasional del relleno en zonas de tráfico pesado o canales después de tormentas.',
    },
    technical: {
      whatIs:
        'Sistema de confinamiento celular tridimensional fabricado a partir de tiras de polietileno de alta densidad (HDPE) o aleación polimérica texturizada/perforada, unidas por soldadura ultrasónica para formar celdas expandibles.',
      whatFor:
        'Confinamiento lateral de suelos granulares en capas de soporte vial, protección superficial de taludes vegetados o revestidos con hormigón y estabilización de canales con pendientes moderadas a altas.',
      keyBenefits: [
        'Efecto colchón rígido: distribuye cargas verticales en una mayor área reduciendo presiones sobre la subrasante.',
        'Paredes perforadas y texturizadas que aumentan la fricción celda-relleno y permiten drenaje lateral entre celdas.',
        'Alta resistencia química y estabilización UV (negro de humo) en variantes de HDPE.',
        'Versatilidad de relleno: agregado triturado, suelo local, tierra fértil o concreto bombeado.',
      ],
      limitations: [
        'Disponibilidad en el mercado dominicano sujeta a inventario o importación por pedido [COMPLETAR DISPONIBILIDAD RD].',
        'Requiere estacas de anclaje o tendones poliméricos en taludes con inclinación superior al ángulo de fricción interfaz.',
        'Soluciones de erosión superficial deben evaluarse frente a MacMat® según inclinación y costo por m².',
      ],
      drApplications: [
        'Caminos internos en minas (Bonao, Cotuí, Pedernales) y parques renovables.',
        'Rampas de acceso en zonas rurales montañosas.',
        'Canales de drenaje revestidos sin necesidad de formaleta compleja.',
      ],
      specsTable: [
        { param: 'Material', value: 'HDPE virgen / aleación polimérica estabilizada UV', standard: 'ASTM D1505 / D5199' },
        { param: 'Altura de celda usual', value: '75 mm, 100 mm, 150 mm, 200 mm [COMPLETAR CON CATÁLOGO]', standard: 'Catálogo Maccaferri' },
        { param: 'Resistencia de soldadura al pelado', value: '[COMPLETAR CON CATÁLOGO según altura de celda]', standard: 'ASTM D6392 / USACE' },
        { param: 'Perforaciones en pared', value: 'Sí (para drenaje y fricción en taludes y bases)', standard: 'Catálogo técnico' },
        { param: 'Disponibilidad en RD', value: '[COMPLETAR: Stock local o bajo pedido de importación]', standard: 'Distribuidor RD' },
      ],
      maintenance:
        'Reposición puntual de relleno granular si ocurren sobre-cargas excepcionales antes de consolidación o en canales no cementados.',
    },
    installationSteps: [
      { stepNumber: 1, title: 'Nivelación y capa separadora', simpleDesc: 'Se empareja el terreno y se tiende geotextil debajo si el suelo es lodoso.', techDesc: 'Preparación de subrasante/talud y colocación de geotextil MacTex® separador cuando se requiera.' },
      { stepNumber: 2, title: 'Expansión y estacado', simpleDesc: 'Se estira el panel como un acordeón y se clavan estacas en los bordes.', techDesc: 'Despliegue uniforme de secciones manteniendo apertura nominal y fijación con estacas J o tendones según inclinación.' },
      { stepNumber: 3, title: 'Unión entre paneles', simpleDesc: 'Se engrapan o amarran los bordes de un panel con el siguiente.', techDesc: 'Engrapado neumático o unión mecánica de celdas perimetrales entre paneles adyacentes.' },
      { stepNumber: 4, title: 'Relleno y compactación', simpleDesc: 'Se llenan las celdas desde arriba (o hacia adelante en caminos) dejando unos centímetros extra y se compacta.', techDesc: 'Llenado con sobreelevación de 2–5 cm para proteger bordes superiores antes de compactar con rodillo/placa.' },
    ],
    relatedIds: ['geotextiles', 'geomallas', 'geoesteras-macmat'],
    galleryPlaceholders: [
      'Reemplazar con foto real: panel de geocelda expandido con estacas antes de rellenar.',
      'Reemplazar con foto real: camino o talud estabilizado con geoceldas.',
    ],
    sellerNotes: [
      'Verifica siempre tiempo de entrega si no hay stock en almacén de RD.',
      'Compara costo vs. geomalla + geotextil en vías, o vs. MacMat® en taludes vegetados para dar la opción más rentable al cliente.',
    ],
  },
  {
    id: 'geoesteras-macmat',
    commercialName: 'Mantas y Geoesteras Antierosión (MacMat® / MacMat® R)',
    genericName: 'Mantas tridimensionales poliméricas (con o sin malla de acero) para control de erosión y revegetación',
    category: 'Control de Erosión',
    applications: ['Protección contra lluvia en taludes', 'Revegetación de cortes', 'Canales de drenaje menores', 'Taludes mineros'],
    workTypes: ['Carreteras', 'Edificaciones y hoteles', 'Minería', 'Agricultura'],
    imageAlt: 'Corte de talud cubierto con geoestera tridimensional MacMat reteniendo suelo y raíces',
    diagramType: 'macmat',
    simple: {
      whatIs:
        'Es una alfombra gruesa y esponjosa de filamentos plásticos (como un estropajo grueso de ingeniería) que se fija sobre el talud para atrapar la tierra y las semillas hasta que la grama crezca y agarre firme con sus raíces.',
      whatFor:
        'Evita que los aguaceros fuertes abran zanjas (cárcavas) en taludes recién cortados de carreteras, residenciales o fincas, y ayuda a que el talud se ponga verde rápido.',
      keyBenefits: [
        'Protege el talud desde el primer día antes de que nazca la grama.',
        'La versión reforzada MacMat® R lleva malla metálica integrada para taludes más inclinados o con piedras sueltas.',
        'Más económica y rápida de poner que fundir concreto lanzado en taludes donde el terreno es estable pero se erosiona por lluvia.',
        'Aumenta muchísimo la resistencia de las raíces de la grama contra la escorrentía.',
      ],
      limitations: [
        'No detiene deslizamientos profundos de tierra ni empujes grandes de terreno (solo controla la erosión superficial y pequeños desprendimientos en versión R).',
        'Si el talud es pura roca lisa sin tierra ni agua, no crecerá vegetación (mejor malla rockfall).',
        'Debe quedar bien pegada al terreno (sin bolsones de aire) y anclada con zanja arriba.',
      ],
      drApplications: [
        'Cortes de carretera en autopistas y vías turísticas (Samaná, Duarte, El Seibo, Barahona).',
        'Revegetación de taludes en hoteles y proyectos inmobiliarios.',
        'Estabilización ambiental de taludes en zonas mineras (Cotuí, Bonao).',
      ],
      maintenance:
        'Riego inicial en época seca si se sembró vegetación; revisar anclajes tras las primeras lluvias intensas.',
    },
    technical: {
      whatIs:
        'Geomanta tridimensional extruida de filamentos de polipropileno/poliamida enredados térmicamente (MacMat®), y su variante compuesta reforzada en fábrica con malla hexagonal de doble torsión de acero Galmac®/polímero (MacMat® R) para mayor resistencia a tracción y punzonamiento.',
      whatFor:
        'Control de erosión laminar y por surcos en taludes de suelo, refuerzo radicular de vegetación permanente, revestimiento de cunetas/canales de velocidad moderada y estabilización cortical de taludes empinados (MacMat® R).',
      keyBenefits: [
        'Alto porcentaje de vacíos (>90%) que retiene suelo vegetal y semillas mientras permite el paso libre de raíces.',
        'MacMat® R aporta resistencia mecánica a la tracción longitudinal para taludes empinados o con riesgo de deslizamiento superficial.',
        'Estabilización contra rayos UV para proteger la matriz hasta la cobertura vegetal total.',
        'Compatibilidad directa con hidrosiembra mecánica o siembra manual.',
      ],
      limitations: [
        'No sustituye estructuras de contención en fallas profundas (requiere análisis de estabilidad global del talud).',
        'En canales con flujo continuo de muy alta velocidad o arrastre de grava pesada debe evaluarse Colchoneta Reno®.',
        'Contacto continuo con el terreno es crítico: el agua corriendo por debajo de la manta levantará el suelo.',
      ],
      drApplications: [
        'Protección cortical de taludes viales expuestos a lluvias tropicales intensas.',
        'Rehabilitación verde de bermas mineras y taludes de presas.',
        'Control de erosión en canales perimetrales de agricultura y urbanizaciones.',
      ],
      specsTable: [
        { param: 'Versiones', value: 'MacMat® (geomanta pura) | MacMat® R (reforzada con malla doble torsión)', standard: 'Catálogo Maccaferri' },
        { param: 'Espesor nominal', value: 'Aprox. 10–20 mm según modelo [COMPLETAR CON CATÁLOGO]', standard: 'ASTM D6525' },
        { param: 'Resistencia a tracción (MacMat® / MacMat® R)', value: '[COMPLETAR CON CATÁLOGO según serie]', standard: 'ASTM D6818 / ASTM A975' },
        { param: 'Ancho de rollo típico', value: '2.0 m [CONFIRMAR STOCK RD]', standard: 'Catálogo Maccaferri' },
        { param: 'Anclaje requerido', value: 'Zanja superior + pines metálicos en U o pernos en versión R', standard: 'Guía de instalación' },
      ],
      maintenance:
        'Verificar germinación y cubrir zonas desnudas si hubo lluvias extremas en el primer mes.',
    },
    installationSteps: [
      { stepNumber: 1, title: 'Perfilado fino del talud', simpleDesc: 'Se alisa el talud quitando surcos viejos, raíces salientes y piedras sueltas.', techDesc: 'Limpieza de derrubios y emparejado superficial para garantizar contacto íntimo terreno-geomanta.' },
      { stepNumber: 2, title: 'Zanja de anclaje en corona', simpleDesc: 'Se cava una zanjita arriba del talud para enterrar el inicio del rollo.', techDesc: 'Excavación de trinchera superior (~30×30 cm) donde se ancla y entierra el extremo inicial del rollo.' },
      { stepNumber: 3, title: 'Despliegue y fijación con pines', simpleDesc: 'Se desenrolla de arriba hacia abajo y se clavan ganchos metálicos en forma de U.', techDesc: 'Extendido en dirección de máxima pendiente con traslapes de 10–15 cm y fijación con grapas/pines según patrón.' },
      { stepNumber: 4, title: 'Siembra o relleno de tierra vegetal', simpleDesc: 'Se aplica tierra cernida e hidrosiembra para que la grama nazca a través de la manta.', techDesc: 'Aplicación de hidrosiembra (antes o después según pendiente) y relleno superficial de huecos con sustrato orgánico.' },
    ],
    relatedIds: ['green-terramesh', 'proteccion-taludes-rockfall', 'accesorios'],
    galleryPlaceholders: [
      'Reemplazar con foto real: instalación de MacMat® con pines sobre talud vial en RD.',
      'Reemplazar con foto real: talud revegetado cubierto de grama tras aplicar MacMat®.',
    ],
    sellerNotes: [
      'Excelente alternativa técnica frente al "hormigón proyectado/lanzado" cuando el talud no está fallando profundo sino erosionándose por la lluvia.',
      'Si el talud es muy parado (>45°–50°) o tiene fragmentos de roca sueltos, sube automáticamente a MacMat® R.',
    ],
  },
  {
    id: 'proteccion-taludes-rockfall',
    commercialName: 'Mallas y Barreras Contra Caída de Rocas (Steelgrid® / Rockfall)',
    genericName: 'Mallas metálicas de alta resistencia, cortinas de guiado y barreras dinámicas contra desprendimientos rocosos',
    category: 'Caída de Rocas',
    applications: ['Cortes rocosos de carreteras', 'Acantilados y túneles', 'Canteras y minas', 'Protección de edificaciones al pie de cerros'],
    workTypes: ['Carreteras', 'Minería', 'Puentes y alcantarillas'],
    imagePath: '/src/assets/images/rockfall_mesh_mountain_road_1796647794244.jpg',
    imageAlt: 'Malla de acero de alta resistencia anclada sobre corte rocoso de carretera de montaña',
    diagramType: 'rockfall',
    simple: {
      whatIs:
        'Son mallas de acero sumamente fuertes (reforzadas con cables) y cercas especiales con amortiguadores que se anclan a la montaña para sostener piedras flojas o atrapar rocas que caen antes de que lleguen a la carretera.',
      whatFor:
        'Protegen vehículos, trabajadores y edificios debajo de laderas de piedra fracturada donde caen rocas con las lluvias o temblores.',
      keyBenefits: [
        'Evitan cierres de carreteras y accidentes graves por caída de piedras.',
        'Hay soluciones pegadas a la roca (para que no se desprenda) y barreras dinámicas abajo (para frenar bloques que ya vienen rodando).',
        'No requieren dinamitar ni cortar toda la montaña, ni afean con muros enormes de concreto.',
        'Se pueden instalar sin cerrar por completo la vía durante meses.',
      ],
      limitations: [
        'Requiere siempre estudio geológico/geotécnico de trayectorias de rocas y tamaño de bloques antes de especificar.',
        'Las barreras dinámicas necesitan espacio libre de deformación detrás de la cerca (elongación al impacto) y mantenimiento si detienen un bloque grande.',
        'No detienen grandes deslizamientos rotacionales de toda una ladera de tierra (solo bloques/cuñas rocosas y desprendimientos superficiales).',
      ],
      drApplications: [
        'Cortes calizos y rocosos en autopistas de montaña (ej. Ocoa, Constanza, Jarabacoa, Samaná, Barahona).',
        'Frentes de explotación y accesos en minas y canteras.',
        'Bocas de túneles, estribos de puentes en gargantas de ríos y proyectos costeros bajo farallones.',
      ],
      maintenance:
        'Inspección tras sismos o huracanes y limpieza de escombros acumulados al pie de cortinas o en barreras dinámicas.',
    },
    technical: {
      whatIs:
        'Sistemas activos (mallas de doble torsión reforzadas con cables de acero integrados tipo Steelgrid® o paneles de cable/anillos con pernos de anclaje) y sistemas pasivos (cortinas simples de guiado y barreras dinámicas certificadas de absorción de energía desde ~100 hasta >5000 kJ).',
      whatFor:
        'Mitigación de riesgos por caída de rocas mediante estabilización superficial anclada (sistemas activos), conducción controlada al pie del talud (cortinas) o intercepción de bloques con alta energía cinética (barreras dinámicas).',
      keyBenefits: [
        'Steelgrid® combina malla doble torsión con cables de acero longitudinales tejidos en fábrica, ofreciendo alta resistencia a tracción y punzonamiento con baja deformabilidad.',
        'Barreras dinámicas equipadas con frenos disipadores de energía ensayados bajo estándares europeos (EAD 340059-00-0106 / antigua ETAG 027).',
        'Recubrimientos Galmac® y polímero para resistencia a corrosión en entornos tropicales y costeros.',
        'Diseño mediante análisis de trayectorias de bloques y verificación de longitudes/cargas de anclaje.',
      ],
      limitations: [
        'Estrictamente dependiente de inspección geomecánica (RMR, orientación de discontinuidades, masa y velocidad de bloques).',
        'Los anclajes requieren pruebas de arrancamiento (pull-out tests) en el macizo rocoso real.',
        'Sistemas activos/dinámicos suelen suministrarse bajo proyecto específico en RD [CONFIRMAR PLAZOS DE IMPORTACIÓN].',
      ],
      drApplications: [
        'Carreteras troncales en cortes de roca caliza fracturada y rocas volcánicas meteorizadas.',
        'Taludes de tajos mineros y plantas de trituración.',
        'Protección de infraestructura energética, presas y farallones turísticos.',
      ],
      specsTable: [
        { param: 'Líneas de producto', value: 'Steelgrid® HR/BO, Mallas HEA, Barreras dinámicas RMC/RB [CONFIRMAR MODELO]', standard: 'Catálogo Maccaferri' },
        { param: 'Capacidad de barreras dinámicas', value: 'Rangos típicos 100 kJ hasta 8000+ kJ según modelo [COMPLETAR CON CATÁLOGO]', standard: 'EAD 340059-00-0106 / ETAG 027' },
        { param: 'Resistencia malla Steelgrid®', value: '[COMPLETAR CON CATÁLOGO según paso de cables]', standard: 'EN 10223-3 / ISO 17746' },
        { param: 'Accesorios asociados', value: 'Pernos de anclaje, placas de reparto, cables portantes, grilletes, frenos', standard: 'Especificación de proyecto' },
      ],
      maintenance:
        'Limpieza periódica del material retenido en la base de cortinas y revisión de frenos/cables tras impactos de bloques.',
    },
    installationSteps: [
      { stepNumber: 1, title: 'Saneo de bloques sueltos', simpleDesc: 'Especialistas con arnés tumban las piedras que ya están a punto de caer antes de poner la malla.', techDesc: 'Saneo manual/mecánico de bloques inestables y desbroce previo del frente rocoso mediante trabajos verticales.' },
      { stepNumber: 2, title: 'Perforación y prueba de anclajes', simpleDesc: 'Se perfora la roca y se cementan varillas o cables de anclaje en la parte alta y el frente.', techDesc: 'Perforación e inyección de pernos de anclaje superiores, intermedios y de pie; ejecución de ensayos pull-out.' },
      { stepNumber: 3, title: 'Colocación de cables y desenrollado', simpleDesc: 'Se tienden cables guía arriba y se bajan los rollos de malla pegados a la pared.', techDesc: 'Tendido de cable portante superior y descenso controlado de paños de malla Steelgrid® desde coronación.' },
      { stepNumber: 4, title: 'Unión entre paños y tensado', simpleDesc: 'Se cosen los rollos entre sí y se ajustan las placas en cada perno.', techDesc: 'Unión de paños con grilletes, clips o alambre/anillos de alta resistencia y apriete de placas sobre la malla.' },
    ],
    relatedIds: ['geoesteras-macmat', 'accesorios', 'gaviones-caja'],
    galleryPlaceholders: [
      'Foto principal actual: imagen ilustrativa de malla rockfall — Reemplazar con foto real en RD.',
      'Reemplazar con foto real: detalle de placa de anclaje y cables en talud rocoso.',
    ],
    sellerNotes: [
      'No cotices una malla rockfall "a ojo": pide fotos del corte, altura aproximada, tamaño de las piedras que caen y si hay distancia al pie de la vía.',
      'El saneo previo (tumbar lo que está suelto antes de enmallar) es obligatorio en cualquier presupuesto profesional.',
    ],
  },
  {
    id: 'mineria-puertos-marinas',
    commercialName: 'Soluciones para Minería, Puertos y Obras Marinas',
    genericName: 'Estructuras de protección costera, espigones, revestimientos marinos y obras de infraestructura minera',
    category: 'Especialidades y Accesorios',
    applications: ['Defensa costera y playas', 'Malecones y escolleras', 'Presas de colas y minería', 'Canales portuarios'],
    workTypes: ['Obras marinas y costas', 'Minería', 'Puertos y logística'],
    imageAlt: 'Esquema de defensa costera y obra marina con colchonetas recubiertas y geotextiles marinos',
    diagramType: 'marine',
    simple: {
      whatIs:
        'Son versiones reforzadas de gaviones, colchonetas, sacos geotextiles y geomallas diseñadas especialmente para aguantar el salitre del mar, el golpe constante de las olas o las condiciones químicas exigentes de la minería.',
      whatFor:
        'Protegen malecones, frentes de playa en hoteles, muelles y presas mineras donde el alambre normal se oxidaría muy rápido.',
      keyBenefits: [
        'Recubrimiento metálico + plástico grueso especial (PVC / PoliMac®) pensado para agua salada y abrasión.',
        'Alternativas flexibles cuando la roca gigante de escollera es muy cara o difícil de conseguir.',
        'En minería permiten construir muros muy altos para trituradoras y reforzar suelos ácidos o cargados.',
      ],
      limitations: [
        'Productos marinos especializados (ej. colchonetas llenas en barcaza o tubos geotextiles grandes) suelen requerir pedido especial de fábrica [VERIFICAR DISPONIBILIDAD RD].',
        'En zona de rompiente de olas oceánicas severas (ej. costa Atlántica durante huracanes), deben combinarse con diseño marítimo de oleaje extremo y roca primaria cuando aplique.',
        'Nunca usar alambre galvanizado simple sin polímero en contacto con agua de mar.',
      ],
      drApplications: [
        'Protección de malecones y frentes costeros turísticos (Punta Cana, Cabarete, Puerto Plata, Samaná, Santo Domingo).',
        'Obras de contención en plataformas de trituración y manejo de aguas en minería (Cotuí, Bonao, Pedernales).',
        'Protección de canales de descarga y muelles portuarios.',
      ],
      maintenance:
        'Inspección periódica tras marejadas ciclónicas para verificar integridad del recubrimiento plástico y estabilidad de pie.',
    },
    technical: {
      whatIs:
        'Gama especializada que incluye gaviones y Colchonetas Reno® con recubrimiento polímero de ultra-alta resistencia mecánica y química (PoliMac® / PVC marino), sacos/tubos geotextiles de alto gramaje (MacTube® / MacBag®), geocompuestos drenantes y geomallas de alta tenacidad (ParaLink®) para presas e infraestructura minera.',
      whatFor:
        'Protección costera contra oleaje y socavación litoral, estabilización de muelles y canales portuarios, construcción de muros de descarga para camiones mineros (dump walls) y encapsulamiento/deshidratación de sedimentos.',
      keyBenefits: [
        'Recubrimiento PoliMac® diseñado para mayor resistencia a abrasión por arena/oleaje, impacto en montaje y exposición UV prolongada que el PVC tradicional.',
        'Tubos geotextiles permiten conformar núcleos de rompeolas o diques usando arena local bombeada donde escasea piedra de gran tamaño.',
        'Geomallas de muy alta resistencia reducen costos en plataformas para camiones mineros de gran tonelaje.',
      ],
      limitations: [
        'Disponibilidad en República Dominicana depende de especificaciones del proyecto y tiempos de importación [COMPLETAR CON CATÁLOGO Y STOCK RD].',
        'Obras costeras requieren estudios de hidrodinámica marina, nivel de marea de tormenta y socavación al pie.',
        'La vida útil en ambiente marino CX (ISO 9223) exige estricto control de integridad del polímero durante manipulación en obra.',
      ],
      drApplications: [
        'Protección litoral en desarrollos hoteleros frente a erosión de playas y huracanes.',
        'Infraestructura pesada minera y control de sedimentos en cuencas industriales.',
        'Protección de bocatomas y canales de enfriamiento o descarga portuaria.',
      ],
      specsTable: [
        { param: 'Recubrimiento recomendado ambiente marino', value: 'Galmac® + PoliMac® (o PVC espesor marino certificado)', standard: 'EN 10223-3 / ASTM A975' },
        { param: 'Resistencia a niebla salina / UV', value: '[COMPLETAR CON CATÁLOGO PoliMac® / PVC]', standard: 'ISO 9227 / ASTM D4355' },
        { param: 'Tubos / contenedores geotextiles', value: 'MacTube® / MacBag® (consultar disponibilidad bajo proyecto)', standard: 'Catálogo Maccaferri' },
        { param: 'Disponibilidad en RD', value: '[COMPLETAR: Productos bajo pedido / proyecto con tiempo de importación]', standard: 'Distribuidor RD' },
      ],
      maintenance:
        'Plan de inspección post-huracán y verificación de socavación en el pie sumergido.',
    },
    installationSteps: [
      { stepNumber: 1, title: 'Estudio marino o minero específico', simpleDesc: 'Se verifica la fuerza de las olas, mareas o peso de camiones antes de pedir el material.', techDesc: 'Validación geotécnica/marítima de oleaje, química del agua/suelo y cargas operativas de diseño.' },
      { stepNumber: 2, title: 'Protección del recubrimiento en obra', simpleDesc: 'Se manipulan las mallas y telas con cuidado para no raspar el forro plástico protector.', techDesc: 'Izaje y ensamblaje cuidando la integridad de la cubierta PoliMac®/PVC sin arrastre abrasivo.' },
      { stepNumber: 3, title: 'Instalación de filtro marino o geotextil pesado', simpleDesc: 'Se coloca tela de alto espesor para que la arena o finos no salgan con las olas.', techDesc: 'Colocación de geotextil de alto gramaje anti-punzonamiento bajo la estructura.' },
      { stepNumber: 4, title: 'Fijación y lastrado definitivo', simpleDesc: 'Se rellena con piedra densa resistente al agua salada o bombeo controlado en tubos.', techDesc: 'Llenado con roca densa durable (libre de fracturas y baja absorción) o llenado hidráulico en geocompuestos.' },
    ],
    relatedIds: ['colchonetas-reno', 'gaviones-caja', 'geomallas'],
    galleryPlaceholders: [
      'Reemplazar con foto real: defensa costera o muro en proyecto minero/portuario.',
      'Reemplazar con foto real: detalle de malla con recubrimiento polímero en ambiente costero.',
    ],
    sellerNotes: [
      'Regla de oro para el vendedor: en playa o zona costera de RD, NUNCA cotices gavión solo galvanizado; exige siempre Galmac® + PVC o PoliMac®.',
      'En minería (Cotuí, Bonao, Pedernales), el argumento clave es la resistencia de muros Terramesh®/ParaLink® para plataformas de camiones pesados.',
    ],
  },
  {
    id: 'accesorios',
    commercialName: 'Accesorios de Armado, Amarre y Anclaje',
    genericName: 'Grapas metálicas (anillos C), alambre de amarre, tensores, pinzas neumáticas y anclajes',
    category: 'Especialidades y Accesorios',
    applications: ['Ensamblaje de gaviones y colchonetas', 'Fijación de geoesteras', 'Tensado frontal', 'Anclaje de mallas'],
    workTypes: ['Carreteras', 'Ríos y cañadas', 'Edificaciones y hoteles', 'Minería'],
    imageAlt: 'Kit técnico de grapas C-ring, alambre de amarre, tirantes y pines para instalación de gaviones',
    diagramType: 'accessories',
    simple: {
      whatIs:
        'Son los elementos pequeños pero fundamentales para armar y sujetar bien los productos: alambre para coser las cajas, grapas metálicas de cierre rápido, pines para clavar mantas antierosión y pernos para sujetar mallas en roca.',
      whatFor:
        'Aseguran que las cajas queden firmes como una sola pieza, que no se abran con la presión de la piedra o el agua y que el montaje sea mucho más rápido.',
      keyBenefits: [
        'Las grapas metálicas aplicadas con pinza neumática aceleran el armado muchísimo frente al cosido solo a mano.',
        'Los accesorios originales tienen el mismo recubrimiento anticorrosivo que la malla (no se oxidan antes que el gavión).',
        'Evitan que el muro se "abombe" al usar los tensores correctos.',
        'Incluyen pines y pernos diseñados exactamente para sujetar geomallas y mantas MacMat®.',
      ],
      limitations: [
        'Usar alambre común de ferretería (alambre dulce sin galvanizado pesado ni Zn-Al) destruye la vida útil del muro porque se oxida primero y abre la caja.',
        'Las grapas neumáticas requieren compresor de aire en obra y respetar el espaciamiento máximo (típicamente cada 15–20 cm, consultar ficha).',
        'Los tirantes internos no son opcionales: sin ellos la cara del muro se deforma.',
      ],
      drApplications: [
        'Suministro completo llave en mano junto a gaviones y colchonetas en cualquier obra de RD.',
        'Alquiler o venta de engrapadoras neumáticas para cuadrillas de contratistas.',
        'Kits de pines en U para instalación de MacMat® en carreteras y hoteles.',
      ],
      maintenance:
        'Lubricación y limpieza diaria de herramientas neumáticas durante el montaje en obra.',
    },
    technical: {
      whatIs:
        'Componentes auxiliares certificados compatibles con las mallas Maccaferri: anillos de unión (C-rings / Spenax) de acero inoxidable o Galmac®, alambre de amarre/cosido (2.2 mm con recubrimiento equivalente), tirantes premoldeados, pines en J/U y sistemas de anclaje.',
      whatFor:
        'Garantizar que las uniones entre paneles alcancen la resistencia mecánica exigida por norma (ASTM A975 / EN 10223-3) sin convertirse en el punto débil electroquímico del sistema.',
      keyBenefits: [
        'Compatibilidad galvánica garantizada: evita corrosión bimetálica en las uniones.',
        'Aumento sustancial de productividad en obra mediante grapadoras neumáticas frente al atado manual.',
        'Resistencia certificada por anillo individual cumpliendo requisitos de transferencia de carga en aristas.',
      ],
      limitations: [
        'Nunca sustituir por alambre recocido negro o grapas sin certificación de carga y recubrimiento.',
        'El consumo estimado de alambre o grapas debe ajustarse según geometría (cajas vs. colchonetas de múltiples diafragmas).',
      ],
      drApplications: [
        'Proyectos viales e hidráulicos de alto rendimiento donde la velocidad de montaje reduce costos de cuadrilla.',
        'Obras costeras donde se exige grapa en acero inoxidable AISI 304/316 o recubrimiento equivalente.',
      ],
      specsTable: [
        { param: 'Alambre de amarre / cosido', value: 'Diámetro típico 2.2 mm, mismo recubrimiento Galmac® + PVC/PoliMac®', standard: 'ASTM A975 / EN 10223-3' },
        { param: 'Grapas / Anillos C (C-rings)', value: 'Acero Galmac® o Acero Inoxidable (recomendado en zona marina)', standard: 'ASTM A975 (resistencia mínima al corte)' },
        { param: 'Espaciamiento típico en aristas', value: 'Máx. ~150–200 mm según tipo de grapa [CONFIRMAR EN CATÁLOGO]', standard: 'Manual técnico Maccaferri' },
        { param: 'Consumo referencial de alambre', value: 'Aprox. 4–5% del peso de la unidad (o ~1.2–1.5 kg por caja 2×1×1) [CONFIRMAR]', standard: 'Estimación de obra' },
        { param: 'Pines de fijación MacMat®', value: 'Varilla corrugada/lisa en forma de U o J, largo 25–40 cm según suelo', standard: 'Recomendación técnica' },
      ],
      maintenance:
        'Mantener en almacén seco y limpio antes de usar; mantenimiento preventivo de pinzas neumáticas en campo.',
    },
    installationSteps: [
      { stepNumber: 1, title: 'Verificación de compatibilidad', simpleDesc: 'Se confirma que el alambre o grapa sea del mismo recubrimiento (o inoxidable) que la caja.', techDesc: 'Inspección de lote verificando recubrimiento Galmac®/PVC o AISI inox acorde al ambiente del proyecto.' },
      { stepNumber: 2, title: 'Cosido continuo o engrapado', simpleDesc: 'Se pasa el alambre dando vueltas simples y dobles, o se disparan grapas cada 15 cm.', techDesc: 'Cosido en espiral alternando vueltas simples y dobles cada ~10–15 cm, o fijación con anillos C según espaciamiento de ficha.' },
      { stepNumber: 3, title: 'Instalación de tirantes frontales', simpleDesc: 'Se amarran alambres de adelante hacia atrás dentro de cada caja al ir llenando.', techDesc: 'Colocación de tirantes horizontales a 1/3 y 2/3 de altura en celdas de 1.0 m de alto para controlar deformación frontal.' },
    ],
    relatedIds: ['gaviones-caja', 'colchonetas-reno', 'geoesteras-macmat'],
    galleryPlaceholders: [
      'Reemplazar con foto real: operario cerrando aristas con engrapadora neumática y anillos C.',
      'Reemplazar con foto real: detalle de tirantes internos colocados antes de completar el llenado.',
    ],
    sellerNotes: [
      '¡No regales la venta de accesorios a la ferretería! Si el maestro pone alambre dulce negro, en 2 años el gavión se abre y le echan la culpa a la malla.',
      'Mostrar la pinza neumática en reunión convence rápido a contratistas grandes por el ahorro de mano de obra.',
    ],
  },
];

// ----------------------------------------------------------------------------
// 3. CONTEXTO TERRITORIAL DE REPÚBLICA DOMINICANA (MAPA INTERACTIVO)
// ----------------------------------------------------------------------------
export const DR_TERRITORY_REGIONS: TerritoryPoint[] = [
  {
    id: 'cibao-santiago',
    regionName: 'Santiago y Cuenca del Yaque del Norte',
    provinceExamples: 'Santiago, Valverde, Montecristi',
    x: 265,
    y: 135,
    isIllustrativeOnly: true,
    commonProblem: 'Socavación de márgenes del río Yaque del Norte, cañadas urbanas y vías sobre arcillas.',
    climateOrSoilNote: 'Crecidas súbitas en época de lluvias y suelos aluviales/arcillosos deformables.',
    recommendedProductIds: ['colchonetas-reno', 'gaviones-caja', 'geomallas', 'geotextiles'],
    illustrativeExample: 'Ejemplo ilustrativo: Protección de orillas y estribos con Colchonetas Reno® + muro de gaviones con filtro MacTex®.',
  },
  {
    id: 'cordillera-central',
    regionName: 'Cordillera Central (Carreteras de Montaña)',
    provinceExamples: 'Jarabacoa, Constanza, San José de Ocoa, Bonao',
    x: 325,
    y: 205,
    isIllustrativeOnly: true,
    commonProblem: 'Cortes viales altos, deslizamientos de taludes y caída de rocas tras lluvias prolongadas.',
    climateOrSoilNote: 'Topografía escarpada, lluvias orográficas frecuentes y roca fracturada o suelos residuales.',
    recommendedProductIds: ['terramesh', 'proteccion-taludes-rockfall', 'geoesteras-macmat', 'gaviones-caja'],
    illustrativeExample: 'Ejemplo ilustrativo: Muro Terramesh® en ampliación de curva vial y malla Steelgrid® sobre talud rocoso.',
  },
  {
    id: 'cotui-bonao-mineria',
    regionName: 'Corredor Minero y Cuenca del Yuna',
    provinceExamples: 'Sánchez Ramírez (Cotuí), Monseñor Nouel (Bonao), Duarte',
    x: 410,
    y: 175,
    isIllustrativeOnly: true,
    commonProblem: 'Taludes mineros, control de sedimentos y escorrentía, presas e inundaciones del Bajo Yuna.',
    climateOrSoilNote: 'Alta pluviosidad, suelos ácidos en zonas mineras y llanuras aluviales inundables.',
    recommendedProductIds: ['mineria-puertos-marinas', 'terramesh', 'geoesteras-macmat', 'colchonetas-reno'],
    illustrativeExample: 'Ejemplo ilustrativo: Revegetación de taludes con MacMat® R y estructuras de contención pesada con recubrimiento polímero.',
  },
  {
    id: 'samana-nordeste',
    regionName: 'Samaná y Costa Atlántica Turística',
    provinceExamples: 'Samaná, Las Terrenas, Puerto Plata, Cabarete',
    x: 525,
    y: 135,
    isIllustrativeOnly: true,
    commonProblem: 'Taludes costeros húmedos, integración verde en hoteles y erosión de costas/playas.',
    climateOrSoilNote: 'Ambiente salino marino, laderas verdes frente al mar y alta humedad.',
    recommendedProductIds: ['green-terramesh', 'mineria-puertos-marinas', 'geoesteras-macmat'],
    illustrativeExample: 'Ejemplo ilustrativo: Muros vegetados Green Terramesh® en accesos de villas turísticas y gaviones con recubrimiento PoliMac®/PVC.',
  },
  {
    id: 'santo-domingo-ozama',
    regionName: 'Gran Santo Domingo, Ozama y Haina',
    provinceExamples: 'Distrito Nacional, Santo Domingo Norte/Este/Oeste, San Cristóbal',
    x: 455,
    y: 285,
    isIllustrativeOnly: true,
    commonProblem: 'Cañadas urbanas, puentes, drenajes pluviales, muros en urbanizaciones y patios portuarios.',
    climateOrSoilNote: 'Caudales pico urbanos rápidos por impermeabilización, sustrato calizo y zonas portuarias.',
    recommendedProductIds: ['gaviones-caja', 'colchonetas-reno', 'geotextiles', 'geomallas'],
    illustrativeExample: 'Ejemplo ilustrativo: Encauzamiento flexible de cañadas con gaviones + Colchoneta Reno® y patios logísticos con geomallas.',
  },
  {
    id: 'este-punta-cana',
    regionName: 'Región Este y Polo Turístico',
    provinceExamples: 'La Altagracia (Punta Cana / Bávaro), La Romana, San Pedro',
    x: 675,
    y: 265,
    isIllustrativeOnly: true,
    commonProblem: 'Erosión costera, canales de drenaje en resorts, campos de golf y carreteras turísticas.',
    climateOrSoilNote: 'Suelos calcáreos/arenosos, nivel freático cercano en costa y exposición a huracanes.',
    recommendedProductIds: ['green-terramesh', 'mineria-puertos-marinas', 'geotextiles', 'colchonetas-reno'],
    illustrativeExample: 'Ejemplo ilustrativo: Canales pluviales revestidos con Colchonetas Reno® en polímero y taludes verdes en accesos hoteleros.',
  },
  {
    id: 'sur-barahona-pedernales',
    regionName: 'Suroeste: Barahona, Enriquillo y Pedernales',
    provinceExamples: 'Barahona, Pedernales, Azua, Bahoruco',
    x: 165,
    y: 335,
    isIllustrativeOnly: true,
    commonProblem: 'Carreteras costeras bajo farallones, escorrentía torrencial estacional, puertos y minería.',
    climateOrSoilNote: 'Lluvias torrenciales puntuales, taludes de roca caliza en carretera costera y ambiente marino.',
    recommendedProductIds: ['proteccion-taludes-rockfall', 'gaviones-caja', 'mineria-puertos-marinas'],
    illustrativeExample: 'Ejemplo ilustrativo: Mallas de retención contra caída de rocas en carretera costera y alcantarillas con defensa de gaviones.',
  },
];

// ----------------------------------------------------------------------------
// 4. SELECTOR INTELIGENTE DE SOLUCIONES
// ----------------------------------------------------------------------------
export const SOLUTION_SELECTOR_PROBLEMS: SolutionProblem[] = [
  {
    id: 'talud-inestable',
    label: 'Tengo un talud inclinado con erosión por lluvia o deslizamiento superficial',
    plainContext: 'El agua abre zanjas en el corte de tierra o la grama no logra agarrar.',
    recommendedIds: ['geoesteras-macmat', 'green-terramesh', 'geoceldas'],
    engineeringReason:
      'Si el talud es estructuralmente estable y solo sufre erosión superficial, MacMat® o MacMat® R retienen el suelo y permiten la revegetación. Si el ángulo es muy empinado o requiere reconstrucción reforzada, se usa Green Terramesh®.',
    avoidNote:
      'Si existen grietas profundas en la corona o movimiento masivo del terreno, no basta una manta superficial: se requiere análisis geotécnico para muro de contención o Terramesh®.',
  },
  {
    id: 'orilla-rio-canada',
    label: 'Un río o cañada está comiendo la orilla o amenazando una carretera/puente',
    plainContext: 'Cada vez que llueve fuerte o pasa una tormenta, la corriente socava más el borde.',
    recommendedIds: ['colchonetas-reno', 'gaviones-caja', 'geotextiles'],
    engineeringReason:
      'Las Colchonetas Reno® revisten el lecho y talud evitando la socavación a un costo menor; los gaviones en caja forman el muro lateral de defensa. Ambos requieren geotextil MacTex® debajo/detrás y recubrimiento polímero si hay abrasión.',
    avoidNote:
      'Evita muros rígidos de concreto sin delantal antisocavación profundo: si el agua excava debajo del cimiento, el muro rígido se vuelca completo.',
  },
  {
    id: 'muro-contencion',
    label: 'Necesito un muro de contención fuerte, drenante y económico',
    plainContext: 'Debo ganar terreno plano o sostener un corte de tierra sin problemas de humedad acumulada.',
    recommendedIds: ['gaviones-caja', 'terramesh', 'green-terramesh'],
    engineeringReason:
      'Para alturas bajas a medias (1–4 m) sin espacio trasero, el Gavión en Caja trabaja por gravedad con drenaje total. Para alturas mayores con espacio de relleno atrás, Terramesh® reduce drásticamente el volumen de piedra.',
    avoidNote:
      'No uses gaviones estándar en muros de gravedad sin calcular el ancho de base o si no hay disponibilidad de piedra sana cercana.',
  },
  {
    id: 'suelo-blando-via',
    label: 'Mi calle, camino o parqueo se hunde sobre lodo o suelo blando',
    plainContext: 'Los camiones entierran el caliche/grava y aparecen roderas rápido.',
    recommendedIds: ['geomallas', 'geotextiles', 'geoceldas'],
    engineeringReason:
      'El geotextil MacTex® separa el barro del material bueno para que no se contaminen, mientras la geomalla MacGrid® distribuye el peso del tráfico reduciendo el espesor de grava importada.',
    avoidNote:
      'Colocar grava sin geotextil ni geomalla sobre arcilla saturada provoca pérdida continua del agregado dentro del suelo blando.',
  },
  {
    id: 'caida-rocas',
    label: 'Están cayendo piedras desde un talud de roca hacia la vía o edificación',
    plainContext: 'Rocas sueltas se desprenden con la lluvia o vibración poniendo en peligro el paso.',
    recommendedIds: ['proteccion-taludes-rockfall', 'accesorios'],
    engineeringReason:
      'Las mallas de alta resistencia ancladas (Steelgrid®) fijan los bloques en la pared, o las barreras dinámicas interceptan bloques en caída libre en la parte inferior.',
    avoidNote:
      'No intentes contener bloques rocosos de gran energía con mallas livianas de cercado común ni con mantas plásticas sin resistencia metálica.',
  },
  {
    id: 'obra-costera-mineria',
    label: 'Proyecto en costa, puerto, malecón o zona minera agresiva',
    plainContext: 'Hay salitre marino, agua ácida o camiones de altísimo tonelaje.',
    recommendedIds: ['mineria-puertos-marinas', 'colchonetas-reno', 'geomallas'],
    engineeringReason:
      'Se requieren mallas con recubrimiento Galmac® + PoliMac®/PVC marino, anillos inoxidables y geotextiles/geomallas de alto desempeño especificados para ambiente químico o marino.',
    avoidNote:
      'Nunca especifiques alambre galvanizado estándar sin protección polimérica en contacto directo con agua salada.',
  },
];

// ----------------------------------------------------------------------------
// 5. CASOS DE ÉXITO / GALERÍA DE PROYECTOS (PLACEHOLDERS EDITABLES)
// ----------------------------------------------------------------------------
export const CASE_STUDY_PLACEHOLDERS: CaseStudyPlaceholder[] = [
  {
    id: 'caso-1',
    title: 'Estabilización de talud carretero con muros escalonados [PROYECTO EJEMPLO — EDITAR]',
    location: 'Zona montañosa / Cibao o Cordillera Central [COMPLETAR UBICACIÓN REAL]',
    statusTag: 'Ejemplo ilustrativo · Reemplazar con proyecto real en RD',
    imagePath: '/src/assets/images/hero_gabion_retaining_wall_1796647792409.jpg',
    imagePlaceholderText: 'Reemplazar con foto real de obra ejecutada en República Dominicana',
    challenge: '[COMPLETAR: ej. Deslizamiento en corte vial tras lluvias intensas con drenaje deficiente.]',
    solutionUsed: 'Gaviones en caja Galmac® + geotextil filtrante MacTex® en el trasdós.',
    resultMetric: '[COMPLETAR: ej. X metros lineales estabilizados / X días de ejecución]',
  },
  {
    id: 'caso-2',
    title: 'Protección de margen fluvial y estribo de puente [PROYECTO EJEMPLO — EDITAR]',
    location: 'Cuenca fluvial en República Dominicana [COMPLETAR RÍO Y PROVINCIA]',
    statusTag: 'Ejemplo ilustrativo · Reemplazar con proyecto real en RD',
    imagePath: '/src/assets/images/river_reno_mattress_protection_1796647793490.jpg',
    imagePlaceholderText: 'Reemplazar con foto real de revestimiento de cauce o puente en RD',
    challenge: '[COMPLETAR: ej. Socavación acelerada del estribo durante crecida estacional.]',
    solutionUsed: 'Colchonetas Reno® recubiertas en polímero + delantal antisocavación + MacTex®.',
    resultMetric: '[COMPLETAR: ej. X m² revestidos resistiendo crecidas de temporada ciclónica]',
  },
  {
    id: 'caso-3',
    title: 'Talud verde en acceso costero y complejo turístico [PROYECTO EJEMPLO — EDITAR]',
    location: 'Corredor turístico Este / Norte [COMPLETAR PROYECTO]',
    statusTag: 'Ejemplo ilustrativo · Reemplazar con proyecto real en RD',
    imagePath: '/src/assets/images/green_terramesh_highway_slope_1796647793443.jpg',
    imagePlaceholderText: 'Reemplazar con foto real de talud vegetado Green Terramesh® en RD',
    challenge: '[COMPLETAR: ej. Contención de corte vial con requisito paisajístico 100% verde.]',
    solutionUsed: 'Sistema Green Terramesh® inclinado + hidrosiembra con especies tropicales.',
    resultMetric: '[COMPLETAR: ej. Cobertura vegetal lograda en X semanas]',
  },
  {
    id: 'caso-4',
    title: 'Protección contra desprendimiento de rocas en corte vial [PROYECTO EJEMPLO — EDITAR]',
    location: 'Carretera de farallón / montaña [COMPLETAR UBICACIÓN]',
    statusTag: 'Ejemplo ilustrativo · Reemplazar con proyecto real en RD',
    imagePath: '/src/assets/images/rockfall_mesh_mountain_road_1796647794244.jpg',
    imagePlaceholderText: 'Reemplazar con foto real de malla rockfall o barrera dinámica',
    challenge: '[COMPLETAR: ej. Caída intermitente de fragmentos calizos sobre carril de circulación.]',
    solutionUsed: 'Malla de alta resistencia Steelgrid® anclada tras saneo previo de bloques.',
    resultMetric: '[COMPLETAR: ej. X m² de talud asegurado sin cierre prolongado de vía]',
  },
];

// ----------------------------------------------------------------------------
// 6. PREGUNTAS FRECUENTES (ACORDEÓN)
// ----------------------------------------------------------------------------
export const FAQS: FaqItem[] = [
  {
    id: 'faq-1',
    question: '¿Por qué usar malla de doble torsión Maccaferri en vez de malla ciclónica o electrosoldada?',
    answerSimple:
      'Porque si una piedra o un golpe rompe un alambre de la malla ciclónica o soldada, la caja se deshace rápido y pierde la piedra. En cambio, la malla hexagonal de doble torsión tiene el alambre entrelazado dos veces: aunque se corte un alambre, el tejido no se corre ni se desteje.',
    answerTech:
      'El tejido hexagonal de doble torsión impide el desenhebrado progresivo ante fallas locales de alambre, cumpliendo requisitos de resistencia de panel y punzonamiento definidos en ASTM A975 y EN 10223-3, además de ofrecer mayor ductilidad frente a mallas rígidas soldadas.',
  },
  {
    id: 'faq-2',
    question: '¿Cuándo debo pedir recubrimiento PVC o PoliMac® además del galvanizado / Galmac®?',
    answerSimple:
      'Siempre que la obra esté cerca del mar (salitre), en ríos o cañadas con agua contaminada/ácida, suelos agresivos o donde la corriente arrastre mucha arena y piedra que raspen el alambre.',
    answerTech:
      'El recubrimiento metálico (Galmac® Zn-Al) protege contra corrosión atmosférica moderada; en ambientes húmedos permanentes, salinos (costa de RD), suelos con pH fuera de rango neutro o exposición a abrasión hidráulica, la norma técnica exige barrera polimérica extruida adicional (PVC o PoliMac®).',
  },
  {
    id: 'faq-3',
    question: '¿Los gaviones siempre necesitan geotextil detrás? ¿No basta solo con poner la piedra?',
    answerSimple:
      'Sí, en el 99% de los muros contra tierra el geotextil es obligatorio. Sin esa tela técnica detrás, el agua de lluvia arrastra las partículas de tierra por entre los huecos de las piedras, creando huecos detrás del muro hasta que el terreno se hunde.',
    answerTech:
      'El geotextil no tejido MacTex® en el trasdós cumple la función de filtro hidráulico: permite la disipación de presiones de poro manteniendo la retención del suelo fino (criterios de retención y permeabilidad), evitando tubificación (piping) y pérdida de soporte tras el paramento.',
  },
  {
    id: 'faq-4',
    question: '¿Qué tipo de piedra funciona bien para llenar gaviones y Colchonetas Reno® en RD?',
    answerSimple:
      'Piedra dura, pesada y sana (como caliza dura, basalto o canto rodado resistente) que no se desborone con el agua ni se parta con la mano. El tamaño ideal para gaviones es de unas 4 a 8 pulgadas (un poco más grande que el hueco de la malla).',
    answerTech:
      'Se requiere agregado pétreo sano, limpio, resistente a la intemperie y ciclos húmedo-seco (evitar lutitas, calizas muy blandas o rocas friables), con granulometría entre 1.2 y 2.0 veces la abertura nominal de malla (típicamente 100–200 mm en gavión 8×10 cm y 80–150 mm en Colchoneta Reno® 6×8 cm).',
  },
  {
    id: 'faq-5',
    question: '¿Puedo calcular y construir el muro solo con la calculadora de esta página?',
    answerSimple:
      'No. La calculadora solo sirve para estimar cuántas cajas y cuántos metros cúbicos de piedra necesitarías aproximadamente para un presupuesto inicial. Todo muro real debe ser revisado y diseñado por un ingeniero civil o geotécnico.',
    answerTech:
      'Las herramientas de cubicación son estrictamente preliminares para estimación de materiales. El diseño estructural definitivo exige estudio de suelos y verificación de estabilidad externa (vuelco, deslizamiento, capacidad portante), interna y global por un ingeniero calificado.',
  },
  {
    id: 'faq-6',
    question: '¿Cómo se comporta un muro de gaviones frente a huracanes y terremotos en República Dominicana?',
    answerSimple:
      'Muy bien, porque durante un huracán deja salir toda el agua de lluvia sin acumular presión detrás, y durante un temblor es flexible y absorbe el movimiento sin rajarse como un muro rígido de concreto.',
    answerTech:
      'La permeabilidad elimina el empuje hidrostático crítico típico de eventos ciclónicos en el Caribe, mientras que la estructura modular dúctil disipa energía sísmica y admite deformaciones locales sin colapso frágil, siempre que cuente con adecuada cimentación y estabilidad global.',
  },
  {
    id: 'faq-7',
    question: '¿Cuál es la diferencia principal entre Gaviones en Caja y Sistema Terramesh®?',
    answerSimple:
      'El gavión en caja es pura piedra de frente a atrás; Terramesh® tiene una cara de piedra al frente pero hacia atrás lleva una cola de malla enterrada en tierra compactada. Para muros altos (más de 4–5 metros), Terramesh® suele salir mucho más económico.',
    answerTech:
      'El gavión trabaja como muro de gravedad monolítico (ancho de base aprox. 0.5–0.7H en piedra), mientras que Terramesh® funciona como Suelo Mecánicamente Estabilizado (MSE) donde la masa de suelo reforzada aporta el peso estabilizador reduciendo drásticamente el volumen de pétreo.',
  },
];

// ----------------------------------------------------------------------------
// 7. QUIZ INTERACTIVO DE CAPACITACIÓN (6 PREGUNTAS)
// ----------------------------------------------------------------------------
export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'q1',
    question: '1. ¿Qué ventaja clave tiene un muro de gaviones frente a un muro tradicional de concreto durante un huracán en RD?',
    options: [
      'Es completamente impermeable y bloquea toda el agua',
      'Es permeable y deja drenar el agua libremente, evitando presión hidrostática detrás del muro',
      'No necesita cimentación ni preparación del terreno',
    ],
    correctIndex: 1,
    feedbackCorrect:
      '¡Correcto! Muchos muros rígidos fallan en huracanes porque los lloraderos se tapan y el agua acumulada empuja detrás. El gavión drena por toda su cara.',
    feedbackIncorrect:
      'No exactamente. La mayor ventaja hidráulica del gavión es su permeabilidad natural, que libera la presión del agua acumulada tras lluvias intensas.',
  },
  {
    id: 'q2',
    question: '2. Si el proyecto está justo frente al mar en Punta Cana o Puerto Plata, ¿qué recubrimiento debes especificar?',
    options: [
      'Alambre galvanizado simple sin plástico',
      'Recubrimiento metálico (Galmac®) + barrera polimérica (PVC o PoliMac®)',
      'Pintura anticorrosiva aplicada con brocha después del llenado',
    ],
    correctIndex: 1,
    feedbackCorrect:
      '¡Exacto! El salitre marino es altamente corrosivo; el recubrimiento polímero extruido de fábrica (PVC / PoliMac®) protege el acero por décadas.',
    feedbackIncorrect:
      '¡Cuidado! En ambiente marino el galvanizado simple se corroe prematuramente. Siempre debe especificarse recubrimiento Galmac® + polímero (PVC o PoliMac®).',
  },
  {
    id: 'q3',
    question: '3. ¿Para qué sirve el geotextil MacTex® colocado detrás de un muro de gaviones?',
    options: [
      'Para darle color oscuro a las piedras',
      'Para pegar las piedras entre sí como cemento',
      'Para dejar pasar el agua evitando que la tierra fina se escape por entre las piedras',
    ],
    correctIndex: 2,
    feedbackCorrect:
      '¡Correcto! Actúa como filtro: deja salir el agua y retiene las partículas del terreno para evitar socavaciones y hundimientos detrás del muro.',
    feedbackIncorrect:
      'Incorrecto. Su función técnica es filtración y separación: permite el paso del agua mientras retiene el suelo detrás del muro.',
  },
  {
    id: 'q4',
    question: '4. Un cliente quiere revestir el fondo y orillas de un río contra la corriente fuerte usando poca altura de piedra. ¿Qué línea recomiendas?',
    options: [
      'Colchonetas Reno®',
      'Malla hexagonal simple de gallinero',
      'Geomalla biaxial sola sin piedra',
    ],
    correctIndex: 0,
    feedbackCorrect:
      '¡Muy bien! Las Colchonetas Reno® tienen bajo espesor, malla más cerrada (6×8 cm) y diafragmas internos diseñados justo para resistir la fuerza de corrientes hidráulicas.',
    feedbackIncorrect:
      'La solución correcta son las Colchonetas Reno®, diseñadas específicamente para revestimiento flexible de cauces y canales.',
  },
  {
    id: 'q5',
    question: '5. ¿Cuándo conviene proponer Sistema Terramesh® en lugar de gaviones en caja macizos?',
    options: [
      'Cuando el muro tiene mucha altura (ej. > 4 a 5 m) y hay espacio detrás para tender las colas de malla con relleno compactado',
      'Cuando no hay nada de espacio detrás del muro porque pega contra roca sólida',
      'Solo para jardineras pequeñas de 50 cm de altura',
    ],
    correctIndex: 0,
    feedbackCorrect:
      '¡Correcto! En muros altos con espacio posterior, Terramesh® reemplaza gran parte del volumen de piedra por tierra compactada reforzada, bajando costos.',
    feedbackIncorrect:
      'Terramesh® brilla en muros altos donde existe espacio hacia atrás para extender y compactar el suelo sobre las colas de refuerzo.',
  },
  {
    id: 'q6',
    question: '6. ¿Por qué no debe usarse alambre dulce común de ferretería para coser gaviones Maccaferri?',
    options: [
      'Porque brilla demasiado al sol',
      'Porque se oxida rápido y tiene menor resistencia, convirtiendo las uniones en el punto de falla del muro',
      'Porque no pasa por los huecos de la malla',
    ],
    correctIndex: 1,
    feedbackCorrect:
      '¡Exacto! Las aristas y uniones son vitales para que el muro trabaje como bloque monolítico; el alambre o grapas deben tener la misma vida útil que la malla.',
    feedbackIncorrect:
      'El alambre común sin recubrimiento equivalente se corroe primero que la malla y provoca la apertura de las cajas bajo carga.',
  },
];

// ----------------------------------------------------------------------------
// 8. DESCARGAS Y FICHAS (PLACEHOLDERS CONFIGURABLES)
// ----------------------------------------------------------------------------
export const DOWNLOAD_RESOURCES: DownloadResource[] = [
  {
    id: 'dl-1',
    title: 'Catálogo General de Soluciones Maccaferri (Gaviones y Colchonetas Reno®)',
    category: 'Catálogo General',
    fileNote: 'PDF · [COMPLETAR: Enlazar archivo oficial vigente en RD]',
    placeholderUrl: '#contacto-cotizacion',
  },
  {
    id: 'dl-2',
    title: 'Ficha Técnica: Sistema Terramesh® y Green Terramesh®',
    category: 'Suelo Reforzado',
    fileNote: 'PDF · [COMPLETAR: Enlazar ficha técnica oficial]',
    placeholderUrl: '#contacto-cotizacion',
  },
  {
    id: 'dl-3',
    title: 'Ficha Técnica: Geotextiles MacTex® y Geomallas MacGrid® / ParaGrid®',
    category: 'Geosintéticos',
    fileNote: 'PDF · [COMPLETAR: Enlazar tabla de especificaciones ASTM]',
    placeholderUrl: '#contacto-cotizacion',
  },
  {
    id: 'dl-4',
    title: 'Guía de Instalación en Obra: Gaviones, Colchonetas y MacMat®',
    category: 'Manual de Campo',
    fileNote: 'PDF · [COMPLETAR: Enlazar manual oficial de instalación]',
    placeholderUrl: '#contacto-cotizacion',
  },
  {
    id: 'dl-5',
    title: 'Certificados de Calidad y Normativa (ASTM A975 / EN 10223-3 / ISO 9001)',
    category: 'Certificaciones',
    fileNote: 'PDF · [COMPLETAR: Enlazar certificados de lote del fabricante]',
    placeholderUrl: '#contacto-cotizacion',
  },
];
