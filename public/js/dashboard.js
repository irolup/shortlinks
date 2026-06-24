async function refreshStats() {
  const res = await fetch("/api/stats");
  if (!res.ok) return;

  const data = await res.json();

  const totalClicksEl = document.getElementById("total-clicks");
  const totalLinksEl = document.getElementById("total-links");

  if (totalClicksEl) totalClicksEl.textContent = data.totalClicks;
  if (totalLinksEl) totalLinksEl.textContent = data.totalLinks;

  for (const row of data.rows) {
    const statsLink = document.querySelector(`a[href="/stats/${row.slug}"]`);
    if (statsLink) statsLink.textContent = row.clicks;

    const deleteBtn = document.querySelector(`.delete-btn[data-slug="${row.slug}"]`);
    if (deleteBtn) deleteBtn.dataset.clicks = row.clicks;
  }
}

setInterval(refreshStats, 3000);

document.addEventListener("visibilitychange", () => {
  if (document.visibilityState === "visible") refreshStats();
});

document.querySelectorAll(".short-link").forEach((link) => {
  link.addEventListener("click", () => setTimeout(refreshStats, 500));
});

document.querySelectorAll(".copy-btn").forEach((btn) => {
  btn.addEventListener("click", async () => {
    await navigator.clipboard.writeText(btn.dataset.url);
    btn.textContent = "Copied!";
    setTimeout(() => { btn.textContent = "Copy"; }, 2000);
  });
});

document.querySelectorAll(".delete-btn").forEach((btn) => {
  btn.addEventListener("click", async () => {
    const slug = btn.dataset.slug;

    if (!confirm(`Delete link /${slug}?`)) return;

    const res = await fetch(`/links/${slug}`, { method: "DELETE" });

    if (res.ok) {
      const clicks = Number(btn.dataset.clicks) || 0;
      const totalLinksEl = document.getElementById("total-links");
      const totalClicksEl = document.getElementById("total-clicks");

      btn.closest("tr")?.remove();

      if (totalLinksEl) {
        totalLinksEl.textContent = Math.max(0, Number(totalLinksEl.textContent) - 1);
      }
      if (totalClicksEl) {
        totalClicksEl.textContent = Math.max(0, Number(totalClicksEl.textContent) - clicks);
      }
    } else {
      alert("Failed to delete link");
    }
  });
});
