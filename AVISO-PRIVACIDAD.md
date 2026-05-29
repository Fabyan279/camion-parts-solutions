# Política de Privacidad — Camión Parts Solutions

**Última actualización:** Mayo 2026

---

## 1. Responsable del tratamiento de datos

**Camión Parts Solutions** — Alajuela, Costa Rica  
Contacto: +506 7104-4779

---

## 2. Datos que recopilamos

A través del formulario de contacto del sitio web recopilamos:
- Nombre completo
- Número de teléfono
- Correo electrónico (opcional)
- Descripción del repuesto o consulta

---

## 3. Para qué usamos sus datos

Los datos se usan **únicamente** para:
- Responder su consulta sobre repuestos de camión
- Contactarle con disponibilidad y precio del repuesto solicitado

**No vendemos, cedemos ni compartimos sus datos con terceros.**

---

## 4. Consentimiento

Al enviar el formulario y marcar la casilla de consentimiento, usted autoriza expresamente el tratamiento de sus datos para los fines descritos en esta política.

Puede retirar su consentimiento en cualquier momento contactándonos por WhatsApp al +506 7104-4779.

---

## 5. Almacenamiento y seguridad

Sus datos son procesados de forma temporal a través de sistemas seguros (Twilio, plataforma cifrada) y no se almacenan en bases de datos permanentes. Solo se usa para enviar la notificación de su consulta al equipo.

---

## 6. Derechos del usuario

Tiene derecho a:
- Acceder a sus datos personales
- Corregir datos incorrectos
- Solicitar la eliminación de sus datos
- Retirar el consentimiento en cualquier momento

Para ejercer estos derechos, contáctenos por WhatsApp: +506 7104-4779

---

## 7. Marco legal aplicable

Esta política se rige por:
- **Costa Rica:** Ley N° 8968 — Protección de la Persona frente al Tratamiento de sus Datos Personales
- **Unión Europea:** Reglamento General de Protección de Datos (GDPR), en caso de que el usuario resida en la UE

---

## HTML del checkbox de consentimiento

Agregar este bloque al formulario del sitio web, justo antes del botón de envío:

```html
<div class="form-group" style="margin-top: 4px;">
  <label style="display:flex; align-items:flex-start; gap:10px; cursor:pointer; font-weight:400; font-size:13px; color:#495057;">
    <input type="checkbox" id="consentimiento" name="consentimiento" required
           style="margin-top:3px; flex-shrink:0; width:16px; height:16px; accent-color:#1B4332;">
    <span>
      Acepto que mis datos sean usados para responder mi consulta, conforme a la
      <a href="/aviso-privacidad" target="_blank" style="color:#1B4332; font-weight:600;">
        Política de Privacidad
      </a>.
      <span style="color:#E74C3C;">*</span>
    </span>
  </label>
  <div class="form-error" id="err-consentimiento">Debes aceptar la política de privacidad para continuar.</div>
</div>
```

Y agregar esta validación en el JavaScript del formulario, dentro del bloque de validaciones:

```js
const consentimiento = document.getElementById('consentimiento');
if (!consentimiento.checked) {
  document.getElementById('err-consentimiento').classList.add('show');
  valid = false;
}
```
