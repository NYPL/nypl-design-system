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

// This function creates a set of function that helps us
// create multipart component styles.
const { defineMultiStyleConfig, definePartsStyle } =
  createMultiStyleConfigHelpers(["base", "inside"]);

const fourByThree = definePartsStyle({
  inside: {
    paddingBottom: "75%",
  },
});

const square = definePartsStyle({
  inside: {
    paddingBottom: "100%",
  },
});

const invalid = definePartsStyle({
  base: {
    backgroundColor: "ui.gray.light-cool",
    border: "1px solid",
    borderColor: "ui.border.default",
    height: "auto",
    padding: "s",
    _dark: {
      bg: "dark.ui.bg.default",
      border: "1px solid",
      borderColor: "dark.ui.border.default",
    },
  },
});

const VideoPlayer = defineMultiStyleConfig({
  baseStyle: definePartsStyle({
    base: {
      iframe: {
        height: "100%",
        left: "0",
        margin: "auto",
        position: "absolute",
        top: "0",
        width: "100%",
      },
    },
    inside: {
      height: "0",
      overflow: "hidden",
      paddingBottom: "56.25%",
      position: "relative",
    },
  }),
  variants: {
    fourByThree,
    invalid,
    square,
  },
});

export default VideoPlayer;
