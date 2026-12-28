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
import { StyleFunctionProps } from "@chakra-ui/system";

import { SectionTypes } from "../../helpers/types";
import { getSectionColors } from "../../utils/getSectionColors";
import { defaultElementSizes } from "./global";

interface MenuStyleProps extends StyleFunctionProps {
  highlightColor: SectionTypes;
  showBorder: boolean;
  showLabel: boolean;
}

// This function creates a set of function that helps us
// create multipart component styles.
const { defineMultiStyleConfig, definePartsStyle } =
  createMultiStyleConfigHelpers([
    "groupItem",
    "actionItem",
    "dividerItem",
    "selected",
    "menuButton",
    "menuList",
  ]);

const Menu = defineMultiStyleConfig({
  baseStyle: definePartsStyle(
    ({ highlightColor = "blogs", showBorder, showLabel }: MenuStyleProps) => {
      // TO-DO: Change this to explicit color variants.
      const sectionColor = getSectionColors({
        type: highlightColor,
        colorValue:
          highlightColor === "blogs" || highlightColor === "research"
            ? "secondary"
            : "primary",
      });
      const lightSectionColor = `${sectionColor}-05`;
      const darkSectionColor = `dark.${sectionColor}-10`;
      return {
        groupItem: {
          paddingY: "xs",
          paddingX: "s",
          lineHeight: "18px",
          fontWeight: "bold",
          fontSize: "desktop.caption",
          textColor: "ui.typography.heading",
          margin: "0px",
          _dark: {
            textColor: "dark.ui.typography.body",
            bg: "dark.ui.bg.default",
          },
        },
        dividerItem: {
          margin: "0px",
          _dark: {
            textColor: "dark.ui.typography.body",
            bg: "dark.ui.bg.default",
          },
        },
        actionItem: {
          fontSize: "desktop.body.body2",
          fontWeight: "body.body2",
          lineHeight: "1.5",
          outline: "none !important",
          paddingX: "s",
          paddingY: "xs",
          textColor: "ui.typography.body",
          _hover: {
            bg: "ui.bg.hover",
            fontWeight: "medium",
          },
          _focus: {
            bg: "ui.bg.hover",
            fontWeight: "medium",
          },
          _disabled: {
            textColor: "ui.gray.semi-dark",
            fontStyle: "italic",
            cursor: "not-allowed",
            svg: {
              fill: "ui.disabled.primary",
            },
            img: {
              opacity: 0.4,
            },
            _hover: {
              bg: "transparent",
              fontWeight: "body.body2",
            },
          },
          _dark: {
            bg: "dark.ui.bg.default",
            textColor: "dark.ui.typography.body",
            "> div > svg": {
              fill: "dark.ui.typography.body",
            },
            _hover: {
              bg: "dark.ui.bg.active",
              fontWeight: "medium",
              textColor: "dark.ui.typography.heading",
            },
            _focus: {
              bg: "dark.ui.bg.active",
              fontWeight: "medium",
              textColor: "dark.ui.typography.heading",
            },
            _disabled: {
              textColor: "ui.gray.semi-dark",
              _hover: {
                bg: "dark.ui.bg.default",
                fontWeight: "body.body2",
              },
            },
          },
        },
        selected: {
          fontWeight: "medium",
          borderLeftColor:
            highlightColor === "blogs"
              ? "dark.ui.border.default"
              : highlightColor === "whatsOn"
              ? "dark.section.whatsOn.primary"
              : sectionColor,
          textColor:
            highlightColor === "blogs" || highlightColor === "connect"
              ? "ui.typography.heading"
              : sectionColor,
          borderWidth: "0px 0px 0px 2px",
          background:
            highlightColor === "blogs" ? "ui.bg.default" : lightSectionColor,
          _dark: {
            textColor: "dark.ui.typography.heading",
            _hover: {
              textColor: "dark.ui.typography.heading",
              fontWeight: "medium",
              background:
                highlightColor === "blogs" ? "ui.bg.hover" : lightSectionColor,
            },
            _focus: {
              textColor: "dark.ui.typography.heading",
              fontWeight: "medium",
              bg: "dark.ui.bg.active",
            },
            background:
              highlightColor === "whatsOn" || highlightColor === "blogs"
                ? "dark.ui.bg.hover"
                : darkSectionColor,
          },
        },
        menuButton: {
          minHeight: {
            base: defaultElementSizes.mobileFieldHeight,
            md: "40px",
          },
          minWidth: { base: defaultElementSizes.mobileFieldHeight, md: "40px" },
          whiteSpace: "nowrap",
          paddingY: showLabel ? "xs" : "unset",
          paddingX: showLabel ? "s" : "unset",
          borderRadius: "2px",
          fontSize: "desktop.button.default",
          textColor: showBorder ? "ui.typography.heading" : "ui.link.primary",
          border: showBorder ? "1px solid" : "unset",
          borderColor: "ui.border.default",
          _hover: {
            bg: "ui.link.primary-05",
            textColor: showBorder
              ? "ui.typography.heading"
              : "ui.link.secondary",
            borderColor: "ui.border.hover",
            "> span > svg ": {
              fill: showBorder
                ? "ui.typography.heading"
                : showLabel
                ? "ui.link.secondary"
                : "ui.black",
            },
          },
          _active: {
            bg: "ui.link.primary-05",
            textColor: showBorder
              ? "ui.typography.heading"
              : "ui.link.secondary",
            borderColor: "ui.border.hover",
            "> span > svg ": {
              fill: showBorder
                ? "ui.typography.heading"
                : showLabel
                ? "ui.link.secondary"
                : "ui.black",
            },
          },

          "> span ": {
            alignItems: showLabel ? undefined : "center",
            display: showLabel ? undefined : "flex",
            justifyContent: showLabel ? undefined : "center",
          },
          "> span > svg ": {
            fill: showBorder
              ? "ui.typography.heading"
              : showLabel
              ? "ui.link.primary"
              : "ui.typography.heading",
          },
          _dark: {
            textColor: showBorder
              ? "dark.ui.typography.heading"
              : "dark.ui.link.primary",
            borderColor: showBorder ? "dark.ui.border.default" : "unset",
            _hover: {
              bg: "dark.ui.link.primary-10",
              borderColor: showBorder ? "dark.ui.border.hover" : "unset",
              textColor: showBorder
                ? "dark.ui.typography.heading"
                : "dark.ui.link.secondary",
            },
            _active: { bg: "dark.ui.link.primary-10" },
            "> span > svg": {
              fill: "dark.ui.typography.heading",
            },
          },
        },
        menuList: {
          minWidth: "200px",
          outline: "0px",
          maxWidth: "300px",
          padding: "0px",
          borderRadius: "2px",
          border: "1px solid",
          borderColor: "ui.gray.light-cool",
          _dark: {
            borderColor: "dark.ui.border-default",
            bgColor: "dark.ui.bg.default",
          },
          boxShadow: "none",
          overflowY: "auto",
          maxHeight: "320px",
        },
      };
    }
  ),
});

export default Menu;
