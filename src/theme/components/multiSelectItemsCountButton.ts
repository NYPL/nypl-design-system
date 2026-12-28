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

const MultiSelectItemsCountButton = defineStyleConfig({
  baseStyle: defineStyle(({ isOpen = false }) => ({
    alignItems: "center",
    backgroundColor: "ui.gray.light-cool",
    border: "1px",
    borderRadius: "20px",
    borderColor: isOpen ? "ui.border.hover" : "ui.border.default",
    display: "flex",
    flexShrink: 0,
    fontSize: "desktop.caption",
    justifyContent: "flex-end",
    left: "15px",
    marginRight: "m",
    position: "absolute",
    top: { base: "12px", md: "10px" },
    width: "46px",
    zIndex: 10000,
    py: "xxxs",
    _focus: {
      // Give the count button a higher index so it can be
      // activated when it is focused.
      zIndex: "10001 !important",
    },
    _hover: {
      borderColor: isOpen ? "ui.gray.xx-dark" : "ui.border.hover",
    },
    svg: {
      marginLeft: "xs",
      marginRight: "6px",
      marginTop: "0",
    },
    _disabled: {
      color: "ui.gray.medium",
      backgroundColor: "ui.disabled.secondary",
      borderColor: "ui.disabled.primary",
      opacity: "1",
      pointerEvents: "none",
      svg: {
        fill: "ui.gray.medium",
      },
      _dark: {
        backgroundColor: "dark.ui.bg.default",
        borderColor: "dark.ui.disabled.secondary",
        color: "dark.ui.disabled.secondary",
        svg: {
          fill: "dark.ui.disabled.secondary",
        },
      },
    },
    _dark: {
      backgroundColor: "dark.ui.bg.hover",
      borderColor: isOpen ? "dark.ui.border.hover" : "dark.ui.border.default",
      svg: {
        fill: "dark.ui.typography.heading",
      },
      _hover: {
        borderColor: isOpen ? "ui.white" : "dark.ui.border.hover",
      },
    },
  })),
});

export default MultiSelectItemsCountButton;
