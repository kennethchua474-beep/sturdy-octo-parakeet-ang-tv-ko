const VALID_HOSTS = new Set([
  'youtube.com',
  'www.youtube.com',
  'm.youtube.com',
]);

export function parseVideoId(url) {
  try {
    const u = new URL(url);

    if (u.hostname === 'youtu.be') {
      return u.pathname.slice(1) || null;
    }

    if (!VALID_HOSTS.has(u.hostname)) {
      return null;
    }

    if (u.pathname.startsWith('/shorts/')) {
      return u.pathname.split('/').pop() || null;
    }

    return u.searchParams.get('v') || null;
  } catch {
    return null;
  }
}
