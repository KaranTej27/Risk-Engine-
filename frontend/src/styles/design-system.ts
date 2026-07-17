/**
 * Risk Engine Design System Configuration & Framer Motion Presets
 * Serves as a single source of truth for design tokens, typography utility classes,
 * component styles, spacing variables, and animation presets.
 */

// 1. Color Palette Tokens (Hex codes matching globals.css values)
export const COLORS = {
  primaryBg: "#0B0F19",
  secondaryBg: "#111827",
  cardBg: "#1A2332",
  primaryAccent: "#D4AF37", // Gold
  success: "#22C55E",
  warning: "#F59E0B",
  danger: "#EF4444",
  textPrimary: "#FFFFFF",
  textSecondary: "#94A3B8",
  borderCustom: "#2A3441",
} as const;

// 2. Spacing Scale (Matching 4px grid system)
export const SPACING = {
  xs: "0.25rem",   // 4px
  sm: "0.5rem",    // 8px
  md: "1rem",      // 16px
  lg: "1.5rem",    // 24px
  xl: "2rem",      // 32px
  xxl: "3rem",     // 48px
  xxxl: "4rem",    // 64px
} as const;

// 3. Border Radius Token
export const BORDER_RADIUS = {
  custom: "10px",
} as const;

// 4. CSS Classes Mapping for typed reuse in React/Next.js components
export const CLASSES = {
  // Typography
  heroTitle: "hero-title",
  sectionTitle: "section-title",
  cardTitle: "card-title",
  bodyText: "body-text",
  caption: "caption-text",
  
  // Components
  btnPrimary: "btn-primary",
  btnSecondary: "btn-secondary",
  cardPremium: "card-premium",
  cardMetric: "card-metric",
  cardMetricSuccess: "card-metric success",
  cardMetricDanger: "card-metric danger",
  inputPremium: "input-premium",
  searchContainer: "search-container",
  searchInput: "search-input",
  searchIconWrapper: "search-icon-wrapper",
  navLinkPremium: "nav-link-premium",
  navLinkPremiumActive: "nav-link-premium active",
  
  // Layout Containers
  container: "container-premium",
  sectionContainer: "section-container",
} as const;

// 5. Framer Motion Animation Variants & Transition Presets
export const ANIMATIONS = {
  // Fade In Variant
  fadeIn: {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.4,
        ease: [0.16, 1, 0.3, 1], // Custom cubic-bezier (luxury ease-out)
      },
    },
  },
  
  // Slide Up Variant
  slideUp: {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: [0.16, 1, 0.3, 1],
      },
    },
  },

  // Staggered Container for child lists
  staggerContainer: {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
      },
    },
  },

  // Page Transition Preset
  pageTransition: {
    initial: { opacity: 0, y: 10 },
    animate: { 
      opacity: 1, 
      y: 0,
      transition: {
        duration: 0.4,
        ease: [0.16, 1, 0.3, 1],
      }
    },
    exit: { 
      opacity: 0, 
      y: -10,
      transition: {
        duration: 0.3,
        ease: [0.16, 1, 0.3, 1],
      }
    },
  },

  // Hover lift preset for cards
  hoverLift: {
    hover: {
      y: -4,
      borderColor: COLORS.primaryAccent,
      boxShadow: "0 4px 20px -2px rgba(0, 0, 0, 0.4), 0 2px 8px -1px rgba(0, 0, 0, 0.2), 0 0 15px 0px rgba(212, 175, 55, 0.15)",
      transition: {
        duration: 0.3,
        ease: [0.16, 1, 0.3, 1],
      },
    },
    tap: { scale: 0.98 },
  },

  // Button Hover scales
  buttonHover: {
    hover: {
      scale: 1.02,
      y: -2,
      transition: {
        duration: 0.2,
        ease: [0.16, 1, 0.3, 1],
      },
    },
    tap: { scale: 0.98 },
  },
} as const;

export const DesignSystem = {
  colors: COLORS,
  spacing: SPACING,
  borderRadius: BORDER_RADIUS,
  classes: CLASSES,
  animations: ANIMATIONS,
} as const;

export default DesignSystem;
