/** One line per approved file. The files live elsewhere; this says which bytes are right. */
export type AssetEntry = {
  id: string
  version: number
  architecture: string
  family: string
  file: { sha256: string; bytes: number }
  /** The mesh the file was made from, so any result can be made again. */
  source: { sha256: string }
  origin: string
  licence: string
  /** Only the owner sets approved. Tools always write draft. */
  status: 'draft' | 'approved' | 'retired'
  triangles: number
  walkSpeed: number
  clips: { name: string; seconds: number; loop: boolean; hitAt?: number }[]
}

export const fileName = (e: Pick<AssetEntry, 'file'>) => `${e.file.sha256}.glb`
