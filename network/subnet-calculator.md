---
layout: default
title: "Subnet Calculator คำนวณ IP Subnet / CIDR ออนไลน์ ฟรี"
description: "เครื่องมือคำนวณ Subnet และ CIDR สำหรับ IPv4 หา Network Address, Broadcast, ช่วง IP ที่ใช้งานได้, Subnet Mask, Wildcard และจำนวน Host ภายในไม่กี่วินาที พร้อมคำอธิบาย"
keywords: "subnet calculator, คำนวณ subnet, cidr, subnet mask, ip calculator, network address, broadcast address, wildcard mask, ipv4"
webapp: "Subnet Calculator"
---
<style>
  .nt-wrap { max-width: 860px; margin: 0 auto; }
  .nt-box { background: #fff; border-radius: 1rem; box-shadow: 0 4px 24px rgba(0,0,0,.08); padding: 1.5rem; }
  .nt-result dt { font-weight: 600; color: #4b5563; }
  .nt-result dd { font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; margin-bottom: .75rem; word-break: break-all; }
</style>
<div class="nt-wrap py-3">
  <h1 class="fw-bold mb-2">Subnet Calculator (IPv4 / CIDR)</h1>
  <p class="lead text-secondary">กรอก IP พร้อม CIDR (เช่น <code>192.168.1.10/24</code>) หรือเลือก Subnet Mask เพื่อคำนวณช่วงเครือข่ายทันที ประมวลผลบนเบราว์เซอร์ของคุณ ไม่ส่งข้อมูลออกไป</p>

  <form class="nt-box" id="sc-form" novalidate>
    <div class="row g-3 align-items-end">
      <div class="col-md-6">
        <label for="sc-ip" class="form-label fw-semibold">IP Address</label>
        <input id="sc-ip" class="form-control" inputmode="decimal" autocomplete="off" placeholder="192.168.1.10" value="192.168.1.10" required>
      </div>
      <div class="col-md-4">
        <label for="sc-cidr" class="form-label fw-semibold">Prefix / Subnet Mask</label>
        <select id="sc-cidr" class="form-select"></select>
      </div>
      <div class="col-md-2 d-grid">
        <button class="btn btn-success" type="submit">คำนวณ</button>
      </div>
    </div>
    <div id="sc-error" class="text-danger mt-2" role="alert"></div>
    <dl class="nt-result row mt-4 mb-0" id="sc-out" aria-live="polite"></dl>
  </form>

  <section class="mt-5">
    <h2>Subnet และ CIDR คืออะไร</h2>
    <p>Subnet คือการแบ่งเครือข่าย IP ขนาดใหญ่ออกเป็นเครือข่ายย่อย เพื่อจัดระเบียบอุปกรณ์ เพิ่มความปลอดภัย และลดปริมาณข้อมูลบรอดแคสต์ในเครือข่าย CIDR (Classless Inter-Domain Routing) เขียนในรูป <code>IP/Prefix</code> เช่น <code>/24</code> หมายถึง 24 บิตแรกเป็นส่วนของเครือข่าย ที่เหลืออีก 8 บิตใช้เป็นหมายเลขอุปกรณ์</p>
    <h2>ตัวอย่างขนาดเครือข่ายที่พบบ่อย</h2>
    <div class="table-responsive">
      <table class="table table-bordered">
        <thead class="table-light"><tr><th>CIDR</th><th>Subnet Mask</th><th>Host ที่ใช้งานได้</th><th>การใช้งานทั่วไป</th></tr></thead>
        <tbody>
          <tr><td>/24</td><td>255.255.255.0</td><td>254</td><td>เครือข่ายบ้านและสำนักงานขนาดเล็ก</td></tr>
          <tr><td>/25</td><td>255.255.255.128</td><td>126</td><td>แบ่งครึ่งเครือข่าย /24</td></tr>
          <tr><td>/26</td><td>255.255.255.192</td><td>62</td><td>แผนกหรือ VLAN ขนาดเล็ก</td></tr>
          <tr><td>/30</td><td>255.255.255.252</td><td>2</td><td>ลิงก์จุดต่อจุดระหว่างเราเตอร์</td></tr>
          <tr><td>/16</td><td>255.255.0.0</td><td>65,534</td><td>เครือข่ายองค์กรขนาดใหญ่</td></tr>
        </tbody>
      </table>
    </div>
    <h2>ความหมายของค่าที่ได้</h2>
    <ul>
      <li><strong>Network Address</strong> — ที่อยู่แรกของเครือข่าย ใช้ระบุตัวเครือข่าย ไม่ใช้กำหนดให้อุปกรณ์</li>
      <li><strong>Broadcast Address</strong> — ที่อยู่สุดท้าย ใช้ส่งข้อมูลถึงทุกอุปกรณ์ในเครือข่าย ไม่ใช้กำหนดให้อุปกรณ์เช่นกัน</li>
      <li><strong>Host ที่ใช้งานได้</strong> — จำนวนอุปกรณ์ที่ตั้งค่า IP ได้ คือ 2<sup>(32−prefix)</sup> − 2</li>
      <li><strong>Wildcard Mask</strong> — ค่าตรงข้ามกับ Subnet Mask ใช้ใน Access List ของอุปกรณ์เครือข่ายบางยี่ห้อ</li>
    </ul>
    <p>อ่านเพิ่มเติม: <a href="/network/what-is-ip-address">IP Address คืออะไร</a></p>
  </section>
</div>
<script>
(function () {
  var sel = document.getElementById('sc-cidr');
  for (var p = 32; p >= 0; p--) {
    var o = document.createElement('option');
    o.value = p; o.textContent = '/' + p + '  (' + toDotted(mask(p)) + ')';
    if (p === 24) o.selected = true;
    sel.appendChild(o);
  }
  function mask(p) { return p === 0 ? 0 : (0xFFFFFFFF << (32 - p)) >>> 0; }
  function toDotted(n) { return [n >>> 24, (n >>> 16) & 255, (n >>> 8) & 255, n & 255].join('.'); }
  function parse(s) {
    var m = /^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/.exec(s.trim());
    if (!m) return null;
    var n = 0;
    for (var i = 1; i <= 4; i++) { var v = +m[i]; if (v > 255) return null; n = (n * 256) + v; }
    return n >>> 0;
  }
  function kind(ip) {
    var a = ip >>> 24, b = (ip >>> 16) & 255;
    if (a === 10) return 'Private (10.0.0.0/8)';
    if (a === 172 && b >= 16 && b <= 31) return 'Private (172.16.0.0/12)';
    if (a === 192 && b === 168) return 'Private (192.168.0.0/16)';
    if (a === 100 && b >= 64 && b <= 127) return 'Shared Address Space / CGNAT (100.64.0.0/10)';
    if (a === 127) return 'Loopback (127.0.0.0/8)';
    if (a === 169 && b === 254) return 'Link-local (169.254.0.0/16)';
    if (a >= 224 && a <= 239) return 'Multicast';
    if (a >= 240) return 'Reserved';
    return 'Public';
  }
  function row(dt, dd) {
    return '<dt class="col-sm-4">' + dt + '</dt><dd class="col-sm-8">' + dd + '</dd>';
  }
  document.getElementById('sc-form').addEventListener('submit', function (e) {
    e.preventDefault();
    var err = document.getElementById('sc-error'), out = document.getElementById('sc-out');
    var raw = document.getElementById('sc-ip').value.trim(), p = +sel.value;
    if (raw.indexOf('/') > -1) { var parts = raw.split('/'); raw = parts[0]; var pp = +parts[1]; if (Number.isInteger(pp) && pp >= 0 && pp <= 32) { p = pp; sel.value = pp; } }
    var ip = parse(raw);
    if (ip === null) { err.textContent = 'รูปแบบ IP ไม่ถูกต้อง ตัวอย่างที่ถูกต้อง: 192.168.1.10'; out.innerHTML = ''; return; }
    err.textContent = '';
    var m = mask(p), net = (ip & m) >>> 0, bc = (net | (~m >>> 0)) >>> 0;
    var total = Math.pow(2, 32 - p), usable = p >= 31 ? (p === 32 ? 1 : 2) : total - 2;
    var first = p >= 31 ? net : net + 1, last = p >= 31 ? bc : bc - 1;
    out.innerHTML =
      row('ที่อยู่ที่กรอก', toDotted(ip) + '/' + p) +
      row('ประเภท IP', kind(ip)) +
      row('Subnet Mask', toDotted(m)) +
      row('Wildcard Mask', toDotted(~m >>> 0)) +
      row('Network Address', toDotted(net)) +
      row('Broadcast Address', p >= 31 ? '— (ไม่ใช้กับ /' + p + ')' : toDotted(bc)) +
      row('ช่วง Host แรก – สุดท้าย', toDotted(first) + ' – ' + toDotted(last)) +
      row('จำนวนที่อยู่ทั้งหมด', total.toLocaleString('en-US')) +
      row('Host ที่ใช้งานได้', usable.toLocaleString('en-US'));
  });
  document.getElementById('sc-form').dispatchEvent(new Event('submit', { cancelable: true }));
})();
</script>
