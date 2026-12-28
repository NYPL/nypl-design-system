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

export const layoutTypesArray = ["column", "row"] as const;
export type LayoutTypes = typeof layoutTypesArray[number];

/* The "Source of Truth" for NYPL's sections.
 *
 * For functionality purposes this list includes section types that are not,
 * technically, sections, but are treated as such, e.g. "brand," and the
 * research libraries.
 *
 * When the dark mode variant for each section is needed, prepend the value with
 * "dark". For example: `dark.${sectionColorsDataMap.blogs.primary}`.
 */
export const sectionColorsDataMap = {
  blogs: {
    primary: "section.blogs.primary",
    secondary: "section.blogs.secondary",
  },
  booksAndMore: {
    primary: "section.books-and-more.primary",
    secondary: "section.books-and-more.secondary",
  },
  brand: {
    primary: "brand.primary",
    secondary: "brand.secondary",
  },
  connect: {
    primary: "section.connect.primary",
    secondary: "section.connect.secondary",
  },
  education: {
    primary: "section.education.primary",
    secondary: "section.education.secondary",
  },
  locations: {
    primary: "section.locations.primary",
    secondary: "section.locations.secondary",
  },
  research: {
    primary: "section.research.primary",
    secondary: "section.research.secondary",
  },
  researchLibraryLpa: {
    primary: "section.research-library.lpa",
    secondary: null,
  },
  researchLibrarySchomburg: {
    primary: "section.research-library.schomburg",
    secondary: null,
  },
  researchLibrarySchwarzman: {
    primary: "section.research-library.schwarzman",
    secondary: null,
  },
  whatsOn: {
    primary: "section.whats-on.primary",
    secondary: "section.whats-on.secondary",
  },
};

export const sectionTypeArray = Object.keys(sectionColorsDataMap);
export type SectionTypes = typeof sectionTypeArray[number];

export const dimensionTypeArray = ["height", "width"] as const;
export type DimensionTypes = typeof dimensionTypeArray[number];
