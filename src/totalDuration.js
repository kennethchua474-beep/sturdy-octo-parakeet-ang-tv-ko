export function totalDuration(queue) {
  return queue.reduce((total, video) => total + video.duration, 0);
}
