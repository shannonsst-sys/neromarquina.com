/**
 * Old URLs left over from a previous site on neromarquina.com.
 * Search Console reported hundreds of 404s for these patterns. They must
 * answer 410 Gone so crawlers drop them, instead of 404 Not Found.
 *
 * Patterns:
 * - Any path whose final file is a PHP script, at the root or nested.
 *   Examples: /bionic.php, /hidey.php?id=1, /old/cache.php
 * - Root-level numeric HTML files, extension .htm or .html.
 *   Example: /7277378458.htm
 *
 * Current factory pages (/, /about/, /products/..., /blog/..., /contact/)
 * do not match and are served normally.
 */

const PHP_FILE = /(?:^|\/)[^/]+\.php$/i;
const ROOT_NUMERIC_HTM = /^\/\d+\.html?$/i;

export function isLegacyGonePath(pathname) {
  let path = pathname || "/";
  try {
    path = decodeURIComponent(path);
  } catch {
    path = pathname || "/";
  }
  if (path.length > 1 && path.endsWith("/")) path = path.slice(0, -1);
  if (PHP_FILE.test(path)) return true;
  if (ROOT_NUMERIC_HTM.test(path)) return true;
  return false;
}

export function legacyGoneResponse() {
  const body = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Page removed | Nero Marquina Stone Factory</title>
  <meta name="robots" content="noindex">
  <style>
    body { margin: 0; background: #fffaf2; color: #111; font-family: Georgia, "Times New Roman", serif; }
    main { max-width: 680px; margin: 12vh auto; padding: 24px; }
    p, a { font-family: Inter, ui-sans-serif, system-ui, sans-serif; line-height: 1.6; }
    h1 { font-weight: 500; font-size: clamp(2.4rem, 6vw, 4rem); line-height: 1.05; }
    a { color: #111; }
  </style>
</head>
<body>
  <main>
    <p>410 Gone</p>
    <h1>This page has been removed.</h1>
    <p>The address belongs to an older site that used to be on this domain. It is not part of Nero Marquina Stone Factory.</p>
    <p><a href="/">Back to Nero Marquina</a></p>
  </main>
</body>
</html>`;

  return new Response(body, {
    status: 410,
    headers: {
      "content-type": "text/html; charset=utf-8",
      "x-robots-tag": "noindex",
      "cache-control": "public, max-age=86400",
      "x-content-type-options": "nosniff",
    },
  });
}

export function handleLegacyRequest(request, next) {
  const { pathname } = new URL(request.url);
  if (isLegacyGonePath(pathname)) return Promise.resolve(legacyGoneResponse());
  return next();
}
