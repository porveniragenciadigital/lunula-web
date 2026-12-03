/**
 * Lúnula · lista de espera
 * Recibe las inscripciones del formulario de la web y las guarda en la hoja
 * «Lúnula - lista de espera». Avisa por correo de cada inscripción nueva.
 */
var ID_HOJA = 'ID_DE_LA_HOJA'; // el ID de la hoja de cálculo (parte de la URL entre /d/ y /edit)
var AVISAR_A = 'correo@ejemplo.com';

function doPost(e) {
  var p = (e && e.parameter) || {};
  if (p.web) return respuesta_({ ok: true }); // campo trampa para bots

  var nombre = limpiar_(p.nombre, 120);
  var salon = limpiar_(p.salon, 160);
  var contacto = limpiar_(p.contacto, 160);
  if (!nombre || !salon || !contacto || p.consentimiento !== 'sí') {
    return respuesta_({ ok: false });
  }

  var lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    var hoja = SpreadsheetApp.openById(ID_HOJA).getSheets()[0];
    hoja.appendRow([
      new Date(), nombre, salon, contacto,
      limpiar_(p.equipo, 40), limpiar_(p.citas, 60),
      'Sí', 'Nueva', ''
    ]);
  } finally {
    lock.releaseLock();
  }

  MailApp.sendEmail(AVISAR_A, 'Lúnula: nueva inscripción de ' + nombre,
    nombre + ' (' + salon + ')\nContacto: ' + contacto +
    '\nManicuristas: ' + (p.equipo || '-') + '\nCitas: ' + (p.citas || '-') +
    '\n\nHoja: https://docs.google.com/spreadsheets/d/' + ID_HOJA + '/edit');

  return respuesta_({ ok: true });
}

// Evita que una celda se interprete como fórmula y recorta la longitud.
function limpiar_(v, max) {
  v = String(v || '').trim().slice(0, max);
  return /^[=+\-@]/.test(v) ? "'" + v : v;
}

function respuesta_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}
