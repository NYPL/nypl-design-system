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

/* Retrieves section color values for both light and dark variants.
 *
 * Requires a section type as defined by sectionColorsDataMap. Accepts an
 * optional color preference ("primary" or "secondary") and an optional dark
 * boolean value.
 *
 * @returns An object containing both primary and secondary colors (default) or
 * a string of the value requested in the optional color preference.
 */
import { sectionColorsDataMap, SectionTypes } from "../helpers/types";

type ColorSection = {
  primary: string;
  secondary: string | null;
};
type ColorValue = string;

interface GetSectionColorsProps {
  type: SectionTypes;
  colorValue?: "primary" | "secondary";
  isDark?: boolean;
}

export function getSectionColors({
  type,
  colorValue,
  isDark,
}: GetSectionColorsProps): ColorSection | ColorValue {
  let colorValueOrSection = sectionColorsDataMap[type];

  if (colorValue) {
    colorValueOrSection = isDark
      ? `dark.${colorValueOrSection[colorValue]}`
      : colorValueOrSection[colorValue];
  }
  return colorValueOrSection;
}
