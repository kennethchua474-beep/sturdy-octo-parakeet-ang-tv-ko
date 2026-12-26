export function totalDuration(queue) {
  if (queue.some(video => video.duration == null)) {
    return null;
  }

  return queue.reduce((total, video) => total + video.duration, 0);
}
