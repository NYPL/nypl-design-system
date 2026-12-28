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

const { defineMultiStyleConfig, definePartsStyle } =
  createMultiStyleConfigHelpers(["container", "button", "panel"]);

const containerStyles = {
  border: "none",
  width: "100%",
  _dark: {
    bg: "dark.ui.bg.default",
    borderColor: "dark.ui.border.default",
  },
};
const buttonStyles = {
  borderWidth: "1px",
  " > span ": {
    display: "flex",
    alignItems: "center",
    minHeight: "21px",
  },
  color: "ui.typography.heading",
  fontWeight: "medium",
  svg: {
    marginStart: "s",
  },
  _dark: {
    bg: "dark.ui.bg.default",
    color: "dark.ui.typography.heading",
  },
  _disabled: {
    opacity: 1,
    color: "ui.gray.dark",
    _dark: {
      color: "dark.ui.disabled.primary",
    },
  },
};
const panelStyles = {
  padding: "s",
  borderLeftWidth: "1px",
  borderRightWidth: "1px",
  borderBottomWidth: "1px",
  _dark: {
    bg: "dark.ui.bg.default",
    color: "dark.ui.typography.body",
    borderColor: "dark.ui.border.default",
  },
};

const Accordion = defineMultiStyleConfig({
  baseStyle: definePartsStyle({
    container: containerStyles,
    button: buttonStyles,
    panel: panelStyles,
  }),
});

export default Accordion;
