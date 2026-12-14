export function parseVideoId(url) {
    try {
        const u = new URL(url);

        if (u.hostname === 'youtu.be') {
            return u.pathname.slice(1);
        }

        return u.searchParams.get('v');
    } catch {
        return null;
    }
}
