/** The same normalized camera maps source and result pixels to each viewport. */
export const clamp = (value, min, max) => Math.min(max, Math.max(min, value))
export function fitImage(width, height, ratio) {
  const w = Math.min(Math.max(1, width), Math.max(1, height) * ratio)
  return { width: w, height: w / ratio }
}
export function zoomCamera(camera, zoom, anchor) {
  const scale = clamp(zoom, 1, 8)
  const ratio = scale / camera.scale
  return { scale, x: anchor.x - (anchor.x - camera.x) * ratio, y: anchor.y - (anchor.y - camera.y) * ratio }
}
export function boundCamera(camera) {
  const edge = (camera.scale - 1) / 2
  if (edge === 0) return { scale: 1, x: 0, y: 0 }
  return { scale: camera.scale, x: clamp(camera.x, -edge, edge), y: clamp(camera.y, -edge, edge) }
}
