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
import { checkboxRadioGroupStyles, labelLegendText } from "./global";
import { screenreaderOnly } from "./globalMixins";

const { defineMultiStyleConfig, definePartsStyle } =
  createMultiStyleConfigHelpers(["helperErrorText", "label", "legend"]);

const RadioGroup = defineMultiStyleConfig({
  baseStyle: definePartsStyle(
    ({ isFullWidth = false, isLegendHidden = false }) => ({
      spanLegend: {
        ...labelLegendText,
        display: "block",
        mb: "legend.default",
        ...(isLegendHidden ? screenreaderOnly() : {}),
      },
      ...checkboxRadioGroupStyles(isFullWidth),
    })
  ),
});

export default RadioGroup;
