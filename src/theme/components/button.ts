/*
 * add-copyright: begin
 * SPDX-License-Identifier: Apache-2.0
 * Copyright 2026 The New York Public Library
 * 
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 * 
 * http://www.apache.org/licenses/LICENSE-2.0
 * 
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * add-copyright: end
 */

import { createMultiStyleConfigHelpers } from "@chakra-ui/styled-system";
import { defaultElementSizes, screenreaderOnly } from "./global";

// This function creates a set of function that helps us
// create multipart component styles.
const { defineMultiStyleConfig, definePartsStyle } =
  createMultiStyleConfigHelpers(["base", "screenreaderOnly"]);

// Style object for base or default style
export const baseButtonStyle = {
  alignItems: "center",
  borderRadius: "sm",
  display: "flex",
  cursor: "pointer",
  color: "ui.white",
  fontWeight: "button.default",
  height: "10",
  justifyContent: "center",
  lineHeight: "1.5",
  minWidth: "10",
  textDecoration: "none",
  transitionDuration: "var(--nypl-transition-duration-normal)",
  wordWrap: "normal",
  "&:has(svg)": {
    gap: "xxs",
  },
  svg: {
    fill: "currentColor",
  },
  _hover: {
    bg: "ui.link.secondary",
  },
  _visited: {
    color: "ui.white",
  },
  _disabled: {
    bg: "ui.gray.light-cool",
    color: "ui.gray.dark",
    opacity: "1",
    pointerEvents: "none",
  },
  _dark: {
    _disabled: {
      bg: "dark.ui.disabled.secondary",
      color: "dark.ui.disabled.primary",
    },
  },
};

// Style object for base or default style
export const buttonBaseStyle = definePartsStyle({
  base: baseButtonStyle,
  /** The element will handle descriptive text added to aid
   * screen readers. */
  screenreaderOnly: screenreaderOnly(),
});

const ghostDarkStyles = {
  bg: "transparent",
  borderColor: "dark.ui.link.primary",
  color: "dark.ui.link.primary",
  _hover: {
    bg: "dark.ui.link.primary-10",
    borderColor: "dark.ui.link.secondary",
    color: "dark.ui.link.secondary",
  },
  _disabled: {
    bg: "dark.ui.bg.default",
    borderColor: "dark.ui.disabled.primary",
  },
};
const generalSizeValues = (size = "medium", isPill = false) => {
  const sizes = {
    small: {
      fontSize: "desktop.button.small",
      height: isPill ? "fit-content" : "button.small.height",
      px: isPill ? "s" : "button.small.px",
      py: isPill ? "xxxs" : "button.small.py",
    },
    medium: {
      fontSize: "desktop.button.default",
      height: isPill ? "fit-content" : "button.medium.height",
      minHeight: isPill
        ? "auto"
        : { base: defaultElementSizes.mobileFieldHeight, md: "auto" },
      px: isPill ? "m" : "button.medium.px",
      py: isPill ? "xxxs" : "button.medium.py",
    },
    large: {
      fontSize: "desktop.button.large",
      height: isPill ? "fit-content" : "button.large.height",
      px: isPill ? "l" : "button.large.px",
      py: isPill ? "xxs" : "button.large.py",
    },
  };
  return sizes[size];
};

// Styles for different visual variants:
// primary, secondary, link, text, pill, iconOnly, callout, noBrand
export const primary = definePartsStyle(({ buttonSize = "medium" }: any) => ({
  base: {
    bg: "ui.link.primary",
    ...generalSizeValues(buttonSize),
    _dark: {
      bg: "dark.ui.link.primary",
      color: "ui.gray.xxx-dark",
      _hover: {
        bg: "dark.ui.link.secondary",
        color: "ui.gray.xxx-dark",
      },
    },
  },
  screenreaderOnly: {},
}));
export const secondary = definePartsStyle(({ buttonSize = "medium" }: any) => ({
  base: {
    border: "1px solid",
    borderColor: "ui.link.primary",
    color: "ui.link.primary",
    ...generalSizeValues(buttonSize),
    _hover: {
      bg: "ui.link.primary-05",
      borderColor: "ui.link.secondary",
      color: "ui.link.secondary",
    },
    _disabled: {
      bg: "transparent",
      borderColor: "ui.disabled.primary",
      color: "ui.disabled.primary",
    },
    _dark: {
      ...ghostDarkStyles,
    },
  },
}));
const text = definePartsStyle(({ buttonSize = "medium" }: any) => ({
  base: {
    bg: "transparent",
    color: "ui.link.primary",
    ...generalSizeValues(buttonSize),
    _disabled: {
      bg: "transparent",
    },
    _hover: {
      bg: "ui.link.primary-05",
      color: "ui.link.secondary",
    },
    _dark: {
      color: "dark.ui.link.primary",
      _disabled: {
        bg: "transparent",
      },
      _hover: {
        bg: "ui.link.primary-10",
        color: "dark.ui.link.secondary",
      },
    },
  },
}));
export const pill = definePartsStyle(({ buttonSize = "medium" }: any) => ({
  base: {
    bg: "ui.white",
    border: "1px solid",
    borderColor: "ui.border.default",
    borderRadius: "button.pill",
    color: "ui.typography.heading",
    ...generalSizeValues(buttonSize, true),
    _hover: {
      bg: "ui.gray.xx-light-cool",
      borderColor: "ui.gray.medium",
    },
    _disabled: {
      bg: "ui.gray.x-light-cool",
    },
    _dark: {
      background: "transparent",
      borderColor: "dark.ui.border.default",
      color: "dark.ui.typography.heading",
      _hover: {
        background: "dark.ui.bg.hover",
        borderColor: "dark.ui.border.hover",
        color: "dark.ui.typography.heading",
      },
    },
  },
}));
const iconOnly = definePartsStyle(({ buttonSize = "medium" }: any) => ({
  base: {
    bg: "ui.white",
    border: "1px solid",
    borderColor: "ui.link.primary",
    color: "ui.link.primary",
    ...generalSizeValues(buttonSize),
    paddingInlineStart: "inset.narrow",
    paddingInlineEnd: "inset.narrow",
    _hover: {
      bg: "ui.link.primary-05",
      borderColor: "ui.link.secondary",
      color: "ui.link.secondary",
    },
    _dark: {
      ...ghostDarkStyles,
    },
  },
}));
export const callout = definePartsStyle(({ buttonSize = "medium" }: any) => ({
  base: {
    bg: "brand.primary",
    ...generalSizeValues(buttonSize),
    _hover: {
      bg: "brand.secondary",
    },
    _active: {
      bg: "brand.secondary",
    },
    _dark: {
      bg: "brand.secondary",
      color: "ui.white",
      _hover: {
        bg: "brand.primary",
        color: "ui.white",
      },
    },
  },
}));
export const noBrand = definePartsStyle(({ buttonSize = "medium" }: any) => ({
  base: {
    bg: "ui.black",
    color: "ui.white",
    ...generalSizeValues(buttonSize),
    _hover: {
      bg: "ui.gray.xx-dark",
    },
    _dark: {
      bg: "ui.gray.xx-dark",
      color: "ui.white",
      _hover: {
        bg: "ui.gray.x-dark",
        color: "ui.white",
      },
    },
  },
}));

const Button = defineMultiStyleConfig({
  baseStyle: buttonBaseStyle,
  // Available variants:
  variants: {
    primary,
    secondary,
    text,
    pill,
    iconOnly,
    callout,
    noBrand,
  },
  // Default values
  defaultProps: {
    variant: "primary",
  },
});

export default Button;
