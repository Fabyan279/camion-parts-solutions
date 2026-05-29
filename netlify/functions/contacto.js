const twilio   = require('twilio');
const nodemailer = require('nodemailer');

const CORS = {
  'Access-Control-Allow-Origin':  '*',
  'Access-Control-Allow-Headers': 'Content-Type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
};

exports.handler = async function(event) {
  if (event.httpMethod === 'OPTIONS') {
    return { statusCode: 200, headers: CORS, body: '' };
  }
  if (event.httpMethod !== 'POST') {
    return { statusCode: 405, headers: { ...CORS, 'Content-Type': 'application/json' }, body: JSON.stringify({ success: false, error: 'Método no permitido' }) };
  }

  const ct = (event.headers['content-type'] || '').toLowerCase();
  if (!ct.includes('application/json')) {
    return { statusCode: 400, headers: { ...CORS, 'Content-Type': 'application/json' }, body: JSON.stringify({ success: false, error: 'Content-Type inválido' }) };
  }

  let data;
  try { data = JSON.parse(event.body); }
  catch { return { statusCode: 400, headers: { ...CORS, 'Content-Type': 'application/json' }, body: JSON.stringify({ success: false, error: 'JSON inválido' }) }; }

  const { nombre, email, telefono, mensaje, timestamp } = data;

  if (!nombre?.trim() || !telefono?.trim() || !mensaje?.trim()) {
    return { statusCode: 400, headers: { ...CORS, 'Content-Type': 'application/json' }, body: JSON.stringify({ success: false, error: 'Faltan campos requeridos' }) };
  }

  const fecha = new Date(timestamp || Date.now()).toLocaleString('es-CR', {
    timeZone: 'America/Costa_Rica',
    day: '2-digit', month: '2-digit', year: 'numeric',
    hour: '2-digit', minute: '2-digit',
  });

  const businessName = process.env.BUSINESS_NAME || 'Camión Parts Solutions';

  // ── WHATSAPP ──────────────────────────────────────────────────────────────
  const waMessage = [
    `🔔 *NUEVO LEAD — ${businessName}*`,
    '',
    `👤 *Nombre:* ${nombre.trim()}`,
    `📧 *Email:* ${email?.trim() || 'No indicado'}`,
    `📱 *Teléfono:* ${telefono.trim()}`,
    `💬 *Consulta:* ${mensaje.trim()}`,
    '',
    `🕐 *Recibido:* ${fecha}`,
    '',
    'Respondé directamente a este contacto desde tu WhatsApp.',
  ].join('\n');

  try {
    const client = twilio(process.env.TWILIO_ACCOUNT_SID, process.env.TWILIO_AUTH_TOKEN);
    await client.messages.create({
      from: process.env.TWILIO_WHATSAPP_FROM,
      to:   process.env.OWNER_WHATSAPP,
      body: waMessage,
    });
    console.log('[contacto] WhatsApp enviado OK');
  } catch (err) {
    console.error('[contacto] Twilio error:', err.message, '| Lead:', nombre.trim(), telefono.trim());
  }

  // ── EMAIL ─────────────────────────────────────────────────────────────────
  const emailHtml = `
  <!DOCTYPE html>
  <html lang="es">
  <head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head>
  <body style="margin:0;padding:0;background:#F5F5F7;font-family:-apple-system,BlinkMacSystemFont,'Inter',Arial,sans-serif;">
    <table width="100%" cellpadding="0" cellspacing="0" style="padding:32px 16px;">
      <tr><td align="center">
        <table width="560" cellpadding="0" cellspacing="0" style="background:#fff;border-radius:16px;overflow:hidden;box-shadow:0 4px 24px rgba(0,0,0,0.08);">
          <!-- Header -->
          <tr><td style="background:#000;padding:28px 36px;">
            <div style="font-size:13px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:#30D158;margin-bottom:8px;">NUEVO LEAD</div>
            <div style="font-size:22px;font-weight:900;color:#fff;">${businessName}</div>
          </td></tr>
          <!-- Body -->
          <tr><td style="padding:32px 36px;">
            <table width="100%" cellpadding="0" cellspacing="0">
              <tr><td style="padding:12px 0;border-bottom:1px solid #F0F0F0;">
                <div style="font-size:11px;font-weight:600;text-transform:uppercase;letter-spacing:1px;color:#86868B;margin-bottom:4px;">Nombre</div>
                <div style="font-size:16px;font-weight:600;color:#1D1D1F;">${nombre.trim()}</div>
              </td></tr>
              <tr><td style="padding:12px 0;border-bottom:1px solid #F0F0F0;">
                <div style="font-size:11px;font-weight:600;text-transform:uppercase;letter-spacing:1px;color:#86868B;margin-bottom:4px;">Teléfono</div>
                <div style="font-size:16px;font-weight:600;color:#1D1D1F;">${telefono.trim()}</div>
              </td></tr>
              <tr><td style="padding:12px 0;border-bottom:1px solid #F0F0F0;">
                <div style="font-size:11px;font-weight:600;text-transform:uppercase;letter-spacing:1px;color:#86868B;margin-bottom:4px;">Email</div>
                <div style="font-size:16px;color:#1D1D1F;">${email?.trim() || 'No indicado'}</div>
              </td></tr>
              <tr><td style="padding:12px 0;border-bottom:1px solid #F0F0F0;">
                <div style="font-size:11px;font-weight:600;text-transform:uppercase;letter-spacing:1px;color:#86868B;margin-bottom:4px;">Consulta</div>
                <div style="font-size:16px;color:#1D1D1F;line-height:1.5;">${mensaje.trim()}</div>
              </td></tr>
              <tr><td style="padding:12px 0;">
                <div style="font-size:11px;font-weight:600;text-transform:uppercase;letter-spacing:1px;color:#86868B;margin-bottom:4px;">Recibido</div>
                <div style="font-size:14px;color:#86868B;">${fecha}</div>
              </td></tr>
            </table>
            <div style="margin-top:28px;text-align:center;">
              <a href="https://wa.me/${(() => { const digits = telefono.trim().replace(/\D/g, ''); return digits.length === 8 ? '506' + digits : digits; })()}?text=${encodeURIComponent(`Hola ${nombre.trim()}, soy Danilo de Camión Parts Solutions. Vi tu consulta y con gusto te ayudo. ¿Me podés dar más detalles sobre lo que necesitás?`)}"
                 style="display:inline-block;background:#25D366;color:#fff;font-weight:700;font-size:15px;padding:14px 28px;border-radius:50px;text-decoration:none;">
                💬 Responder por WhatsApp
              </a>
            </div>
          </td></tr>
          <!-- Footer -->
          <tr><td style="background:#F5F5F7;padding:20px 36px;text-align:center;">
            <div style="font-size:12px;color:#86868B;">© 2026 ${businessName} · Alajuela, Costa Rica</div>
          </td></tr>
        </table>
      </td></tr>
    </table>
  </body>
  </html>`;

  try {
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.GMAIL_USER,
        pass: process.env.GMAIL_APP_PASSWORD,
      },
    });

    await transporter.sendMail({
      from:    `"${businessName}" <${process.env.GMAIL_USER}>`,
      to:      'danilochp@me.com, welf.fabian@gmail.com',
      subject: `🔔 Nuevo lead — ${nombre.trim()} | ${businessName}`,
      html:    emailHtml,
    });

    console.log('[contacto] Email enviado OK a danilochp@me.com y welf.fabian@gmail.com');
  } catch (err) {
    console.error('[contacto] Email error:', err.message);
  }

  return {
    statusCode: 200,
    headers: { ...CORS, 'Content-Type': 'application/json' },
    body: JSON.stringify({ success: true }),
  };
};
