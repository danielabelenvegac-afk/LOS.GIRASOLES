import { Product, Testimonial, FAQItem } from '../types';
import fashionWomenImg from '../assets/images/fashion_women_1784840338468.jpg';
import fashionMenImg from '../assets/images/fashion_men_1784840346580.jpg';

export const PRODUCTS: Product[] = [
  {
    id: 'girasol-1',
    name: 'Chaqueta Denim Vintage American Classic',
    description: 'Chaqueta de mezclilla americana con corte clásico relajado, deslavado artesanal y botones metálicos de alta calidad.',
    price: 15.00,
    originalPrice: 35.00,
    condition: 'Seminuevo',
    quality: 'Premium',
    category: ['Damas', 'Casual', 'Chaquetas', 'Jeans'],
    size: ['S', 'M', 'L'],
    brand: "Levi's Premium",
    image: fashionWomenImg,
    isNewArrival: true,
    featured: true,
    inStock: true,
    color: 'Azul Mezclilla',
    material: '100% Algodón Rígido'
  },
  {
    id: 'girasol-2',
    name: 'Chaqueta Utility Streetwear',
    description: 'Chaqueta utilitaria para caballero con múltiples bolsillos frontales y textura de gabardina de alta resistencia.',
    price: 18.50,
    originalPrice: 40.00,
    condition: 'Nuevo',
    quality: 'Triple A',
    category: ['Caballeros', 'Casual', 'Chaquetas'],
    size: ['M', 'L', 'XL'],
    brand: 'GAP Outfitters',
    image: fashionMenImg,
    isNewArrival: true,
    featured: true,
    inStock: true,
    color: 'Azul Marino / Mezclilla',
    material: 'Algodón Gabardina'
  },
  {
    id: 'girasol-3',
    name: 'Vestido Estampado Floral Primavera',
    description: 'Elegante vestido midi de cuello en V con tejido fluido transpirable y cinturón ajustable.',
    price: 12.00,
    originalPrice: 28.00,
    condition: 'Nuevo',
    quality: 'Premium',
    category: ['Damas', 'Casual', 'Vestidos'],
    size: ['XS', 'S', 'M'],
    brand: 'Banana Republic',
    image: 'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?q=80&w=800&auto=format&fit=crop',
    isNewArrival: true,
    featured: true,
    inStock: true,
    color: 'Verde Oliva Floral',
    material: 'Viscosa Ecológica'
  },
  {
    id: 'girasol-4',
    name: 'Saco Blazer Ejecutivo Modern fit',
    description: 'Blazer estructurado en tono neutro elegante para oficina o eventos formales. Textura impecable.',
    price: 20.00,
    originalPrice: 45.00,
    condition: 'Seminuevo',
    quality: 'Premium',
    category: ['Damas', 'Formal', 'Chaquetas'],
    size: ['M', 'L'],
    brand: 'Ann Taylor USA',
    image: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?q=80&w=800&auto=format&fit=crop',
    isNewArrival: false,
    featured: true,
    inStock: true,
    color: 'Beige Claro',
    material: 'Poliéster / Viscosa Suave'
  },
  {
    id: 'girasol-5',
    name: 'Jeans High Rise Fit Straight',
    description: 'Pantalón de tiro alto corte recto super favorecedor con costuras reforzadas.',
    price: 9.50,
    originalPrice: 22.00,
    condition: 'Usado',
    quality: 'Triple A',
    category: ['Damas', 'Casual', 'Jeans'],
    size: ['S', 'M'],
    brand: 'American Eagle',
    image: 'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?q=80&w=800&auto=format&fit=crop',
    isNewArrival: false,
    featured: false,
    inStock: true,
    color: 'Azul Medio',
    material: 'Algodón con Elastano'
  },
  {
    id: 'girasol-6',
    name: 'Hoodie Deportivo Fleece Tech',
    description: 'Sudadera deportiva acolchada con capucha integrada y gorra ajustable. Máximo confort térmico.',
    price: 14.00,
    originalPrice: 32.00,
    condition: 'Nuevo',
    quality: 'Triple A',
    category: ['Caballeros', 'Deportivo', 'Casual'],
    size: ['M', 'L', 'XL'],
    brand: 'Nike Sportswear',
    image: 'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?q=80&w=800&auto=format&fit=crop',
    isNewArrival: true,
    featured: false,
    inStock: true,
    color: 'Gris Jaspeado',
    material: 'Algodón Fleece'
  },
  {
    id: 'girasol-7',
    name: 'Conjunto Infantil Overol & Playera',
    description: 'Tierno conjunto para niño/niña con overol de mezclilla suave y playera 100% algodón orgánico.',
    price: 6.50,
    originalPrice: 18.00,
    condition: 'Nuevo',
    quality: 'Triple A',
    category: ['Niños', 'Casual'],
    size: ['4T', '6T', '8T'],
    brand: "Carter's USA",
    image: 'https://images.unsplash.com/photo-1622290291468-a28f7a7dc6a8?q=80&w=800&auto=format&fit=crop',
    isNewArrival: true,
    featured: true,
    inStock: true,
    color: 'Azul Mezclilla / Blanco',
    material: 'Algodón Suave Antialérgico'
  },
  {
    id: 'girasol-8',
    name: 'Chaqueta Puffer Abrigadora Invierno',
    description: 'Chaqueta acolchada ultraligera resistente al viento y al frío con cierre hermético.',
    price: 18.00,
    originalPrice: 42.00,
    condition: 'Seminuevo',
    quality: 'Premium',
    category: ['Damas', 'Chaquetas', 'Casual'],
    size: ['S', 'M'],
    brand: 'Columbia USA',
    image: 'https://images.unsplash.com/photo-1544441893-675973e31985?q=80&w=800&auto=format&fit=crop',
    isNewArrival: false,
    featured: true,
    inStock: true,
    color: 'Verde Olivo',
    material: 'Nylon Impermeable con Térmico'
  },
  {
    id: 'girasol-9',
    name: 'Camisa Oxford Formal Slim Fit',
    description: 'Camisa de vestir para caballero en tejido Oxford de algodón transpirable sin arrugas.',
    price: 8.00,
    originalPrice: 20.00,
    condition: 'Usado',
    quality: 'Normal',
    category: ['Caballeros', 'Formal'],
    size: ['S', 'M', 'L'],
    brand: 'Tommy Hilfiger',
    image: 'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?q=80&w=800&auto=format&fit=crop',
    isNewArrival: false,
    featured: false,
    inStock: true,
    color: 'Blanco Puro',
    material: '100% Algodón Oxford'
  },
  {
    id: 'girasol-10',
    name: 'Pantalón Jogger Athleisure',
    description: 'Pantalón deportivo con elástico ajustado en cintura y tobillos. Ideal para ejercicio o estar cómodo.',
    price: 5.50,
    originalPrice: 15.00,
    condition: 'Seminuevo',
    quality: 'Normal',
    category: ['Damas', 'Deportivo', 'Casual'],
    size: ['XS', 'S', 'M'],
    brand: 'Under Armour',
    image: 'https://images.unsplash.com/photo-1506629082955-511b1aa562c8?q=80&w=800&auto=format&fit=crop',
    isNewArrival: false,
    featured: false,
    inStock: true,
    color: 'Negro Mate',
    material: 'Poliéster Deportivo'
  },
  {
    id: 'girasol-11',
    name: 'Playera Básica Algodón Orgánico',
    description: 'Playera clásica de cuello redondo en suave tejido de algodón transpirable ideal para uso diario.',
    price: 1.50,
    originalPrice: 8.00,
    condition: 'Usado',
    quality: 'Normal',
    category: ['Damas', 'Casual'],
    size: ['S', 'M', 'L'],
    brand: 'Old Navy',
    image: 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?q=80&w=800&auto=format&fit=crop',
    isNewArrival: false,
    featured: false,
    inStock: true,
    color: 'Blanco / Algodón',
    material: '100% Algodón'
  },
  {
    id: 'girasol-12',
    name: 'Chaqueta Infantil Rompevientos',
    description: 'Chaqueta ligera para niños con forro interior suave e impresos divertidos.',
    price: 4.50,
    originalPrice: 12.00,
    condition: 'Seminuevo',
    quality: 'Triple A',
    category: ['Niños', 'Chaquetas', 'Deportivo'],
    size: ['4T', '6T'],
    brand: 'Old Navy Kids',
    image: 'https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?q=80&w=800&auto=format&fit=crop',
    isNewArrival: false,
    featured: false,
    inStock: true,
    color: 'Amarillo Girasol',
    material: 'Poliéster Liviano Impermeable'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't-1',
    name: 'María Fernanda Ruiz',
    role: 'Madre de Familia & Estudiante',
    comment: '¡Me encanta Los Girasoles! Encontré prendas de marcas americanas desde $1.50 hasta $15 dólares. Excelente calidad en ropa nueva, seminueva y usada.',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=200&auto=format&fit=crop'
  },
  {
    id: 't-2',
    name: 'Carlos Eduardo Mendoza',
    role: 'Profesionista',
    comment: 'Compré 3 camisas de vestir en calidad Triple A por solo $8 dólares cada una. La atención por WhatsApp fue súper rápida.',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop'
  },
  {
    id: 't-3',
    name: 'Sofía & Camila Torres',
    role: 'Jóvenes Universitarias',
    comment: 'Es nuestra boutique favorita. Todo el catálogo está expresado en dólares con precios desde $1.50 hasta $20 USD. Muy accesible y sostenible.',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200&auto=format&fit=crop'
  }
];

export const FAQS: FAQItem[] = [
  {
    id: 'faq-1',
    question: '¿En qué moneda están expresados los precios?',
    answer: 'Todos nuestros precios están indicados en DÓLARES (USD), con un rango muy accesible que va desde $1.50 hasta un máximo de $20.00 USD por prenda.'
  },
  {
    id: 'faq-2',
    question: '¿Cómo se clasifica la ropa (Estado y Calidad)?',
    answer: 'Clasificamos el estado de las prendas en: Nuevo (con etiqueta o sin uso), Seminuevo (mínimo uso en estado óptimo) y Usado (listas para lucir). En cuanto a calidad manejamos tres niveles: Normal, Triple A y Premium.'
  },
  {
    id: 'faq-3',
    question: '¿Cómo puedo apartar o comprar una prenda?',
    answer: 'Explora nuestra Galería de estilos en la web y presiona el botón "Añadir a mi bolsa" o "Consultar por WhatsApp" para enviarnos tu pedido directo por chat.'
  },
  {
    id: 'faq-4',
    question: '¿Cuáles son las formas de pago aceptadas?',
    answer: 'Aceptamos pagos en efectivo en dólares o moneda local, transferencias bancarias y tarjetas.'
  },
  {
    id: 'faq-5',
    question: '¿Cada cuánto tiempo llegan nuevos ingresos?',
    answer: '¡Recibimos ropa americana seleccionada todas las semanas! Revisa nuestro apartado "Novedades de la semana" para no perderte piezas únicas.'
  }
];
