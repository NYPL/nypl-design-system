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

// This function creates a set of function that helps us
// create multipart component styles.
const { defineMultiStyleConfig, definePartsStyle } =
  createMultiStyleConfigHelpers([
    "modalBody",
    "modalHeader",
    "modalFooter",
    "modalCloseButton",
  ]);

const FilterBarPopup = defineMultiStyleConfig({
  baseStyle: definePartsStyle({
    width: "full",
    modalBody: {
      _dark: {
        background: "dark.ui.bg.page",
      },
    },
    modalHeader: {
      bg: "ui.bg.default",
      borderBottom: "1px solid",
      borderColor: "ui.border.default",
      _dark: {
        background: "dark.ui.bg.default",
        borderBottom: "1px solid",
        borderColor: "dark.ui.border.default",
      },
    },
    modalFooter: {
      bg: "ui.bg.default",
      borderTop: "1px solid",
      borderColor: "ui.border.default",
      _dark: {
        background: "dark.ui.bg.default",
        borderTop: "1px solid",
        borderColor: "dark.ui.border.default",
        color: "dark.ui.typography.heading",
      },
    },
    modalCloseButton: {
      mt: "8px",
    },
  }),
});

export default FilterBarPopup;
