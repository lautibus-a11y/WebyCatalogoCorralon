/* ==========================================================================
   VÉRTICE MATERIALES — DATOS COMPARTIDOS DEL CATÁLOGO
   Cargado por la portada y por catalogo.html (compatible con file:// y HTTP)
   ========================================================================== */
window.VERTICE_DATA = (() => {
  'use strict';

  const WHATSAPP_NUMBER = '5491100000000';
  const STORAGE_KEY = 'vertice_quote_cart_v1';

  const CATEGORIES = [
    {
      id: 'cementos',
      num: '01',
      name: 'Cementos y cales',
      tagline: 'Ligantes hidráulicos certificados para hormigón estructural, mampostería y terminaciones.',
      img: 'https://images.unsplash.com/photo-1589939705384-5185137a7f0f?auto=format&fit=crop&w=900&q=80'
    },
    {
      id: 'ladrillos',
      num: '02',
      name: 'Ladrillos y bloques',
      tagline: 'Mampostería cerámica, común y bloques de hormigón de alta precisión dimensional.',
      img: 'https://images.unsplash.com/photo-1590069261209-f8e9b8642343?auto=format&fit=crop&w=900&q=80'
    },
    {
      id: 'aridos',
      num: '03',
      name: 'Arena y piedra',
      tagline: 'Áridos seleccionados a granel o en bolsón para hormigones, revoques y bases.',
      img: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=900&q=80'
    },
    {
      id: 'hierros',
      num: '04',
      name: 'Hierros y mallas',
      tagline: 'Acero nervurado ADN 420, mallas electrosoldadas y alambres para estructuras seguras.',
      img: 'https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&w=900&q=80'
    },
    {
      id: 'sanitarios',
      num: '05',
      name: 'Sanitarios y plomería',
      tagline: 'Conducción de agua fría/caliente, desagües cloacales y almacenamiento tricapa.',
      img: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=900&q=80'
    },
    {
      id: 'herramientas',
      num: '06',
      name: 'Herramientas',
      tagline: 'Equipamiento de obra pesada, medición láser y herramientas manuales profesionales.',
      img: 'https://images.unsplash.com/photo-1530124566582-a618bc2615dc?auto=format&fit=crop&w=900&q=80'
    },
    {
      id: 'techos',
      num: '07',
      name: 'Techos y chapas',
      tagline: 'Cubiertas cincalum, perfilería galvanizada y aislación termoacústica de alto rendimiento.',
      img: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=80'
    },
    {
      id: 'varios',
      num: '08',
      name: 'Materiales varios',
      tagline: 'Adhesivos técnicos, impermeabilizantes, membranas y aditivos para cada etapa de obra.',
      img: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=900&q=80'
    }
  ];

  const PRODUCTS = [
    // Cementos y cales
    { id: 'p1', cat: 'cementos', name: 'Cemento Portland CPC40', desc: 'Bolsa de alta resistencia para hormigones estructurales, losas y columnas.', unit: 'Bolsa 50 kg', price: 12900, img: 'https://images.unsplash.com/photo-1589939705384-5185137a7f0f?auto=format&fit=crop&w=800&q=80' },
    { id: 'p2', cat: 'cementos', name: 'Cal Hidráulica Hidratada', desc: 'Excelente trabajabilidad y retención de agua para revoques y mampostería.', unit: 'Bolsa 25 kg', price: 6400, img: 'https://images.unsplash.com/photo-1517581177682-a085bb7ffb15?auto=format&fit=crop&w=800&q=80' },
    { id: 'p3', cat: 'cementos', name: 'Cemento de Albañilería', desc: 'Mezcla lista para morteros de asiento, revoques gruesos y carpetas.', unit: 'Bolsa 40 kg', price: 9800, img: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=800&q=80' },
    { id: 'p25', cat: 'cementos', name: 'Cal Aérea Hidratada Viva', desc: 'Máxima blancura y plasticidad para enlucidos finos y revoques exteriores.', unit: 'Bolsa 25 kg', price: 7900, img: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=800&q=80' },
    { id: 'p26', cat: 'cementos', name: 'Yeso París Interior', desc: 'Fraguado controlado y terminación lisa para cielorrasos y paredes interiores.', unit: 'Bolsa 35 kg', price: 11200, img: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=800&q=80' },
    { id: 'p27', cat: 'cementos', name: 'Revoque Premezclado 3 en 1', desc: 'Azotado hidrófugo, grueso y fino en una sola aplicación de alta productividad.', unit: 'Bolsa 30 kg', price: 10500, img: 'https://images.unsplash.com/photo-1589939705384-5185137a7f0f?auto=format&fit=crop&w=800&q=80' },

    // Ladrillos y bloques
    { id: 'p4', cat: 'ladrillos', name: 'Ladrillo Hueco 12×18×33', desc: 'Cerramientos exteriores e interiores con gran aislación térmica y acústica.', unit: 'Pallet / Unidad', price: 1150, img: 'https://images.unsplash.com/photo-1590069261209-f8e9b8642343?auto=format&fit=crop&w=800&q=80' },
    { id: 'p5', cat: 'ladrillos', name: 'Ladrillo Común Seleccionado', desc: 'Ideal para muros portantes, cimientos y arquitectura a la vista.', unit: 'Mil / Unidad', price: 320, img: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=800&q=80' },
    { id: 'p6', cat: 'ladrillos', name: 'Bloque de Hormigón 19×19×39', desc: 'Precisión dimensional y máxima resistencia estructural para obra rápida.', unit: 'Unidad', price: 1950, img: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=800&q=80' },
    { id: 'p28', cat: 'ladrillos', name: 'Ladrillo Hueco 8×18×33', desc: 'Tabiquería interior liviana con excelente rendimiento por metro cuadrado.', unit: 'Pallet / Unidad', price: 890, img: 'https://images.unsplash.com/photo-1590069261209-f8e9b8642343?auto=format&fit=crop&w=800&q=80' },
    { id: 'p29', cat: 'ladrillos', name: 'Ladrillo Portante 18×19×33', desc: 'Apto para muros de carga en viviendas de hasta dos plantas sin estructura extra.', unit: 'Pallet / Unidad', price: 1680, img: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=800&q=80' },
    { id: 'p30', cat: 'ladrillos', name: 'Bloque Hormigón Celular (HCCA)', desc: 'Aislación térmica superior, corte limpio y rapidez de ejecución en seco.', unit: 'Unidad', price: 4200, img: 'https://images.unsplash.com/photo-1517581177682-a085bb7ffb15?auto=format&fit=crop&w=800&q=80' },

    // Arena y piedra
    { id: 'p7', cat: 'aridos', name: 'Arena Fina Lavada', desc: 'Libre de arcillas e impurezas para revoques finos y terminaciones.', unit: 'm³ / Bolsón', price: 38500, img: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=800&q=80' },
    { id: 'p8', cat: 'aridos', name: 'Piedra Partida 6/20', desc: 'Agregado grueso de alta dureza para hormigones elaborados y fundaciones.', unit: 'm³ / Bolsón', price: 54000, img: 'https://images.unsplash.com/photo-1535732759880-bbd5c7265e3f?auto=format&fit=crop&w=800&q=80' },
    { id: 'p9', cat: 'aridos', name: 'Cascote Molido', desc: 'Sub-base compactable para contrapisos y nivelación de terrenos.', unit: 'm³ / Bolsón', price: 29000, img: 'https://images.unsplash.com/photo-1589939705384-5185137a7f0f?auto=format&fit=crop&w=800&q=80' },
    { id: 'p31', cat: 'aridos', name: 'Arena Gruesa de Río', desc: 'Granulometría ideal para hormigones estructurales, carpetas y morteros.', unit: 'm³ / Bolsón', price: 36500, img: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=800&q=80' },
    { id: 'p32', cat: 'aridos', name: 'Piedra Binder 6/12', desc: 'Agregado fino seleccionado para losas alivianadas y rellenos compactos.', unit: 'm³ / Bolsón', price: 58500, img: 'https://images.unsplash.com/photo-1535732759880-bbd5c7265e3f?auto=format&fit=crop&w=800&q=80' },
    { id: 'p33', cat: 'aridos', name: 'Tosca Seleccionada', desc: 'Suelo seleccionado para rellenos estructurales y nivelación de plateas.', unit: 'm³ / Camión', price: 24500, img: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=800&q=80' },

    // Hierros y mallas
    { id: 'p10', cat: 'hierros', name: 'Hierro ADN 420 Ø 12mm', desc: 'Barras nervuradas de acero certificadas para estructuras sismorresistentes.', unit: 'Barra 12 m', price: 22800, img: 'https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&w=800&q=80' },
    { id: 'p11', cat: 'hierros', name: 'Malla Electrosoldada 15×15', desc: 'Refuerzo de acero para plateas, contrapisos y losas de hormigón.', unit: 'Paño 2.4×6 m', price: 46500, img: 'https://images.unsplash.com/photo-1565008447742-97f6f38c985c?auto=format&fit=crop&w=800&q=80' },
    { id: 'p12', cat: 'hierros', name: 'Alambre Recocido N° 16', desc: 'Flexibilidad superior para atado de armaduras y encofrados.', unit: 'Rollo / kg', price: 4900, img: 'https://images.unsplash.com/photo-1530124566582-a618bc2615dc?auto=format&fit=crop&w=800&q=80' },
    { id: 'p34', cat: 'hierros', name: 'Hierro ADN 420 Ø 8mm', desc: 'Barras de acero nervurado para estribos, encadenados y vigas livianas.', unit: 'Barra 12 m', price: 11400, img: 'https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&w=800&q=80' },
    { id: 'p35', cat: 'hierros', name: 'Hierro ADN 420 Ø 10mm', desc: 'Acero estructural certificado para columnas, vigas y losas armadas.', unit: 'Barra 12 m', price: 16900, img: 'https://images.unsplash.com/photo-1565008447742-97f6f38c985c?auto=format&fit=crop&w=800&q=80' },
    { id: 'p36', cat: 'hierros', name: 'Clavos Punta París 2½"', desc: 'Acero templado de alta resistencia para encofrados y carpintería de obra.', unit: 'Bolsa 1 kg', price: 5600, img: 'https://images.unsplash.com/photo-1530124566582-a618bc2615dc?auto=format&fit=crop&w=800&q=80' },

    // Sanitarios y plomería
    { id: 'p13', cat: 'sanitarios', name: 'Sistema Termofusión Agua', desc: 'Caños y accesorios en polipropileno virgen para agua fría y caliente.', unit: 'Tira 4 m', price: 13400, img: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=800&q=80' },
    { id: 'p14', cat: 'sanitarios', name: 'Caño Desagüe Cloacal Ø 110', desc: 'Línea reforzada con junta elástica de alta estanqueidad.', unit: 'Tira 4 m', price: 21500, img: 'https://images.unsplash.com/photo-1507652313519-d4e9174996dd?auto=format&fit=crop&w=800&q=80' },
    { id: 'p15', cat: 'sanitarios', name: 'Tanque Tricapa 1000 L', desc: 'Protección UV, capa antibacterial interior y tapa hermética.', unit: 'Unidad', price: 189000, img: 'https://images.unsplash.com/photo-1620626011761-996317b8d101?auto=format&fit=crop&w=800&q=80' },
    { id: 'p37', cat: 'sanitarios', name: 'Cámara de Inspección 60×60', desc: 'Base y aros premoldeados de hormigón o polipropileno con tapa reforzada.', unit: 'Kit completo', price: 64000, img: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=800&q=80' },
    { id: 'p38', cat: 'sanitarios', name: 'Bomba Presurizadora Silenciosa', desc: 'Aumento constante de presión para baños y duchas de viviendas modernas.', unit: 'Unidad', price: 142000, img: 'https://images.unsplash.com/photo-1507652313519-d4e9174996dd?auto=format&fit=crop&w=800&q=80' },
    { id: 'p39', cat: 'sanitarios', name: 'Llave de Paso Esférica 25 mm', desc: 'Cierre cuarto de vuelta para líneas de termofusión con máxima durabilidad.', unit: 'Unidad', price: 14800, img: 'https://images.unsplash.com/photo-1620626011761-996317b8d101?auto=format&fit=crop&w=800&q=80' },

    // Herramientas
    { id: 'p16', cat: 'herramientas', name: 'Hormigonera Profesional 130L', desc: 'Motor reforzado de bajo consumo y corona de fundición.', unit: 'Unidad', price: 485000, img: 'https://images.unsplash.com/photo-1530124566582-a618bc2615dc?auto=format&fit=crop&w=800&q=80' },
    { id: 'p17', cat: 'herramientas', name: 'Nivel Láser Autonivelante', desc: 'Precisión milimétrica para replanteo, carpintería y revestimientos.', unit: 'Unidad', price: 118000, img: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80' },
    { id: 'p18', cat: 'herramientas', name: 'Carretilla Reforzada Chapa 18', desc: 'Rueda neumática con rulemanes y batea estampada sin costuras.', unit: 'Unidad', price: 129000, img: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=800&q=80' },
    { id: 'p40', cat: 'herramientas', name: 'Amoladora Angular 115 mm', desc: 'Motor de alto torque con empuñadura antivibración para corte y desbaste.', unit: 'Unidad', price: 96500, img: 'https://images.unsplash.com/photo-1530124566582-a618bc2615dc?auto=format&fit=crop&w=800&q=80' },
    { id: 'p41', cat: 'herramientas', name: 'Pala Ancha Cabo Fresno', desc: 'Hoja estampada en acero al carbono templado para áridos y mezclas.', unit: 'Unidad', price: 28400, img: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80' },
    { id: 'p42', cat: 'herramientas', name: 'Regla de Aluminio 2.5 m', desc: 'Perfil reforzado para fratasado, nivelación de carpetas y revoques.', unit: 'Unidad', price: 34200, img: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=800&q=80' },

    // Techos y chapas
    { id: 'p19', cat: 'techos', name: 'Chapa Cincalum Trapezoidal C25', desc: 'Excelente resistencia a la corrosión y máxima rigidez estructural.', unit: 'Metro lineal', price: 16400, img: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80' },
    { id: 'p20', cat: 'techos', name: 'Aislante Térmico Lana de Vidrio', desc: 'Rollo con foil de aluminio para cubiertas livianas y cielorrasos.', unit: 'Rollo 1.2×18 m', price: 78500, img: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=80' },
    { id: 'p21', cat: 'techos', name: 'Perfil C Galvanizado 100×50', desc: 'Estructura liviana de alta durabilidad para techos y entrepisos.', unit: 'Barra 6 m', price: 49800, img: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80' },
    { id: 'p43', cat: 'techos', name: 'Chapa Prepintada Negra C25', desc: 'Terminación arquitectónica mate con protección anticorrosiva superior.', unit: 'Metro lineal', price: 21900, img: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80' },
    { id: 'p44', cat: 'techos', name: 'Membrana Bajo Teja 10 mm', desc: 'Espuma de polietileno aluminizada impermeable y termoaislante.', unit: 'Rollo 20 m²', price: 42600, img: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=80' },
    { id: 'p45', cat: 'techos', name: 'Tornillo Autoperforante T2', desc: 'Arandela de neoprene vulcanizado para fijación estanca de chapas.', unit: 'Caja 100 u.', price: 11800, img: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80' },

    // Materiales varios
    { id: 'p22', cat: 'varios', name: 'Adhesivo Impermeable Porcelanato', desc: 'Máxima adherencia para piezas de baja absorción en interior y exterior.', unit: 'Bolsa 30 kg', price: 18900, img: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=800&q=80' },
    { id: 'p23', cat: 'varios', name: 'Membrana Asfáltica 4 mm', desc: 'Protección total contra filtraciones con aluminio no crack.', unit: 'Rollo 10 m²', price: 62500, img: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80' },
    { id: 'p24', cat: 'varios', name: 'Hidrófugo Químico Inorgánico', desc: 'Aditivo líquido para morteros impermeables en cimientos y muros.', unit: 'Bidón 20 L', price: 31200, img: 'https://images.unsplash.com/photo-1517581177682-a085bb7ffb15?auto=format&fit=crop&w=800&q=80' },
    { id: 'p46', cat: 'varios', name: 'Pastina Impermeable Antihongos', desc: 'Sellado de juntas para cerámicos y porcelanatos en zonas húmedas.', unit: 'Bolsa 5 kg', price: 9400, img: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=800&q=80' },
    { id: 'p47', cat: 'varios', name: 'Pintura Asfáltica Imprimación', desc: 'Base de secado rápido para adherencia óptima de membranas en techos.', unit: 'Lata 18 L', price: 74500, img: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80' },
    { id: 'p48', cat: 'varios', name: 'Malla de Fibra de Vidrio 5×5', desc: 'Refuerzo antifisuras para revoques exteriores, carpetas y sistemas EIFS.', unit: 'Rollo 50 m²', price: 53800, img: 'https://images.unsplash.com/photo-1517581177682-a085bb7ffb15?auto=format&fit=crop&w=800&q=80' }
  ];

  const OFFERS = [
    {
      productId: 'p1',
      badge: '-15% Obra',
      unit: 'Bolsa 50 kg',
      title: 'Cemento Portland CPC40',
      desc: 'Stock inmediato con bonificación por volumen y entrega programada.',
      oldPrice: '$ 15.200',
      newPrice: '$ 12.900',
      img: 'https://images.unsplash.com/photo-1589939705384-5185137a7f0f?auto=format&fit=crop&w=800&q=80'
    },
    {
      productId: 'p4',
      badge: 'Por pallet',
      unit: 'Pallet cerrado',
      title: 'Ladrillo Hueco 12×18×33',
      desc: 'Descuento especial por pallet cerrado con descarga directa en obra.',
      oldPrice: '$ 1.350',
      newPrice: '$ 1.150',
      img: 'https://images.unsplash.com/photo-1590069261209-f8e9b8642343?auto=format&fit=crop&w=800&q=80'
    },
    {
      productId: 'p10',
      badge: 'Estructural',
      unit: 'Barra 12 m',
      title: 'Hierro ADN 420 Ø 12mm',
      desc: 'Acero certificado con cotización al día y corte técnico a medida.',
      oldPrice: '$ 25.900',
      newPrice: '$ 22.800',
      img: 'https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&w=800&q=80'
    },
    {
      productId: 'p19',
      badge: 'Techos hoy',
      unit: 'Metro lineal',
      title: 'Chapa Cincalum C25',
      desc: 'Máxima rigidez estructural y resistencia anticorrosiva en stock.',
      oldPrice: '$ 18.900',
      newPrice: '$ 16.400',
      img: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80'
    },
    {
      productId: 'p15',
      badge: 'Destacado',
      unit: 'Unidad',
      title: 'Tanque Tricapa 1000 L',
      desc: 'Protección UV, capa antibacterial interior y tapa hermética.',
      oldPrice: '$ 219.000',
      newPrice: '$ 189.000',
      img: 'https://images.unsplash.com/photo-1620626011761-996317b8d101?auto=format&fit=crop&w=800&q=80'
    },
    {
      productId: 'p16',
      badge: 'Equipamiento',
      unit: 'Unidad',
      title: 'Hormigonera 130 L',
      desc: 'Motor reforzado de bajo consumo y corona de fundición.',
      oldPrice: '$ 540.000',
      newPrice: '$ 485.000',
      img: 'https://images.unsplash.com/photo-1530124566582-a618bc2615dc?auto=format&fit=crop&w=800&q=80'
    },
    {
      productId: 'p11',
      badge: 'Pack Losa',
      unit: 'Paño 2.4×6 m',
      title: 'Malla Electrosoldada 15×15',
      desc: 'Descuento por cantidad para plateas, contrapisos y losas armadas.',
      oldPrice: '$ 52.000',
      newPrice: '$ 46.500',
      img: 'https://images.unsplash.com/photo-1565008447742-97f6f38c985c?auto=format&fit=crop&w=800&q=80'
    },
    {
      productId: 'p23',
      badge: 'Impermeabilización',
      unit: 'Rollo 10 m²',
      title: 'Membrana Asfáltica 4 mm',
      desc: 'Aluminio no crack con bonificación llevando 5 o más rollos.',
      oldPrice: '$ 71.000',
      newPrice: '$ 62.500',
      img: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80'
    }
  ];

  const loadCart = () => {
    const map = new Map();
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return map;
      const entries = JSON.parse(raw);
      if (Array.isArray(entries)) {
        entries.forEach(([id, qty]) => {
          if (PRODUCTS.some((p) => p.id === id) && Number(qty) > 0) {
            map.set(id, Number(qty));
          }
        });
      }
    } catch (_) {}
    return map;
  };

  const saveCart = (cartMap) => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(Array.from(cartMap.entries())));
    } catch (_) {}
  };

  const formatPrice = (price) => {
    if (price === null || price === undefined) return 'A consultar';
    return new Intl.NumberFormat('es-AR', { style: 'currency', currency: 'ARS', maximumFractionDigits: 0 }).format(price);
  };

  return {
    WHATSAPP_NUMBER,
    CATEGORIES,
    PRODUCTS,
    OFFERS,
    formatPrice,
    loadCart,
    saveCart
  };
})();
