const form = document.getElementById("form");
const result = document.getElementById("result");
const errorBox = document.getElementById("error");
const shortUrlEl = document.getElementById("short-url");
const copyBtn = document.getElementById("copy-btn");
const copyFeedback = document.getElementById("copy-feedback");
const submitBtn = document.getElementById("submit-btn");

let currentShortUrl = "";

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  result.classList.add("hidden");
  errorBox.classList.add("hidden");
  copyFeedback.classList.add("hidden");
  submitBtn.disabled = true;
  submitBtn.textContent = "Creating...";

  const url = document.getElementById("url").value.trim();
  const slug = document.getElementById("slug").value.trim();

  try {
    const res = await fetch("/shorten", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ url, slug: slug || undefined }),
    });

    const data = await res.json();

    if (!res.ok) {
      errorBox.textContent = data.error || "Something went wrong";
      errorBox.classList.remove("hidden");
      return;
    }

    currentShortUrl = data.shortUrl;
    shortUrlEl.textContent = data.shortUrl;
    result.classList.remove("hidden");
  } catch {
    errorBox.textContent = "Could not reach the server";
    errorBox.classList.remove("hidden");
  } finally {
    submitBtn.disabled = false;
    submitBtn.textContent = "Create ";
  }
});

copyBtn.addEventListener("click", async () => {
  if (!currentShortUrl) return;

  await navigator.clipboard.writeText(currentShortUrl);
  copyFeedback.classList.remove("hidden");

  setTimeout(() => copyFeedback.classList.add("hidden"), 2000);
});
