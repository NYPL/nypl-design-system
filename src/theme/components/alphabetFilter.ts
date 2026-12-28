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

import { defaultElementSizes } from "./global";
import { createMultiStyleConfigHelpers } from "@chakra-ui/styled-system";

const { defineMultiStyleConfig, definePartsStyle } =
  createMultiStyleConfigHelpers(["button"]);

const AlphabetFilter = defineMultiStyleConfig({
  baseStyle: definePartsStyle({
    button: {
      minWidth: { base: defaultElementSizes.mobileFieldHeight, md: "auto" },
      height: { base: defaultElementSizes.mobileFieldHeight, md: "auto" },
      padding: "1px 4px",
      margin: "2px 1px",
      fontSize: {
        base: "mobile.subtitle.subtitle1",
        md: "desktop.subtitle.subtitle1",
      },
      lineHeight: "1",
      _last: {
        fontSize: "desktop.button.default",
        fontWeight: "normal",
        px: { base: "s", md: "xs" },
        py: { base: null, md: "xxs" },
        whiteSpace: "nowrap",
      },
      _disabled: {
        color: "ui.gray.medium",
        cursor: "not-allowed",
      },
    },
  }),
});

export default AlphabetFilter;
