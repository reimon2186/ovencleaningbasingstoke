// Cloudflare Pages: send the pages.dev address and www to the real domain,
// and keep preview copies (review.<project>.pages.dev and hashed deploys) out of Google.
const CANONICAL_HOST = 'ovencleaningbasingstoke.co.uk';

export async function onRequest(context) {
  const url = new URL(context.request.url);
  const host = url.hostname;
  const isPagesDev = host.endsWith('.pages.dev');
  const isProductionAlias = isPagesDev && host.split('.').length === 3; // <project>.pages.dev
  if (host === 'www.' + CANONICAL_HOST || isProductionAlias) {
    url.hostname = CANONICAL_HOST;
    url.protocol = 'https:';
    url.port = '';
    return Response.redirect(url.toString(), 301);
  }
  // Search Console checks this exact address. Pages would otherwise redirect it
  // to the version without .html, and Google's file check doesn't accept that.
  if (url.pathname === '/google5ab2035b4d016e13.html') {
    return new Response('google-site-verification: google5ab2035b4d016e13.html', {
      headers: { 'content-type': 'text/html; charset=utf-8' },
    });
  }
  const response = await context.next();
  if (isPagesDev) {
    const marked = new Response(response.body, response);
    marked.headers.set('X-Robots-Tag', 'noindex, nofollow');
    return marked;
  }
  return response;
}
