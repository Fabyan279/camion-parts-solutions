# Activar notificaciones WhatsApp — Camión Parts Solutions

Cuando un cliente llene el formulario del sitio, llegará esto a tu WhatsApp (+506 7104-4779):

```
🔔 NUEVO LEAD — Camión Parts Solutions

👤 Nombre: Carlos Méndez
📧 Email: carlos@empresa.cr
📱 Teléfono: +506 8888-1234
💬 Consulta: Necesito pastillas de freno para Freightliner M2 2019

🕐 Recibido: 28/05/2026, 10:34

Respondé directamente a este contacto desde tu WhatsApp.
```

---

## Paso 1 — Configurar Twilio Sandbox (pruebas gratuitas)

Ya tenés cuenta Twilio. Activá el Sandbox de WhatsApp:

1. Entrá a **console.twilio.com**
2. Ir a **Messaging → Try it out → Send a WhatsApp message**
3. Verás instrucciones para enviar un mensaje desde tu WhatsApp al número `+1 415 523 8886` con un código tipo `join plenty-word`
4. Enviá ese mensaje desde el WhatsApp `+506 7104-4779` (el número del cliente)
5. Recibís confirmación → el Sandbox está activo

---

## Paso 2 — Obtener tus credenciales

En **console.twilio.com → Account Info** (panel izquierdo):

```
Account SID:  ACxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx  ← copiar esto
Auth Token:   xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx    ← copiar esto (clic en el ojo)
```

---

## Paso 3 — Configurar variables en Netlify

1. En el dashboard de Netlify, ir a tu sitio
2. **Site configuration → Environment variables → Add variable**
3. Agregar una por una:

| Variable               | Valor                              |
|------------------------|------------------------------------|
| `TWILIO_ACCOUNT_SID`   | Tu Account SID de Twilio           |
| `TWILIO_AUTH_TOKEN`    | Tu Auth Token de Twilio            |
| `TWILIO_WHATSAPP_FROM` | `whatsapp:+14155238886`            |
| `OWNER_WHATSAPP`       | `whatsapp:+50671044779`            |
| `BUSINESS_NAME`        | `Camión Parts Solutions`           |

4. Después de agregar todas → **Deploys → Trigger deploy → Deploy site** para que Netlify las cargue

---

## Paso 4 — Instalar dependencias y desplegar

```bash
# Dentro de la carpeta camion-parts-solutions
npm install

# Desplegar con Netlify CLI
npm install -g netlify-cli
netlify login
netlify deploy --prod --dir .
```

O arrastrá la carpeta completa (con `node_modules` incluido) a **app.netlify.com/drop**.

---

## Paso 5 — Probar que funciona

1. Abrí el sitio en producción
2. Llenás el formulario con datos de prueba
3. En menos de 5 segundos debe llegar el WhatsApp a `+506 7104-4779`

Si no llega:
- Revisá que el Sandbox esté activo (paso 1)
- Revisá los logs en Netlify: **Functions → contacto → View logs**
- Verificá que las variables de entorno estén bien escritas

---

## Producción (cuando el volumen lo justifique)

El Sandbox de Twilio funciona para pruebas. Para uso real y sin restricciones:

1. En Twilio: **Messaging → WhatsApp → Senders → Request access**
2. Meta aprueba la línea en 1-3 días hábiles
3. Costo: ~$0.005 USD por mensaje enviado (prácticamente gratis)

**Alternativa más fácil:** [WATI](https://www.wati.io) o [Callbell](https://www.callbell.eu) — interfaces visuales sobre la API oficial, desde $30 USD/mes, sin código adicional.

---

## Estructura de archivos generados

```
camion-parts-solutions/
├── index.html                    ← Sitio (formulario actualizado con checkbox)
├── netlify.toml                  ← Redirige /api/contacto a la función
├── package.json                  ← Dependencia: twilio
├── .env.example                  ← Variables de entorno (no subir a git)
├── netlify/
│   └── functions/
│       └── contacto.js           ← Función serverless que envía el WhatsApp
├── AVISO-PRIVACIDAD.md           ← Política de privacidad
└── README-WHATSAPP.md            ← Este archivo
```
