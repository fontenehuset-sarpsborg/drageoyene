/** One line per file version. The files live elsewhere; this says which bytes are right. */
export const stages = ['adult', 'young', 'baby'] as const
export type Stage = (typeof stages)[number]

export type AssetEntry = {
  /** architecture-stage-variant. The same id has one line per version. */
  id: string
  version: number
  architecture: string
  family: string
  stage: Stage
  /** base is the plain body. Species and dresses get names of their own. */
  variant: string
  /** Length in units. Differs between stages. */
  length: number
  file: { sha256: string; bytes: number }
  /** The original the file was made from, so any result can be made again. */
  source: { sha256: string }
  origin: string
  licence: string
  /** Only the owner approves. Tools always write draft. */
  status: 'draft' | 'approved' | 'retired'
  triangles: number
  walkSpeed: number
  /** Named expression poses in the viewer, at a fraction of the clip. */
  expressions?: { label: string; clip: string; at: number }[]
  clips: { name: string; seconds: number; loop: boolean; hitAt?: number }[]
}

export const assetId = (e: Pick<AssetEntry, 'architecture' | 'stage' | 'variant'>) =>
  `${e.architecture}-${e.stage}-${e.variant}`
export const fileName = (e: Pick<AssetEntry, 'file'>) => `${e.file.sha256}.glb`

/**
 * Adds new files to a manifest. A file that is already there is left exactly
 * as it is, with its status. A changed file becomes a new draft version and
 * never replaces, or takes over the approval of, an earlier one.
 */
export function addAssets(
  have: AssetEntry[],
  made: Omit<AssetEntry, 'version' | 'status' | 'id'>[],
): AssetEntry[] {
  const all = [...have]
  for (const next of made) {
    const id = assetId(next)
    const earlier = all.filter((e) => e.id === id)
    if (earlier.some((e) => e.file.sha256 === next.file.sha256)) continue
    all.push({ id, version: Math.max(0, ...earlier.map((e) => e.version)) + 1, status: 'draft', ...next })
  }
  return all.sort((a, b) => a.id.localeCompare(b.id) || a.version - b.version)
}
