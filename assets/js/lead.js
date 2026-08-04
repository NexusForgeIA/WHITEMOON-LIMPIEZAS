/*
 * lead.js — punto único de envío de leads de WhiteMoon.
 *
 * Cada lead hace dos cosas en paralelo:
 *   1) INSERT en la tabla leads_web con la clave PUBLICABLE de Supabase.
 *      Es una clave de navegador, protegida por RLS (política de inserción
 *      anónima). No da acceso de lectura a los leads de nadie.
 *   2) POST a la Edge Function limpiezas-notify, que avisa por Telegram.
 *      El token del bot vive como secret de la función, NUNCA aquí.
 *
 * Ningún token ni secreto debe añadirse a este fichero.
 */
(function () {
  "use strict";
  if (window.WhiteMoonLead) return;

  var SUPABASE_URL = "https://mlaqtniujnvfxcvcourm.supabase.co";
  var SUPABASE_KEY = "sb_publishable_6no6BuOgiA_2nonTJntAuQ_DTqEgrcV";
  var NOTIFY_URL   = SUPABASE_URL + "/functions/v1/limpiezas-notify";

  var EMPRESA = "WhiteMoon";
  var ORIGEN  = "demo-limpiezas";
  var SECTOR  = "limpieza";

  /*
   * send({ nombre, telefono, servicio, zona, mensaje })
   * Resuelve siempre: un fallo de red no debe romper la conversación.
   * Devuelve [insertOk, notifyOk] para poder informar al usuario.
   */
  function send(data) {
    var nombre   = (data.nombre || "").trim();
    var telefono = (data.telefono || "").trim();
    var servicio = (data.servicio || "").trim();
    var zona     = (data.zona || "").trim();
    var mensaje  = (data.mensaje || "").trim();

    var insert = fetch(SUPABASE_URL + "/rest/v1/leads_web", {
      method: "POST",
      headers: {
        "apikey": SUPABASE_KEY,
        "Authorization": "Bearer " + SUPABASE_KEY,
        "Content-Type": "application/json",
        "Prefer": "return=minimal"
      },
      body: JSON.stringify({
        nombre: nombre,
        telefono: telefono,
        empresa: EMPRESA,
        sector: SECTOR,
        origen: ORIGEN,
        interes: servicio,
        mensaje: mensaje
      })
    }).then(function (r) {
      if (!r.ok) console.warn("[WhiteMoon] leads_web:", r.status);
      return r.ok;
    }).catch(function (e) {
      console.warn("[WhiteMoon] leads_web error:", e);
      return false;
    });

    var notify = fetch(NOTIFY_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        empresa: EMPRESA,
        nombre: nombre,
        telefono: telefono,
        servicio: servicio,
        zona: zona,
        mensaje: mensaje,
        origen: ORIGEN
      })
    }).then(function (r) {
      if (!r.ok) console.warn("[WhiteMoon] notify:", r.status);
      return r.ok;
    }).catch(function (e) {
      console.warn("[WhiteMoon] notify error:", e);
      return false;
    });

    return Promise.all([insert, notify]);
  }

  /* Móvil o fijo español: 9 dígitos empezando por 6, 7, 8 o 9,
     tolerando espacios, guiones y el prefijo +34 / 0034. */
  function normalizaTelefono(raw) {
    var d = String(raw || "").replace(/[^\d]/g, "").replace(/^(0034|34)/, "");
    return /^[6789]\d{8}$/.test(d) ? d : "";
  }

  window.WhiteMoonLead = {
    empresa: EMPRESA,
    origen: ORIGEN,
    sector: SECTOR,
    send: send,
    normalizaTelefono: normalizaTelefono
  };
})();
