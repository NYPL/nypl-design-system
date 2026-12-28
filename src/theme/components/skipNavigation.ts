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

const SkipNavigation = defineStyleConfig({
  baseStyle: defineStyle({
    ul: {
      margin: "0",
    },
    // Don't display links by default...
    a: {
      backgroundColor: "ui.white",
      height: "1px",
      left: "-10000px",
      overflow: "hidden",
      position: "absolute",
      top: "auto",
      width: "1px",
      // Only display when the user focuses on the links.
      _focus: {
        height: "auto",
        left: "1rem",
        paddingX: "inset.narrow",
        paddingY: "inset.extranarrow",
        top: "1rem",
        width: "auto",
      },
      _dark: {
        backgroundColor: "dark.ui.bg.page",
      },
    },
  }),
});

export default SkipNavigation;
