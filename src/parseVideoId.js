const VALID_HOSTS = new Set([
  'youtube.com',
  'www.youtube.com',
  'm.youtube.com',
]);

export function parseVideoId(url) {
  try {
    const u = new URL(url);
    let id;

    if (u.hostname === 'youtu.be') {
      id = u.pathname.slice(1);
    } else if (VALID_HOSTS.has(u.hostname)) {
      if (u.pathname.startsWith('/shorts/')) {
        id = u.pathname.split('/').pop();
      } else {
        id = u.searchParams.get('v');
      }
    }

    return id || null;
  } catch {
    return null;
  }
}
