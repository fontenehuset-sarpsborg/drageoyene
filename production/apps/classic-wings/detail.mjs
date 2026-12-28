// A Classic wing consists of the authored panel and optional edge midpoints.
// Keep the full index available while a dressed actor uses a lighter panel.
const panels = new WeakMap()
const originals = new WeakMap()

export function setPanel(mesh, panel) {
  if (panel) panels.set(mesh, panel)
  else panels.delete(mesh)
}

function fullIndex(mesh) {
  const index = mesh.geometry.index
  return originals.get(index) ?? index
}

export function fullCount(mesh) {
  return fullIndex(mesh).count
}

// Only the wing triangles at the end of the current clone may be replaced.
// Horn and tail changes can replace the index without replacing the mesh.
export function fitPanel(mesh, spare) {
  const panel = panels.get(mesh)
  if (!panel) return
  const geometry = mesh.geometry
  const full = fullIndex(mesh)
  if (full.count <= spare) {
    if (geometry.index !== full) {
      geometry.dispose()
      geometry.setIndex(full)
    }
    return
  }
  const start = full.count - panel.faces.length
  const capacity = Math.max(0, Math.floor((spare - start - panel.base) / 6))
  if (panel.last === geometry.index && panel.capacity === capacity) return
  if (start < 0 || !panel.faces.every((x, i) => full.array[start + i] === x)) return
  const patch = panel.reduce(capacity)
  geometry.dispose()
  geometry.setIndex([...full.array.subarray(0, start), ...patch])
  originals.set(geometry.index, full)
  panel.last = geometry.index
  panel.capacity = capacity
}
