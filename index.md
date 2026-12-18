---
layout: default
title: "ทดสอบความเร็วเน็ต (Speed Test) ออนไลน์ ฟรี - ดาวน์โหลด อัปโหลด Ping"
description: "ทดสอบความเร็วอินเทอร์เน็ตออนไลน์ฟรี วัดความเร็วดาวน์โหลด อัปโหลด Ping และ Jitter ภายในไม่กี่วินาที ใช้ได้ทั้งมือถือและคอมพิวเตอร์ พร้อมวิธีอ่านผลและวิธีแก้เน็ตช้า"
keywords: "ทดสอบความเร็วเน็ต, speed test, speedtest, เช็คความเร็วเน็ต, วัดความเร็วอินเทอร์เน็ต, ping, jitter, ดาวน์โหลด, อัปโหลด, เน็ตช้า"
webapp: "ทดสอบความเร็วเน็ต Speed Test"
navIndex: "active"
---
<style>
  .st-wrap { max-width: 960px; margin: 0 auto; }
  .st-hero { text-align: center; padding: 1.5rem 0 .5rem; }
  .st-main { background: #fff; border-radius: 1.25rem; box-shadow: 0 4px 24px rgba(0,0,0,.08); padding: 1.5rem; }
  .st-gauge { text-align: center; padding: 1rem 0; }
  .st-gauge .st-value { font-size: clamp(3rem, 12vw, 5.5rem); font-weight: 700; line-height: 1; color: #198754; font-variant-numeric: tabular-nums; }
  .st-gauge .st-unit { font-size: 1.25rem; color: #6c757d; margin-left: .25rem; }
  .st-phase { color: #6c757d; min-height: 1.5em; }
  .st-card { border: 1px solid #e5e7eb; border-radius: .75rem; padding: 1rem; text-align: center; height: 100%; }
  .st-card .st-label { font-size: .9rem; color: #6c757d; }
  .st-card .st-num { font-size: 1.75rem; font-weight: 600; font-variant-numeric: tabular-nums; }
  .st-card.active { border-color: #198754; box-shadow: 0 0 0 2px rgba(25,135,84,.15); }
  #st-start { min-width: 200px; }
  .st-info { font-size: .9rem; color: #6c757d; text-align: center; }
  .st-content h2 { margin-top: 2rem; }
</style>

<div class="st-wrap">
  <div class="st-hero">
    <h1 class="fw-bold" id="st-title">ทดสอบความเร็วเน็ต (Speed Test)</h1>
    <p class="lead text-secondary">วัดความเร็วดาวน์โหลด อัปโหลด Ping และ Jitter ฟรี ภายในไม่กี่วินาที</p>
  </div>

  <section class="st-main" id="speedtest" aria-labelledby="st-title">
    <div class="st-gauge">
      <span class="st-value" id="st-value" aria-hidden="true">0.0</span><span class="st-unit" aria-hidden="true">Mbps</span>
      <div class="st-phase" id="st-phase" role="status" aria-live="polite">กด “เริ่มทดสอบ” เพื่อเริ่มวัดความเร็ว</div>
      <div class="progress mt-2" style="height:6px;">
        <div class="progress-bar bg-success" id="st-bar" role="progressbar" aria-label="ความคืบหน้าการทดสอบ" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0" style="width:0%"></div>
      </div>
    </div>

    <div class="row g-3 mb-3" role="group" aria-label="ผลการทดสอบ">
      <div class="col-6 col-md-3"><div class="st-card" id="st-c-ping"><div class="st-label">Ping</div><div class="st-num" id="st-ping">–</div><div class="st-label">ms</div></div></div>
      <div class="col-6 col-md-3"><div class="st-card" id="st-c-jitter"><div class="st-label">Jitter</div><div class="st-num" id="st-jitter">–</div><div class="st-label">ms</div></div></div>
      <div class="col-6 col-md-3"><div class="st-card" id="st-c-down"><div class="st-label">ดาวน์โหลด</div><div class="st-num" id="st-down">–</div><div class="st-label">Mbps</div></div></div>
      <div class="col-6 col-md-3"><div class="st-card" id="st-c-up"><div class="st-label">อัปโหลด</div><div class="st-num" id="st-up">–</div><div class="st-label">Mbps</div></div></div>
    </div>

    <div class="text-center my-3">
      <button type="button" class="btn btn-success btn-lg rounded-pill px-5" id="st-start">เริ่มทดสอบ</button>
    </div>
    <p class="st-info mb-0" id="st-meta">การทดสอบใช้ข้อมูลอินเทอร์เน็ตประมาณ 50–150 MB หากใช้แพ็กเกจมือถือที่จำกัดปริมาณ ควรระวัง</p>
  </section>

  <div class="st-content">
    <h2>ทดสอบความเร็วเน็ตทำงานอย่างไร</h2>
    <p>เครื่องมือนี้ทำงานบนเบราว์เซอร์ของคุณทั้งหมด โดยส่งและรับข้อมูลทดสอบกับเซิร์ฟเวอร์ของ Cloudflare ที่อยู่ใกล้คุณที่สุด เริ่มจากวัดเวลาตอบสนอง (Ping และ Jitter) จากนั้นวัดความเร็วดาวน์โหลดและอัปโหลดโดยใช้หลายการเชื่อมต่อพร้อมกัน เพื่อให้ได้ค่าที่ใกล้เคียงกับความเร็วสูงสุดที่เครือข่ายของคุณทำได้จริง</p>
    <p>ผลลัพธ์ที่ได้อาจต่างจากเครื่องมืออื่นเล็กน้อย เพราะแต่ละเว็บใช้เซิร์ฟเวอร์และวิธีวัดไม่เหมือนกัน เพื่อความแม่นยำควรทดสอบ 2–3 ครั้งแล้วดูค่าเฉลี่ย</p>

    <h2>ค่าต่างๆ ในผลทดสอบหมายถึงอะไร</h2>
    <ul>
      <li><strong>ดาวน์โหลด (Download)</strong> — ความเร็วในการรับข้อมูลจากอินเทอร์เน็ต มีผลต่อการดูวิดีโอ โหลดเว็บ และดาวน์โหลดไฟล์</li>
      <li><strong>อัปโหลด (Upload)</strong> — ความเร็วในการส่งข้อมูลออก มีผลต่อการส่งไฟล์ ประชุมวิดีโอ และไลฟ์สด</li>
      <li><strong>Ping</strong> — เวลาที่ข้อมูลเดินทางไปและกลับ หน่วยมิลลิวินาที (ms) ยิ่งต่ำยิ่งดี สำคัญมากกับการเล่นเกมออนไลน์</li>
      <li><strong>Jitter</strong> — ความแปรปรวนของ Ping ถ้าสูง การโทรวิดีโอและเกมจะกระตุก</li>
    </ul>

    <h2>ความเร็วเน็ตเท่าไรถึงจะเพียงพอ</h2>
    <div class="table-responsive">
      <table class="table table-bordered align-middle">
        <thead class="table-light"><tr><th>การใช้งาน</th><th>ความเร็วดาวน์โหลดที่แนะนำ</th></tr></thead>
        <tbody>
          <tr><td>เล่นโซเชียล ท่องเว็บ ส่งข้อความ</td><td>5–10 Mbps</td></tr>
          <tr><td>ดูวิดีโอ HD / ประชุมออนไลน์</td><td>10–25 Mbps</td></tr>
          <tr><td>ดูวิดีโอ 4K</td><td>25–50 Mbps</td></tr>
          <tr><td>เล่นเกมออนไลน์</td><td>10–25 Mbps และ Ping ต่ำกว่า 50 ms</td></tr>
          <tr><td>ใช้งานพร้อมกันหลายอุปกรณ์ในบ้าน</td><td>100 Mbps ขึ้นไป</td></tr>
        </tbody>
      </table>
    </div>
    <p>ตัวเลขข้างต้นเป็นค่าโดยประมาณสำหรับการใช้งานต่อหนึ่งอุปกรณ์ หากใช้งานพร้อมกันหลายคนให้บวกเพิ่มตามจำนวนผู้ใช้</p>

    <h2>วิธีแก้ปัญหาเน็ตช้า</h2>
    <ol>
      <li>รีสตาร์ตเราเตอร์และโมเด็ม โดยปิดไฟทิ้งไว้ประมาณ 30 วินาทีแล้วเปิดใหม่</li>
      <li>ย้ายเข้าใกล้เราเตอร์ หรือใช้ Wi-Fi ย่าน 5 GHz ซึ่งเร็วกว่าและสัญญาณรบกวนน้อยกว่าในระยะใกล้</li>
      <li>ใช้สายแลน (LAN) ต่อตรงกับเราเตอร์ เพื่อเทียบว่าปัญหาอยู่ที่ Wi-Fi หรือที่สัญญาณจากผู้ให้บริการ</li>
      <li>ปิดแอปที่กำลังดาวน์โหลดหรืออัปเดตอยู่เบื้องหลัง และตัดอุปกรณ์ที่ไม่ได้ใช้งานออกจาก Wi-Fi</li>
      <li>ปิด VPN ชั่วคราวแล้วทดสอบอีกครั้ง เพราะ VPN มักทำให้ความเร็วลดลง</li>
      <li>ถ้าความเร็วต่ำกว่าแพ็กเกจที่สมัครไว้มากอย่างสม่ำเสมอ ให้ติดต่อผู้ให้บริการอินเทอร์เน็ต พร้อมแจ้งผลทดสอบหลายช่วงเวลา</li>
    </ol>

    <h2>คำถามที่พบบ่อย</h2>
    <h3 class="h5 mt-3">ทำไมความเร็วที่วัดได้ต่ำกว่าแพ็กเกจที่สมัคร</h3>
    <p>ความเร็วที่ผู้ให้บริการโฆษณาคือค่าสูงสุดตามทฤษฎี ค่าที่วัดได้จริงขึ้นกับสัญญาณ Wi-Fi จำนวนผู้ใช้งานพร้อมกัน ประสิทธิภาพของอุปกรณ์ และช่วงเวลาที่ทดสอบ ซึ่งช่วงเย็นมักมีผู้ใช้มากและช้ากว่าปกติ</p>
    <h3 class="h5 mt-3">ทดสอบแล้วเสียข้อมูลมือถือเท่าไร</h3>
    <p>โดยทั่วไปประมาณ 50–150 MB ต่อการทดสอบหนึ่งครั้ง ยิ่งเน็ตเร็วยิ่งใช้ข้อมูลมากขึ้น เพราะเครื่องมือจะโหลดข้อมูลต่อเนื่องตามเวลาที่กำหนด</p>
    <h3 class="h5 mt-3">เว็บนี้เก็บข้อมูลของฉันหรือไม่</h3>
    <p>เราไม่บันทึกผลการทดสอบหรือที่อยู่ IP ของคุณไว้ที่เซิร์ฟเวอร์ของเรา การทดสอบเกิดระหว่างเบราว์เซอร์ของคุณกับ Cloudflare โดยตรง อ่านรายละเอียดได้ที่ <a href="/privacy-policy">นโยบายความเป็นส่วนตัว</a></p>
    <h3 class="h5 mt-3">Ping เท่าไรถึงถือว่าดี</h3>
    <p>ต่ำกว่า 30 ms ถือว่าดีมาก 30–60 ms ใช้เล่นเกมได้ปกติ 100 ms ขึ้นไปจะเริ่มรู้สึกหน่วง</p>

    <h2>เครื่องมือและบทความ Network อื่นๆ</h2>
    <div class="row g-3 mb-4">
      <div class="col-md-6 col-lg-3"><a class="btn btn-outline-success w-100" href="/tools/my-connection">ข้อมูลการเชื่อมต่อของฉัน</a></div>
      <div class="col-md-6 col-lg-3"><a class="btn btn-outline-success w-100" href="/network/dns-lookup">DNS Lookup</a></div>
      <div class="col-md-6 col-lg-3"><a class="btn btn-outline-success w-100" href="/network/subnet-calculator">Subnet Calculator</a></div>
      <div class="col-md-6 col-lg-3"><a class="btn btn-outline-success w-100" href="/network/download-time-calculator">คำนวณเวลาดาวน์โหลด</a></div>
    </div>
    <p>เรียนรู้เพิ่มเติม: <a href="/network/fix-slow-internet">แก้ปัญหาเน็ตช้า</a> · <a href="/network/ping-jitter-packet-loss">Ping, Jitter และ Packet Loss</a> · <a href="/network/what-is-ip-address">IP Address คืออะไร</a> · <a href="/network">ดูทั้งหมด</a></p>
  </div>
</div>

<script>
(function () {
  var BASE = 'https://speed.cloudflare.com';
  var $ = function (id) { return document.getElementById(id); };
  var running = false;

  function setPhase(t) { $('st-phase').textContent = t; }
  function setGauge(v) { $('st-value').textContent = v.toFixed(v >= 100 ? 0 : 1); }
  function setBar(p) { var v = Math.min(100, Math.round(p)); $('st-bar').style.width = v + '%'; $('st-bar').setAttribute('aria-valuenow', v); }
  function activate(id) {
    ['ping', 'jitter', 'down', 'up'].forEach(function (k) { $('st-c-' + k).classList.remove('active'); });
    if (id) $('st-c-' + id).classList.add('active');
  }
  function bust() { return Date.now() + '' + Math.floor(Math.random() * 1e6); }
  function sleep(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }

  async function measurePing() {
    var samples = [];
    for (var i = 0; i < 11; i++) {
      var t = performance.now();
      var r = await fetch(BASE + '/__down?bytes=0&r=' + bust(), { cache: 'no-store' });
      await r.arrayBuffer();
      var dt = performance.now() - t;
      if (i > 0) samples.push(dt); // ข้ามครั้งแรก (รวมเวลาเชื่อมต่อ TLS)
      setBar((i + 1) / 11 * 15);
    }
    var sorted = samples.slice().sort(function (a, b) { return a - b; });
    var median = sorted[Math.floor(sorted.length / 2)];
    var jit = 0;
    for (var j = 1; j < samples.length; j++) jit += Math.abs(samples[j] - samples[j - 1]);
    jit = samples.length > 1 ? jit / (samples.length - 1) : 0;
    return { ping: median, jitter: jit };
  }

  async function measureDownload(durationMs, onSpeed) {
    var ac = new AbortController();
    var start = performance.now();
    var bytes = 0, warmT = null, warmB = 0, speed = 0, got = false;
    var timer = setTimeout(function () { ac.abort(); }, durationMs);
    var tick = setInterval(function () {
      var now = performance.now();
      if (warmT === null && now - start > 1500) { warmT = now; warmB = bytes; }
      if (warmT !== null && now - warmT > 300) {
        speed = (bytes - warmB) * 8 / ((now - warmT) / 1000) / 1e6;
        onSpeed(speed, (now - start) / durationMs);
      }
    }, 200);
    var worker = async function () {
      while (!ac.signal.aborted) {
        try {
          var r = await fetch(BASE + '/__down?bytes=50000000&r=' + bust(), { cache: 'no-store', signal: ac.signal });
          var rd = r.body.getReader();
          for (;;) {
            var chunk = await rd.read();
            if (chunk.done) break;
            bytes += chunk.value.length; got = true;
          }
        } catch (e) { if (ac.signal.aborted) return; throw e; }
      }
    };
    try {
      await Promise.all([worker(), worker(), worker(), worker()]);
    } finally { clearTimeout(timer); clearInterval(tick); }
    if (!got) throw new Error('no data');
    return speed;
  }

  async function measureUpload(durationMs, onSpeed) {
    var chunk = new Uint8Array(1000000);
    for (var o = 0; o < chunk.length; o += 65536) crypto.getRandomValues(chunk.subarray(o, Math.min(o + 65536, chunk.length)));
    var blob = new Blob([chunk]);
    var start = performance.now(), done = 0, last = start, ok = false;
    var worker = async function () {
      while (performance.now() - start < durationMs) {
        var r = await fetch(BASE + '/__up?r=' + bust(), { method: 'POST', body: blob, cache: 'no-store' });
        await r.arrayBuffer();
        done += blob.size; last = performance.now(); ok = true;
        var el = last - start;
        if (el > 1000) onSpeed(done * 8 / (el / 1000) / 1e6, el / durationMs);
      }
    };
    await Promise.all([worker(), worker(), worker()]);
    if (!ok) throw new Error('no data');
    return done * 8 / ((last - start) / 1000) / 1e6;
  }

  async function loadMeta() {
    try {
      var r = await fetch(BASE + '/meta', { cache: 'no-store' });
      var m = await r.json();
      var parts = [];
      if (m.asOrganization) parts.push(m.asOrganization);
      if (m.city || m.country) parts.push([m.city, m.country].filter(Boolean).join(', '));
      if (m.clientIp) parts.push('IP ' + m.clientIp);
      if (parts.length) $('st-meta').textContent = 'การเชื่อมต่อของคุณ: ' + parts.join(' · ');
    } catch (e) { /* ไม่แสดงข้อมูลถ้าดึงไม่ได้ */ }
  }

  async function run() {
    if (running) return;
    running = true;
    var btn = $('st-start');
    btn.disabled = true; btn.textContent = 'กำลังทดสอบ…';
    ['st-ping', 'st-jitter', 'st-down', 'st-up'].forEach(function (id) { $(id).textContent = '–'; });
    setGauge(0); setBar(0);
    try {
      setPhase('กำลังวัด Ping…'); activate('ping');
      var p = await measurePing();
      $('st-ping').textContent = p.ping.toFixed(0);
      $('st-jitter').textContent = p.jitter.toFixed(1);

      setPhase('กำลังวัดความเร็วดาวน์โหลด…'); activate('down');
      var d = await measureDownload(8000, function (s, f) { setGauge(s); setBar(15 + f * 45); });
      $('st-down').textContent = d.toFixed(d >= 100 ? 0 : 1); setGauge(d); setBar(60);

      setPhase('กำลังวัดความเร็วอัปโหลด…'); activate('up'); setGauge(0);
      var u = await measureUpload(8000, function (s, f) { setGauge(s); setBar(60 + f * 40); });
      $('st-up').textContent = u.toFixed(u >= 100 ? 0 : 1); setGauge(d); setBar(100);

      setPhase('ทดสอบเสร็จแล้ว: ดาวน์โหลด ' + d.toFixed(1) + ' Mbps, อัปโหลด ' + u.toFixed(1) + ' Mbps, Ping ' + p.ping.toFixed(0) + ' ms, Jitter ' + p.jitter.toFixed(1) + ' ms (ตัวเลขใหญ่คือความเร็วดาวน์โหลด)');
      btn.textContent = 'ทดสอบอีกครั้ง';
    } catch (e) {
      console.error(e);
      setPhase('ทดสอบไม่สำเร็จ อาจเกิดจากการบล็อกของ VPN, ตัวบล็อกโฆษณา หรือเน็ตหลุด กรุณาลองใหม่');
      btn.textContent = 'ลองอีกครั้ง';
    } finally {
      activate(null); btn.disabled = false; running = false;
    }
  }

  $('st-start').addEventListener('click', run);
  loadMeta();
})();
</script>
