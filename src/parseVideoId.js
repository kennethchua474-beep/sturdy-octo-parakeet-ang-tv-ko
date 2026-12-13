export function parseVideoId(url) {
  const u = new URL(url);

  if (u.hostname === 'youtu.be') {
    return u.pathname.slice(1);
  }

  return u.searchParams.get('v');
}
