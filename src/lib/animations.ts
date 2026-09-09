// Animation timing constants - refined for minimal elegance
export const TIMING = {
  instant: 0.1,
  fast: 0.2,
  normal: 0.35,
  slow: 0.5,
  slower: 0.8,
  slowest: 1.2,
} as const;

// Easing curves - smooth, natural motion
export const EASING = {
  smooth: [0.4, 0, 0.2, 1],        // standard smooth
  smoothOut: [0, 0, 0.2, 1],       // decelerate
  smoothIn: [0.4, 0, 1, 1],        // accelerate
  spring: [0.34, 1.56, 0.64, 1],   // subtle bounce
  linear: [0, 0, 1, 1],            // constant
} as const;

// Stagger delays for lists/grids
export const STAGGER = {
  fast: 0.03,
  normal: 0.06,
  slow: 0.1,
} as const;

// Common animation variants for Framer Motion
export const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: TIMING.normal, ease: EASING.smoothOut }
  }
};

export const fadeIn = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: TIMING.slow, ease: EASING.smooth }
  }
};

export const fadeInScale = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: TIMING.normal, ease: EASING.spring }
  }
};

export const slideInFromLeft = {
  hidden: { opacity: 0, x: -30 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: TIMING.slow, ease: EASING.smoothOut }
  }
};

export const slideInFromRight = {
  hidden: { opacity: 0, x: 30 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: TIMING.slow, ease: EASING.smoothOut }
  }
};

export const slideInFromBottom = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: TIMING.slow, ease: EASING.smoothOut }
  }
};

// Container variants for staggered children
export const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: STAGGER.normal,
      delayChildren: 0.1,
    }
  }
};

export const staggerItem = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: TIMING.normal,
      ease: EASING.smoothOut
    }
  }
};

// Page transition variants
export const pageTransition = {
  initial: {
    opacity: 0,
    y: 10,
    filter: 'blur(4px)'
  },
  animate: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: {
      duration: 0.4,
      ease: [0.25, 0.46, 0.45, 0.94]
    }
  },
  exit: {
    opacity: 0,
    y: -10,
    filter: 'blur(4px)',
    transition: {
      duration: 0.25,
      ease: [0.25, 0.46, 0.45, 0.94]
    }
  }
};

// Card hover animation
export const cardHover = {
  rest: { y: 0, scale: 1 },
  hover: {
    y: -4,
    scale: 1.01,
    transition: {
      duration: TIMING.normal,
      ease: EASING.spring
    }
  }
};

// Button press animation
export const buttonPress = {
  rest: { scale: 1 },
  tap: { scale: 0.98 }
};
