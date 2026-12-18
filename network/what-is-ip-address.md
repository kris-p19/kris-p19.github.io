---
layout: default
title: "IP Address คืออะไร? ความต่างของ Public IP, Private IP, IPv4 และ IPv6"
description: "อธิบาย IP Address แบบเข้าใจง่าย Public IP และ Private IP ต่างกันอย่างไร IPv4 กับ IPv6 คืออะไร CGNAT คืออะไร และวิธีดู IP ของเครื่องคุณ"
keywords: "ip address คืออะไร, public ip, private ip, ipv4, ipv6, cgnat, ดู ip, เช็ก ip"
---
<article class="container py-3" style="max-width:860px">
<h1>IP Address คืออะไร?</h1>
<p>IP Address คือหมายเลขที่ใช้ระบุอุปกรณ์บนเครือข่าย เปรียบได้กับที่อยู่บ้านที่ทำให้ข้อมูลรู้ว่าต้องส่งไปที่ใดและตอบกลับมาที่ใด ทุกอุปกรณ์ที่เชื่อมต่ออินเทอร์เน็ตไม่ว่าจะเป็นมือถือ คอมพิวเตอร์ หรือเราเตอร์ ต้องมี IP Address เพื่อสื่อสารกัน</p>
<h2>IPv4 และ IPv6</h2>
<p><strong>IPv4</strong> ใช้ตัวเลข 32 บิต เขียนเป็นสี่ชุดคั่นด้วยจุด เช่น <code>192.168.1.10</code> มีที่อยู่ได้ราว 4.3 พันล้านหมายเลข ซึ่งไม่พอกับจำนวนอุปกรณ์ในปัจจุบัน จึงเกิด <strong>IPv6</strong> ที่ใช้ 128 บิต เขียนเป็นเลขฐานสิบหกคั่นด้วยโคลอน เช่น <code>2001:db8::1</code> ซึ่งมีที่อยู่มากเกินกว่าจะหมด ปัจจุบันทั้งสองระบบใช้งานควบคู่กัน</p>
<h2>Public IP และ Private IP</h2>
<p><strong>Public IP</strong> คือที่อยู่ที่เว็บไซต์ภายนอกเห็น ได้รับจากผู้ให้บริการอินเทอร์เน็ต ส่วน <strong>Private IP</strong> ใช้ภายในเครือข่ายบ้านหรือองค์กร ไม่ถูกส่งออกอินเทอร์เน็ตโดยตรง ช่วงที่กำหนดไว้สำหรับใช้ภายในมี 3 ช่วง</p>
<ul>
<li><code>10.0.0.0/8</code></li>
<li><code>172.16.0.0/12</code> (172.16.0.0 – 172.31.255.255)</li>
<li><code>192.168.0.0/16</code> เป็นช่วงที่เราเตอร์ตามบ้านใช้บ่อยที่สุด</li>
</ul>
<p>เราเตอร์ที่บ้านทำหน้าที่ NAT แปลง Private IP ของทุกอุปกรณ์ให้ออกอินเทอร์เน็ตด้วย Public IP เดียว</p>
<h2>CGNAT คืออะไร</h2>
<p>เมื่อ IPv4 ใกล้หมด ผู้ให้บริการบางรายให้ลูกค้าหลายรายแชร์ Public IP เดียวกัน เรียกว่า CGNAT โดยใช้ช่วง <code>100.64.0.0/10</code> ที่ฝั่งผู้ใช้ ผลคือถ้า IP ที่เราเตอร์แสดงเป็น Public IP ไม่ตรงกับที่เว็บเช็ก IP แสดง แปลว่าคุณอาจอยู่หลัง CGNAT ซึ่งทำให้การเปิดพอร์ตหรือโฮสต์เซิร์ฟเวอร์จากที่บ้านทำได้ยาก</p>
<h2>วิธีดู IP Address ของคุณ</h2>
<ul>
<li><strong>Public IP:</strong> เปิดหน้า <a href="/tools/my-connection">ข้อมูลการเชื่อมต่อของฉัน</a></li>
<li><strong>Windows:</strong> เปิด Command Prompt แล้วพิมพ์ <code>ipconfig</code></li>
<li><strong>macOS / Linux:</strong> พิมพ์ <code>ifconfig</code> หรือ <code>ip addr</code> ใน Terminal</li>
<li><strong>มือถือ:</strong> เข้า ตั้งค่า &gt; Wi-Fi &gt; แตะที่เครือข่ายที่เชื่อมต่อ</li>
</ul>
<h2>IP แบบคงที่และแบบเปลี่ยนไปเรื่อยๆ</h2>
<p>ผู้ให้บริการส่วนใหญ่ให้ Public IP แบบไดนามิก คือเปลี่ยนได้เมื่อรีสตาร์ตเราเตอร์หรือหมดอายุการเช่า ส่วนอุปกรณ์ภายในบ้านได้ IP จากเราเตอร์ผ่าน DHCP ถ้าต้องการให้อุปกรณ์ เช่น เครื่องพิมพ์ หรือกล้องวงจรปิด ได้ IP เดิมเสมอ ให้ตั้ง DHCP Reservation ในเราเตอร์ หรือกำหนด IP คงที่ที่ตัวอุปกรณ์ โดยเลือกค่านอกช่วงที่ DHCP แจกจ่าย</p>
<p>ต้องการคำนวณช่วง IP ของเครือข่ายตัวเอง ใช้ <a href="/network/subnet-calculator">Subnet Calculator</a></p>
<hr>
<p class="text-secondary">ใช้เครื่องมือที่เกี่ยวข้อง: <a href="/">ทดสอบความเร็วเน็ต</a> · <a href="/tools/my-connection">ข้อมูลการเชื่อมต่อของฉัน</a> · <a href="/network/dns-lookup">DNS Lookup</a> · <a href="/network/subnet-calculator">Subnet Calculator</a> · <a href="/network">บทความและเครื่องมือทั้งหมด</a></p>
</article>
