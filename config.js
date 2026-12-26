/*
  PERSONALICEN SU WEB AQUÍ: editen textos y listas.
  Para música, añadan elementos { titulo, enlace } con una URL de Spotify o YouTube.
  Las actividades se gestionan aquí y se comparten al publicar los cambios.
  Los planes marcados se guardan en el navegador donde se consultó la página.
  Editen frasesIconicas con frases propias de su relación.
  Para añadir planes, editen las listas cortoPlazo, medianoPlazo y largoPlazo.
  Cada plan lleva id, titulo, fecha y descripcion; sustituyan "Por definir" por su fecha.
  Cada actividad lleva categoria, titulo, descripcion y estado ("pendiente" o "completo").
  En lineaDeTiempo, cada evento lleva fecha, evento, descripcion y foto.
*/
window.SITE_CONFIG = {
  nombreCorto: "Familia Ramírez Murcia",
  tituloLinea1: "FAMILIA",
  tituloLinea2: "RAMÍREZ MURCIA",
  subtitulo: "Dos personas, mil historias y muchos sueños por cumplir. Este espacio es para guardar un poquito de todo lo bonito que vamos construyendo.",
  nota: "qué bonito coincidir contigo",
  frasePrincipal: "“No se trata de tenerlo todo planeado, sino de tener con quién imaginarlo.”",
  textoHistoria: "En las conversaciones que se alargan, en los planes espontáneos, en las carcajadas y en esas cosas sencillas que terminan siendo inolvidables. Este es nuestro lugar para volver a ellas.",
  frasesIconicas: [
    "Qué bonito coincidir contigo.",
    "Siempre en equipo.",
    "Lo mejor de mis días también tiene tu nombre."
  ],
  aventuras: [
    {
      titulo: "Nuestro paseo favorito",
      descripcion: "Un paseo sencillo que terminó siendo uno de esos días que queremos guardar.",
      fotos: [
        {
          archivo: "fotos/aventuras/paseo-01.jpg",
          titulo: "Al comenzar el camino",
          descripcion: "El inicio de una aventura para recordar."
        },
        {
          archivo: "fotos/aventuras/paseo-02.jpg",
          titulo: "Un momento para nosotros",
          descripcion: "Añade aquí el detalle que hizo especial este instante."
        }
      ]
    },
    {
      titulo: "Una escapada para recordar",
      descripcion: "Crea otro álbum para guardar las fotos y anécdotas de un viaje.",
      fotos: [
        {
          archivo: "fotos/aventuras/escapada-01.jpg",
          titulo: "Nuestro lugar especial",
          descripcion: "Escribe aquí una breve descripción de la foto."
        },
        {
          archivo: "fotos/aventuras/escapada-02.jpg",
          titulo: "Una nueva historia",
          descripcion: "Añade una anécdota o recuerdo de esta aventura."
        }
      ]
    }
  ],
  planes: {
    cortoPlazo: [
      {
        id: "plan-corto-01",
        titulo: "Ver un atardecer en un lugar nuevo",
        fecha: "Por definir",
        descripcion: "Elijan un sitio cercano y guarden una tarde para disfrutarlo."
      },
      {
        id: "plan-corto-02",
        titulo: "Aprender algo nuevo juntos",
        fecha: "Por definir",
        descripcion: "Escriban qué actividad les gustaría probar."
      }
    ],
    medianoPlazo: [
      {
        id: "plan-mediano-01",
        titulo: "Hacer un viaje solo con lo necesario",
        fecha: "Por definir",
        descripcion: "Elijan un destino y empiecen a organizar esta escapada."
      },
      {
        id: "plan-mediano-02",
        titulo: "Crear una tradición nuestra",
        fecha: "Por definir",
        descripcion: "Piensen en una costumbre bonita que quieran repetir."
      }
    ],
    largoPlazo: [
      {
        id: "plan-largo-01",
        titulo: "Llenar otro álbum de recuerdos",
        fecha: "Por definir",
        descripcion: "Sigan reuniendo fotos e historias de todo lo que vivan."
      }
    ]
  },
  cartas: [
    {
      titulo: "Para un día cualquiera",
      texto: "Ojalá nunca olvidemos que los momentos sencillos también pueden ser nuestros favoritos."
    },
    {
      titulo: "Un recordatorio",
      texto: "Gracias por compartir tus días, tus sueños y tantas pequeñas alegrías conmigo."
    }
  ],
  actividades: [
    {
      id: "actividad-01",
      categoria: "Películas y series",
      titulo: "Elegir una película para nuestra próxima noche",
      descripcion: "Busquen una historia que todavía no hayan visto juntos.",
      estado: "pendiente"
    },
    {
      id: "actividad-02",
      categoria: "Restaurantes y cafés",
      titulo: "Probar un restaurante nuevo",
      descripcion: "Guarden el nombre del lugar que les gustaría conocer.",
      estado: "pendiente"
    },
    {
      id: "actividad-03",
      categoria: "Aventuras y salidas",
      titulo: "Hacer una escapada de fin de semana",
      descripcion: "Elijan un destino y anoten una fecha tentativa.",
      estado: "pendiente"
    },
    {
      id: "actividad-04",
      categoria: "En casa",
      titulo: "Preparar una receta nueva juntos",
      descripcion: "Escojan una receta y cocínenla en equipo.",
      estado: "completo"
    },
    {
      id: "actividad-05",
      categoria: "Cultura y otros",
      titulo: "Visitar una exposición o museo",
      descripcion: "Revisen qué eventos hay cerca y escojan uno.",
      estado: "completo"
    }
  ],
  lineaDeTiempo: [
    {
      fecha: "Por definir",
      evento: "Nuestra historia empieza",
      descripcion: "Añadan aquí el recuerdo de ese primer capítulo.",
      foto: "fotos/linea-tiempo/inicio.jpg"
    },
    {
      fecha: "Por definir",
      evento: "Un momento para recordar",
      descripcion: "Cuenten aquí la historia detrás de una fecha especial.",
      foto: "fotos/linea-tiempo/aventura.jpg"
    }
  ],
  musica: [],
  despedida: "Que nunca nos falten motivos para crear recuerdos, hacer planes y elegirnos en las pequeñas cosas.",
  firma: "Con amor, nosotros"
};
