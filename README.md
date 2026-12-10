# Tendido

Tablero móvil de pedidos y ofertas de agua y comida en Manta. Cada pedido abierto muestra la oferta abierta más cercana de la misma categoría entre los últimos 100 reportes. La distancia es en línea recta entre puntos de encuentro predefinidos.

## Conectar Supabase y abrir la app

1. En un proyecto de Supabase, ejecuta el archivo [de migración](supabase/migrations/20261210000100_create_reports.sql) desde **SQL Editor**. Crea la tabla, activa RLS y agrega la tabla a Realtime.
2. En **Authentication**, habilita **Allow anonymous sign-ins**.
3. Copia la URL y la clave **Publishable** desde **Connect**. Copia `.env.example` a `.env.local` y reemplaza los dos valores de ejemplo. Las variables `EXPO_PUBLIC_*` se incluyen en la app. Usa únicamente la clave pública.
4. Con Node.js 22.13 o superior, ejecuta:

   ```sh
   npm install
   npm run start
   ```

5. Abre Expo Go compatible con el SDK 58 y escanea el QR en dos teléfonos conectados a la misma red que el equipo.

## Publicar en la web

Configura `EXPO_PUBLIC_SUPABASE_URL` y `EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY` en el entorno de compilación del hosting. Expo incluye esos valores en el bundle durante la compilación.

- Instalación: `npm ci`
- Compilación: `npm run build:web`
- Carpeta de publicación: `dist`, que contiene `index.html` y los archivos de la app.
- Desarrollo local en el navegador: `npm run web`.

En Vercel, importa este repositorio con su raíz como **Root Directory**. El archivo [vercel.json](vercel.json) selecciona **Other**, ejecuta el build web y publica `dist`. Después de agregar las variables de entorno para **Production** o **Preview**, genera un despliegue nuevo para incorporar esos valores.

## Demostración

1. En el teléfono A, publica un pedido de agua en Parque de Tarqui.
2. En el teléfono B, comprueba que aparece y publica una oferta de agua en El Murciélago.
3. En el teléfono A, comprueba que aparece la oferta sugerida. Marca el pedido como resuelto y verifica que ambos teléfonos muestran el cambio.
4. En el teléfono B, verifica que el botón para resolver el pedido de A solo aparece en A. Cierra la oferta desde B.

El tablero es compartido entre las sesiones autenticadas del proyecto, incluidas las anónimas, y guarda puntos de encuentro del catálogo. Las coordenadas son aproximadas y sirven para calcular la distancia de la sugerencia. Se necesita conexión para publicar y consultar.

## Arquitectura

- `src/domain` reúne el catálogo en `constants`, los modelos en `types` y el cálculo de cercanía en `services`.
- `src/application/types` contiene los contratos de sesión y del repositorio de reportes.
- `src/infrastructure/services` separa la creación del cliente, el acceso anónimo y el repositorio de reportes con Realtime. `src/infrastructure/types` describe el esquema que consume el cliente.
- `src/presentation/screens` separa el tablero y la pantalla de configuración. El tablero tiene sus propios `components`, `hooks`, `types` y estilos. Un hook mantiene el tablero sincronizado y otro gestiona el formulario y sus acciones.
- `App.tsx` lee la configuración, conecta los servicios con las pantallas y aplica el contenedor raíz.

Ejecuta `npm run typecheck` para comprobar TypeScript.
