// For Sprite Adult B (4105b67f), loaded with GLTFLoader. Cache once per model.
// Crossfade into and out of this clip. Play the original for a short glide.
export function cruise(glide) {
  const clip = glide.clone()
  for (const [i, track] of clip.tracks.entries()) {
    if (!/^(thigh|shin|hock|toes|upperarm|forearm|hand)[LR]\.(position|quaternion)$/.test(track.name)) continue
    const interpolant = glide.tracks[i].createInterpolant()
    const size = track.getValueSize()
    for (let k = 0; k < track.times.length; k++) {
      const phase = 2 * Math.PI * track.times[k] / clip.duration
      const sample = clip.duration * (0.44 - 0.06 * Math.cos(phase))
      track.values.set(interpolant.evaluate(sample), k * size)
    }
    track.values.set(track.values.subarray(0, size), track.values.length - size)
  }
  return clip
}
