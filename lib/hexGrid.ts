/**
 * Hexagonal grid math — ROW-based offset coordinates (odd-r layout).
 *
 * This produces a true honeycomb where each row interlocks horizontally
 * with the rows above and below, like a natural beehive.
 *
 * Pointy-top hexagons:
 *   - Width  = √3 × R
 *   - Height = 2R
 *   - Inradius (center-to-edge) = √3/2 × R
 *   - Circumradius (center-to-vertex) = R
 *
 * Odd-r offset coordinates:
 *   - Odd rows shift RIGHT by half a hex width
 *   - 6 neighbor directions account for row parity
 */

import { skillCategories } from './data/skills'

/* ── Core hex geometry ── */

export interface OffsetCoord {
  col: number
  row: number
}

export interface PixelCoord {
  x: number
  y: number
}

/** Convert offset hex coordinates to pixel center (pointy-top, odd-r). */
export function hexToPixel(col: number, row: number, R: number): PixelCoord {
  const x = Math.sqrt(3) * R * (col + 0.5 * (row & 1))
  const y = 1.5 * R * row
  return { x, y }
}

/**
 * Get the 6 neighbor positions in offset coordinates (pointy-top, odd-r).
 *
 * Pointy-top neighbor directions (angles from center):
 *   dir 0 → 30°  (upper-right)    dir 3 → 210° (lower-left)
 *   dir 1 → 90°  (right)          dir 4 → 270° (left)
 *   dir 2 → 150° (lower-right)    dir 5 → 330° (upper-left)
 */
export function hexNeighbors(col: number, row: number): OffsetCoord[] {
  const parity = row & 1
  return parity
    ? [
      { col: col, row: row - 1 }, // dir 0: upper-right (60°)
      { col: col + 1, row: row },     // dir 1: right (0°)
      { col: col + 1, row: row + 1 }, // dir 2: lower-right (-60°)
      { col: col, row: row + 1 }, // dir 3: lower-left (-120°)
      { col: col - 1, row: row },     // dir 4: left (180°)
      { col: col, row: row - 1 }, // dir 5: upper-left (120°)
    ]
    : [
      { col: col, row: row - 1 }, // dir 0: upper-right (60°)
      { col: col + 1, row: row },     // dir 1: right (0°)
      { col: col, row: row + 1 }, // dir 2: lower-right (-60°)
      { col: col - 1, row: row + 1 }, // dir 3: lower-left (-120°)
      { col: col - 1, row: row },     // dir 4: left (180°)
      { col: col - 1, row: row - 1 }, // dir 5: upper-left (120°)
    ]
}

/* ── Hexagon clip-path (pointy-top) ── */

export const POINTY_TOP_CLIP =
  'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)'

/* ── Layout helpers ── */

/** Center-to-center distance between edge-adjacent hexagons + gap. */
export function centerDistance(R: number, gap: number): number {
  return Math.sqrt(3) * R + gap
}

/** Hex pixel width (pointy-top). */
export function hexWidth(R: number): number {
  return Math.sqrt(3) * R
}

/** Hex pixel height (pointy-top). */
export function hexHeight(R: number): number {
  return 2 * R
}

/* ── Cluster layout ── */

/**
 * Category center positions on the hex grid.
 *
 * Each cluster is placed so that NO skill hexagon from one cluster
 * is adjacent to any skill hexagon from another cluster.
 * Minimum 2 grid steps between any cross-cluster skill pair.
 *
 * With R=56, GAP=4:
 *   Intra-cluster gap ≈ 4px (tight honeycomb)
 *   Inter-cluster gap ≈ 18px (visible breathing room)
 *
 * Layout:
 *                          [AI Tools]
 *       [Languages]                    [Frameworks]
 *                                      [Tools]
 *                          [Databases]
 */
export const CLUSTER_CENTERS: Record<string, OffsetCoord> = {
  languages: { col: 4, row: -1 },
  frameworks: { col: 0, row: 1 },
  databases: { col: 2, row: -2 },
  tools: { col: 6, row: 1 },
  ai_tools: { col: 0, row: -2 },
}

/** Edge index → neighbor direction index (pointy-top, odd-r). */
export function edgeToNeighborDir(edgeIndex: number): number {
  return edgeIndex % 6
}

/* ── Computed layout ── */

export interface HexCell {
  col: number
  row: number
  x: number
  y: number
  type: 'category' | 'skill'
  categoryId: string
  skillId?: string
  edgeIndex?: number
}

export interface ClusterLayout {
  cells: HexCell[]
  bounds: { x: number; y: number; width: number; height: number }
}

/**
 * Compute the full honeycomb layout: all hex positions in pixel space.
 * Every category center + its skill neighbors are placed on a single
 * continuous hex grid with consistent spacing.
 */
export function computeLayout(R: number, gap: number): ClusterLayout {
  const w = hexWidth(R)
  const h = hexHeight(R)
  const cells: HexCell[] = []

  for (const category of skillCategories) {
    const center = CLUSTER_CENTERS[category.id]
    if (!center) continue

    // Category center hex
    const cpx = hexToPixel(center.col, center.row, R)
    cells.push({
      col: center.col,
      row: center.row,
      x: cpx.x,
      y: cpx.y,
      type: 'category',
      categoryId: category.id,
    })

    // Skill hexes at fixed edge positions
    for (const skill of category.skills) {
      const dir = edgeToNeighborDir(skill.edgeIndex)
      const neighbors = hexNeighbors(center.col, center.row)
      const nb = neighbors[dir]

      const spx = hexToPixel(nb.col, nb.row, R)
      cells.push({
        col: nb.col,
        row: nb.row,
        x: spx.x,
        y: spx.y,
        type: 'skill',
        categoryId: category.id,
        skillId: skill.id,
        edgeIndex: skill.edgeIndex,
      })
    }
  }

  // Compute bounding box
  let minX = Infinity, maxX = -Infinity
  let minY = Infinity, maxY = -Infinity
  for (const cell of cells) {
    minX = Math.min(minX, cell.x - w / 2)
    maxX = Math.max(maxX, cell.x + w / 2)
    minY = Math.min(minY, cell.y - h / 2)
    maxY = Math.max(maxY, cell.y + h / 2)
  }

  return {
    cells,
    bounds: {
      x: minX,
      y: minY,
      width: maxX - minX,
      height: maxY - minY,
    },
  }
}
