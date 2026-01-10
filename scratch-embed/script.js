const iframe = document.createElement("iframe");
const scratch_link = document.getElementById("scratch-link");
const id = new URLSearchParams(location.search).get("id") || "60917032";
scratch_link.href = "https://scratch.mit.edu/projects/" + id + "/";
iframe.src = "https://scratch.mit.edu/projects/embed/" + id + "/";
iframe.width = "960";
iframe.height = "720";
document.body.insertBefore(iframe, document.body.lastChild); // <script>の直前に挿入

const title_span = document.getElementById("title");
title_span.textContent = "取得中...";
fetch("https://trampoline.turbowarp.org/api/projects/" + id)
  .then(response => response.json())
  .then(data => {
    title_span.textContent = data.title;
    const token = data.project_token;
    fetch(`https://projects.scratch.mit.edu/${id}?token=${token}`)
      .then(response => {
        const clone = response.clone();
        if (clone.text().then(t => t.startsWith("{"))){
          return response.json();
        }else{
          return false;
        }
      })
      .then(project_data => {
        if (project_data === false){
          title_span.textContent = "取得失敗";
          return;
        }
        let blockCount = 0;
        for (const sprite of project_data.targets){
          blockCount += Object.keys(sprite.blocks).length;
        }
        document.getElementById("block-count").textContent = Intl.NumberFormat(navigator.language).format(blockCount);
      });
  })
  .catch(() => {
    title_span.textContent = "取得失敗";
  });