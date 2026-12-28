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

import { defineStyleConfig, StyleFunctionProps } from "@chakra-ui/react";
import { defineStyle } from "@chakra-ui/system";

interface HorizontalRuleBaseStyle extends StyleFunctionProps {
  align: string;
}

const HorizontalRule = defineStyleConfig({
  baseStyle: defineStyle((props: HorizontalRuleBaseStyle) => ({
    bg: "ui.bg.hover",
    border: "0",
    height: "2px",
    marginStart: props.align === "left" ? 0 : "auto",
    marginEnd: props.align === "right" ? 0 : "auto",
    _dark: {
      bg: "dark.ui.bg.active",
    },
  })),
});

export default HorizontalRule;
