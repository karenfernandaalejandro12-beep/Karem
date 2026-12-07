import {
  Discipline,
  GuideArticle,
  Product,
  ProductCategory,
  StoreConfig,
} from '../types/store';

export const BRAND_ASSETS = {
  logo: '/assets/aistudio/imagotipo_de_fitness___active_0fc413d1.png',
  heroDuo: '/src/assets/images/hero_duo_active_1796311685094.jpg',
  womenFit: '/assets/aistudio/imagen_1_mujer_8446e4bb.jpeg',
  womenPolera: '/assets/aistudio/imagen_2_mujer_ca9ba801.jpeg',
  womenSinMangas: '/assets/aistudio/imagen_3_mujer_c46f53c2.jpeg',
  womenBuzo: '/assets/aistudio/imagen_4_mujer_1d7d4c94.jpeg',
  womenTrainingEssential: '/assets/aistudio/imagen_5_mujer_542e2475.jpeg',
  womenRunningPink: '/assets/aistudio/imagen_6_mujer_8b192433.jpeg',
  womenSkyComfort: '/assets/aistudio/imagen_7_mujer_7bef7da9.jpeg',
  menTrainingBlack: '/assets/aistudio/imagen_1_hombre_6d8ef59d.png',
  menTrainingSprint: '/assets/aistudio/imagen_2_hombre_180058d2.png',
  menRunningWhite: '/assets/aistudio/imagen_3_hombre_0af49e7c.png',
  menUrbanForce: '/assets/aistudio/imagen_4_hombre_d400731c.png',
  menActiveMotion: '/assets/aistudio/imagen_5_hombre_a2fdb50d.png',
  menUrbanGray: '/assets/aistudio/imagen_6_hombre_50ceab8b.png',
  womenTraining: '/assets/aistudio/imagen_4_mujer_1d7d4c94.jpeg',
  menTraining: '/assets/aistudio/imagen_2_hombre_180058d2.png',
  womenPilatesOuterwear: '/assets/aistudio/imagen_7_mujer_7bef7da9.jpeg',
  menRunningOuterwear: '/assets/aistudio/imagen_6_hombre_50ceab8b.png',
  flatlayEditorial: '/src/assets/images/activewear_flatlay_editorial_1796311687700.jpg',
  heroGymDuo: '/src/assets/images/hero_gym_premium_duo_1796600484089.jpg',
  lifestyleActiveDuo: '/src/assets/images/lifestyle_active_duo_1796600485754.jpg',
  catMen: '/src/assets/images/cat_men_sportswear_1796600486322.jpg',
  catWomen: '/src/assets/images/cat_women_sportswear_1796600487851.jpg',
  catMatchingSets: '/src/assets/images/cat_matching_sets_1796600488555.jpg',
  catTraining: '/src/assets/images/men_training_set_1796311686234.jpg',
} as const;

export const WOMEN_CATEGORIES: ProductCategory[] = [
  'Tops deportivos',
  'Leggings',
  'Shorts',
  'Polos deportivos',
  'Conjuntos',
  'Casacas',
];

export const MEN_CATEGORIES: ProductCategory[] = [
  'Polos deportivos',
  'Shorts',
  'Pantalones deportivos',
  'Conjuntos',
  'Casacas',
  'Prendas de entrenamiento',
];

export const ALL_DISCIPLINES: {
  name: Discipline;
  subtitle: string;
  image: string;
  positionClass: string;
}[] = [
  {
    name: 'Running',
    subtitle: 'Prendas ligeras y transpirables para mantener el ritmo en ruta o pista.',
    image: BRAND_ASSETS.womenRunningPink,
    positionClass: 'object-top',
  },
  {
    name: 'Gimnasio',
    subtitle: 'Soporte técnico, ajuste ergonómico y resistencia para cada serie.',
    image: BRAND_ASSETS.menTraining,
    positionClass: 'object-top',
  },
  {
    name: 'Entrenamiento funcional',
    subtitle: 'Elasticidad multidireccional diseñada para saltos, fuerza y movilidad.',
    image: BRAND_ASSETS.womenSinMangas,
    positionClass: 'object-top',
  },
  {
    name: 'Pilates',
    subtitle: 'Tejidos suaves de segunda piel con libertad total de estiramiento.',
    image: BRAND_ASSETS.womenSkyComfort,
    positionClass: 'object-top',
  },
  {
    name: 'Actividades al aire libre',
    subtitle: 'Capas técnicas versátiles para entrenar en parques, malecón o ciudad.',
    image: BRAND_ASSETS.menRunningOuterwear,
    positionClass: 'object-top',
  },
];

export const DEFAULT_STORE_CONFIG: StoreConfig = {
  whatsappNumber: '', // Configurable por la empresa antes de publicar (ej. 519XXXXXXXX)
  corporateEmail: '',
  storeAddress: '',
  businessHours: '',
  instagramHandle: '',
  facebookHandle: '',
  tiktokHandle: '',
  firstPurchasePromoEnabled: true,
  firstPurchasePromoPercent: 10,
  firstPurchasePromoCode: 'BIENVENIDA10',
  deliveryOptionsConfigured: false,
};

export const INITIAL_DEMO_PRODUCTS: Product[] = [
  // ===================== LÍNEA MUJER (6 PRODUCTOS) =====================
  {
    id: 'fa-m-02',
    slug: 'polera-deportiva-manga-larga',
    sku: 'FA-M-POL02',
    name: 'Polera Deportiva Manga Larga',
    gender: 'mujer',
    category: 'Casacas',
    disciplines: ['Running', 'Actividades al aire libre', 'Gimnasio'],
    price: 119,
    description:
      'Polera deportiva entallada de manga larga con medio cierre frontal, cuello alto ergonómico y el imagotipo oficial FITNESS & ACTIVE estampado en el pecho.',
    benefits: [
      'Medio cierre delantero que permite regular la ventilación al entrenar',
      'Corte anatómico de manga raglán con libertad en brazos y hombros',
      'Tela suave, elástica y transpirable ideal para el clima costero',
    ],
    material: '85% Poliéster técnico stretch, 15% Elastano',
    careInstructions: 'Lavar con cierre cerrado en agua fría. No usar secadora ni planchar.',
    usageRecommendations:
      'Perfecta para calentamientos, running temprano y actividades al aire libre.',
    sizes: ['XS', 'S', 'M', 'L'],
    colors: [
      { name: 'Negro', hex: '#141A20' },
      { name: 'Azul Marino', hex: '#062134' },
      { name: 'Blanco', hex: '#FFFFFF' },
    ],
    availability: 'disponible',
    featured: false,
    isNew: true,
    isOnSale: false,
    isDemoExample: true,
    gallery: [
      {
        url: BRAND_ASSETS.womenPolera,
        alt: 'Polera Deportiva Manga Larga negra con medio cierre FITNESS & ACTIVE',
        positionClass: 'object-contain bg-white',
        caption: 'Polera Deportiva Manga Larga — Medio cierre',
      },
    ],
  },
  {
    id: 'fa-m-03',
    slug: 'conjunto-deportivo-sin-mangas',
    sku: 'FA-M-SIN03',
    name: 'Conjunto Deportivo Sin Mangas',
    gender: 'mujer',
    category: 'Polos deportivos',
    disciplines: ['Gimnasio', 'Running', 'Entrenamiento funcional'],
    price: 129,
    description:
      'Conjunto femenino ligero compuesto por polo deportivo sin mangas y short runner negro con ribetes blancos en contraste y el logo FITNESS & ACTIVE.',
    benefits: [
      'Polo sin mangas de caída fresca que facilita la ventilación',
      'Short liviano de corte deportivo con ribete blanco estilizado',
      'Secado rápido pensado para rutinas dinámicas y días cálidos',
    ],
    material: '88% Poliéster microfibra Dry, 12% Elastano',
    careInstructions: 'Lavar con colores similares en agua fría. No usar lejía.',
    usageRecommendations:
      'Recomendado para entrenamiento funcional, cardio, gimnasio y running urbano.',
    sizes: ['XS', 'S', 'M', 'L'],
    colors: [
      { name: 'Negro / Blanco', hex: '#141A20' },
      { name: 'Azul Marino', hex: '#062134' },
      { name: 'Gris Grafito', hex: '#37414C' },
    ],
    availability: 'disponible',
    featured: true,
    isNew: false,
    isOnSale: false,
    isDemoExample: true,
    gallery: [
      {
        url: BRAND_ASSETS.womenSinMangas,
        alt: 'Conjunto Deportivo Sin Mangas femenino negro con ribete blanco FITNESS & ACTIVE',
        positionClass: 'object-contain bg-white',
        caption: 'Conjunto Deportivo Sin Mangas — Polo + Short',
      },
    ],
  },
  {
    id: 'fa-m-04',
    slug: 'conjunto-buzo-deportivo',
    sku: 'FA-M-BUZ04',
    name: 'Conjunto Buzo Deportivo',
    gender: 'mujer',
    category: 'Conjuntos',
    disciplines: ['Actividades al aire libre', 'Gimnasio', 'Pilates'],
    price: 189,
    description:
      'Conjunto buzo urbano-deportivo de dos piezas con polera crop con capucha y pantalón jogger en negro con dobles franjas laterales turquesa e imagotipo FITNESS & ACTIVE.',
    benefits: [
      'Polera crop con capucha y cordones regulables con puntas metálicas',
      'Pantalón deportivo con cintura elástica y bolsillos laterales prácticos',
      'Franjas laterales en turquesa vibrante con identidad de la marca',
    ],
    material: '75% Algodón peinado deportivo, 25% Poliéster French Terry',
    careInstructions: 'Lavar del revés con agua fría. Secar a la sombra.',
    usageRecommendations:
      'Ideal para traslados al gimnasio, calentamientos, caminatas y estilo deportivo diario.',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Negro / Turquesa', hex: '#141A20' },
      { name: 'Azul Marino / Turquesa', hex: '#062134' },
      { name: 'Gris Grafito', hex: '#37414C' },
    ],
    availability: 'disponible',
    featured: true,
    isNew: true,
    isOnSale: false,
    isDemoExample: true,
    gallery: [
      {
        url: BRAND_ASSETS.womenBuzo,
        alt: 'Conjunto Buzo Deportivo femenino negro con franjas turquesa FITNESS & ACTIVE',
        positionClass: 'object-contain bg-white',
        caption: 'Conjunto Buzo Deportivo — Polera crop + Pantalón',
      },
    ],
  },
  {
    id: 'fa-m-05',
    slug: 'conjunto-training-essential',
    sku: 'FA-M-TRA05',
    name: 'Conjunto Training Essential',
    gender: 'mujer',
    category: 'Leggings',
    disciplines: ['Gimnasio', 'Entrenamiento funcional', 'Running'],
    price: 159,
    compareAtPrice: 179,
    description:
      'Conjunto técnico de alto desempeño compuesto por top deportivo manga larga con cierre y leggings de cintura alta en negro con paneles ergonómicos en azul marino y turquesa.',
    benefits: [
      'Top manga larga con cierre frontal para regular comodidad térmica',
      'Leggings de cintura alta con bolsillo lateral práctico',
      'Tela cómoda, transpirable y de compresión estilizada',
    ],
    material: '80% Poliamida de alta densidad, 20% Elastano',
    careInstructions: 'Lavar a máquina en ciclo delicado con agua fría. No planchar.',
    usageRecommendations:
      'Pensado para entrenamiento funcional, gimnasio intensivo y sesiones al aire libre.',
    sizes: ['XS', 'S', 'M', 'L'],
    colors: [
      { name: 'Negro / Turquesa', hex: '#062134' },
      { name: 'Azul Marino', hex: '#0D3450' },
      { name: 'Gris Grafito', hex: '#37414C' },
    ],
    availability: 'disponible',
    featured: false,
    isNew: true,
    isOnSale: true,
    isDemoExample: true,
    gallery: [
      {
        url: BRAND_ASSETS.womenTrainingEssential,
        alt: 'Conjunto Training Essential con top manga larga y leggings cintura alta',
        positionClass: 'object-contain bg-white',
        caption: 'Conjunto Training Essential — Vista completa y detalles',
      },
    ],
  },
  {
    id: 'fa-m-06',
    slug: 'conjunto-running-pink',
    sku: 'FA-M-RUN06',
    name: 'Conjunto Running Pink',
    gender: 'mujer',
    category: 'Shorts',
    disciplines: ['Running', 'Entrenamiento funcional', 'Actividades al aire libre'],
    price: 119,
    compareAtPrice: 139,
    description:
      'Conjunto deportivo en tono rosado vibrante compuesto por top con cierre frontal de sujeción firme y short running liviano con cintura elástica y cordón regulable.',
    benefits: [
      'Top con cierre delantero práctico que brinda soporte al correr',
      'Short deportivo ligero con libertad total de zancada',
      'Tejido de secado rápido diseñado para pista, malecón y exteriores',
    ],
    material: '84% Poliéster ligero transpirable, 16% Elastano',
    careInstructions: 'Lavar con agua fría y jabón neutro. Secar a la sombra.',
    usageRecommendations:
      'Ideal para running en pista o calle, cardio y circuitos al aire libre.',
    sizes: ['XS', 'S', 'M', 'L'],
    colors: [
      { name: 'Rosa Deportivo', hex: '#E86A9C' },
      { name: 'Negro', hex: '#141A20' },
      { name: 'Turquesa', hex: '#26B8C1' },
    ],
    availability: 'disponible',
    featured: false,
    isNew: false,
    isOnSale: true,
    isDemoExample: true,
    gallery: [
      {
        url: BRAND_ASSETS.womenRunningPink,
        alt: 'Conjunto Running Pink con top cierre frontal y short deportivo rosado',
        positionClass: 'object-contain bg-white',
        caption: 'Conjunto Running Pink — Top con cierre + Short',
      },
    ],
  },
  {
    id: 'fa-m-07',
    slug: 'conjunto-deportivo-sky-comfort',
    sku: 'FA-M-SKY07',
    name: 'Conjunto Deportivo Sky Comfort',
    gender: 'mujer',
    category: 'Tops deportivos',
    disciplines: ['Pilates', 'Actividades al aire libre', 'Gimnasio'],
    price: 169,
    description:
      'Conjunto de diseño minimalista en tono celeste suave integrado por top deportivo de escote cuadrado y pantalón de pierna ancha con pretina alta confortable.',
    benefits: [
      'Top deportivo con tirantes firmes y calce suave',
      'Tela suave y transpirable de tacto agradable durante toda la jornada',
      'Pantalón de pierna ancha que ofrece caída fluida y máxima comodidad',
    ],
    material: '78% Modal técnico deportivo, 16% Poliéster, 6% Elastano',
    careInstructions: 'Lavar en ciclo suave con agua fría. No usar lejía ni secadora.',
    usageRecommendations:
      'Excelente para pilates, estiramientos, bienestar y uso cómodo antes o después de entrenar.',
    sizes: ['XS', 'S', 'M', 'L'],
    colors: [
      { name: 'Celeste Sky', hex: '#9FC1F2' },
      { name: 'Blanco Perla', hex: '#F1F5F9' },
      { name: 'Negro', hex: '#141A20' },
    ],
    availability: 'disponible',
    featured: false,
    isNew: true,
    isOnSale: false,
    isDemoExample: true,
    gallery: [
      {
        url: BRAND_ASSETS.womenSkyComfort,
        alt: 'Conjunto Deportivo Sky Comfort celeste con top deportivo y pantalón pierna ancha',
        positionClass: 'object-contain bg-white',
        caption: 'Conjunto Deportivo Sky Comfort — Top + Pantalón pierna ancha',
      },
    ],
  },

  // ===================== LÍNEA HOMBRE (6 PRODUCTOS) =====================
  {
    id: 'fa-h-01',
    slug: 'conjunto-training-black',
    sku: 'FA-H-TRB01',
    name: 'Conjunto Training Black',
    gender: 'hombre',
    category: 'Conjuntos',
    disciplines: ['Gimnasio', 'Entrenamiento funcional', 'Actividades al aire libre'],
    price: 169,
    description:
      'Conjunto deportivo masculino de dos piezas en color negro clásico integrado por polo de manga raglán y pantalón jogger tapered con isotipo FITNESS & ACTIVE en turquesa.',
    benefits: [
      'Polo técnico de manga raglán que facilita levantamientos y movilidad',
      'Pantalón jogger con cintura elástica, cordón ajustable y bolsillos laterales',
      'Tejido elástico, cómodo y resistente al uso diario en gimnasio',
    ],
    material: '86% Poliéster técnico stretch, 14% Elastano',
    careInstructions: 'Lavar a máquina en agua fría. Secar a la sombra y no planchar.',
    usageRecommendations:
      'Ideal para gimnasio, entrenamiento funcional y traslados deportivos.',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Negro / Turquesa', hex: '#141A20' },
      { name: 'Azul Marino', hex: '#062134' },
      { name: 'Gris Grafito', hex: '#37414C' },
    ],
    availability: 'disponible',
    featured: true,
    isNew: false,
    isOnSale: false,
    isDemoExample: true,
    gallery: [
      {
        url: BRAND_ASSETS.menTrainingBlack,
        alt: 'Conjunto Training Black masculino con polo manga corta y jogger negro',
        positionClass: 'object-contain bg-white',
        caption: 'Conjunto Training Black — Polo + Pantalón jogger',
      },
    ],
  },
  {
    id: 'fa-h-02',
    slug: 'conjunto-training-sprint',
    sku: 'FA-H-TRS02',
    name: 'Conjunto Training Sprint',
    gender: 'hombre',
    category: 'Polos deportivos',
    disciplines: ['Running', 'Gimnasio', 'Entrenamiento funcional'],
    price: 149,
    compareAtPrice: 169,
    description:
      'Conjunto deportivo en azul marino con franjas laterales turquesa compuesto por polo técnico de cuello alto con medio cierre frontal y short deportivo ligero.',
    benefits: [
      'Polo con medio cierre que permite regular ventilación durante el esfuerzo',
      'Short deportivo con paneles laterales respirables y cintura cómoda',
      'Combinación insignia en azul marino y turquesa FITNESS & ACTIVE',
    ],
    material: '88% Poliéster microfibra DryFlow, 12% Elastano',
    careInstructions: 'Lavar con cierre cerrado en agua fría. No usar lejía ni secadora.',
    usageRecommendations:
      'Excelente para running, circuitos funcionales, fútbol recreativo y gimnasio.',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Azul Marino / Turquesa', hex: '#062134' },
      { name: 'Negro / Turquesa', hex: '#141A20' },
      { name: 'Gris Grafito', hex: '#37414C' },
    ],
    availability: 'disponible',
    featured: true,
    isNew: true,
    isOnSale: true,
    isDemoExample: true,
    gallery: [
      {
        url: BRAND_ASSETS.menTrainingSprint,
        alt: 'Conjunto Training Sprint masculino azul marino y turquesa con polo cierre y short',
        positionClass: 'object-contain bg-white',
        caption: 'Conjunto Training Sprint — Polo medio cierre + Short',
      },
    ],
  },
  {
    id: 'fa-h-03',
    slug: 'conjunto-running-hombre',
    sku: 'FA-H-RUN03',
    name: 'Conjunto Running',
    gender: 'hombre',
    category: 'Shorts',
    disciplines: ['Running', 'Entrenamiento funcional', 'Actividades al aire libre'],
    price: 129,
    description:
      'Conjunto ultraliviano compuesto por polo sin mangas de corte atlético y short deportivo blanco con isotipo FITNESS & ACTIVE en turquesa y azul marino.',
    benefits: [
      'Polo sin mangas que brinda ventilación superior en climas cálidos',
      'Short deportivo ligero con libertad completa de zancada',
      'Secado rápido diseñado para correr sin peso adicional',
    ],
    material: '90% Poliéster AirMesh ligero, 10% Elastano',
    careInstructions: 'Lavar con prendas blancas en agua fría. Secar a la sombra.',
    usageRecommendations:
      'Pensado para running en pista, malecón, cardio y entrenamientos al aire libre.',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Blanco', hex: '#FFFFFF' },
      { name: 'Azul Marino', hex: '#062134' },
      { name: 'Negro', hex: '#141A20' },
    ],
    availability: 'disponible',
    featured: false,
    isNew: true,
    isOnSale: false,
    isDemoExample: true,
    gallery: [
      {
        url: BRAND_ASSETS.menRunningWhite,
        alt: 'Conjunto Running masculino blanco con polo sin mangas y short deportivo',
        positionClass: 'object-contain bg-white',
        caption: 'Conjunto Running — Polo sin mangas + Short deportivo',
      },
    ],
  },
  {
    id: 'fa-h-04',
    slug: 'conjunto-urban-force',
    sku: 'FA-H-UBF04',
    name: 'Conjunto Urban Force',
    gender: 'hombre',
    category: 'Prendas de entrenamiento',
    disciplines: ['Gimnasio', 'Entrenamiento funcional', 'Actividades al aire libre'],
    price: 159,
    description:
      'Conjunto de entrenamiento en negro integral compuesto por camiseta deportiva sin mangas de sisas amplias y pantalón jogger estilizado con logo FITNESS & ACTIVE.',
    benefits: [
      'Camiseta sin mangas diseñada para máximo rango de movimiento en brazos y hombros',
      'Pantalón jogger cómodo con bolsillos profundos y puños ajustados',
      'Estética moderna y sobria lista para gimnasio y uso urbano',
    ],
    material: '85% Poliéster deportivo stretch, 15% Elastano',
    careInstructions: 'Lavar del revés en ciclo suave con agua fría. No planchar.',
    usageRecommendations:
      'Ideal para entrenamientos de fuerza, calistenia, funcional y gimnasio.',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Negro', hex: '#141A20' },
      { name: 'Gris Grafito', hex: '#37414C' },
      { name: 'Azul Marino', hex: '#062134' },
    ],
    availability: 'disponible',
    featured: false,
    isNew: true,
    isOnSale: false,
    isDemoExample: true,
    gallery: [
      {
        url: BRAND_ASSETS.menUrbanForce,
        alt: 'Conjunto Urban Force masculino con camiseta sin mangas y pantalón jogger negro',
        positionClass: 'object-contain bg-white',
        caption: 'Conjunto Urban Force — Camiseta sin mangas + Jogger',
      },
    ],
  },
  {
    id: 'fa-h-05',
    slug: 'conjunto-active-motion',
    sku: 'FA-H-ACM05',
    name: 'Conjunto Active Motion',
    gender: 'hombre',
    category: 'Conjuntos',
    disciplines: ['Running', 'Gimnasio', 'Actividades al aire libre'],
    price: 139,
    compareAtPrice: 159,
    description:
      'Conjunto deportivo dinámico en tono celeste intenso con paneles laterales en azul marino y turquesa, integrado por camiseta deportiva respirable y short deportivo.',
    benefits: [
      'Camiseta de corte atlético con costuras ergonómicas y secado acelerado',
      'Short deportivo con bolsillos laterales y cintura elástica segura',
      'Color vibrante con detalles contrastantes que destacan al aire libre',
    ],
    material: '88% Poliéster técnico transpirable, 12% Elastano',
    careInstructions: 'Lavar a máquina en agua fría con colores similares. No usar lejía.',
    usageRecommendations:
      'Perfecto para running, entrenamientos grupales, parques y gimnasio.',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Celeste / Azul Marino', hex: '#3EA3FF' },
      { name: 'Azul Marino / Turquesa', hex: '#062134' },
      { name: 'Negro', hex: '#141A20' },
    ],
    availability: 'disponible',
    featured: true,
    isNew: false,
    isOnSale: true,
    isDemoExample: true,
    gallery: [
      {
        url: BRAND_ASSETS.menActiveMotion,
        alt: 'Conjunto Active Motion masculino celeste con camiseta y short deportivo',
        positionClass: 'object-contain bg-white',
        caption: 'Conjunto Active Motion — Camiseta deportiva + Short',
      },
    ],
  },
  {
    id: 'fa-h-06',
    slug: 'conjunto-urban-gray',
    sku: 'FA-H-UBG06',
    name: 'Conjunto Urban Gray',
    gender: 'hombre',
    category: 'Pantalones deportivos',
    disciplines: ['Actividades al aire libre', 'Gimnasio', 'Entrenamiento funcional'],
    price: 175,
    description:
      'Conjunto deportivo completo en gris grafito con paneles ergonómicos azul marino y turquesa, compuesto por camiseta deportiva técnica y pantalón jogger con cordón ajustable.',
    benefits: [
      'Camiseta respirable con cortes en hombros y costados que estilizan',
      'Pantalón jogger de calce cónico con bolsillos laterales y ajuste cómodo',
      'Versátil para entrenar en interiores, exteriores o mañanas frescas',
    ],
    material: '84% Poliéster técnico bielástico, 16% Elastano',
    careInstructions: 'Lavar en agua fría ciclo suave. Secar a la sombra.',
    usageRecommendations:
      'Excelente para gimnasio, calentamientos, entrenamiento funcional y actividades al aire libre.',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Gris Grafito / Turquesa', hex: '#4B5563' },
      { name: 'Negro / Turquesa', hex: '#141A20' },
      { name: 'Azul Marino', hex: '#062134' },
    ],
    availability: 'disponible',
    featured: false,
    isNew: true,
    isOnSale: false,
    isDemoExample: true,
    gallery: [
      {
        url: BRAND_ASSETS.menUrbanGray,
        alt: 'Conjunto Urban Gray masculino gris grafito con camiseta deportiva y pantalón jogger',
        positionClass: 'object-contain bg-white',
        caption: 'Conjunto Urban Gray — Camiseta deportiva + Pantalón jogger',
      },
    ],
  },
];

export const EDITORIAL_GUIDES: GuideArticle[] = [
  {
    id: 'guia-tallas-ajuste',
    title: 'Cómo elegir tu talla deportiva según tu disciplina',
    category: 'Guía de tallas',
    readTime: '3 min de lectura',
    summary:
      'Conoce la diferencia entre ajuste compresivo, ergonómico y relajado para comprar con seguridad desde casa.',
    recommendedDiscipline: 'Gimnasio',
    imageUrl: BRAND_ASSETS.womenTraining,
    imagePositionClass: 'object-top',
    sections: [
      {
        heading: 'Mide con cinta flexible sin presionar',
        body: 'Toma las medidas de pecho, cintura y cadera en centímetros de pie y con postura relajada. Si estás entre dos tallas, elige la menor para compresión firme (pilates o running) o la mayor para un calce más holgado.',
      },
      {
        heading: 'Ajuste según el tipo de movimiento',
        body: 'Para entrenamiento funcional y running conviene evitar exceso de tela que genere fricción. En prendas de abrigo o calentamiento, un corte ligeramente estructurado permite usar una primera capa debajo.',
      },
    ],
  },
  {
    id: 'guia-materiales-clima-lima',
    title: 'Textiles técnicos ideales para el clima de Lima y Callao',
    category: 'Materiales',
    readTime: '4 min de lectura',
    summary:
      'Humedad costera, sol intenso o brisa marina: qué tejidos priorizar para entrenar cómodo todo el año.',
    recommendedDiscipline: 'Running',
    imageUrl: BRAND_ASSETS.flatlayEditorial,
    imagePositionClass: 'object-center',
    sections: [
      {
        heading: 'Evita el algodón pesado en sesiones intensas',
        body: 'Aunque es suave al inicio, el algodón retiene humedad y aumenta de peso. Las mezclas de poliéster microperforado y poliamida con elastano facilitan la evaporación incluso en mañanas húmedas.',
      },
      {
        heading: 'Capas ligeras para la brisa costera',
        body: 'Una casaca cortaviento transpirable sobre un polo seco permite regular el calor corporal al trotar por la costa o entrenar al aire libre sin sobrecalentarte.',
      },
    ],
  },
  {
    id: 'guia-equipamiento-disciplina',
    title: 'Equipamiento esencial para pilates, funcional y gimnasio',
    category: 'Disciplinas',
    readTime: '3 min de lectura',
    summary:
      'Cómo armar un guardarropa deportivo versátil con pocas prendas combinables de alta durabilidad.',
    recommendedDiscipline: 'Pilates',
    imageUrl: BRAND_ASSETS.womenPilatesOuterwear,
    imagePositionClass: 'object-top',
    sections: [
      {
        heading: 'Prioriza versatilidad y paleta neutra',
        body: 'Combinar tonos base como azul marino, grafito, negro y blanco con acentos turquesa te permite intercambiar tops, polos, shorts y leggings en múltiples rutinas semanales.',
      },
      {
        heading: 'Cuidado para alargar la vida útil',
        body: 'Lavar en agua fría, evitar suavizantes (que obstruyen fibras transpirables) y secar a la sombra preserva la elasticidad y el color original por mucho más tiempo.',
      },
    ],
  },
];

export const LIMA_CALLAO_DISTRICTS: string[] = [
  'Callao (Cercado)',
  'Bellavista',
  'Carmen de la Legua-Reynoso',
  'La Perla',
  'La Punta',
  'Ventanilla',
  'Mi Perú',
  'San Miguel',
  'Pueblo Libre',
  'Magdalena del Mar',
  'Jesús María',
  'Lince',
  'Miraflores',
  'San Isidro',
  'Barranco',
  'Santiago de Surco',
  'San Borja',
  'La Molina',
  'Surquillo',
  'Cercado de Lima',
  'Los Olivos',
  'San Martín de Porres',
  'Chorrillos',
  'Otro distrito de Lima Metropolitana',
];
