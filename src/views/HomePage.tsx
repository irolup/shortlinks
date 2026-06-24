import { Layout } from "../components/Layout";

export function HomePage() {
  return (
    <Layout title="Shortlinks">
      <div class="flex items-center justify-center px-6 py-16">
        <div class="w-full max-w-lg">
          <p class="text-xs uppercase tracking-widest text-muted mb-3">Link shortening</p>
          <h1 class="page-title text-4xl mb-2">Shorten a link.</h1>
          <p class="page-subtitle mb-10">Create a short URL and track clicks in one place.</p>

          <div class="card">
            <form id="form" class="space-y-5">
              <div>
                <label for="url" class="label">URL to shorten</label>
                <input
                  id="url"
                  type="url"
                  required
                  placeholder="https://example.com"
                  class="input-field"
                />
              </div>

              <div>
                <label for="slug" class="label">
                  Custom slug <span class="text-muted font-normal">(optional)</span>
                </label>
                <input
                  id="slug"
                  type="text"
                  placeholder="my-link"
                  pattern="[a-z0-9-]{3,32}"
                  class="input-field"
                />
              </div>

              <button type="submit" id="submit-btn" class="btn-primary">
                Create →
              </button>
            </form>

            <div id="error" class="hidden mt-4 p-3 bg-danger-bg text-danger rounded-md text-sm border border-danger/20" />

            <div id="result" class="hidden mt-6 p-4 bg-surface-elevated rounded-md border border-border-strong">
              <p class="text-success font-medium mb-2">Link created!</p>
              <p id="short-url" class="font-mono text-sm text-ink break-all mb-3" />
              <div class="flex gap-2 items-center">
                <button id="copy-btn" type="button" class="btn-secondary">
                  Copy
                </button>
                <span id="copy-feedback" class="text-sm text-success hidden">Copied!</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <script src="/js/home.js" />
    </Layout>
  );
}
