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

import { baseListStyles, unorderedStyles } from "./list";

const StyledList = defineStyleConfig({
  baseStyle: defineStyle(({ textSize = "default" }) => ({
    fontSize:
      textSize === "caption" || textSize === "default"
        ? `desktop.${textSize}`
        : `desktop.body.${textSize}`,
    ...baseListStyles({ inline: false, noStyling: true }),
    ...unorderedStyles({ noStyling: true }),
  })),
  variants: {
    capped: defineStyle({
      li: {
        borderStart: "1px solid",
        borderEnd: {
          base: "1px solid",
          md: "none",
        },
        borderColor: "ui.border.default",
        my: "xs",
        px: "xs",
      },
      _dark: {
        li: {
          borderColor: "ui.gray.semi-dark",
        },
      },
    }),
  },
});

export default StyledList;
