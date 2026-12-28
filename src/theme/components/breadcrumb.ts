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

import { defineStyleConfig } from "@chakra-ui/react";
import { defineStyle } from "@chakra-ui/system";
import {
  customFocusColor,
  responsiveSpacing,
  screenreaderOnly,
} from "./global";

// Variant styling
const blogs = defineStyle({
  bg: "section.blogs.secondary",
  color: "ui.black",
  _dark: {
    bg: "dark.section.blogs.secondary",
  },
  a: {
    _hover: {
      color: "ui.gray.xx-dark",
    },
    _dark: {
      _hover: {
        color: "dark.ui.typography.heading",
      },
    },
    _focus: customFocusColor("ui.black", "dark.ui.typography.body"),
  },
  "li:last-child": {
    ".chakra-breadcrumb__link": {
      _hover: {
        // Override the default hover color.
        color: "ui.black",
      },
    },
  },
  svg: {
    fill: "ui.black",
  },
});
const booksAndMore = defineStyle({
  bg: "section.books-and-more.secondary",
  _dark: {
    bg: "dark.section.books-and-more.secondary",
  },
});
const brand = defineStyle({
  bg: "brand.secondary",
  _dark: {
    bg: "dark.brand.secondary",
  },
});
const connect = defineStyle({
  bg: "section.connect.secondary",
  _dark: {
    bg: "dark.section.connect.secondary",
  },
});
const digitalCollections = defineStyle({
  bg: "ui.gray.light-cool",
  color: "ui.black",
  _dark: {
    bg: "ui.gray.xx-dark",
  },
  a: {
    _hover: {
      color: "ui.gray.xx-dark",
    },
    _dark: {
      _hover: {
        color: "ui.white",
      },
    },
    _focus: customFocusColor("ui.black", "dark.ui.typography.body"),
  },
  "li:last-child": {
    ".chakra-breadcrumb__link": {
      _hover: {
        color: "ui.gray.xx-dark",
      },
      _dark: {
        _hover: {
          color: "ui.white",
        },
      },
    },
  },
  svg: {
    fill: "ui.black",
    _dark: {
      fill: "ui.white",
    },
  },
});
const education = defineStyle({
  bg: "section.education.secondary",
  _dark: {
    bg: "dark.section.education.secondary",
  },
});
const locations = defineStyle({
  bg: "section.locations.primary",
  _dark: {
    bg: "dark.section.locations.primary",
  },
});
const research = defineStyle({
  bg: "section.research.secondary",
  _dark: {
    bg: "dark.section.research.secondary",
  },
});
const whatsOn = defineStyle({
  bg: "section.whats-on.secondary",
  _dark: {
    bg: "dark.section.whats-on.secondary",
  },
});

const Breadcrumb = defineStyleConfig({
  baseStyle: defineStyle({
    bg: "ui.black",
    color: "ui.white",
    fontSize: "desktop.breadcrumbs.default",
    fontWeight: "breadcrumbs.default",
    paddingBottom: "xs",
    paddingTop: "xs",
    _dark: {
      bg: "dark.ui.bg.hover",
      color: "dark.ui.typography.heading",
    },
    ol: {
      alignItems: { base: "center", md: "unset" },
      display: { base: "flex", md: "block" },
      margin: "auto",
      maxWidth: "1280px",
      paddingStart: responsiveSpacing.padding,
      paddingEnd: responsiveSpacing.padding,
    },
    a: {
      _visited: { color: "unset" },
      _hover: {
        color: "ui.gray.light-cool",
        textDecoration: "none",
      },
      _focus: customFocusColor("ui.white", "dark.ui.typography.heading"),
    },
    "li:last-child": {
      fontWeight: {
        base: "breadcrumbs.default",
        md: "breadcrumbs.lastChild",
      },
      ".chakra-breadcrumb__link": {
        _hover: {
          // Override the default hover color.
          color: "ui.white",
          cursor: "default",
          textDecoration: "none",
        },
        _dark: {
          _hover: {
            color: "dark.ui.typography.heading",
          },
        },
      },
      ".icon": {
        display: "none",
      },
    },
    "li:not(:last-child)": {
      display: { base: "none", md: "inline-block" },
      a: {
        marginEnd: { base: "xs", md: "0" },
        display: { base: "flex", md: "unset" },
      },
      ".icon": {
        display: { base: "inline", md: "none" },
      },
      "span:not(.ds-breadcrumbs-link-label)": {
        marginInlineEnd: "xxs",
        marginInlineStart: "xxs",
        ...screenreaderOnly(true),
      },
    },
    "li:nth-last-of-type(2)": {
      display: "inline-block",
      span: screenreaderOnly(true),
    },
  }),
  // Available variants:
  variants: {
    blogs,
    booksAndMore,
    brand,
    connect,
    digitalCollections,
    education,
    locations,
    research,
    whatsOn,
  },
});

export default Breadcrumb;
