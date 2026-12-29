// Bake shared masks once, without touching a mesh or copying colours between families.
import { finishes } from '../classic-horn-finish/catalogue.mjs'
import { paint, size } from '../classic-horn-finish/paint.mjs'

export const recipes = finishes.map(({ key, material: name, colors, description }) => ({
  key,
  name,
  colors,
  description,
}))
export const width = size / 2
// Three channels encode the first three weights. The fourth is the remainder.
// A stores roughness. The second plane stores the two slopes, metal and glow.
const basis = ['#ff0000', '#00ff00', '#0000ff', '#000000']

function shrink(src, dst, offset) {
  for (let y = 0; y < width; y++) {
    for (let x = 0; x < width; x++) {
      const p = 8 * (size * y + x)
      for (let k = p; k < p + 4; k++) {
        dst[offset++] = Math.round((src[k] + src[k + 4] + src[k + size * 4] + src[k + size * 4 + 4]) / 4)
      }
    }
  }
}

export function bake() {
  const count = recipes.length,
    layer = width * width * 4
  const masks = new Uint8Array(layer * count)
  const relief = new Uint8Array(layer * count)
  for (const [i, recipe] of recipes.entries()) {
    const { color, extra } = paint(recipe.key, basis)
    shrink(color, masks, i * layer)
    shrink(extra, relief, i * layer)
  }
  return { width, count, masks, relief }
}
