/* Helpers ป้องกัน XSS (OWASP A03): ใช้กับข้อมูลที่มาจาก API/ภายนอกก่อนใส่ลง innerHTML */
(function (w) {
  'use strict';
  var map = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;', '`': '&#96;' };
  w.esc = function (v) {
    return String(v == null ? '' : v).replace(/[&<>"'`]/g, function (c) { return map[c]; });
  };
  // อนุญาตเฉพาะ http(s) เท่านั้น (กัน javascript: / data:)
  w.safeUrl = function (u) {
    try {
      var x = new URL(String(u == null ? '' : u).trim(), location.origin);
      return (x.protocol === 'https:' || x.protocol === 'http:') ? esc(x.href) : '#';
    } catch (e) { return '#'; }
  };
  w.num = function (n) { n = Number(n); return isFinite(n) ? n : 0; };
  // HTML ที่ต้องการให้แสดงผลได้ (เช่น รายละเอียดงาน) ผ่าน DOMPurify
  w.cleanHtml = function (h) {
    if (w.DOMPurify) return w.DOMPurify.sanitize(String(h == null ? '' : h), { ALLOWED_URI_REGEXP: /^(?:https?:|mailto:|tel:|#|\/)/i });
    return esc(h);
  };
})(window);
