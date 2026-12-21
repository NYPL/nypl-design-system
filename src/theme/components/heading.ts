import { createMultiStyleConfigHelpers } from "@chakra-ui/styled-system";

import { baseLinkStyles } from "./link";

// This function creates a set of function that helps us
// create multipart component styles.
const { defineMultiStyleConfig, definePartsStyle } =
  createMultiStyleConfigHelpers(["base", "defaultColorStyle"]);

// Heading Styles
export const headings = {
  display: definePartsStyle({
    base: {
      fontSize: {
        base: "v5.heading.display.mobile",
        md: "v5.heading.display.tablet",
        xl: "v5.heading.display.desktop",
      },
      lineHeight: {
        base: "v5.heading.display.mobile",
        md: "v5.heading.display.tablet",
        xl: "v5.heading.display.desktop",
      },
      width: "auto",
      a: { textUnderlineOffset: "7px" },
    },
  }),
  heading1: definePartsStyle({
    base: {
      fontSize: {
        base: "v5.heading.giant.mobile",
        md: "v5.heading.giant.tablet",
        xl: "v5.heading.giant.desktop",
      },
      lineHeight: {
        base: "v5.heading.giant.mobile",
        md: "v5.heading.giant.tablet",
        xl: "v5.heading.giant.desktop",
      },
      width: "auto",
      a: { textUnderlineOffset: "6px" },
    },
  }),
  heading2: definePartsStyle({
    base: {
      fontSize: {
        base: "v5.heading.large.mobile",
        md: "v5.heading.large.tablet",
        xl: "v5.heading.large.desktop",
      },
      lineHeight: {
        base: "v5.heading.large.mobile",
        md: "v5.heading.large.tablet",
        xl: "v5.heading.large.desktop",
      },
      width: "auto",
      a: { textUnderlineOffset: "5px" },
    },
  }),
  heading3: definePartsStyle({
    base: {
      fontSize: "v5.heading.moderate",
      lineHeight: "v5.heading.moderate",
      width: "auto",
      a: { textUnderlineOffset: "4px" },
    },
  }),
  heading4: definePartsStyle({
    base: {
      fontSize: "v5.heading.medium",
      lineHeight: "v5.heading.medium",
      width: "auto",
      a: { textUnderlineOffset: "3px" },
    },
  }),
  heading5: definePartsStyle({
    base: {
      fontSize: "v5.heading.modest",
      lineHeight: "v5.heading.modest",
      width: "auto",
    },
  }),
  heading6: definePartsStyle({
    base: {
      fontSize: "v5.heading.small",
      lineHeight: "v5.heading.small",
      width: "auto",
    },
  }),
};

// Styles for different visual variants
const variants = {
  // Options for native heading element variants
  h1: headings.heading1,
  h2: headings.heading2,
  h3: headings.heading3,
  h4: headings.heading4,
  h5: headings.heading5,
  h6: headings.heading6,
  // Options for size variants
  display: headings.display,
  heading1: headings.heading1,
  heading2: headings.heading2,
  heading3: headings.heading3,
  heading4: headings.heading4,
  heading5: headings.heading5,
  heading6: headings.heading6,
};

const Heading = defineMultiStyleConfig({
  baseStyle: definePartsStyle(
    ({ isCapitalized, isUppercase, isLowercase, isAlternate }) => ({
      base: {
        fontFamily: isAlternate ? "v5.headingAlternate" : "v5.headingDefault",
        "a:only-child": {
          ...baseLinkStyles,
          textDecoration: "none",
        },
        fontWeight: "v5.heading",
        margin: "0",
        textTransform: isCapitalized
          ? "capitalize"
          : isUppercase
            ? "uppercase"
            : isLowercase
              ? "lowercase"
              : null,
      },
      defaultColorStyle: {
        color: "v5.text.heading.default",
      },
    })
  ),
  // Available variants:
  // h1, h2, h3, h4, h5, h6
  // display, heading1, heading2, heading3, heading4, heading5, heading6
  variants,
  defaultProps: {
    variant: "h2",
  },
});

export default Heading;
