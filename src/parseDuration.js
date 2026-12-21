const DURATION_PATTERN = /^PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?$/;

export function parseDuration(duration) {
  const match = duration.match(DURATION_PATTERN);

  if (!match || duration === 'PT') {
    return null;
  }

  const [, hours = 0, minutes = 0, seconds = 0] = match;

  return Number(hours) * 3600 + Number(minutes) * 60 + Number(seconds);
}
