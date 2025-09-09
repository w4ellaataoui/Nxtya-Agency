// 1. import `extendTheme` function
import { extendTheme, type ThemeConfig } from "@chakra-ui/react";
import type { StyleFunctionProps } from "@chakra-ui/styled-system";
// This function creates a set of function that helps us create multipart component styles.
import { menuTheme } from "./customMenuStyles";

// 2. Add your color mode config
const config: ThemeConfig = {
  initialColorMode: "light",
  useSystemColorMode: false,
};
import { mode } from "@chakra-ui/theme-tools";

const styles = {
  global: (props: any) => ({
    body: {
      fontFamily: "body",
      color: mode("var(--text)", "var(--text)")(props),
      bg: mode("var(--bg)", "var(--bg)")(props),
      lineHeight: "base",
    },
  }),
};
// 3. extend the theme
const colors = {
  pink: {
    "50": "#FFE5E9",
    "100": "#ff4057",
    "200": "#ff4057",
    "300": "#FF5C6F",
    "400": "#FF2E47",
    "500": "#FF001F",
    "600": "#CC0019",
    "700": "#990012",
    "800": "#66000C",
    "900": "#330006",
  },
  "dark-blue": {
    "100": "#11334E",
    "200": "#11334E",
  },
};
const sizes = {
  // ...theme.space,
  max: "max-content",
  min: "min-content",
  full: "100%",
  xs: "32rem",
  sm: "38.4rem",
  md: "44.8rem",
  lg: "51.2rem",
  xl: "57.6",
  1: "0.4rem",
  2: "0.8rem",
  3: "1.2rem",
  4: "1.6rem",
  5: "2rem",
  6: "2.4rem",
  7: "2.8rem",
  8: "3.2rem",
  9: "3.6rem",
  10: "4rem",
  12: "4.8rem",
  14: "5.6rem",
  16: "6.4rem",
  20: "8rem",
  24: "9.6rem",
  28: "11.2rem",
  32: "12.8rem",
  36: "14.4rem",
  40: "16rem",
  44: "17.6rem",
  48: "19.2rem",
  52: "20.8rem",
  56: "22.4rem",
  60: "24rem",
  64: "25.6rem",
  72: "28.8rem",
  80: "32rem",
  96: "38.4rem",
};
// 0,2 for every  0,5
const spacing = {
  px: "1px",
  0.5: "0.2rem",
  1: "0.4rem",
  1.5: "0.6rem",
  2: "0.8rem",
  2.5: "1rem",
  3: "1.2rem",
  3.5: "1.4rem",
  4: "1.6rem",
  5: "2rem",
  6: "2.4rem",
  7: "2.8rem",
  8: "3.2rem",
  9: "3.6rem",
  10: "4rem",
  12: "4.8rem",
  14: "5.6rem",
  16: "6.4rem",
  20: "8rem",
  24: "9.6rem",
  28: "11.2rem",
  32: "12.8rem",
  36: "14.4rem",
  40: "16rem",
  44: "17.6rem",
  48: "19.2rem",
  52: "20.8rem",
  56: "22.4rem",
  60: "24rem",
  64: "25.6rem",
  72: "28.8rem",
  80: "32rem",
  96: "38.4rem",
};
const fontSizes = {
  xs: "1.2rem",
  sm: "1.4rem",
  md: "1.6rem",
  lg: "1.8rem",
  xl: "2rem",
};
const components = {
  Button: {
    // 1. We can update the base styles
    baseStyle: {
      borderRadius: "30px",
    },
    variants: {
      // . We can override existing variants
      alt: (props: StyleFunctionProps) => ({
        bg: props.colorMode === "dark" ? "dark-blue.200" : "var(--cream)",
        color: props.colorMode === "dark" ? "white" : "dark-blue.200",
        transitionDuration: "var(--chakra-transition-duration-slower)",
        _hover: {
          bg: "pink.200",
          color: "white",
        },
      }),
      solid: (props: StyleFunctionProps) => ({
        bg: props.colorMode === "dark" ? "white" : "dark-blue.200",
        color: props.colorMode === "dark" ? "dark-blue.200" : "white",
        transitionDuration: "var(--chakra-transition-duration-slower)",
        _hover: {
          bg: "pink.200 !important",
          color: "white !important",
          svg: {
            stroke: "white !important",
          },
          path: {
            stroke: "white !important",
          },
        },
      }),
      outline: (props: StyleFunctionProps) => ({
        color: props.colorMode === "dark" ? "var(--dark-blue)" : "#fff",
        borderColor: props.colorMode === "dark" ? "var(--dark-blue)" : "#fff",
        _hover: {
          color: "var(--dark-blue)",
          svg: {
            stroke: "var(--dark-blue)",
          },
          path: {
            stroke: "var(--dark-blue)",
          },
        },
      }),
    },
    sizes: {
      lg: {
        height: "50px",
      },
    },
  },
  Menu: menuTheme,
};
const theme = extendTheme({
  config,
  colors,
  components,
  sizes,
  fontSizes,
  space: spacing,
  styles,
});

export default theme;
