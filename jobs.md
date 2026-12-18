---
layout: default
title: "ประกาศรับสมัครงานราชการ"
description: "ค้นหาประกาศรับสมัครงานราชการและรัฐวิสาหกิจล่าสุดทั่วประเทศ ค้นหาตามตำแหน่งหรือหน่วยงาน อัปเดตจากระบบ Job API ของ ก.พ."
keywords: "fintechxhub.com"
navIndex: "active"
---
<form id="searchForm">
<section class="py-3 bg-white">
  <div class="container">
    <div class="row align-items-center justify-content-center g-5">
      <div class="col-lg-8 text-center">
        <div class="d-inline-flex align-items-center mb-3 px-3 py-1 bg-success-subtle text-success rounded-pill border border-success-subtle">
          <i class="bi bi-check-circle-fill me-2"></i>
          <span class="small fw-medium">ข้อมูลเชื่อมต่อตรงจากระบบ Job API ของ สำนักงาน ก.พ.</span>
        </div>
        <h3 class="display-4 fw-bold mb-3" style="color: #202124;">ค้นหางานราชการ</h3>
        <div class="p-4 p-md-5 bg-light rounded-5 shadow-sm border">
          <div class="input-group input-group-lg mb-3">
            <label for="jobSearchInput" class="visually-hidden">คำค้นหางานราชการ</label><input type="text" id="jobSearchInput" class="form-control border-0 shadow-none ps-4" placeholder="พิมพ์ชื่อตำแหน่งงาน" style="border-radius: 50px 0 0 50px;">
            <button class="btn btn-primary px-4 fw-medium" type="submit" id="myButton" style="border-radius: 0 50px 50px 0;">
              ค้นหา
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>
</form>

<section class="py-5 bg-white">
    <div class="container">
        <div class="row align-items-center justify-content-center">
            <div class="col-lg-12">
                <div id="resultsContent">
                    <div class="d-flex justify-content-between align-items-center mb-4">
                        <h4 class="fw-bold mb-0">ประกาศงานล่าสุด</h4>
                        <span class="text-secondary small" id="jobCount">พบ 0 รายการ</span>
                    </div>
                    <div id="jobList" class="row g-4">
                        <div class="col-12 text-center py-5 text-muted">
                            <i class="bi bi-inbox fs-1 d-block mb-3"></i>
                            <p>กรุณากรอกชื่อตำแหน่งงานเพื่อเริ่มการค้นหา</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</section>

<section class="py-10 bg-white text-center">
    <div class="container">
        <div class="row align-items-center justify-content-between g-5">
            <div class="col-lg-12">
                <ins class="adsbygoogle"
                    style="display:block"
                    data-ad-format="autorelaxed"
                    data-ad-client="ca-pub-3203802670121740"
                    data-ad-slot="6661184954"></ins>
                <script>
                    (adsbygoogle = window.adsbygoogle || []).push({});
                </script>
            </div>
        </div>
    </div>
</section>

<style>
    /* เพิ่มเอฟเฟกต์ยกตัวขึ้นเวลาเอาเมาส์วางแบบ Google */
    .transition-hover:hover {
        transform: translateY(-5px);
        box-shadow: 0 1rem 3rem rgba(0,0,0,.1) !important;
    }
    /* ins.adsbygoogle {
        background: #f0f0f0;
        min-height: 100px;
        display: block !important;
    } */
</style>
<script src="https://cdn.jsdelivr.net/npm/dompurify@3.2.6/dist/purify.min.js" integrity="sha384-JEyTNhjM6R1ElGoJns4U2Ln4ofPcqzSsynQkmEc/KGy6336qAZl70tDLufbkla+3" crossorigin="anonymous"></script>
<script src="/assets/js/safe.js?v=1"></script>
<script src="/assets/js/getcode.js?v=2"></script>
<script>
async function queryJobs(keyword) {
    try {
        // เรียก API โดยใช้ keyword
        const response = await fetch(`https://nodejsapix.vercel.app/api/load-scaping-a?url=https://jobapp.ocsc.go.th/jobapi/portal/jobs?query=${encodeURIComponent(keyword)}`);
        // ตรวจสอบสถานะการเชื่อมต่อ
        if (!response.ok) {
            throw new Error("ไม่สามารถเชื่อมต่อกับฐานข้อมูลงานราชการได้");
        }
        const data = await response.json();
        // ตรวจสอบว่ามีข้อมูลกลับมาหรือไม่ (data เป็น Array)
        if (Array.isArray(data)) {
            return data;
        } else {
            throw new Error("รูปแบบข้อมูลที่ได้รับไม่ถูกต้อง");
        }
    } catch (err) {
        console.error("Fetch Error:", err);
        throw err;
    }
}
// เมื่อมีการกดปุ่มค้นหา
document.getElementById('searchForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const keyword = document.getElementById('jobSearchInput').value;
    const jobList = document.getElementById('jobList');
    const jobCount = document.getElementById('jobCount');
    // แสดงสถานะกำลังโหลด
    jobList.innerHTML = '<div class="col-12 text-center py-5"><div class="spinner-border text-primary" role="status"><span class="visually-hidden">กำลังโหลด</span></div></div>';
    try {
        const jobs = await queryJobs(keyword);
        jobCount.innerText = `พบ ${jobs.length} รายการ`;
        if (jobs.length === 0) {
            jobList.innerHTML = '<div class="col-12 text-center py-5">ไม่พบข้อมูลงานที่คุณค้นหา</div>';
            return;
        }
        let html = '';
        jobs.forEach((job, index) => {
            html += `
            <div class="col-12 mb-3">
                <div class="card border-0 shadow-sm rounded-4 p-3 border-start border-primary border-4">
                    <div class="card-body">
                        <div class="row align-items-center">
                            <div class="col-md-2 text-center mb-3 mb-md-0">
                                <img src="${safeUrl(job.seal)}" alt="หน่วยงาน" style="height: 60px; object-fit: contain;">
                            </div>
                            <div class="col-md-7">
                                <h5 class="fw-bold mb-1 text-dark">${esc(job.position)}</h5>
                                <p class="mb-1 text-primary small fw-medium">${esc(job.department)} | ${esc(job.ministry)}</p>
                                <div class="d-flex gap-2 text-muted small">
                                    <span><i class="bi bi-wallet2"></i> ${num(job.salaryMin).toLocaleString()} - ${num(job.salaryMax).toLocaleString()} บาท</span>
                                    <span><i class="bi bi-people"></i> ${esc(job.positionAmount)} อัตรา</span>
                                </div>
                            </div>
                            <div class="col-md-3 text-md-end">
                                <p class="text-danger small mb-2 fw-bold">ปิดรับสมัคร: ${esc(job.applicationEndPrint)}</p>
                                <a href="/jobs-detail#${encodeURIComponent(job.id)}" data-href="https://job.ocsc.go.th/portal/jobs/${encodeURIComponent(job.id)}" target="_blank" class="btn btn-primary rounded-pill btn-sm px-4 m-1">อ่านรายละเอียด</a>
                                <a href="${safeUrl(job.url)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary rounded-pill btn-sm px-4 m-1">สมัครออนไลน์</a>
                                <a href="${safeUrl(job.fileName)}" target="_blank" rel="noopener noreferrer" class="btn btn-outline-secondary rounded-pill btn-sm px-4 m-1">อ่านประกาศ</a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>`;
            if(index == 0){
                html += getAdCode();
            }
            /*if ((index + 1) % 3 === 0 && index !== jobs.length - 1) {
                html += getAdCode();
            }*/
        });
        jobList.innerHTML = html;
        try {
            let s_t = 2000;
            // const ads = document.querySelectorAll('.ad-container ins');
            const ads = document.querySelectorAll('.ad-container ins.adsbygoogle:not([data-adsbygoogle-status="done"])');
            ads.forEach(() => {
                setTimeout(()=>{ (adsbygoogle = window.adsbygoogle || []).push({}); },(s_t*2));
            });
        } catch (e) {
            console.error("AdSense error:", e);
        }
    } catch (error) {
        jobList.innerHTML = `<div class="alert alert-danger" role="alert">${esc(error.message)}</div>`;
    }
});
setTimeout(()=>{ document.getElementById('myButton').click(); },500);
</script>