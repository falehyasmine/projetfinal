import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHello(): string {
    return `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Andon Backend</title>
    <style>
      :root {
        color-scheme: light;
        --bg: #f7f9fc;
        --card: #ffffff;
        --text: #0f172a;
        --muted: #475569;
        --accent: #2563eb;
      }

      * {
        box-sizing: border-box;
      }

      body {
        margin: 0;
        min-height: 100vh;
        display: grid;
        place-items: center;
        font-family: Inter, Segoe UI, Roboto, sans-serif;
        background: radial-gradient(circle at top, #eaf2ff 0%, var(--bg) 45%);
        color: var(--text);
      }

      .card {
        width: min(680px, 92vw);
        background: var(--card);
        border-radius: 18px;
        padding: 2rem;
        box-shadow: 0 18px 45px rgba(15, 23, 42, 0.1);
        border: 1px solid #e2e8f0;
      }

      h1 {
        margin: 0 0 0.5rem;
        font-size: clamp(1.6rem, 3vw, 2.2rem);
      }

      p {
        margin: 0 0 1rem;
        color: var(--muted);
        line-height: 1.6;
      }

      .badge {
        display: inline-flex;
        align-items: center;
        gap: 0.4rem;
        padding: 0.35rem 0.75rem;
        border-radius: 999px;
        background: #dbeafe;
        color: #1d4ed8;
        font-weight: 600;
        font-size: 0.85rem;
      }

      a {
        color: var(--accent);
        text-decoration: none;
      }

      a:hover {
        text-decoration: underline;
      }
    </style>
  </head>
  <body>
    <main class="card">
      <span class="badge">System status: online</span>
      <h1>Welcome to the Andon Backend</h1>
      <p>
        The API is running successfully. You can access the main endpoints at
        <a href="/api/v1">/api/v1</a>.
      </p>
      <p>This landing page is fully in English, as requested.</p>
    </main>
  </body>
</html>`;
  }
}
