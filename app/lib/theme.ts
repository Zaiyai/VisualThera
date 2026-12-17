
export const theme = {
  colors: {
    primary: "#86041D",
    accent: "#A82431",
    secondary: "#455F87",

    background: "#FFF8F7",
    surface: "#FFFFFF",

    text: "#251818",
    muted: "#796A6A",

    border: "#2518181A",
  },

  fonts: {
    display: "Fraunces",
    sans: "Plus Jakarta Sans",
    mono: "JetBrains Mono",
  },

  radius: {
    sm: "0.5rem",
    md: "0.75rem",
    lg: "1rem",
    xl: "1.5rem",
    full: "9999px",
  },

  spacing: {
    section: "6rem",
    container: "80rem",
  },

  transitions: {
    fast: "150ms ease",
    normal: "300ms ease",
    slow: "500ms ease",
  },
} as const;
