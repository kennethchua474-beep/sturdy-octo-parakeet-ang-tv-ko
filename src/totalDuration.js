export function totalDuration(queue) {
  if (queue.some(video => !Number.isFinite(video.duration))){
    return null;
  }

  return queue.reduce((total, video) => total + video.duration, 0);
}
