export function parseVideoId(url) {
  try {
    const u = new URL(url);

    if (u.hostname === 'youtu.be') {
      return u.pathname.slice(1);
    }

    const validHosts = [
      'youtube.com',
      'www.youtube.com',
      'm.youtube.com'
    ];

    if (!validHosts.includes(u.hostname)) {
      return null;
    }

    return u.searchParams.get('v');
  } catch {
    return null;
  }
}
