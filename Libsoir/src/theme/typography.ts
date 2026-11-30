
export const fontFamily = {
  regular: "Inter_400Regular",
  medium: "Inter_500Medium",
  semiBold: "Inter_600SemiBold",
  bold: "Inter_700Bold",

  reader: "Literata_400Regular",
  readerBold: "Literata_700Bold",
} as const;

export const fontSize = {
  xs: 12,
  sm: 14,
  md: 15,
  lg: 16,
  xl: 18,
  "2xl": 24,
} as const;

export const typography = {
  headlineLarge: {
    fontFamily: fontFamily.bold,
    fontSize: 24,
    fontWeight: "700",
    lineHeight: 32,
    letterSpacing: -0.36,
  },

  headlineMedium: {
    fontFamily: fontFamily.semiBold,
    fontSize: 18,
    fontWeight: "600",
    lineHeight: 26,
    letterSpacing: -0.18,
  },

  titleMedium: {
    fontFamily: fontFamily.semiBold,
    fontSize: 16,
    fontWeight: "600",
    lineHeight: 22,
    letterSpacing: -0.08,
  },

  bodyReader: {
    fontFamily: fontFamily.reader,
    fontSize: 18,
    fontWeight: "400",
    lineHeight: 30,
    letterSpacing: 0.18,
  },

  bodyReaderBold: {
    fontFamily: fontFamily.readerBold,
    fontSize: 18,
    fontWeight: "700",
    lineHeight: 30,
    letterSpacing: 0.18,
  },

  bodyMedium: {
    fontFamily: fontFamily.regular,
    fontSize: 14,
    fontWeight: "400",
    lineHeight: 20,
  },

  bodyMediumEmphasis: {
    fontFamily: fontFamily.medium,
    fontSize: 14,
    fontWeight: "500",
    lineHeight: 20,
  },

  labelLarge: {
    fontFamily: fontFamily.semiBold,
    fontSize: 15,
    fontWeight: "600",
    lineHeight: 20,
  },

  labelSmall: {
    fontFamily: fontFamily.medium,
    fontSize: 12,
    fontWeight: "500",
    lineHeight: 16,
    letterSpacing: 0.24,
  },
} as const;
