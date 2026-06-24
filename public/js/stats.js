const slug = window.location.pathname.split("/").pop();
async function refreshClicks() {
  const res = await fetch(`/api/stats/${slug}`);
  if (!res.ok) return;

  const data = await res.json();
  const counter = document.getElementById("click-count");
  const label = document.getElementById("click-label");

  if (counter) counter.textContent = data.clicks;
  
  if (label) {
    label.textContent = data.clicks === 1 ? "click" : "clicks";
  }
}
setInterval(refreshClicks, 3000);