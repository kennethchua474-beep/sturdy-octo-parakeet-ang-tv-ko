const DURATION_PATTERN = /^PT(?:(\d+)M)?(?:(\d+)S)?$/;

export function parseDuration(duration) {
  const match = duration.match(DURATION_PATTERN);

  const minutes = Number(match[1] || 0);
  const seconds = Number(match[2] || 0);

  return minutes * 60 + seconds;
}
