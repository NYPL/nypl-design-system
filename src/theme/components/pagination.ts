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

const { defineMultiStyleConfig, definePartsStyle } =
  createMultiStyleConfigHelpers([
    "link",
    "previousNextElement",
    "disabledElement",
  ]);

const Pagination = defineMultiStyleConfig({
  baseStyle: definePartsStyle({
    display: "flex",
    minWidth: { base: "320px", md: "unset" },
    width: "100%",
    link: {
      lineHeight: "1",
      textDecoration: "none",
      _hover: {
        textDecoration: "none",
      },
      _visited: {
        color: "ui.link.primary",
      },
      _dark: {
        _visited: {
          color: "dark.ui.link.primary",
        },
      },
    },
    ul: {
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      marginBottom: "0",
      justifyItems: "center",
    },
    previousNextElement: {
      alignItems: "center",
      color: "ui.link.primary",
      _hover: {
        textDecoration: "none",
        svg: { fill: "ui.link.secondary" },
        color: "ui.link.secondary",
      },
      _visited: {
        color: "ui.link.primary",
        svg: {
          fill: "ui.link.primary",
        },
      },
      svg: {
        fill: "ui.link.primary",
      },
      _dark: {
        color: "dark.ui.link.primary",
        svg: { fill: "dark.ui.link.primary" },
        _visited: {
          color: "dark.ui.link.primary",
          svg: { fill: "dark.ui.link.primary" },
        },
      },
    },
    disabledElement: {
      color: "ui.disabled.primary",
      pointerEvents: "none",
      svg: { fill: "ui.disabled.primary" },
      _dark: {
        color: "dark.ui.disabled.secondary",
        svg: { fill: "dark.ui.disabled.secondary" },
      },
    },
  }),
});

export default Pagination;
