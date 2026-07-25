import { motion, useReducedMotion, type Variants } from 'framer-motion'

// Adapted from lucide-animated's MIT-licensed panel and logout icons.

type AnimatedIconProps = {
  active?: boolean
  className?: string
  size?: number
}

const panelPathVariants: Variants = {
  normal: { x: 0 },
  close: { x: [0, -1.5, 0] },
  open: { x: [0, 1.5, 0] },
}

function PanelIcon({ active = false, direction, className, size = 24 }: AnimatedIconProps & { direction: 'close' | 'open' }) {
  const reduceMotion = useReducedMotion()

  return (
    <motion.svg
      aria-hidden="true"
      className={className}
      fill="none"
      height={size}
      animate={active && !reduceMotion ? direction : 'normal'}
      initial={false}
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="2"
      viewBox="0 0 24 24"
      width={size}
    >
      <rect height="18" rx="2" width="18" x="3" y="3" />
      <path d="M9 3v18" />
      <motion.path
        d={direction === 'close' ? 'm16 15-3-3 3-3' : 'm14 9 3 3-3 3'}
        transition={{ duration: 0.5, times: [0, 0.4, 1] }}
        variants={panelPathVariants}
      />
    </motion.svg>
  )
}

export function BktAnimatedPanelCloseIcon(props: AnimatedIconProps) {
  return <PanelIcon {...props} direction="close" />
}

export function BktAnimatedPanelOpenIcon(props: AnimatedIconProps) {
  return <PanelIcon {...props} direction="open" />
}

export function BktAnimatedLogoutIcon({ active = false, className, size = 24 }: AnimatedIconProps) {
  const reduceMotion = useReducedMotion()
  const pathVariants: Variants = {
    normal: { x: 0 },
    animate: { x: [0, -3, 0], transition: { duration: 0.4 } },
  }

  return (
    <motion.svg
      aria-hidden="true"
      className={className}
      fill="none"
      height={size}
      animate={active && !reduceMotion ? 'animate' : 'normal'}
      initial={false}
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="2"
      viewBox="0 0 24 24"
      width={size}
    >
      <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
      <motion.polyline points="16 17 21 12 16 7" variants={pathVariants} />
      <motion.line variants={pathVariants} x1="21" x2="9" y1="12" y2="12" />
    </motion.svg>
  )
}
