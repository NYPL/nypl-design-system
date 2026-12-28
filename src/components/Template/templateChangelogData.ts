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
    date: "2025-11-20",
    version: "4.1.0",
    type: "Bug Fix",
    affects: ["Styles"],
    notes: [
      "Removes an explicit color style assignment that was mistakenly overriding the global color styles.",
    ],
  },
  {
    date: "2025-09-11",
    version: "4.0.1",
    type: "Update",
    affects: ["Styles"],
    notes: [
      "Fixes a spacing issue seen in the `TemplateBreakout` component by changing how internal padding is applied to the `TemplateContent`, `TemplateFull`, `TemplateMain`, and `TemplateSidebar` components.",
    ],
  },
  {
    date: "2025-08-11",
    version: "4.0.0",
    type: "Update",
    affects: ["Functionality", "Styles"],
    notes: [
      "Major update to component and styles based on the Template TAD. Updates include simplified code and exported components, responsive sidebar and spacing, and accomodations for content needing a narrower container.",
      "Extends prop interface to include Chakra props or HTML attributes.",
      "Updates the className `reservoir-template-content` and `reservoir-template-sidebar` to `ds-template-content` and `ds-template-sidebar` to align with the new naming convention.",
      "Adds `data-testid` value of `ds-template` to the parent element.",
    ],
  },
  {
    date: "2024-12-05",
    version: "3.5.0",
    type: "Bug Fix",
    affects: ["Styles"],
    notes: [
      "Adjusts padding to fix an issue where focus indicators were being cut off in the primary content section.",
    ],
  },
  {
    date: "2024-10-02",
    version: "3.4.0",
    type: "Update",
    affects: ["Styles"],
    notes: [
      "Updates the styles to better accommodate the horizontal scrolling in the `Table` component.",
    ],
  },
  {
    date: "2024-05-09",
    version: "3.1.2",
    type: "Update",
    affects: ["Functionality", "Accessibility"],
    notes: ["Adds `id` prop."],
  },
  {
    date: "2024-03-14",
    version: "3.0.0",
    type: "Update",
    affects: ["Styles"],
    notes: ["Chakra 2.8 update."],
  },
];
