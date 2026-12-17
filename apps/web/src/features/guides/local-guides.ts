import type { Guide } from "./guides";

/**
 * Articles about the UNS reading rooms. Institutional facts come from the Biblioteca Central notices
 * listed in guide-resources.ts (most were published only as images); the layout comes from the room map.
 */
export const LOCAL_GUIDES: readonly Guide[] = [
  {
    slug: "horarios-y-cierres-sala-manuel-gil",
    title: "Horarios y cierres de la sala de Alem: feriados, recesos y paros",
    description: "Qué pasó con la sala Manuel Gil en feriados, recesos y paros de 2025 y 2026, según los avisos de la Biblioteca Central de la UNS, reunidos en una tabla.",
    readingMinutes: 5,
    updated: "2026-12-17",
    sections: [
      {
        heading: "El horario habitual y por qué conviene confirmarlo",
        paragraphs: [
          "La Biblioteca Central publica que la sala de lectura Manuel Gil, en avenida Alem 1253, abre de lunes a viernes de 7:00 a 00:00, y los sábados, domingos y feriados de 8:00 a 22:00. La presenta como abierta los 365 días del año, aunque sus propios avisos muestran algunas excepciones.",
          "En la práctica, contá con que abre a las 8:00. Es el horario que confirma el responsable de esta app y el que sigue el mapa todos los días. Si necesitás entrar a las 7:00, preguntá antes en la biblioteca: no organices la mañana solo con el horario publicado.",
          "Los cambios se comunican en el sitio de la biblioteca, casi siempre como una imagen. Por eso es difícil encontrarlos con un buscador o leerlos con un lector de pantalla. Acá los pasamos a texto para que se puedan consultar y comparar.",
        ],
      },
      {
        heading: "Avisos de 2026, uno por uno",
        paragraphs: [
          "La tabla reúne los avisos de 2026 que mencionan las salas de lectura. «Habitual» significa que el aviso decía que la sala mantenía su horario de siempre. Los horarios son los que figuran en cada aviso.",
        ],
        table: {
          caption: "Funcionamiento de la sala Manuel Gil según los avisos de 2026",
          columns: ["Fecha", "Motivo", "Sala Manuel Gil"],
          rows: [
            ["6 al 25 de enero", "Receso de verano", "8:00 a 22:00"],
            ["23 de enero", "Limpieza", "Cerrada; se usó el aula 14 (cuerpo C)"],
            ["1 de mayo", "Feriado", "8:00 a 22:00"],
            ["8 de mayo", "Alerta naranja", "Cerrada desde las 13:00"],
            ["12 de mayo", "Paro universitario", "Abierta hasta las 16:00"],
            ["29 de mayo", "Paro no docente", "Habitual"],
            ["3 y 4 de junio", "Paro no docente", "Habitual"],
            ["20 al 31 de julio", "Receso de invierno", "8:00 a 22:00; el 29 abrió a las 14:00"],
            ["27 y 28 de agosto", "Paro no docente", "7:00 a 22:00"],
            ["8 de septiembre", "Paro no docente", "7:00 a 22:00"],
            ["22 de septiembre", "Paro no docente", "7:00 a 22:00"],
            ["3 y 4 de octubre", "Corte de agua en la ciudad", "Cerrada"],
            ["15 de octubre", "Paro no docente", "7:00 a 22:00"],
            ["6 de noviembre", "Fumigación en la biblioteca", "Habitual"],
            ["9 y 11 de noviembre", "Feriados", "7:00 a 22:00"],
            ["13 y 16 de noviembre", "Paro no docente", "7:00 a 22:00"],
            ["25 y 26 de noviembre", "Paro y Día del Trabajador No Docente", "Habitual"],
          ],
        },
      },
      {
        heading: "Qué se puede aprender de esos avisos",
        paragraphs: [
          "Que cierre la biblioteca no quiere decir que cierre la sala. En los avisos por paro de 2026, el mostrador de la biblioteca no atendió, pero Manuel Gil abrió todas las veces. La diferencia estuvo en el final del día: varias veces cerró a las 22:00 en lugar de a medianoche, y el 12 de mayo a las 16:00.",
          "Los cierres completos tuvieron otras causas: un corte de agua en toda la ciudad, que cerró la sala un fin de semana entero, y un día de limpieza durante el receso de verano. La alerta meteorológica de mayo la cerró desde las 13:00.",
          "En 2025 hubo dos fines de semana sin sala: el 6 y 7 de septiembre, y el 25 y 26 de octubre por las elecciones nacionales. En cambio, el 12 de noviembre de 2025, con elecciones en la UNS, abrió con normalidad.",
          "Son antecedentes, no una regla. Sirven para saber qué preguntar antes de viajar, pero el próximo paro o feriado puede resolverse de otra manera.",
        ],
      },
      {
        heading: "Qué pasa en el receso de verano y en el de invierno",
        paragraphs: [
          "En los recesos de enero y julio de 2026, la sala de Alem siguió abierta todos los días de 8:00 a 22:00, con un día de excepción en cada uno. La sala Islas Malvinas de Palihue cerró en los dos. Quien suele estudiar en el campus tuvo que ir a Alem, y la universidad sumó el aula 14 del complejo: en enero, como reemplazo el día de limpieza, y en julio, para ampliar el lugar disponible.",
          "Entre el 24 de diciembre de 2025 y el 1 de enero de 2026 el aviso mantuvo las salas abiertas de 8:00 a 22:00 incluso en Navidad y Año Nuevo.",
          "Al 17 de diciembre de 2026 no encontramos en el sitio de la biblioteca el aviso para el receso de verano 2027. Cuando se publique, ese es el horario que vale.",
        ],
      },
      {
        heading: "Cómo comprobarlo antes de salir",
        paragraphs: ["Si vas a viajar un feriado, en receso o un día de paro, dedicale un minuto a estos pasos:"],
        list: [
          "Entrá a bc.uns.edu.ar y buscá el último «Aviso de funcionamiento». Fijate que nombre a la sala Manuel Gil y no solo a la biblioteca.",
          "Si el aviso dice solo que la biblioteca está cerrada, se refiere al mostrador y a los préstamos. No alcanza para saber si abre la sala.",
          "Ante la duda, consultá al +54 291 4595111 o a bc@uns.edu.ar, que son los contactos que publica la biblioteca.",
          "Mirá en el mapa cuándo se actualizó el último lugar. Un reporte de hace pocos minutos indica que había alguien adentro.",
        ],
      },
    ],
  },
  {
    slug: "salas-de-lectura-uns-alem-y-palihue",
    title: "Salas de lectura de la UNS: diferencias entre Alem y Palihue",
    description: "Compará las salas Manuel Gil (Alem) e Islas Malvinas (Palihue) de la UNS: dirección, horarios, fines de semana, recesos y cuál conviene según cuándo estudiás.",
    readingMinutes: 4,
    updated: "2026-12-17",
    sections: [
      {
        heading: "Las dos salas, lado a lado",
        paragraphs: [
          "La Biblioteca Central de la Universidad Nacional del Sur tiene dos salas de lectura silenciosa en Bahía Blanca. Las dos ofrecen wifi gratuito, pero sus horarios son muy distintos.",
        ],
        table: {
          caption: "Datos publicados por la Biblioteca Central de la UNS",
          columns: ["", "Manuel Gil", "Islas Malvinas"],
          rows: [
            ["Dirección", "Av. Alem 1253", "San Andrés 800, Campus Palihue"],
            ["Lunes a viernes", "7:00 a 00:00 (en la práctica, desde las 8:00)", "8:00 a 22:00"],
            ["Sábados", "8:00 a 22:00", "8:00 a 14:00"],
            ["Domingos y feriados", "8:00 a 22:00", "Cerrada"],
            ["Recesos de 2026", "Abierta de 8:00 a 22:00", "Cerrada"],
            ["Mapa de lugares en esta app", "Sí", "No"],
          ],
        },
      },
      {
        heading: "Cuál conviene según cuándo estudiás",
        paragraphs: [
          "Si cursás en Palihue y tenés un hueco entre clases durante la semana, Islas Malvinas te evita el viaje. Para una jornada larga conviene mirar la hora de cierre: a las 22:00 termina allá, mientras que Alem publica dos horas más entre semana.",
          "Para estudiar un sábado a la tarde, un domingo o un feriado, la única de las dos que figura abierta es Manuel Gil. Lo mismo pasó en los recesos de enero y de julio de 2026. Si tu plan para un final depende del fin de semana, armalo alrededor de Alem.",
          "Tené en cuenta que, cuando cierra Palihue, las dos comunidades comparten una sola sala. En el receso de invierno de 2026 la universidad habilitó también el aula 14 del complejo Alem, de 8:00 a 22:00, para sumar lugar.",
        ],
      },
      {
        heading: "Cómo se ocupan los lugares",
        paragraphs: [
          "La biblioteca indica que la capacidad de Manuel Gil se completa por orden de llegada y pide no reservar asientos. Dejar una mochila para guardar un lugar durante horas va contra ese pedido, y esta app tampoco ofrece reservas.",
          "Antes de salir para Alem podés consultar el mapa de esta app. Muestra lo que informan quienes están en la sala, así que un lugar «Sin datos» no está necesariamente libre. De Islas Malvinas no tenemos mapa ni reportes: para esa sala no podemos decirte cuánta gente hay.",
        ],
      },
      {
        heading: "Si necesitás hablar, o algo más que una mesa",
        paragraphs: [
          "Las dos salas son silenciosas. Para practicar un oral, discutir ejercicios o estudiar en grupo hace falta otro espacio. La biblioteca menciona entre sus servicios salas de lectura parlantes y silenciosas, pero su página de salas solo detalla estas dos, así que preguntá en el mostrador dónde se puede conversar.",
          "La biblioteca también presta notebooks, auriculares y otros periféricos, que se piden en la Sala de Referencias. El mostrador atiende de lunes a viernes de 7:30 a 19:00: es un horario más corto que el de la sala. Si contás con un libro o una notebook prestada para estudiar de noche, retirala antes.",
        ],
      },
    ],
  },
  {
    slug: "plano-sala-manuel-gil-mesas-y-asientos",
    title: "Plano de la sala de Alem: 12 mesas, 4 barras y 108 lugares",
    description: "Cómo se numeran las 12 mesas, las 4 barras y los 108 lugares de la sala Manuel Gil en el mapa, y cómo reconocer tu asiento sin contar toda la sala.",
    readingMinutes: 4,
    updated: "2026-12-17",
    sections: [
      {
        heading: "La sala en números",
        paragraphs: [
          "El mapa divide la sala en 108 lugares: 96 en las mesas grandes y 12 en las barras de pared. No es una cifra oficial de capacidad de la UNS. Es la cantidad de sillas que la app permite informar.",
          "Para ubicarte, parate en la puerta mirando hacia adentro. Las ventanas quedan al fondo y un pasillo central separa dos columnas de mesas. El mapa se lee en esa misma posición: la entrada está abajo y las ventanas arriba.",
        ],
        table: {
          caption: "Cómo se reparten los 108 lugares del mapa",
          columns: ["Sector", "Dónde está", "Lugares"],
          rows: [
            ["Mesas 1 a 6", "A la izquierda del pasillo", "48"],
            ["Mesas 7 a 12", "A la derecha del pasillo", "48"],
            ["Barras de entrada", "En la pared de la puerta, una a cada lado", "6"],
            ["Barras del fondo", "En las paredes laterales, cerca de las ventanas", "6"],
          ],
        },
      },
      {
        heading: "Cómo se numeran las mesas",
        paragraphs: [
          "Los números crecen desde la puerta hacia las ventanas. Las mesas 1 y 7 son las primeras que ves al entrar; las mesas 6 y 12 son las del fondo. Las dos columnas avanzan a la par, así que la mesa de enfrente, cruzando el pasillo, siempre tiene seis números más: la 3 está a la altura de la 9.",
          "Con eso alcanza para ubicar una mesa sin contarlas todas. Contá cuántas filas hay desde la puerta: ese es el número si estás a la izquierda. Si estás a la derecha, sumale seis.",
        ],
      },
      {
        heading: "Cómo saber cuál es tu asiento",
        paragraphs: [
          "Cada mesa tiene cuatro asientos de cada lado largo. Los asientos 1 a 4 están del lado de las ventanas y los asientos 5 a 8 del lado de la puerta. La numeración da la vuelta a la mesa: si mirás hacia las ventanas, el 1 está a la izquierda y el 4 a la derecha; del otro lado, el 5 queda a la derecha, detrás del 4, y el 8 a la izquierda, detrás del 1.",
          "Ejemplo: entrás, caminás hasta la segunda fila de la derecha y te sentás en la punta más cercana al pasillo, del lado de la puerta. La segunda fila a la derecha es la mesa 8 (2 más 6). En esa columna el pasillo queda a la izquierda, así que tu lugar es el asiento 8.",
        ],
      },
      {
        heading: "Qué lugar elegir según lo que vas a hacer",
        paragraphs: [
          "Las mesas 6 y 12 y las barras del fondo son las más alejadas de la puerta, por donde pasa todo el mundo. Las mesas 1 y 7 y las barras de entrada están junto a ese movimiento: son prácticas si venís por un rato y querés salir sin cruzar la sala.",
          "Las barras tienen tres lugares en fila contra la pared, sin nadie enfrente. Pueden servirte si te distrae tener a otra persona del otro lado de la mesa. En una mesa grande, en cambio, es más fácil que entren dos o tres personas que llegan juntas.",
          "Esto surge de la posición en el plano. No medimos ruido, luz ni temperatura por sector. Si conocés un detalle útil de la sala o ves un error en el plano, mandalo por Sugerencias.",
        ],
      },
    ],
  },
];
