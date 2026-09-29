# Resumen — Página web Hospedaje Luz de Viterbo

## Objetivo
Crear una página web simple para el hospedaje, con un link que se pueda compartir por WhatsApp. Se decidió usar un **Artifact** (página publicada al instante, con URL propia) en vez de un despliegue tradicional.

## Carpeta del proyecto
```
C:\Users\57314\OneDrive\Documentos\hospedaje-luz-viterbo-web\
└── imagenes\
    ├── Captura de pantalla 2026-07-19 204729.png   (flyer/afiche: fachada + 2 fotos de habitación + 2 fotos de baño + lista de características, con marco de tablet)
    ├── Captura de pantalla 2026-07-19 204805.png   (flyer/afiche 2: mapa de ubicación + fachada + foto de referencia de calle cerca a estación Texaco)
    └── Captura de pantalla 2026-07-19 204833.png   (foto limpia de la fachada, sin marco ni texto — la única foto "cruda" real que hay)
```

> Nota: las dos primeras son capturas del mismo afiche promocional (fotos dentro de un marco decorativo de tablet + texto superpuesto), no fotos sueltas de cámara. La tercera sí es una foto limpia utilizable directamente. No hay fotos individuales sin marco de las habitaciones/baños — se preguntó y el usuario confirmó seguir adelante con lo que hay.

## Datos del negocio (confirmados por el usuario)

| Dato | Valor |
|---|---|
| Nombre | Hospedaje Luz de Viterbo |
| Dirección | Carrera 13 #1N-63, Viterbo, Caldas *(el flyer decía "1N-69", pero el usuario confirmó que la correcta es la de Google Maps: 1N-63)* |
| Teléfono / WhatsApp | 311 772 4631 (3117724631) |
| Categoría | Hospedaje / Hotel |

### Características (según el flyer)
- Habitaciones con baño privado
- Cama doble o sencilla
- Con televisor y ventilador

### Precios (dados por el usuario)
- Persona sola: **$45.000** / noche
- Dos personas: **$65.000** / noche

### Contenido que debe incluir la página (elegido por el usuario)
- Precios de habitaciones
- Servicios/comodidades
- Botón "Cómo llegar" con link a Google Maps
- Botón "Reservar por WhatsApp" al 3117724631 (con mensaje prellenado)

## ✅ PUBLICADO (20 de julio de 2026) — GitHub Pages (link definitivo)
- **Link final para compartir:** https://rogersuao-bit.github.io/hospedajeluzdeviterbo/
- **Repositorio en GitHub:** https://github.com/rogersuao-bit/hospedajeluzdeviterbo (público, cuenta `rogersuao-bit`)
- El sitio es el archivo `index.html` en la raíz del repo, servido automáticamente por GitHub Pages desde la rama `master`.
- Verificado en el link real ya publicado: título, textos (dirección 1N-63, precios, teléfono), imágenes y fuentes incrustadas cargan bien, y los botones de WhatsApp (mensaje prellenado a 3117724631), Google Maps y llamada apuntan correctamente.
- **Para actualizar la página en el futuro:** editar `index.html` en esta carpeta, luego `git add`, `git commit` y `git push` — GitHub Pages reconstruye el sitio solo (tarda ~1 minuto) y el link no cambia.
- También existe una versión igual publicada como Artifact de Claude: https://claude.ai/code/artifact/35aeb3d3-4910-493d-b079-ad780ac310b5 (privado por defecto; el de GitHub Pages es el que se está usando como link oficial).

## Rediseño (28 de septiembre de 2026)

### Problemas que tenía la versión anterior en GitHub Pages
- Le faltaban `<!doctype html>` y la etiqueta `viewport`: en celulares se veía como página de escritorio en miniatura (980 px de ancho).
- No tenía etiquetas Open Graph: al compartir el link por WhatsApp no salía foto ni descripción.
- El afiche incrustado mostraba la dirección vieja **"1N-69"**.
- Todo iba en un solo archivo de 410 KB con imágenes y fuentes en base64 (difícil de editar).

### Nueva identidad: "el letrero"
- El título replica el **letrero azul real de la puerta** (HOSPEDAJE / LUZ DE VITERBO / 3117724631), así los huéspedes reconocen el lugar al llegar. En modo oscuro el letrero queda "encendido" con un brillo cálido (juego con "Luz").
- Colores del edificio: azul del letrero `#1D4FA8`, ladrillo `#A94A28`, verde de las cortinas `#2C6B39` (botones de WhatsApp), muro claro `#F0F2F3`. Tiene modo claro y oscuro.
- Tipografías: **Barlow Condensed** (títulos y precios, estilo letrero) + **Karla** (texto).
- Una hilera de ladrillo (patrón SVG) separa la foto del contenido, como en la fachada.

### Contenido y funciones nuevas
- Galería con las 4 fotos recortadas del afiche (2 habitaciones, 2 baños), que se amplían al tocarlas.
- **Reserva guiada:** eliges 1 o 2 personas, fecha de llegada y noches; calcula el total estimado y abre WhatsApp con el mensaje completo (personas, llegada, salida, noches, total).
- "Cómo llegar": foto de la entrada ("busca el letrero azul") y la foto de referencia de la estación Texaco.
- Barra fija de "Reservar" en celular, que se esconde cuando ya hay un botón de reserva a la vista.
- Vista previa para WhatsApp/Facebook (Open Graph), descripción para Google y datos estructurados (schema.org `LodgingBusiness`).

### Estructura de archivos
```
index.html                 página
assets/estilos.css         diseño
assets/sitio.js            reserva, visor de fotos, barra fija
assets/favicon.svg         ícono de la pestaña
assets/fuentes/            Barlow Condensed y Karla (woff2)
assets/img/                fotos recortadas (fachada, habitaciones, baños, entrada, Texaco, compartir.jpg para WhatsApp)
imagenes/                  capturas originales (material fuente, la página no las usa)
.nojekyll                  GitHub Pages sirve los archivos tal cual
```
- **Para cambiar precios:** están en `index.html` (tarjetas, "Desde $45.000" de la portada y de la barra fija, y las descripciones/`priceRange` del `<head>`) y en `assets/sitio.js` (`PRECIOS`), que calcula el total.

## Estado del diseño (histórico — primera versión)
- Se definió un concepto visual propio para la página (no genérico): paleta inspirada en los colores reales del edificio (ladrillo/terracota de la fachada, verde de las cortinas, crema de la pared blanqueada), tipografía **Fraunces** (títulos, con carácter) + **Karla** (texto), ambas descargadas de Google Fonts para incrustarlas en el HTML (sin depender de internet al compartir el link).
- Fuentes ya descargadas y listas en el scratchpad de la sesión (no en la carpeta del proyecto).
- Decisión de diseño tomada: usar la foto limpia de la fachada (204833.png) como imagen principal/hero, y **no** incrustar los dos afiches completos dentro del diseño propio de la página (tienen su propio título y colores superpuestos que chocarían visualmente) — en su lugar, ofrecer el afiche de habitaciones/baños como una imagen aparte ("ver más fotos") para no perder esa información.
- Todavía **no se generó el archivo HTML final ni se publicó el Artifact**.

## Pendiente / próximos pasos
1. ~~Retomar la construcción de la página~~ ✅ Hecho.
2. ~~Publicar como Artifact~~ ✅ Hecho (link arriba).
3. ~~Verificar el resultado~~ ✅ Hecho.
4. Opcional a futuro: si el usuario consigue fotos sueltas (sin marco de flyer) de habitaciones y baños, se puede armar una galería más prolija.
5. Opcional a futuro: si quieren un dominio propio (ej. hospedajeluzdeviterbo.com), habría que comprar el dominio y contratar hosting — el link actual de claude.ai funciona sin costo.
