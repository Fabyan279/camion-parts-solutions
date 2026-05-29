# Despliegue — Camión Parts Solutions

## Opción 1: Netlify Drop (más fácil, sin cuenta, gratis)

1. Abrí **https://app.netlify.com/drop** en tu navegador
2. Arrastrá la carpeta `camion-parts-solutions` completa al área que dice *"Drag and drop your site folder here"*
3. En 30 segundos el sitio queda en vivo con una URL como `https://amazing-name-123.netlify.app`
4. ¡Listo! Compartí esa URL con el cliente

> Para cambiar la URL por una más bonita: creá cuenta gratis en Netlify y renombrá el sitio en `Site settings → Site name`.

---

## Opción 2: Netlify con cuenta (recomendada para producción)

```bash
# Instalar Netlify CLI
npm install -g netlify-cli

# Iniciar sesión
netlify login

# Dentro de la carpeta camion-parts-solutions
cd camion-parts-solutions
netlify deploy --prod --dir .
```

El CLI te da la URL definitiva del sitio.

---

## Opción 3: Vercel

```bash
# Instalar Vercel CLI
npm install -g vercel

# Dentro de la carpeta del proyecto
cd camion-parts-solutions
vercel --prod
```

Seguí las instrucciones del CLI. El sitio queda en `https://camion-parts-solutions.vercel.app`.

---

## Conectar dominio personalizado (ej: camionparts.cr)

### En Netlify:
1. `Site settings → Domain management → Add custom domain`
2. Ingresá el dominio del cliente
3. Netlify te da dos nameservers — el cliente los configura en su registrador de dominio
4. SSL/HTTPS se activa automático en 24h (gratis)

### En Vercel:
1. `Project → Settings → Domains → Add`
2. Mismo proceso de nameservers

**Dónde comprar dominio .cr:**
- NIC Costa Rica: https://www.nic.cr — dominios `.cr` y `.co.cr`
- Namecheap: dominios `.com` internacionales (~$12 USD/año)

---

## Próximo paso: activar notificaciones WhatsApp

Una vez el sitio esté en vivo, ejecutá:

```
ejecuta capturar-leads
```

Esto genera el backend que envía un WhatsApp a `+506 7104-4779` cada vez que alguien llene el formulario de contacto del sitio.

---

## Checklist de entrega al cliente

- [ ] Sitio desplegado y URL funcionando
- [ ] Verificar en móvil (iPhone y Android)
- [ ] Verificar en Chrome, Firefox y Safari
- [ ] Botón de WhatsApp funciona y abre el número correcto
- [ ] Galería: reemplazar placeholders con fotos reales del inventario
- [ ] Testimonios: reemplazar con opiniones reales de clientes
- [ ] Horario de atención: confirmar con el cliente si es correcto
- [ ] Formulario conectado con `/capturar-leads`
