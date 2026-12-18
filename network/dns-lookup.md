---
layout: default
title: "DNS Lookup ตรวจสอบ DNS Record ออนไลน์ (A, AAAA, MX, TXT, NS, CNAME)"
description: "เครื่องมือ DNS Lookup ตรวจสอบ DNS Record ของโดเมนฟรี ดูค่า A, AAAA, MX, TXT, NS, CNAME และ TTL ผ่าน DNS over HTTPS ใช้เช็กการตั้งค่าโดเมนและอีเมล"
keywords: "dns lookup, ตรวจสอบ dns, dns record, a record, mx record, txt record, ns record, cname, doh, dns over https"
webapp: "DNS Lookup"
---
<style>
  .nt-wrap { max-width: 860px; margin: 0 auto; }
  .nt-box { background: #fff; border-radius: 1rem; box-shadow: 0 4px 24px rgba(0,0,0,.08); padding: 1.5rem; }
  .mono { font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; word-break: break-all; }
</style>
<div class="nt-wrap py-3">
  <h1 class="fw-bold mb-2">DNS Lookup</h1>
  <p class="lead text-secondary">ตรวจสอบ DNS Record ของโดเมนผ่าน DNS over HTTPS (DoH) ของ Cloudflare ใช้เช็กว่าโดเมนชี้ไปที่ใด อีเมลตั้งค่าถูกหรือไม่ หรือการเปลี่ยน DNS มีผลแล้วหรือยัง</p>

  <form class="nt-box" id="dl-form" novalidate>
    <div class="row g-3 align-items-end">
      <div class="col-md-6">
        <label for="dl-name" class="form-label fw-semibold">ชื่อโดเมน</label>
        <input id="dl-name" class="form-control" autocomplete="off" autocapitalize="none" spellcheck="false" placeholder="example.com" value="example.com" required maxlength="253">
      </div>
      <div class="col-md-4">
        <label for="dl-type" class="form-label fw-semibold">ชนิด Record</label>
        <select id="dl-type" class="form-select">
          <option>A</option><option>AAAA</option><option>MX</option><option>TXT</option><option>NS</option><option>CNAME</option><option>SOA</option>
        </select>
      </div>
      <div class="col-md-2 d-grid"><button class="btn btn-success" type="submit" id="dl-btn">ค้นหา</button></div>
    </div>
    <div id="dl-status" class="mt-3" role="status" aria-live="polite"></div>
    <div class="table-responsive mt-2">
      <table class="table table-bordered align-middle d-none" id="dl-table">
        <thead class="table-light"><tr><th scope="col">ชื่อ</th><th scope="col">ชนิด</th><th scope="col">TTL (วินาที)</th><th scope="col">ค่า</th></tr></thead>
        <tbody id="dl-body"></tbody>
      </table>
    </div>
  </form>

  <section class="mt-5">
    <h2>DNS Record แต่ละชนิดคืออะไร</h2>
    <ul>
      <li><strong>A</strong> — ชี้ชื่อโดเมนไปยัง IPv4 Address</li>
      <li><strong>AAAA</strong> — ชี้ชื่อโดเมนไปยัง IPv6 Address</li>
      <li><strong>MX</strong> — ระบุเซิร์ฟเวอร์รับอีเมลของโดเมน ตัวเลขน้อยกว่ามีลำดับความสำคัญสูงกว่า</li>
      <li><strong>TXT</strong> — เก็บข้อความ เช่น SPF, DKIM, DMARC และรหัสยืนยันความเป็นเจ้าของโดเมน</li>
      <li><strong>NS</strong> — ระบุ Name Server ที่ดูแลโซน DNS ของโดเมน</li>
      <li><strong>CNAME</strong> — ตั้งชื่อเล่นให้ชี้ไปยังโดเมนอื่น</li>
      <li><strong>SOA</strong> — ข้อมูลเริ่มต้นของโซน เช่น เซิร์ฟเวอร์หลักและหมายเลข Serial</li>
    </ul>
    <h2>TTL คืออะไร</h2>
    <p>TTL (Time To Live) คือเวลาเป็นวินาทีที่ DNS Resolver จะจำค่า Record นั้นไว้ก่อนถามใหม่ ถ้าเพิ่งเปลี่ยน Record แล้วยังเห็นค่าเดิม ให้รอตามเวลา TTL หรือเช็กซ้ำอีกครั้งหลังหมดเวลา</p>
    <h2>เครื่องมือนี้ทำงานอย่างไร</h2>
    <p>เบราว์เซอร์ของคุณส่งคำถามไปยัง <code>cloudflare-dns.com</code> โดยตรงด้วย DNS over HTTPS และแสดงผลลัพธ์ที่ได้ เราไม่บันทึกชื่อโดเมนที่คุณค้นหา ผลลัพธ์อาจต่างจาก DNS ที่เครื่องของคุณใช้อยู่ เพราะแต่ละ Resolver มีแคชของตัวเอง</p>
    <p>อ่านเพิ่มเติม: <a href="/technology/dns">สอนตั้งค่า Public DNS</a> · <a href="/tools/my-connection">ข้อมูลการเชื่อมต่อของฉัน</a></p>
  </section>
</div>
<script>
(function () {
  var TYPES = { 1: 'A', 2: 'NS', 5: 'CNAME', 6: 'SOA', 15: 'MX', 16: 'TXT', 28: 'AAAA' };
  var DOMAIN = /^(?=.{1,253}$)([a-z0-9_]([a-z0-9_-]{0,61}[a-z0-9_])?\.)+[a-z0-9-]{2,63}\.?$/i;
  var form = document.getElementById('dl-form'), status = document.getElementById('dl-status');
  var table = document.getElementById('dl-table'), body = document.getElementById('dl-body'), btn = document.getElementById('dl-btn');
  function cell(text, cls) { var td = document.createElement('td'); td.textContent = text; if (cls) td.className = cls; return td; }
  form.addEventListener('submit', async function (e) {
    e.preventDefault();
    var name = document.getElementById('dl-name').value.trim().replace(/^https?:\/\//i, '').replace(/\/.*$/, '').toLowerCase();
    var type = document.getElementById('dl-type').value;
    table.classList.add('d-none'); body.replaceChildren();
    if (!DOMAIN.test(name)) { status.className = 'mt-3 text-danger'; status.textContent = 'ชื่อโดเมนไม่ถูกต้อง ตัวอย่าง: example.com'; return; }
    status.className = 'mt-3 text-secondary'; status.textContent = 'กำลังค้นหา…'; btn.disabled = true;
    try {
      var url = 'https://cloudflare-dns.com/dns-query?name=' + encodeURIComponent(name) + '&type=' + encodeURIComponent(type);
      var r = await fetch(url, { headers: { accept: 'application/dns-json' } });
      if (!r.ok) throw new Error('HTTP ' + r.status);
      var d = await r.json();
      if (d.Status === 3) { status.textContent = 'ไม่พบโดเมนนี้ (NXDOMAIN)'; return; }
      if (d.Status !== 0) { status.textContent = 'DNS ตอบกลับรหัสผิดพลาด: ' + d.Status; return; }
      var ans = d.Answer || [];
      if (!ans.length) { status.textContent = 'โดเมนนี้ไม่มี Record ชนิด ' + type; return; }
      ans.forEach(function (a) {
        var tr = document.createElement('tr');
        tr.append(cell(a.name, 'mono'), cell(TYPES[a.type] || a.type), cell(a.TTL), cell(String(a.data).replace(/^"|"$/g, ''), 'mono'));
        body.appendChild(tr);
      });
      table.classList.remove('d-none');
      status.className = 'mt-3 text-success'; status.textContent = 'พบ ' + ans.length + ' รายการ';
    } catch (err) {
      status.className = 'mt-3 text-danger'; status.textContent = 'ค้นหาไม่สำเร็จ อาจถูกบล็อกโดย VPN หรือตัวบล็อกโฆษณา กรุณาลองใหม่';
    } finally { btn.disabled = false; }
  });
})();
</script>
