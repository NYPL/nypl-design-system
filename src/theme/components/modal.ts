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
  createMultiStyleConfigHelpers([
    "header",
    "overlay",
    "dialogContainer",
    "dialog",
    "closeButton",
    "body",
    "footer",
  ]);

const Modal = defineMultiStyleConfig({
  baseStyle: definePartsStyle({
    dialog: {
      _dark: {
        bg: "dark.ui.bg.default",
      },
      borderRadius: "4px",
    },
    header: {
      color: "ui.typography.heading",
      fontWeight: "medium",
      _dark: {
        color: "dark.ui.typography.heading",
      },
      paddingTop: "l",
      paddingLeft: "l",
      paddingRight: "l",
      paddingBottom: "s",
      "h2, h3, h4, h5, h6": {
        marginBottom: 0,
      },
    },
    body: {
      _dark: {
        color: "dark.ui.typography.body",
      },
      paddingTop: 0,
      paddingLeft: "l",
      paddingRight: "l",
      paddingBottom: "m",
    },
    footer: {
      paddingTop: 0,
      paddingBottom: "l",
      paddingLeft: "l",
      paddingRight: "l",
    },
    closeButton: {
      marginRight: "-4px",
    },
  }),
});

export default Modal;
