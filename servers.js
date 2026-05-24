// ─────────────────────────────────────────────
//  Basic HTTP Server — Node.js core http module
// ─────────────────────────────────────────────
const http = require('http');

const PORT = 3000;
const HOST = 'localhost';

// ── HTML Templates ──────────────────────────────────────────────────────────

function homePage() {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Home | Node Server</title>
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      font-family: 'Segoe UI', system-ui, sans-serif;
      background: #0f172a;
      color: #e2e8f0;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      min-height: 100vh;
      padding: 2rem;
    }
    .card {
      background: #1e293b;
      border: 1px solid #334155;
      border-radius: 12px;
      padding: 3rem 4rem;
      max-width: 600px;
      width: 100%;
      box-shadow: 0 25px 50px -12px rgba(0,0,0,0.5);
    }
    .badge {
      display: inline-block;
      background: #22c55e22;
      color: #22c55e;
      border: 1px solid #22c55e44;
      border-radius: 999px;
      font-size: 0.75rem;
      font-weight: 600;
      letter-spacing: 0.05em;
      padding: 0.2rem 0.75rem;
      margin-bottom: 1.5rem;
    }
    h1 { font-size: 2rem; font-weight: 700; margin-bottom: 0.75rem; color: #f8fafc; }
    p  { color: #94a3b8; line-height: 1.7; margin-bottom: 1.5rem; }
    a  {
      display: inline-block;
      background: #6366f1;
      color: #fff;
      text-decoration: none;
      padding: 0.6rem 1.4rem;
      border-radius: 8px;
      font-weight: 500;
      transition: background 0.2s;
    }
    a:hover { background: #4f46e5; }
    .meta { margin-top: 2rem; font-size: 0.8rem; color: #475569; }
  </style>
</head>
<body>
  <div class="card">
    <span class="badge">● LIVE</span>
    <h1>🚀 Home Page</h1>
    <p>
      Welcome! This server is built with <strong>pure Node.js</strong> — no Express,
      no frameworks. Just the built-in <code>http</code> module handling every request.
    </p>
    <a href="/about">About this server →</a>
    <p class="meta">Route: <code>/</code> &nbsp;|&nbsp; Status: 200 OK</p>
  </div>
</body>
</html>`;
}

function aboutPage() {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>About | Node Server</title>
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      font-family: 'Segoe UI', system-ui, sans-serif;
      background: #0f172a;
      color: #e2e8f0;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      min-height: 100vh;
      padding: 2rem;
    }
    .card {
      background: #1e293b;
      border: 1px solid #334155;
      border-radius: 12px;
      padding: 3rem 4rem;
      max-width: 640px;
      width: 100%;
      box-shadow: 0 25px 50px -12px rgba(0,0,0,0.5);
    }
    .badge {
      display: inline-block;
      background: #3b82f622;
      color: #60a5fa;
      border: 1px solid #3b82f644;
      border-radius: 999px;
      font-size: 0.75rem;
      font-weight: 600;
      letter-spacing: 0.05em;
      padding: 0.2rem 0.75rem;
      margin-bottom: 1.5rem;
    }
    h1 { font-size: 2rem; font-weight: 700; margin-bottom: 1.25rem; color: #f8fafc; }
    ul  { list-style: none; display: flex; flex-direction: column; gap: 0.6rem; margin-bottom: 1.5rem; }
    li  { display: flex; align-items: center; gap: 0.6rem; color: #94a3b8; line-height: 1.6; }
    li::before { content: '▸'; color: #6366f1; flex-shrink: 0; }
    code {
      background: #0f172a;
      border: 1px solid #334155;
      border-radius: 4px;
      padding: 0.1rem 0.4rem;
      font-size: 0.85em;
      color: #a5b4fc;
    }
    a  {
      display: inline-block;
      background: #1e293b;
      color: #94a3b8;
      text-decoration: none;
      padding: 0.5rem 1.2rem;
      border: 1px solid #334155;
      border-radius: 8px;
      font-weight: 500;
      transition: border-color 0.2s, color 0.2s;
    }
    a:hover { border-color: #6366f1; color: #a5b4fc; }
    .meta { margin-top: 2rem; font-size: 0.8rem; color: #475569; }
  </style>
</head>
<body>
  <div class="card">
    <span class="badge">ℹ INFO</span>
    <h1>📋 About</h1>
    <ul>
      <li>Built with <code>http</code> (Node.js core — zero dependencies)</li>
      <li>Routes: <code>/</code> Home &nbsp; <code>/about</code> This page &nbsp; <code>*</code> → 404</li>
      <li>Content-Type: <code>text/html; charset=utf-8</code></li>
      <li>Port: <code>3000</code> &nbsp;|&nbsp; Host: <code>localhost</code></li>
      <li>Responses built from template-literal HTML strings</li>
      <li>Each response ends with <code>res.end()</code></li>
    </ul>
    <a href="/">← Back to Home</a>
    <p class="meta">Route: <code>/about</code> &nbsp;|&nbsp; Status: 200 OK</p>
  </div>
</body>
</html>`;
}

function notFoundPage(url) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>404 | Node Server</title>
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      font-family: 'Segoe UI', system-ui, sans-serif;
      background: #0f172a;
      color: #e2e8f0;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      min-height: 100vh;
      padding: 2rem;
    }
    .card {
      background: #1e293b;
      border: 1px solid #7f1d1d44;
      border-radius: 12px;
      padding: 3rem 4rem;
      max-width: 560px;
      width: 100%;
      text-align: center;
      box-shadow: 0 25px 50px -12px rgba(0,0,0,0.5);
    }
    .code  { font-size: 5rem; font-weight: 800; color: #ef4444; line-height: 1; margin-bottom: 1rem; }
    h1    { font-size: 1.5rem; margin-bottom: 0.75rem; color: #f8fafc; }
    p     { color: #94a3b8; margin-bottom: 1.5rem; }
    code  {
      background: #0f172a;
      border: 1px solid #334155;
      border-radius: 4px;
      padding: 0.1rem 0.4rem;
      font-size: 0.85em;
      color: #fca5a5;
    }
    a {
      display: inline-block;
      background: #ef4444;
      color: #fff;
      text-decoration: none;
      padding: 0.6rem 1.4rem;
      border-radius: 8px;
      font-weight: 500;
    }
    a:hover { background: #dc2626; }
  </style>
</head>
<body>
  <div class="card">
    <div class="code">404</div>
    <h1>Page Not Found</h1>
    <p>The route <code>${url}</code> does not exist on this server.</p>
    <a href="/">Go Home</a>
  </div>
</body>
</html>`;
}

// ── Request Handler ──────────────────────────────────────────────────────────

const server = http.createServer((req, res) => {
  const { method, url } = req;

  // Log every incoming request
  console.log(`[${new Date().toISOString()}]  ${method} ${url}`);

  // Common headers
  const htmlHeaders = {
    'Content-Type': 'text/html; charset=utf-8',
    'X-Powered-By': 'Node.js http module',
  };

  // ── Routing ────────────────────────────────────────────────────────────────
  if (url === '/') {
    res.writeHead(200, htmlHeaders);
    res.end(homePage());

  } else if (url === '/about') {
    res.writeHead(200, htmlHeaders);
    res.end(aboutPage());

  } else {
    res.writeHead(404, htmlHeaders);
    res.end(notFoundPage(url));
  }
});

// ── Start Listening ──────────────────────────────────────────────────────────

server.listen(PORT, HOST, () => {
  console.log('');
  console.log('  ┌──────────────────────────────────────────┐');
  console.log(`  │  🚀  Server running                      │`);
  console.log(`  │  ➜  http://${HOST}:${PORT}              │`);
  console.log('  │                                          │');
  console.log(`  │  Routes:                                 │`);
  console.log(`  │    GET /         → 200 Home page         │`);
  console.log(`  │    GET /about    → 200 About page        │`);
  console.log(`  │    GET /*        → 404 Not found         │`);
  console.log('  │                                          │');
  console.log('  │  Press Ctrl+C to stop                    │');
  console.log('  └──────────────────────────────────────────┘');
  console.log('');
});

// ── Graceful Shutdown ────────────────────────────────────────────────────────

process.on('SIGINT', () => {
  console.log('\n\n  Shutting down server gracefully...');
  server.close(() => {
    console.log('  Server closed. Goodbye! 👋\n');
    process.exit(0);
  });
});