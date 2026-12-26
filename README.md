# Voltara

Editor de diseños en el navegador: publicaciones para redes, presentaciones, pósters, tarjetas, menús y más, a partir de plantillas.

## Qué hace

- Plantillas y lienzos en blanco en unos 30 formatos
- Texto, formas, íconos, stickers, fotos, collage, tablas de precios, flechas y códigos QR
- Gráficos con datos editables, tablas, cuenta atrás, encuestas, líneas de tiempo e insignias
- Editor adaptado al celular, con herramientas y opciones en un panel inferior
- Capas, alineación, guías, grilla, deshacer y rehacer
- Presentaciones completas y 12 diseños de diapositiva; ordenar, ocultar, y logo, pie y número en todas
- Abrir archivos de PowerPoint (.pptx) y seguir editándolos. No se importan videos, transiciones ni animaciones
- Presentar con aparición por clic, lápiz, puntero láser, vista del presentador y pantalla para el público
- Tablas y gráficos editables, listas, organigrama, proceso, ciclo, pirámide y FODA
- PDF con notas o con seis diapositivas por hoja
- Exportación a PNG (1x, 2x, 3x), JPG, PDF y PowerPoint con textos, formas, tablas y gráficos editables
- Mis fotos, recorte, marcos, animaciones para presentar y paletas que recolorean todo el diseño
- Funciona sin internet después de abrirla una vez
- Respaldo de todos los diseños en un archivo
- Varios diseños guardados en el navegador, con copia y borrado
- Plantillas para negocios de Costa Rica: menús, precios en colones, SINPE Móvil y horarios
- Guardado automático e historial de versiones en el navegador (IndexedDB)
- Compartir con un enlace que contiene el diseño; las imágenes subidas no se incluyen

## Cuentas y nube

El diccionario indígena y su teclado (bribri, cabécar, maléku, boruca, ngäbere y térraba) son los de Matriz Contable; las palabras están en `src/data/dic` y se descargan al usarlas.

Las cuentas son opcionales y usan Supabase. `supabase/voltara.sql` crea la tabla, la carpeta de fotos y las reglas que hacen que cada persona vea solo lo suyo. `supabase/fotos.sql` agrega el buscador de fotos; la clave se guarda en Supabase Vault como `pixabay_api_key` o `pexels_api_key`. `supabase/ia.sql` agrega a Sibö, el asistente de IA (Claude Opus 5.6): 20 usos al día por persona y un tope mensual de 10 dólares, que se cambian en la tabla `ai_limits`; la clave se guarda en Vault como `anthropic_api_key`. La dirección y la clave pública están en `src/lib/cloudConfig.js`; la clave secreta nunca va en el código.


## Desarrollo

Requiere Node 22.12 o superior.

```bash
npm install
npm run dev      # servidor local
npm run lint     # revisar el código
npm run build    # generar dist/
```

Cada push a `main` ejecuta el lint, compila y publica en GitHub Pages.

## Estructura del proyecto

```
index.html            página de entrada
src/
  main.js             arranque
  App.js              estado y acciones del editor
  views/              Inicio, Plantillas, Editor, paneles y Presentar
  components/         elementos del lienzo, página exportable y ventanas
  lib/                guardado, exportación, QR y enlaces
  data/               formatos, estilos, íconos y plantillas
prototipo/            interfaz anterior en React, sin usar
```

## Licencia

© 2026 KCN Studio (Keny Chinchilla Navarro). **Todos los derechos reservados.** Prohibido copiar, modificar, redistribuir o hacer ingeniería inversa sin autorización escrita. Detalles en [LICENSE](./LICENSE).
