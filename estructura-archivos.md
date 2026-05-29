# Guía de personalización — Camión Parts Solutions

Todo el sitio está en un único archivo `index.html`. Aquí está exactamente qué cambiar.

---

## Cambios obligatorios antes de entregar

### 1. Fotos de la galería
Buscar en `index.html` la sección `<!-- GALERÍA -->`.

Los 6 bloques con clase `galeria-placeholder` son placeholders de color. Para reemplazarlos con fotos reales:

```html
<!-- ANTES (placeholder) -->
<div class="galeria-placeholder g1">
  <span class="g-icon">⚙️</span>
  <span class="g-label">Repuestos de Motor</span>
</div>

<!-- DESPUÉS (foto real) -->
<img src="fotos/motor.jpg" alt="Repuestos de motor Isuzu" style="width:100%;height:100%;object-fit:cover;">
```

Crear una carpeta `fotos/` junto al `index.html` y poner las imágenes ahí.

**Tamaño recomendado:** 800×600 px mínimo, formato JPG o WebP.

---

### 2. Testimonios reales
Buscar `<!-- TESTIMONIOS -->`. Reemplazar los tres bloques con nombres y comentarios reales de clientes.

Cambiar:
- `author-name` → nombre real
- `author-role` → cargo o descripción real
- El texto entre `<p class="testimonio-text">` y `</p>`
- Las iniciales del avatar (ej: `MR` → iniciales del cliente real)

Eliminar la línea al final que dice `* Testimonios de muestra...`

---

### 3. Horario de atención
Buscar `Lunes a Sábado, 7:00 am – 6:00 pm` y ajustar si es diferente.

---

### 4. Precios
Buscar `<!-- PRECIOS -->`. Actualizar los valores en `₡` según los precios reales del negocio.

---

### 5. Redes sociales
Buscar `<!-- FOOTER -->` y los tres `social-link`. Reemplazar el `href="#"` con las URLs reales:

```html
<a class="social-link" href="https://facebook.com/camionpartscr">📘</a>
<a class="social-link" href="https://instagram.com/camionpartscr">📷</a>
```

Si no tienen redes sociales, eliminar esos tres elementos `<a class="social-link">`.

---

## Cambios opcionales

### Colores de marca
Las variables CSS están al inicio del archivo en la sección `:root`:

```css
:root {
  --verde-osc:  #1B4332;   /* Color principal — cambiar aquí */
  --verde-med:  #40916C;   /* Color secundario */
  --amber:      #F59E0B;   /* Color de acento (botones CTA) */
}
```

### Logo con imagen real
Buscar `.logo-icon` en el nav y reemplazar el emoji `🚛` con:

```html
<img src="fotos/logo.png" alt="Logo" style="width:38px;height:38px;object-fit:contain;">
```

### Agregar mapa de Google Maps
En la sección `<!-- CONTACTO -->`, después de los `info-items`, agregar:

```html
<div style="margin-top:24px;border-radius:12px;overflow:hidden;height:200px;">
  <iframe
    src="https://maps.google.com/maps?q=Alajuela+Costa+Rica&output=embed"
    width="100%" height="200" style="border:0;" loading="lazy">
  </iframe>
</div>
```

Reemplazar el `q=` con la dirección exacta del local.

---

## Estructura de carpetas recomendada

```
camion-parts-solutions/
├── index.html              ← El sitio completo
├── fotos/
│   ├── logo.png            ← Logo del negocio
│   ├── motor.jpg           ← Foto galería 1
│   ├── filtros.jpg         ← Foto galería 2
│   ├── frenos.jpg          ← Foto galería 3
│   ├── electrico.jpg       ← Foto galería 4
│   ├── suspension.jpg      ← Foto galería 5
│   └── carroceria.jpg      ← Foto galería 6
├── README-DEPLOY.md        ← Instrucciones de despliegue
└── estructura-archivos.md  ← Este archivo
```
