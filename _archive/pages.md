---
layout: default
title: "เพจ"
description: "เนื้อหาบทความจาก FinTechXHub"
keywords: "เพจ"
---
<div class="col-md-12" id="contentmd"></div>
<script>
    const params = new URLSearchParams(window.location.search);
    const id = params.get("id") || 0;
    if(id){
        var canon = document.querySelector('link[rel="canonical"]');
        if (canon) canon.href = location.origin + '/pages?id=' + encodeURIComponent(id);
        try {
            (async function(){
                await loadMarkdown(`${id}`);
            })();
        } catch(e) {
            console.log(e);
        };
    } else {
        window.location.href = `/`;
    }
</script>