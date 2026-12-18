---
layout: default
title: "คำนวณเวลาดาวน์โหลดไฟล์ จากขนาดไฟล์และความเร็วเน็ต (Mbps เป็น MB/s)"
description: "เครื่องมือคำนวณเวลาดาวน์โหลดและอัปโหลดไฟล์ กรอกขนาดไฟล์และความเร็วอินเทอร์เน็ต ดูเวลาโดยประมาณ พร้อมแปลง Mbps เป็น MB/s และอธิบายว่าทำไมความเร็วจริงต่างจากที่โฆษณา"
keywords: "คำนวณเวลาดาวน์โหลด, mbps เป็น mb/s, แปลงความเร็วเน็ต, download time calculator, ความเร็วอินเทอร์เน็ต, bit byte"
webapp: "Download Time Calculator"
---
<style>
  .nt-wrap { max-width: 860px; margin: 0 auto; }
  .nt-box { background: #fff; border-radius: 1rem; box-shadow: 0 4px 24px rgba(0,0,0,.08); padding: 1.5rem; }
  .dt-out { font-size: clamp(1.5rem, 5vw, 2.25rem); font-weight: 700; color: #15803d; }
</style>
<div class="nt-wrap py-3">
  <h1 class="fw-bold mb-2">คำนวณเวลาดาวน์โหลด</h1>
  <p class="lead text-secondary">กรอกขนาดไฟล์และความเร็วอินเทอร์เน็ต เพื่อประเมินเวลาดาวน์โหลดหรืออัปโหลด และดูความเร็วที่แปลงเป็น MB/s</p>

  <form class="nt-box" id="dt-form" novalidate>
    <div class="row g-3">
      <div class="col-md-3 col-6"><label for="dt-size" class="form-label fw-semibold">ขนาดไฟล์</label><input id="dt-size" type="number" min="0" step="any" inputmode="decimal" class="form-control" value="4.7"></div>
      <div class="col-md-3 col-6"><label for="dt-su" class="form-label fw-semibold">หน่วย</label><select id="dt-su" class="form-select"><option value="1e6">MB</option><option value="1e9" selected>GB</option><option value="1e12">TB</option></select></div>
      <div class="col-md-3 col-6"><label for="dt-speed" class="form-label fw-semibold">ความเร็ว</label><input id="dt-speed" type="number" min="0" step="any" inputmode="decimal" class="form-control" value="100"></div>
      <div class="col-md-3 col-6"><label for="dt-spu" class="form-label fw-semibold">หน่วย</label><select id="dt-spu" class="form-select"><option value="1e6" selected>Mbps</option><option value="1e9">Gbps</option><option value="8e6">MB/s</option></select></div>
    </div>
    <div class="form-check mt-3">
      <input class="form-check-input" type="checkbox" id="dt-eff" checked>
      <label class="form-check-label" for="dt-eff">หักค่า Overhead ของโปรโตคอลและเครือข่าย (ใช้ความเร็วจริงประมาณ 90%)</label>
    </div>
    <div class="mt-4" role="status" aria-live="polite">
      <div class="text-secondary">เวลาโดยประมาณ</div>
      <div class="dt-out" id="dt-time">–</div>
      <div class="text-secondary" id="dt-rate"></div>
    </div>
  </form>

  <section class="mt-5">
    <h2>Mbps กับ MB/s ต่างกันอย่างไร</h2>
    <p>ผู้ให้บริการอินเทอร์เน็ตระบุความเร็วเป็น <strong>เมกะบิตต่อวินาที (Mbps)</strong> แต่โปรแกรมดาวน์โหลดและเบราว์เซอร์มักแสดงเป็น <strong>เมกะไบต์ต่อวินาที (MB/s)</strong> เนื่องจาก 1 ไบต์ เท่ากับ 8 บิต เมื่อต้องการแปลงให้หารด้วย 8 เช่น แพ็กเกจ 100 Mbps ดาวน์โหลดได้สูงสุดตามทฤษฎีประมาณ 12.5 MB/s</p>
    <h2>ตัวอย่างเวลาดาวน์โหลดไฟล์ 4.7 GB (ประมาณ ที่ 90% ของความเร็ว)</h2>
    <div class="table-responsive">
      <table class="table table-bordered">
        <thead class="table-light"><tr><th scope="col">ความเร็ว</th><th scope="col">เทียบเป็น MB/s</th><th scope="col">เวลาโดยประมาณ</th></tr></thead>
        <tbody>
          <tr><td>30 Mbps</td><td>3.75</td><td>ประมาณ 23 นาที</td></tr>
          <tr><td>100 Mbps</td><td>12.5</td><td>ประมาณ 7 นาที</td></tr>
          <tr><td>300 Mbps</td><td>37.5</td><td>ประมาณ 2 นาที 20 วินาที</td></tr>
          <tr><td>1 Gbps</td><td>125</td><td>ประมาณ 42 วินาที</td></tr>
        </tbody>
      </table>
    </div>
    <h2>ทำไมความเร็วจริงจึงต่ำกว่าที่โฆษณา</h2>
    <p>ตัวเลขที่โฆษณาเป็นความเร็วสูงสุดที่ระบบรองรับ ความเร็วจริงขึ้นกับคุณภาพสัญญาณ Wi-Fi จำนวนอุปกรณ์ที่ใช้ร่วมกัน ความเร็วของเซิร์ฟเวอร์ปลายทาง และค่า Overhead ของโปรโตคอล หากต้องการตรวจสอบความเร็วจริงของคุณ ลอง <a href="/">ทดสอบความเร็วเน็ต</a> และอ่านวิธีแก้ที่ <a href="/network/fix-slow-internet">แก้ปัญหาเน็ตช้า</a></p>
  </section>
</div>
<script>
(function () {
  var $ = function (id) { return document.getElementById(id); };
  function fmt(sec) {
    if (!isFinite(sec) || sec <= 0) return '–';
    if (sec < 1) return 'น้อยกว่า 1 วินาที';
    var d = Math.floor(sec / 86400), h = Math.floor(sec % 86400 / 3600), m = Math.floor(sec % 3600 / 60), s = Math.round(sec % 60), out = [];
    if (d) out.push(d + ' วัน'); if (h) out.push(h + ' ชั่วโมง'); if (m) out.push(m + ' นาที'); if (s && !d) out.push(s + ' วินาที');
    return out.join(' ') || '0 วินาที';
  }
  function calc() {
    var size = parseFloat($('dt-size').value) * parseFloat($('dt-su').value) * 8;      // bits
    var spd = parseFloat($('dt-speed').value) * parseFloat($('dt-spu').value);          // bits/s
    if ($('dt-eff').checked) spd *= 0.9;
    var ok = size > 0 && spd > 0;
    $('dt-time').textContent = ok ? fmt(size / spd) : '–';
    $('dt-rate').textContent = spd > 0 ? 'ความเร็วที่ใช้คำนวณ: ' + (spd / 8e6).toFixed(2) + ' MB/s (' + (spd / 1e6).toFixed(1) + ' Mbps)' : '';
  }
  document.getElementById('dt-form').addEventListener('input', calc);
  document.getElementById('dt-form').addEventListener('submit', function (e) { e.preventDefault(); });
  calc();
})();
</script>
