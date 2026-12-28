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
    date: "2026-12-07",
    version: "4.6.2",
    type: "Update",
    affects: ["Styles"],
    notes: [
      "Enforces the listAlignment so the menu isn't flipped/shifted by the viewport.",
    ],
  },
  {
    date: "2026-12-02",
    version: "4.6.1",
    type: "Update",
    affects: ["Styles"],
    notes: [
      "Fixes the position so the menu is not clipped by its parent container.",
    ],
  },
  {
    date: "2026-09-21",
    version: "4.5.1",
    type: "Update",
    affects: ["Functionality", "Styles"],
    notes: [
      "Adds the `isDisabled` prop and associated styling to the action menu item.",
    ],
  },
  {
    date: "2025-09-11",
    version: "4.0.1",
    type: "Update",
    affects: ["Functionality", "Accessibility"],
    notes: [
      "Adds `labelAsAriaLabel` prop to override incorrect ARIA labels on the button.",
    ],
  },
  {
    date: "2025-08-11",
    version: "4.0.0",
    type: "Update",
    affects: ["Functionality"],
    notes: [
      "Removes explicit `className` prop as interface can be extended to include Chakra prop or HTML attribute types.",
      "Updates the internal use of ids to reduce `undefined` ids in the DOM.",
      "Removes the explicit `className` prop in favor of `rest`.",
      "Moves the `rest` prop to the parent Box component.",
      "Adds `data-testid` value of `ds-menu` to the parent element.",
    ],
  },
  {
    date: "2025-04-10",
    version: "3.6.0",
    type: "Update",
    affects: ["Styles"],
    notes: ["Sets the font weight for the `group` headings to `bold`."],
  },
  {
    date: "2025-02-13",
    version: "3.5.4",
    type: "Update",
    affects: ["Styles"],
    notes: [
      "Sets the line height to 1.5 for menu options.",
      "Fixes the rounded styles for menu option images.",
    ],
  },
  {
    date: "2024-08-29",
    version: "3.3.0",
    type: "Update",
    affects: ["Functionality", "Styles"],
    notes: ["Adds new `showSelectionAsLabel` prop, updates `aria-label`s."],
  },
  {
    date: "2024-03-14",
    version: "3.0.0",
    type: "Update",
    affects: ["Styles"],
    notes: ["Chakra 2.8 update."],
  },
];
