// Canonical Prague frame dimensions (px). Every fixed chrome surface derives
// its geometry from these constants so the frame can never drift out of spec.
export const FRAME = {
  top: 96,
  bottom: 120,
  /** Bottom bar collapses below the desktop breakpoint. */
  bottomMobile: 64,
  /** Rails and sub-bar are the spec dimensions reduced by 25%. */
  left: 54,
  right: 54,
  subBar: 36,
  /** Rail buttons are identical on both sides: seven slots of equal height. */
  railSlots: 7,
  /** Desktop breakpoint at which the left/right rails appear. */
  desktopMin: 1024,
} as const

/** 1px white hairline at 50% opacity — frames every chrome edge and every structural divider. */
export const HAIRLINE = 'rgba(255,255,255,0.5)'
