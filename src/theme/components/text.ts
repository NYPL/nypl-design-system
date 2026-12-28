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

import { defineStyleConfig } from "@chakra-ui/react";
import { defineStyle, StyleFunctionProps } from "@chakra-ui/system";

interface TextBaseStyle extends Partial<StyleFunctionProps> {
  isBold?: boolean;
  isItalic?: boolean;
  isCapitalized?: boolean;
  isUppercase?: boolean;
  isLowercase?: boolean;
  variant?: string;
}

const baseStyle = defineStyle(
  ({
    isBold,
    isItalic,
    isCapitalized,
    isUppercase,
    isLowercase,
    variant,
  }: TextBaseStyle) => {
    const fontWeight = isBold
      ? variant === "tag" || variant === "mini" || variant === "caption"
        ? "medium"
        : "bold"
      : null;
    const fontStyle = isItalic ? "italic" : null;
    const textTransform = isCapitalized
      ? "capitalize"
      : isUppercase
      ? "uppercase"
      : isLowercase
      ? "lowercase"
      : null;

    return {
      fontStyle: fontStyle,
      fontWeight: fontWeight,
      textTransform: textTransform,
    };
  }
);

const variants = {
  default: defineStyle({}),
  body1: defineStyle({}),
  body2: defineStyle({
    fontSize: "desktop.body.body2",
  }),
  caption: defineStyle({
    fontSize: "desktop.caption",
    fontWeight: "caption",
  }),
  overline1: defineStyle({
    fontSize: "desktop.overline.overline1",
    fontWeight: "overline.overline1",
    lineHeight: 1,
    textTransform: "uppercase",
  }),
  overline2: defineStyle({
    fontSize: "desktop.overline.overline2",
    fontWeight: "overline.overline2",
    lineHeight: 1,
    textTransform: "uppercase",
  }),
  subtitle1: defineStyle({
    fontSize: {
      base: "mobile.subtitle.subtitle1",
      md: "desktop.subtitle.subtitle1",
    },
    fontWeight: "subtitle.subtitle1",
    lineHeight: 1.35,
  }),
  subtitle2: defineStyle({
    fontSize: {
      base: "mobile.subtitle.subtitle2",
      md: "desktop.subtitle.subtitle2",
    },
    fontWeight: "subtitle.subtitle2",
    lineHeight: 1.4,
  }),
};

const Text = defineStyleConfig({
  baseStyle,
  variants,
});

export default Text;
