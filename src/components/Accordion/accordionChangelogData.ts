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

/** This data is used to populate the ComponentChangelogTable component.
 *
 * date: string (when adding new entry during development, set value as "Prerelease")
 * version: string (when adding new entry during development, set value as "Prerelease")
 * type: "Bug Fix" | "New Feature" | "Update";
 * affects: array["Accessibility" | "Documentation" | "Functionality" | "Styles"];
 * notes: array (will render as a bulleted list, add one array element for each list element)
 */
import { ChangelogData } from "../../utils/ComponentChangelogTable";

export const changelogData: ChangelogData[] = [
  {
    date: "2026-10-28",
    version: "4.5.3",
    type: "Update",
    affects: ["Documentation", "Functionality"],
    notes: ["Adds the `onToggle` prop."],
  },
  {
    date: "2026-08-07",
    version: "4.4.2",
    type: "Update",
    affects: ["Documentation", "Functionality", "Styles"],
    notes: ["Adds the `isDisabled` prop to `AccordionDataProps`"],
  },
  {
    date: "2025-08-11",
    version: "4.0.0",
    type: "Update",
    affects: ["Documentation", "Functionality"],
    notes: [
      "Removes `ariaLabel` prop and instructs developers to use the native HTML attribute instead.",
      "Removes `isDarkMode` in favor of Chakra's `_dark` conditional key.",
      "Replaces positional function arguments with objects for `getIcon` and `getElementsFromData`.",
      "Extends prop definition to include Chakra's `BoxProps`",
      "Renames `accordionType` to `variant`.",
      "Updates the internal use of ids to reduce `undefined` ids in the DOM.",
      "Removes the internal `accordion-icon` class in the Icon component.",
      "Adds `data-testid` value of `ds-accordion` to the parent element.",
    ],
  },
  {
    date: "2025-02-21",
    version: "3.5.4",
    type: "Update",
    affects: ["Styles"],
    notes: [
      "Fixes styles including padding, active hover state, and double-border issue.",
    ],
  },
  {
    date: "2024-07-03",
    version: "3.1.7",
    type: "Update",
    affects: ["Accessibility", "Functionality"],
    notes: [
      "Adds logic to close accordion when element within panel is focused and 'esc' key is pressed",
    ],
  },
  {
    date: "2024-05-23",
    version: "3.1.4",
    type: "Update",
    affects: ["Accessibility", "Functionality"],
    notes: [
      "Adds logic to close accordion when accordion button is focused and 'esc' key is pressed",
    ],
  },
  {
    date: "2024-03-14",
    version: "3.0.0",
    type: "Update",
    affects: ["Accessibility", "Functionality"],
    notes: [
      "Chakra 2.8 update.",
      "Added the ariaLabel and buttonInteractionRef prop.",
    ],
  },
];
