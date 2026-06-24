import { Layout } from "../components/Layout";

type StatsPageProps = {
  slug: string;
  url: string;
  clicks: number;
  baseUrl: string;
};

export function StatsPage({ slug, url, clicks, baseUrl }: StatsPageProps) {
  const shortUrl = `${baseUrl}/${slug}`;

  return (
    <Layout title={`Stats — ${slug}`}>
      <div class="flex items-center justify-center px-6 py-16">
        <div class="w-full max-w-lg">
          <p class="text-xs uppercase tracking-widest text-muted mb-3 text-center">Analytics</p>
          <h1 class="page-title text-center mb-2">/{slug}</h1>
          <p class="page-subtitle text-center mb-10">Click performance for this link</p>

          <div class="card space-y-8">
            <div class="text-center">
              <div id="click-count" class="text-6xl font-medium text-brand tabular-nums">{clicks}</div>
              <div id="click-label" class="stat-label mt-2">
                click{clicks !== 1 ? "s" : ""}
              </div>
            </div>

            <div class="space-y-4 text-sm border-t border-border pt-6">
              <div>
                <span class="stat-label">Short link</span>
                <div class="font-mono mt-1">
                  <a href={shortUrl} target="_blank" class="link">
                    {shortUrl}
                  </a>
                </div>
              </div>
              <div>
                <span class="stat-label">Original URL</span>
                <div class="font-mono mt-1 truncate">
                  <a href={url} target="_blank" class="link" title={url}>
                    {url}
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div class="flex justify-center gap-6 mt-8 text-sm">
            <a href="/dashboard" class="link">Dashboard</a>
            <a href="/" class="link">Create a link</a>
          </div>
        </div>
      </div>

      <script src="/js/stats.js" />
    </Layout>
  );
}
