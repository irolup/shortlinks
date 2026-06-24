import { Layout } from "../components/Layout";

type Row = { slug: string; url: string; clicks: number };

type DashboardPageProps = {
  baseUrl: string;
  rows: Row[];
  totalLinks: number;
  totalClicks: number;
};

export function DashboardPage({ baseUrl, rows, totalLinks, totalClicks }: DashboardPageProps) {
  return (
    <Layout title="Shortlinks Dashboard">
      <div class="px-6 py-10">
        <div class="flex items-center justify-between mb-8">
          <div>
            <p class="text-xs uppercase tracking-widest text-muted mb-2">Overview</p>
            <h1 class="page-title">Dashboard</h1>
          </div>
          <a href="/" class="btn-primary-sm">+ New link</a>
        </div>

        <div class="card">
          <div class="flex gap-4 mb-8">
            <div class="bg-surface-elevated border border-border rounded-md p-4 flex-1">
              <div class="stat-label">Total Links</div>
              <div id="total-links" class="stat-value text-brand">{totalLinks}</div>
            </div>
            <div class="bg-surface-elevated border border-border rounded-md p-4 flex-1">
              <div class="stat-label">Total Clicks</div>
              <div id="total-clicks" class="stat-value text-brand">{totalClicks}</div>
            </div>
          </div>

          <table class="w-full text-sm">
            <thead>
              <tr class="border-b border-border-strong text-muted text-left">
                <th class="p-2 font-medium">Slug</th>
                <th class="p-2 font-medium">Original URL</th>
                <th class="p-2 font-medium">Clicks</th>
                <th class="p-2 font-medium">Short URL</th>
                <th class="p-2 font-medium">Actions</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.slug} class="border-b border-border">
                  <td class="p-2 font-mono text-ink">{r.slug}</td>
                  <td class="p-2 max-w-xs truncate">
                    <a href={r.url} target="_blank" class="link" title={r.url}>
                      {r.url}
                    </a>
                  </td>
                  <td class="p-2">
                    <a href={`/stats/${r.slug}`} class="link font-medium tabular-nums">
                      {r.clicks}
                    </a>
                  </td>
                  <td class="p-2">
                    <a
                      class="short-link link font-mono"
                      href={`${baseUrl}/${r.slug}`}
                      target="_blank"
                    >
                      /{r.slug}
                    </a>
                  </td>
                  <td class="p-2 flex gap-2">
                    <button data-url={`${baseUrl}/${r.slug}`} class="copy-btn btn-secondary">
                      Copy
                    </button>
                    <button
                      data-slug={r.slug}
                      data-clicks={r.clicks}
                      class="delete-btn btn-danger"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <script src="/js/dashboard.js" />
    </Layout>
  );
}
