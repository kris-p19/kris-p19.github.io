const feedUrl = 'https://rssfeeds.sanook.com/rss/feeds/sanook/news.index.xml';
const container = document.getElementById('feed-container');

function isHttpUrl(u) {
    try { const x = new URL(u); return x.protocol === 'https:' || x.protocol === 'http:'; } catch (e) { return false; }
}

async function fetchFeed() {
    try {
        const response = await fetch(`https://api.allorigins.win/get?url=${encodeURIComponent(feedUrl)}`);
        if (!response.ok) throw new Error('HTTP ' + response.status);
        const data = await response.json();
        const xml = new DOMParser().parseFromString(data.contents, 'application/xml');

        // สร้าง DOM ด้วย textContent (ไม่ใช้ innerHTML) กัน XSS จากข้อมูล RSS
        const ul = document.createElement('ul');
        xml.querySelectorAll('item').forEach((item) => {
            const title = item.querySelector('title')?.textContent?.trim();
            const link = item.querySelector('link')?.textContent?.trim();
            if (!title || !link || !isHttpUrl(link)) return;
            const li = document.createElement('li');
            const a = document.createElement('a');
            a.href = link;
            a.target = '_blank';
            a.rel = 'noopener noreferrer';
            a.textContent = title;
            li.appendChild(a);
            ul.appendChild(li);
        });
        container.replaceChildren(ul);
    } catch (error) {
        container.textContent = 'เกิดข้อผิดพลาดในการโหลดข่าว';
        console.error('Feed error:', error);
    }
}

fetchFeed();
