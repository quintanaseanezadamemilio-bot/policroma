window.DATOS = {
 "proyecto": {
  "nombre": "Polícroma",
  "subtitulo": "Hostel inspirado en Paquimé",
  "direccion": "Calle Juan Rangel de Biesma 40, Col. Centro, Hidalgo del Parral, Chihuahua",
  "predio": {
   "frente": 12.94,
   "fondo": 13.57,
   "derecho": 29.7,
   "izquierdo": 28.9,
   "superficie": 388
  },
  "huespedes": 20,
  "niveles": "Planta baja, planta alta y azotea",
  "autores": "Adam Emilio Quintana Seañez · Diego Salinas Morales",
  "docente": "Arq. Zaira Machuca",
  "materia": "Taller de Diseño III"
 },
 "zonas": {
  "acceso": {
   "nombre": "Acceso",
   "color": "#8E2420"
  },
  "conv": {
   "nombre": "Convivencia",
   "color": "#C9604F"
  },
  "hosp": {
   "nombre": "Hospedaje",
   "color": "#E8A593"
  },
  "serv": {
   "nombre": "Servicios",
   "color": "#A39588"
  },
  "circ": {
   "nombre": "Circulación y patio",
   "color": "#D9C9A8"
  }
 },
 "materiales": {
  "estuco-arena": {
   "id": "estuco-arena",
   "nombre": "Estuco arena",
   "tipo": "Muros",
   "codigo": "B a 7",
   "textura": "img/tex/estuco_arena_color.jpg",
   "color": "#D8C2A3",
   "especificaciones": [
    "Muro de block hueco de concreto 15 × 20 × 40 cm, asentado con mortero cemento-cal-arena 1:1:5.",
    "Aplanado fino de mortero cemento-arena 1:4, espesor 1.5 cm, curado mínimo 15 días.",
    "Sellador 5x1 Comex a una mano.",
    "Pintura vinílica Comex Promil Mate (o equivalente), color arena, a dos manos con rodillo."
   ]
  },
  "muro-nichos": {
   "id": "muro-nichos",
   "nombre": "Muro con nichos",
   "tipo": "Muros",
   "codigo": "B e 7",
   "textura": "img/tex/estuco_arena_color.jpg",
   "color": "#C9AD86",
   "especificaciones": [
    "Muro con plafón de tablaroca sobre estructura metálica, con nichos, juntas tratadas y listo para pintura.",
    "Acabado final en pintura vinílica Comex Promil Mate, color arena, a dos manos."
   ]
  },
  "nichos-terracota": {
   "id": "nichos-terracota",
   "nombre": "Nichos escalonados en terracota",
   "tipo": "Muros",
   "codigo": "—",
   "textura": "img/tex/barro_loseta_color.jpg",
   "color": "#B4552F",
   "especificaciones": [
    "Nichos escalonados que reinterpretan la greca de Paquimé, detrás de los escritorios del estudio.",
    "Pintura vinílica Comex Promil Mate (o equivalente) en terracota, a dos manos, sobre aplanado fino y sellador 5x1."
   ]
  },
  "azulejo-rombo": {
   "id": "azulejo-rombo",
   "nombre": "Azulejo en rombos terracota",
   "tipo": "Muros",
   "codigo": "—",
   "textura": "img/tex/azulejo_rombo_color.jpg",
   "color": "#B5573C",
   "especificaciones": [
    "Azulejo cerámico en rombos color terracota y crema en el frente de trabajo de la cocina.",
    "Adhesivo Cemix y boquilla sin arena, junta de 3 mm."
   ]
  },
  "piso-modular": {
   "id": "piso-modular",
   "nombre": "Piso modular de barro y caliza",
   "tipo": "Pisos",
   "codigo": "A a 2",
   "textura": "img/tex/barro_loseta_color.jpg",
   "color": "#B3603D",
   "especificaciones": [
    "Firme de concreto f'c = 150 kg/cm², 10 cm, acabado a regla.",
    "Cama de mortero cemento-arena 1:4 de 3 cm y pegamento (mortero adhesivo) Cemix o equivalente, junta de 5 mm con boquilla arena-cemento.",
    "Piezas modulares de barro cocido y caliza beige en varios tonos, con juntas de mortero.",
    "Sellador para barro a dos manos."
   ]
  },
  "loseta-barro": {
   "id": "loseta-barro",
   "nombre": "Loseta de barro cocido",
   "tipo": "Pisos",
   "codigo": "B a 1",
   "textura": "img/tex/terracota_piso_color.jpg",
   "color": "#B9623F",
   "especificaciones": [
    "Losa de entrepiso de concreto armado f'c = 250 kg/cm², acabado a nivel y apisonado.",
    "Cama de mortero cemento-arena 1:4 de 3 cm y pegamento Cemix o equivalente, junta de 5 mm.",
    "Loseta de barro cocido sellada con sellador para barro a dos manos."
   ]
  },
  "concreto-pulido": {
   "id": "concreto-pulido",
   "nombre": "Concreto pulido",
   "tipo": "Pisos",
   "codigo": "A c 5",
   "textura": "img/tex/concreto_color.jpg",
   "color": "#B8B2A8",
   "especificaciones": [
    "Firme de concreto f'c = 150 kg/cm², espesor 10 cm, sobre relleno compactado.",
    "Acabado pulido con llana metálica y curado de 7 días.",
    "Sellador acrílico transparente a una mano."
   ]
  },
  "ladrillo-espiga": {
   "id": "ladrillo-espiga",
   "nombre": "Ladrillo en espiga",
   "tipo": "Pisos",
   "codigo": "A a 7",
   "textura": "img/tex/ladrillo_espiga_color.jpg",
   "color": "#A8553E",
   "especificaciones": [
    "Ladrillo de barro recocido colocado en espiga, asentado con mortero, junta de 1 cm.",
    "Andadores del patio, sobre firme de concreto."
   ]
  },
  "grava": {
   "id": "grava",
   "nombre": "Grava de río",
   "tipo": "Pisos",
   "codigo": "C c 6",
   "textura": "img/tex/grava_color.jpg",
   "color": "#CDBFA4",
   "especificaciones": [
    "Grava de río de 3/4\", 8 cm de espesor, sobre geotextil y relleno compactado.",
    "Jardín del patio central, con olivo y bancos de caliza."
   ]
  },
  "caliza": {
   "id": "caliza",
   "nombre": "Caliza beige",
   "tipo": "Piedra",
   "codigo": "—",
   "textura": "img/tex/caliza_color.jpg",
   "color": "#CDBFA4",
   "especificaciones": [
    "Piedra caliza beige: zócalo de la fachada, bancos del patio y piezas del piso modular."
   ]
  },
  "plafon-latillas": {
   "id": "plafon-latillas",
   "nombre": "Plafón de latillas y vigas de nogal",
   "tipo": "Plafones",
   "codigo": "B b 2",
   "textura": "img/tex/latillas_color.jpg",
   "color": "#8C5A36",
   "especificaciones": [
    "Latillas de madera sobre vigas de nogal, en comedor y estudio.",
    "Lijado fino y sellador para madera a una mano.",
    "Barniz poliuretano mate Comex (o equivalente), transparente, a dos manos con brocha."
   ]
  },
  "plafon-blanco": {
   "id": "plafon-blanco",
   "nombre": "Plafón blanco",
   "tipo": "Plafones",
   "codigo": "A a 1",
   "textura": "img/tex/cal_blanca_color.jpg",
   "color": "#F2EFE9",
   "especificaciones": [
    "Losa llena de concreto armado f'c = 250 kg/cm², acabado a nivel.",
    "Aplanado de yeso a nivel y regla, 5 mm, con esquineros y cinta en juntas.",
    "Sellador 5x1 Comex a una mano y pintura vinílica Comex Promil Mate blanco a dos manos."
   ]
  },
  "nogal": {
   "id": "nogal",
   "nombre": "Nogal barnizado",
   "tipo": "Carpintería",
   "codigo": "—",
   "textura": "img/tex/nogal_color.jpg",
   "color": "#694832",
   "especificaciones": [
    "Madera de nogal con barniz poliuretano mate, a dos manos.",
    "Se usa en puerta de acceso, mesas, vigas, bancas, mobiliario y pérgola."
   ]
  },
  "acero-negro": {
   "id": "acero-negro",
   "nombre": "Acero negro mate",
   "tipo": "Herrería",
   "codigo": "—",
   "textura": "img/tex/negro_mate_color.jpg",
   "color": "#2B2523",
   "especificaciones": [
    "Perfiles de acero con acabado negro mate.",
    "Pérgola del patio, repisas y marcos de la cocina, bastidor de las puertas de regadera."
   ]
  },
  "celosia-turquesa": {
   "id": "celosia-turquesa",
   "nombre": "Celosía de rombos con cerámica turquesa",
   "tipo": "Fachada",
   "codigo": "—",
   "textura": "img/tex/ceramica_turquesa_color.jpg",
   "color": "#2E8B86",
   "especificaciones": [
    "Muro blanco calado en rombos; algunas piezas son de cerámica esmaltada turquesa.",
    "Deja pasar luz y ventilación entre el acceso y la calle."
   ]
  },
  "teja": {
   "id": "teja",
   "nombre": "Teja de barro",
   "tipo": "Cubierta",
   "codigo": "—",
   "textura": "img/tex/teja_arabe_color.jpg",
   "color": "#A04A32",
   "especificaciones": [
    "Teja de barro recocido pegada con mortero cemento-arena 1:4, una sola caída hacia el patio.",
    "Canal de unión en el encuentro de las dos caídas; pretiles de concreto.",
    "Impermeabilizante acrílico Comex en dos capas cruzadas con malla de refuerzo."
   ]
  },
  "pergola": {
   "id": "pergola",
   "nombre": "Pérgola de acero y nogal",
   "tipo": "Herrería",
   "codigo": "—",
   "textura": "img/tex/negro_mate_color.jpg",
   "color": "#33241E",
   "especificaciones": [
    "Columnas y vigas de acero negro con faldón escalonado; vigas secundarias de nogal cada 60 cm.",
    "Lámina ondulada de policarbonato transparente encima, con caída hacia el patio.",
    "Cubre los pasillos alrededor del patio para recorrer el hostal sin mojarse."
   ]
  },
  "barro-lampara": {
   "id": "barro-lampara",
   "nombre": "Lámparas de barro",
   "tipo": "Iluminación",
   "codigo": "—",
   "textura": "img/tex/arcilla_barro_color.jpg",
   "color": "#A25533",
   "especificaciones": [
    "Lámparas colgantes de barro cocido, tipo cúpula, con luz cálida."
   ]
  }
 },
 "renders": [
  {
   "id": "fachada",
   "archivo": "img/fachada.jpg",
   "titulo": "Fachada",
   "grupo": "Fachada",
   "aforo": null,
   "descripcion": "La puerta de nogal y la celosía de rombos dan la bienvenida; arriba asoma la arcada del pasillo alto.",
   "puntos": [
    {
     "x": 49,
     "y": 64,
     "titulo": "Puerta de nogal",
     "material": "nogal",
     "texto": "Tablones de nogal con herrajes negros y dos arbotantes. Es el único acceso al hostal."
    },
    {
     "x": 73,
     "y": 58,
     "titulo": "Celosía de rombos",
     "material": "celosia-turquesa",
     "texto": "Muro blanco calado en rombos, con piezas turquesa que recuerdan la cerámica de Paquimé."
    },
    {
     "x": 28,
     "y": 55,
     "titulo": "Muro de estuco arena",
     "material": "estuco-arena",
     "texto": "Muro de colindancia y de fachada con aplanado fino y pintura color arena."
    },
    {
     "x": 30,
     "y": 76,
     "titulo": "Zócalo de caliza",
     "material": "caliza",
     "texto": "Zócalo de piedra caliza que protege el muro de la humedad de la banqueta."
    },
    {
     "x": 47,
     "y": 35,
     "titulo": "Arcada del pasillo alto",
     "material": null,
     "texto": "Arcos de ladrillo del pasillo de la planta alta, vistos desde la calle."
    },
    {
     "x": 49,
     "y": 43,
     "titulo": "Franja terracota",
     "material": "nichos-terracota",
     "texto": "Remate en terracota sobre la puerta, que anuncia el color del interior."
    }
   ]
  },
  {
   "id": "comedor-a",
   "archivo": "img/comedor-a.jpg",
   "titulo": "Comedor y cocina · vista 1",
   "grupo": "Comedor y cocina",
   "aforo": 12,
   "descripcion": "Un espacio abierto para 12 personas, con la cocina a la vista y ventana hacia el patio.",
   "puntos": [
    {
     "x": 45,
     "y": 8,
     "titulo": "Vigas de nogal y latillas",
     "material": "plafon-latillas",
     "texto": "Plafón de latillas sobre vigas de nogal, que baja la escala del espacio."
    },
    {
     "x": 20,
     "y": 17,
     "titulo": "Lámpara de barro",
     "material": "barro-lampara",
     "texto": "Cúpulas de barro cocido que dan luz cálida sobre las mesas."
    },
    {
     "x": 84,
     "y": 36,
     "titulo": "Azulejo en rombos",
     "material": "azulejo-rombo",
     "texto": "Frente de la cocina en azulejo terracota y crema."
    },
    {
     "x": 55,
     "y": 86,
     "titulo": "Piso modular",
     "material": "piso-modular",
     "texto": "Piezas de barro cocido y caliza en varios tonos, con juntas de mortero."
    },
    {
     "x": 22,
     "y": 66,
     "titulo": "Mesas de nogal",
     "material": "nogal",
     "texto": "Mesas y sillas de nogal con asiento tapizado en verde salvia."
    },
    {
     "x": 65,
     "y": 26,
     "titulo": "Repisas de acero",
     "material": "acero-negro",
     "texto": "Repisas y marcos de acero negro para la cocina abierta."
    },
    {
     "x": 10,
     "y": 40,
     "titulo": "Ventana al patio",
     "material": null,
     "texto": "Ventana de piso a techo con marco de acero que mira al patio central."
    },
    {
     "x": 95,
     "y": 38,
     "titulo": "Nichos",
     "material": "muro-nichos",
     "texto": "Nichos en el muro de la cocina para cerámica y objetos locales."
    }
   ]
  },
  {
   "id": "comedor-b",
   "archivo": "img/comedor-b.jpg",
   "titulo": "Comedor y cocina · vista 2",
   "grupo": "Comedor y cocina",
   "aforo": 12,
   "descripcion": "Cocina en L con alacena de madera clara y mesas compartidas.",
   "puntos": [
    {
     "x": 45,
     "y": 12,
     "titulo": "Vigas de nogal y latillas",
     "material": "plafon-latillas",
     "texto": "Vigas de nogal con latillas, a la vista."
    },
    {
     "x": 39,
     "y": 22,
     "titulo": "Lámpara de barro",
     "material": "barro-lampara",
     "texto": "Cúpula de barro cocido de gran tamaño sobre la mesa larga."
    },
    {
     "x": 65,
     "y": 52,
     "titulo": "Azulejo en rombos",
     "material": "azulejo-rombo",
     "texto": "Frente de trabajo con azulejo en rombos terracota."
    },
    {
     "x": 70,
     "y": 88,
     "titulo": "Piso modular",
     "material": "piso-modular",
     "texto": "Barro cocido con juntas de mortero."
    },
    {
     "x": 40,
     "y": 92,
     "titulo": "Mesa de nogal",
     "material": "nogal",
     "texto": "Mesas de nogal para 12 personas en total."
    },
    {
     "x": 35,
     "y": 38,
     "titulo": "Repisas de acero",
     "material": "acero-negro",
     "texto": "Repisas abiertas de acero negro."
    },
    {
     "x": 80,
     "y": 40,
     "titulo": "Muro con nichos",
     "material": "muro-nichos",
     "texto": "Nichos con jarrones de barro, sobre muro de estuco arena."
    }
   ]
  },
  {
   "id": "estudio-a",
   "archivo": "img/estudio-a.jpg",
   "titulo": "Estudio · vista 1",
   "grupo": "Estudio",
   "aforo": 6,
   "descripcion": "Cuatro nichos escalonados enmarcan los escritorios; la sala mira a la terraza.",
   "puntos": [
    {
     "x": 45,
     "y": 42,
     "titulo": "Nichos escalonados",
     "material": "nichos-terracota",
     "texto": "La greca de Paquimé hecha muro: un nicho por escritorio."
    },
    {
     "x": 40,
     "y": 54,
     "titulo": "Escritorio de nogal",
     "material": "nogal",
     "texto": "Barra continua de nogal con lámpara de trabajo en cada puesto."
    },
    {
     "x": 30,
     "y": 70,
     "titulo": "Sillas de ratán",
     "material": null,
     "texto": "Silla de madera con respaldo de ratán tejido."
    },
    {
     "x": 40,
     "y": 86,
     "titulo": "Piso modular",
     "material": "piso-modular",
     "texto": "Barro cocido con juntas de mortero y caliza beige."
    },
    {
     "x": 50,
     "y": 12,
     "titulo": "Vigas de nogal",
     "material": "plafon-latillas",
     "texto": "Vigas y latillas de madera."
    },
    {
     "x": 68,
     "y": 50,
     "titulo": "Puerta de arco con herrería",
     "material": "acero-negro",
     "texto": "Puerta de arco con marco de acero negro que sale a la terraza."
    },
    {
     "x": 80,
     "y": 72,
     "titulo": "Sala de lectura",
     "material": null,
     "texto": "Sofá, sillón y tapete de yute para leer o descansar."
    }
   ]
  },
  {
   "id": "estudio-b",
   "archivo": "img/estudio-b.jpg",
   "titulo": "Estudio · vista 2",
   "grupo": "Estudio",
   "aforo": 6,
   "descripcion": "Librero, sala y cuatro puestos de trabajo: capacidad para 6 personas.",
   "puntos": [
    {
     "x": 75,
     "y": 55,
     "titulo": "Nichos escalonados",
     "material": "nichos-terracota",
     "texto": "Cuatro nichos en terracota sobre muro de estuco arena."
    },
    {
     "x": 15,
     "y": 66,
     "titulo": "Librero de nogal",
     "material": "nogal",
     "texto": "Librero abierto de nogal con cajas de archivo."
    },
    {
     "x": 25,
     "y": 12,
     "titulo": "Vigas y latillas",
     "material": "plafon-latillas",
     "texto": "Plafón de latillas y vigas de nogal."
    },
    {
     "x": 40,
     "y": 82,
     "titulo": "Piso modular",
     "material": "piso-modular",
     "texto": "Barro cocido con juntas de mortero."
    },
    {
     "x": 45,
     "y": 92,
     "titulo": "Tapete de yute",
     "material": null,
     "texto": "Tapete de fibra natural bajo la mesa de centro."
    },
    {
     "x": 70,
     "y": 40,
     "titulo": "Muro de estuco arena",
     "material": "estuco-arena",
     "texto": "Aplanado fino con pintura color arena."
    }
   ]
  },
  {
   "id": "patio",
   "archivo": "img/patio.jpg",
   "titulo": "Patio central",
   "grupo": "Patio",
   "aforo": null,
   "descripcion": "El corazón del hostal: un jardín de grava con olivo, andadores de ladrillo y una pérgola.",
   "puntos": [
    {
     "x": 50,
     "y": 12,
     "titulo": "Pérgola de acero y nogal",
     "material": "pergola",
     "texto": "Cubre los pasillos con lámina de policarbonato transparente."
    },
    {
     "x": 62,
     "y": 55,
     "titulo": "Columnas de acero",
     "material": "acero-negro",
     "texto": "Pocas columnas, solo dentro del jardín, con placa base atornillada."
    },
    {
     "x": 35,
     "y": 82,
     "titulo": "Ladrillo en espiga",
     "material": "ladrillo-espiga",
     "texto": "Andadores de ladrillo de barro en espiga."
    },
    {
     "x": 56,
     "y": 60,
     "titulo": "Jardín de grava",
     "material": "grava",
     "texto": "Grava de río con olivo y bancos de caliza."
    },
    {
     "x": 47,
     "y": 33,
     "titulo": "Olivo",
     "material": null,
     "texto": "Árbol central que da sombra y marca el eje del patio."
    },
    {
     "x": 44,
     "y": 48,
     "titulo": "Banca de nogal",
     "material": "nogal",
     "texto": "Bancas de nogal con luz indirecta."
    },
    {
     "x": 33,
     "y": 48,
     "titulo": "Bancos de caliza",
     "material": "caliza",
     "texto": "Bancos de piedra caliza escalonados."
    },
    {
     "x": 80,
     "y": 45,
     "titulo": "Escalera",
     "material": null,
     "texto": "Escalera hacia el pasillo alto."
    }
   ]
  },
  {
   "id": "dormitorio",
   "archivo": "img/dormitorio.jpg",
   "titulo": "Dormitorio compartido",
   "grupo": "Dormitorio",
   "aforo": 14,
   "descripcion": "Siete literas para 14 personas, con cortina, luz propia y contacto en cada cama.",
   "puntos": [
    {
     "x": 30,
     "y": 50,
     "titulo": "Literas",
     "material": null,
     "texto": "Literas de madera clara con cortina verde, luz y toma de corriente en cada cama."
    },
    {
     "x": 60,
     "y": 27,
     "titulo": "Luz indirecta",
     "material": null,
     "texto": "Tira LED cálida detrás de la cabecera."
    },
    {
     "x": 50,
     "y": 40,
     "titulo": "Cortina verde",
     "material": null,
     "texto": "Cortina de tela verde para dar privacidad a cada cama."
    },
    {
     "x": 75,
     "y": 86,
     "titulo": "Piso de concreto pulido",
     "material": "concreto-pulido",
     "texto": "Concreto pulido con sellador acrílico."
    },
    {
     "x": 85,
     "y": 38,
     "titulo": "Muro de estuco arena",
     "material": "estuco-arena",
     "texto": "Muro con aplanado fino y pintura color arena."
    },
    {
     "x": 30,
     "y": 33,
     "titulo": "Nicho con contacto",
     "material": null,
     "texto": "Nicho de madera con contacto y espacio para objetos personales."
    }
   ]
  },
  {
   "id": "habitacion",
   "archivo": "img/habitacion.jpg",
   "titulo": "Habitación privada",
   "grupo": "Habitaciones",
   "aforo": 2,
   "descripcion": "Habitación doble con baño propio, clóset y televisión integrados en nogal.",
   "puntos": [
    {
     "x": 15,
     "y": 40,
     "titulo": "Clóset y TV de nogal",
     "material": "nogal",
     "texto": "Mueble integrado de nogal con iluminación LED."
    },
    {
     "x": 85,
     "y": 62,
     "titulo": "Cabecera de listones",
     "material": "nogal",
     "texto": "Cabecera de listones verticales de nogal con luz indirecta."
    },
    {
     "x": 35,
     "y": 82,
     "titulo": "Loseta de barro",
     "material": "loseta-barro",
     "texto": "Loseta de barro cocido sellada."
    },
    {
     "x": 36,
     "y": 40,
     "titulo": "Puerta de baño",
     "material": "nogal",
     "texto": "Puerta de madera hacia el baño propio."
    },
    {
     "x": 51,
     "y": 32,
     "titulo": "Lámpara de barro",
     "material": "barro-lampara",
     "texto": "Lámpara colgante sobre la mesa de desayuno."
    },
    {
     "x": 62,
     "y": 72,
     "titulo": "Ropa de cama",
     "material": null,
     "texto": "Colcha en terracota, lino y tonos arena."
    },
    {
     "x": 45,
     "y": 12,
     "titulo": "Plafón blanco",
     "material": "plafon-blanco",
     "texto": "Plafón de yeso con pintura blanca mate y tira LED perimetral."
    }
   ]
  }
 ],
 "plantas": {
  "pb": {
   "nombre": "Planta baja",
   "imagen": "img/planta-baja.png",
   "proporcion": 2.197802197802198
  },
  "pa": {
   "nombre": "Planta alta",
   "imagen": "img/planta-alta.png",
   "proporcion": 1.2875536480686696
  }
 },
 "locales": [
  {
   "id": "recepcion",
   "nivel": "pb",
   "nombre": "Acceso y recepción",
   "rect": [
    16,
    86,
    75,
    100
   ],
   "zona": "acceso",
   "area": 30,
   "aforo": null,
   "piso": "concreto-pulido",
   "muro": "estuco-arena",
   "plafon": "plafon-blanco",
   "texto": "Mostrador lineal con el letrero de POLÍCROMA en el muro del fondo.",
   "renders": [
    "fachada"
   ]
  },
  {
   "id": "oficina",
   "nivel": "pb",
   "nombre": "Oficina y lockers",
   "rect": [
    76,
    86,
    98,
    100
   ],
   "zona": "serv",
   "area": 12,
   "aforo": null,
   "piso": "concreto-pulido",
   "muro": "estuco-arena",
   "plafon": "plafon-blanco",
   "texto": "Oficina de administración y lockers para huéspedes.",
   "renders": []
  },
  {
   "id": "bano-pb",
   "nivel": "pb",
   "nombre": "Baño de acceso",
   "rect": [
    2,
    85,
    16,
    92
   ],
   "zona": "serv",
   "area": null,
   "aforo": null,
   "piso": "concreto-pulido",
   "muro": "estuco-arena",
   "plafon": "plafon-blanco",
   "texto": "Baño de uso común junto al acceso.",
   "renders": []
  },
  {
   "id": "estudio",
   "nivel": "pb",
   "nombre": "Estudio y sala",
   "rect": [
    2,
    71,
    40,
    85
   ],
   "zona": "conv",
   "area": null,
   "aforo": 6,
   "piso": "piso-modular",
   "muro": "muro-nichos",
   "plafon": "plafon-latillas",
   "texto": "Cuatro puestos de trabajo y sala de lectura; forma un solo espacio de unos 61 m² con comedor y cocina.",
   "renders": [
    "estudio-a",
    "estudio-b"
   ]
  },
  {
   "id": "comedor",
   "nivel": "pb",
   "nombre": "Comedor",
   "rect": [
    40,
    71,
    76,
    85
   ],
   "zona": "conv",
   "area": null,
   "aforo": 12,
   "piso": "piso-modular",
   "muro": "muro-nichos",
   "plafon": "plafon-latillas",
   "texto": "Mesas compartidas para 12 personas bajo vigas de nogal.",
   "renders": [
    "comedor-a",
    "comedor-b"
   ]
  },
  {
   "id": "cocina",
   "nivel": "pb",
   "nombre": "Cocina",
   "rect": [
    77,
    71,
    98,
    85
   ],
   "zona": "conv",
   "area": null,
   "aforo": null,
   "piso": "piso-modular",
   "muro": "azulejo-rombo",
   "plafon": "plafon-blanco",
   "texto": "Cocina abierta al comedor, con azulejo en rombos y repisas de acero.",
   "renders": [
    "comedor-a",
    "comedor-b"
   ]
  },
  {
   "id": "patio",
   "nivel": "pb",
   "nombre": "Patio central",
   "rect": [
    2,
    36,
    77,
    64
   ],
   "zona": "circ",
   "area": null,
   "aforo": null,
   "piso": "grava",
   "muro": "estuco-arena",
   "plafon": "pergola",
   "texto": "Jardín de grava con olivo y andadores de ladrillo en espiga, cubiertos en parte por la pérgola.",
   "renders": [
    "patio"
   ]
  },
  {
   "id": "terraza",
   "nivel": "pb",
   "nombre": "Terraza",
   "rect": [
    2,
    64,
    77,
    71
   ],
   "zona": "circ",
   "area": null,
   "aforo": null,
   "piso": "ladrillo-espiga",
   "muro": "estuco-arena",
   "plafon": "pergola",
   "texto": "Andador cubierto entre el patio y el comedor.",
   "renders": [
    "patio"
   ]
  },
  {
   "id": "dormitorio",
   "nivel": "pb",
   "nombre": "Dormitorio compartido",
   "rect": [
    2,
    10,
    51,
    35
   ],
   "zona": "hosp",
   "area": 54,
   "aforo": 14,
   "piso": "concreto-pulido",
   "muro": "estuco-arena",
   "plafon": "plafon-blanco",
   "texto": "Siete literas para 14 personas, con luz y ventilación hacia el patio.",
   "renders": [
    "dormitorio"
   ]
  },
  {
   "id": "banos",
   "nivel": "pb",
   "nombre": "Baños y regaderas",
   "rect": [
    52,
    10,
    98,
    25
   ],
   "zona": "serv",
   "area": null,
   "aforo": null,
   "piso": "concreto-pulido",
   "muro": "estuco-arena",
   "plafon": "plafon-blanco",
   "texto": "Sanitarios y cuatro regaderas con puertas pivotantes de nogal y acero negro.",
   "renders": []
  },
  {
   "id": "lavanderia",
   "nivel": "pb",
   "nombre": "Lavandería y servicios",
   "rect": [
    66,
    25,
    98,
    35
   ],
   "zona": "serv",
   "area": 12,
   "aforo": null,
   "piso": "concreto-pulido",
   "muro": "estuco-arena",
   "plafon": "plafon-blanco",
   "texto": "Lavadoras y secadoras para huéspedes.",
   "renders": []
  },
  {
   "id": "bodega",
   "nivel": "pb",
   "nombre": "Bodega y cuarto de máquinas",
   "rect": [
    78,
    36,
    98,
    64
   ],
   "zona": "serv",
   "area": null,
   "aforo": null,
   "piso": "concreto-pulido",
   "muro": "estuco-arena",
   "plafon": "plafon-blanco",
   "texto": "Almacén y equipos del hostal, junto a la escalera.",
   "renders": []
  },
  {
   "id": "hab1",
   "nivel": "pa",
   "nombre": "Habitación 1",
   "rect": [
    1,
    11,
    31,
    41
   ],
   "zona": "hosp",
   "area": 22,
   "aforo": 2,
   "piso": "loseta-barro",
   "muro": "estuco-arena",
   "plafon": "plafon-blanco",
   "texto": "Habitación doble con baño propio, orientada al patio.",
   "renders": [
    "habitacion"
   ]
  },
  {
   "id": "hab2",
   "nivel": "pa",
   "nombre": "Habitación 2",
   "rect": [
    33,
    11,
    64,
    41
   ],
   "zona": "hosp",
   "area": 22,
   "aforo": 2,
   "piso": "loseta-barro",
   "muro": "estuco-arena",
   "plafon": "plafon-blanco",
   "texto": "Habitación doble con baño propio, orientada al patio.",
   "renders": [
    "habitacion"
   ]
  },
  {
   "id": "hab3",
   "nivel": "pa",
   "nombre": "Habitación 3",
   "rect": [
    65,
    11,
    97,
    41
   ],
   "zona": "hosp",
   "area": 22,
   "aforo": 2,
   "piso": "loseta-barro",
   "muro": "estuco-arena",
   "plafon": "plafon-blanco",
   "texto": "Habitación doble con baño propio, orientada al patio.",
   "renders": [
    "habitacion"
   ]
  },
  {
   "id": "bano1",
   "nivel": "pa",
   "nombre": "Baño habitación 1",
   "rect": [
    0,
    0,
    24,
    11
   ],
   "zona": "serv",
   "area": null,
   "aforo": null,
   "piso": "loseta-barro",
   "muro": "estuco-arena",
   "plafon": "plafon-blanco",
   "texto": "Baño propio con regadera.",
   "renders": []
  },
  {
   "id": "bano2",
   "nivel": "pa",
   "nombre": "Baño habitación 2",
   "rect": [
    40,
    0,
    64,
    11
   ],
   "zona": "serv",
   "area": null,
   "aforo": null,
   "piso": "loseta-barro",
   "muro": "estuco-arena",
   "plafon": "plafon-blanco",
   "texto": "Baño propio con regadera.",
   "renders": []
  },
  {
   "id": "bano3",
   "nivel": "pa",
   "nombre": "Baño habitación 3",
   "rect": [
    73,
    0,
    97,
    11
   ],
   "zona": "serv",
   "area": null,
   "aforo": null,
   "piso": "loseta-barro",
   "muro": "estuco-arena",
   "plafon": "plafon-blanco",
   "texto": "Baño propio con regadera.",
   "renders": []
  },
  {
   "id": "pasillo",
   "nivel": "pa",
   "nombre": "Pasillo alto con arcada",
   "rect": [
    1,
    42,
    76,
    51
   ],
   "zona": "circ",
   "area": null,
   "aforo": null,
   "piso": "loseta-barro",
   "muro": "estuco-arena",
   "plafon": "plafon-blanco",
   "texto": "Pasillo que mira al patio, con arcada y pretil.",
   "renders": [
    "fachada"
   ]
  },
  {
   "id": "azotea",
   "nivel": "pa",
   "nombre": "Azotea sin uso",
   "rect": [
    1,
    52,
    76,
    99
   ],
   "zona": "circ",
   "area": null,
   "aforo": null,
   "piso": null,
   "muro": null,
   "plafon": "teja",
   "texto": "Techo de comedor, estudio y cocina; no se ocupa.",
   "renders": []
  },
  {
   "id": "escalera",
   "nivel": "pa",
   "nombre": "Escalera y pasarela",
   "rect": [
    77,
    52,
    97,
    99
   ],
   "zona": "circ",
   "area": null,
   "aforo": null,
   "piso": "loseta-barro",
   "muro": "estuco-arena",
   "plafon": null,
   "texto": "Escalera de subida al pasillo alto.",
   "renders": [
    "patio"
   ]
  }
 ],
 "estrategias": [
  [
   "Patio central",
   "Abierto al cielo: luz natural y ventilación cruzada para todos los espacios."
  ],
  [
   "Pérgola",
   "Acero negro y nogal con lámina de policarbonato: recorridos cubiertos alrededor del patio."
  ],
  [
   "Materiales del lugar",
   "Estucos arena, barro cocido, caliza y nogal: color que envejece bien."
  ],
  [
   "Teja de barro",
   "Cubierta con caída hacia el patio y canal en el encuentro de las aguas."
  ]
 ],
 "cortes": [
  {
   "id": "aa",
   "titulo": "Corte longitudinal A-A'",
   "imagen": "img/corte-aa.png"
  },
  {
   "id": "bb",
   "titulo": "Corte longitudinal B-B'",
   "imagen": "img/corte-bb.png"
  },
  {
   "id": "cc",
   "titulo": "Corte transversal C-C'",
   "imagen": "img/corte-cc.png"
  },
  {
   "id": "alzado",
   "titulo": "Alzado de fachada",
   "imagen": "img/alzado.png"
  }
 ]
};
