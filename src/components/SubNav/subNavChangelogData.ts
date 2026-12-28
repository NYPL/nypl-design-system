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
    date: "2026-12-02",
    version: "4.6.1",
    type: "Update",
    affects: ["Styles"],
    notes: [
      "Scopes `SubNavLink` and `SubNavButton` styles so other children elements and components are not affected.",
    ],
  },
  {
    date: "2025-10-08",
    version: "4.0.3",
    type: "Update",
    affects: ["Functionality"],
    notes: ["Adds `as` prop to `SubNavLink`."],
  },
  {
    date: "2025-08-11",
    version: "4.0.0",
    type: "Update",
    affects: ["Functionality"],
    notes: [
      "Removes explicit `className` prop as interface can be extended to include Chakra prop or HTML attribute types.",
      "Removes explicit `children` prop as its not required when React.PropsWithChildren is used.",
      "Replaces `actionBackgroundColorsArray` and `highlightColorsArray` with shared background/highlight colors arrays.",
      "Removes child validation and warning.",
      "Updates the internal use of ids to reduce `undefined` ids in the DOM.",
      "Updates the className `selectedItem` to `ds-subNav-selectedItem` to align with the new naming convention.",
      "Removes the explicit `className` prop in favor of `rest`.",
      "Adds `data-testid` value of `ds-subNav` to the parent element.",
    ],
  },
  {
    date: "2025-04-24",
    version: "3.6.1",
    type: "Update",
    affects: ["Styles"],
    notes: ["Added dark mode color styles."],
  },
  {
    date: "2024-12-05",
    version: "3.5.0",
    type: "New Feature",
    affects: ["Documentation", "Functionality"],
    notes: ["Added the `SubNav` component."],
  },
];
