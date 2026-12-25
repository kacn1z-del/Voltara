# Voltara

Editor de diseños en el navegador: publicaciones para redes, presentaciones, pósters, tarjetas, menús y más, a partir de plantillas.

## Qué hace

- Plantillas y lienzos en blanco en unos 30 formatos
- Texto, formas, íconos, stickers, fotos, collage, tablas de precios, flechas y códigos QR
- Gráficos con datos editables, tablas, cuenta atrás, encuestas, líneas de tiempo e insignias
- Editor adaptado al celular, con herramientas y opciones en un panel inferior
- Capas, alineación, guías, grilla, deshacer y rehacer
- Varias páginas y modo presentación con transiciones y notas
- Exportación a PNG (1x, 2x, 3x), JPG, PDF y PowerPoint con textos y formas editables
- Mis fotos, recorte, marcos, animaciones para presentar y paletas que recolorean todo el diseño
- Respaldo de todos los diseños en un archivo
- Varios diseños guardados en el navegador, con copia y borrado
- Plantillas para negocios de Costa Rica: menús, precios en colones, SINPE Móvil y horarios
- Guardado automático e historial de versiones en el navegador (IndexedDB)
- Compartir con un enlace que contiene el diseño; las imágenes subidas no se incluyen

La generación con IA tiene interfaz pero todavía no está conectada: necesita un servidor que guarde la clave de la API.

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
