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

import { activeFocus } from "../components/global";

/**
 * These rules affect all the global elements on the `body` element of the
 * page when the `DSProvider` component is used.
 */
const global = {
  // styles for the `body` element
  body: {
    boxSizing: "border-box",
    bg: "ui.white",
    color: "ui.typography.body",
    fontFamily: "body",
    fontSize: "desktop.body.body1",
    fontWeight: "body.body1",
    lineHeight: "1.5",
    overflowX: "hidden",
    _dark: {
      bg: "dark.ui.bg.page",
      color: "dark.ui.typography.body",
    },
  },
  // styles for the `a` element
  a: {
    color: "ui.link.primary",
  },
  b: {
    fontWeight: "bold",
  },
  strong: {
    fontWeight: "bold",
  },
  svg: {
    display: "inline",
  },
  "button, select, input, textarea": {
    "&:not([disabled])": {
      _focus: { ...activeFocus(), zIndex: 9999 },
    },
  },
  "iframe, [tabindex], [href], [contentEditable='true']": {
    _focus: activeFocus(),
  },
  // p: textMargin,
  // ul: textMargin,
  // ol: textMargin,
  "*, *::before, &::after": {
    boxSizing: "inherit",
  },
  ".chakra-modal__content-container": {
    zIndex: "999999 !important",
  },
  ".chakra-modal__overlay": {
    zIndex: "999999 !important",
  },
};

export default global;
