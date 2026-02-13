export const FONT_FAMILY = "'Satoshi', sans-serif";

export const TYPE = {
  displayXL: {
    fontFamily: FONT_FAMILY,
    fontSize: 120,
    fontWeight: 900 as const,
    lineHeight: 1.0,
    letterSpacing: -3,
  },
  displayLG: {
    fontFamily: FONT_FAMILY,
    fontSize: 96,
    fontWeight: 900 as const,
    lineHeight: 1.05,
    letterSpacing: -2,
  },
  displayMD: {
    fontFamily: FONT_FAMILY,
    fontSize: 72,
    fontWeight: 800 as const,
    lineHeight: 1.1,
    letterSpacing: -1.5,
  },
  headingLG: {
    fontFamily: FONT_FAMILY,
    fontSize: 56,
    fontWeight: 700 as const,
    lineHeight: 1.15,
    letterSpacing: -1,
  },
  headingMD: {
    fontFamily: FONT_FAMILY,
    fontSize: 42,
    fontWeight: 700 as const,
    lineHeight: 1.2,
    letterSpacing: -0.5,
  },
  headingSM: {
    fontFamily: FONT_FAMILY,
    fontSize: 32,
    fontWeight: 600 as const,
    lineHeight: 1.25,
  },
  bodyLG: {
    fontFamily: FONT_FAMILY,
    fontSize: 28,
    fontWeight: 500 as const,
    lineHeight: 1.4,
  },
  bodyMD: {
    fontFamily: FONT_FAMILY,
    fontSize: 22,
    fontWeight: 500 as const,
    lineHeight: 1.5,
  },
  bodySM: {
    fontFamily: FONT_FAMILY,
    fontSize: 18,
    fontWeight: 400 as const,
    lineHeight: 1.5,
  },
  label: {
    fontFamily: FONT_FAMILY,
    fontSize: 16,
    fontWeight: 600 as const,
    lineHeight: 1.3,
    letterSpacing: 1.5,
    textTransform: "uppercase" as const,
  },
} as const;
