import type { Child } from "hono/jsx";

type LayoutProps = {
  title: string;
  children: Child;
};

export function Layout({ title, children }: LayoutProps) {
  return (
    <html lang="en">
      <head>
        <meta charset="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>{title}</title>
        <link rel="stylesheet" href="/css/app.css" />
      </head>
      <body class="bg-canvas min-h-screen font-sans text-body antialiased">
        <header class="border-b border-border px-6 py-4 flex items-center justify-between max-w-5xl mx-auto w-full">
          <a href="/" class="text-ink font-medium tracking-tight text-lg">
            Short<span class="text-brand">links</span>
          </a>
          <nav class="flex gap-6 text-sm">
            <a href="/" class="text-muted hover:text-ink transition">Home</a>
            <a href="/dashboard" class="text-muted hover:text-ink transition">Dashboard</a>
          </nav>
        </header>
        <main class="max-w-5xl mx-auto w-full">{children}</main>
      </body>
    </html>
  );
}
