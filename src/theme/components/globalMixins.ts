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

/**
 * These objects are also SCSS mixins but are now JS objects in the
 * context of css-in-js and the custom NYPL-theme.
 */

/**
 * If the element that should be visually hidden should only be hidden on
 * small screens, then pass in true for the `isMobileOnly` argument. Otherwise,
 * this will set an element to always be visually hidden regardless of the
 * screen size.
 */
const screenreaderOnly = (isMobileOnly = false) => ({
  clip: "rect(1px, 1px, 1px, 1px)",
  height: { base: "1px", md: isMobileOnly ? "auto" : undefined },
  overflow: "hidden",
  position: {
    base: "absolute !important",
    md: isMobileOnly ? "relative !important" : undefined,
  },
  width: { base: "1px", md: isMobileOnly ? "100%" : undefined },
  wordWrap: "normal",
});
const displayScreenreaderOnly = {
  position: "relative !important",
  height: "auto",
  width: "100%",
};
const wrapperStyles = {
  marginY: "0",
  marginX: "auto",
  maxWidth: "1280px",
  padding: "0",
  width: "100%",
};

export { displayScreenreaderOnly, screenreaderOnly, wrapperStyles };
