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
    date: "2025-08-11",
    version: "4.0.0",
    type: "Update",
    affects: ["Functionality", "Styles"],
    notes: [
      "Replaces the error thrown with a console.warn.",
      "Changes theme name from `CustomBreadcrumbs` to `ReservoirBreadcrumbs` for consistency.",
      "Replaces positional function arguments with objects for `tooltipWrapperOrText` and `getElementsFromData`.",
      "Removes explicit `className` prop as interface can be extended to include Chakra prop or HTML attribute types.",
      "Renames `breadcrumbsType` to `variant`.",
      "Updates the internal use of ids to reduce `undefined` ids in the DOM.",
      "Updates the internal `breadcrumb-label` class to `ds-breadcrumbs-link-label`.",
      "Removes the internal `breadcrumbs-icon` class in the Icon component.",
      "Adds `data-testid` value of `ds-breadcrumbs` to the parent element.",
    ],
  },
  {
    date: "2025-01-30",
    version: "3.5.3",
    type: "Update",
    affects: ["Styles", "Accessibility"],
    notes: [
      "Updates arrow to be center aligned vertically.",
      "Adds screenreaderOnly styles to span inside breadcrumb so link has descriptive text on mobile.",
    ],
  },
  {
    date: "2024-08-29",
    version: "3.3.0",
    type: "Update",
    affects: ["Functionality"],
    notes: [
      "Adds `customLinkComponent` and `linkProps` props to allow clientside routing.",
    ],
  },
  {
    date: "2024-07-03",
    version: "3.1.7",
    type: "Update",
    affects: ["Styles"],
    notes: ["Adds `digitalCollections` color variant."],
  },
  {
    date: "2024-03-14",
    version: "3.0.0",
    type: "Update",
    affects: ["Styles"],
    notes: ["Chakra 2.8 update."],
  },
  {
    date: "2024-02-22",
    version: "2.1.6",
    type: "Update",
    affects: ["Styles"],
    notes: ["Updates focus ring color to match color of text."],
  },
];
