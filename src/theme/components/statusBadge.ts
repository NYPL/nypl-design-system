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
import { defineStyle } from "@chakra-ui/system";
import { statusBadgeFontSizeArray } from "../../components/StatusBadge/StatusBadge";

const baseStyle = defineStyle(({ labelFontSize }) => {
  const defaultFontSize = "desktop.body.body2";
  const finalFontSize = statusBadgeFontSizeArray.includes(labelFontSize)
    ? labelFontSize
    : defaultFontSize;

  return {
    alignItems: "center",
    bgColor: "ui.bg.default",
    borderLeft: "4px solid",
    borderColor: "ui.gray.semi-dark",
    borderRadius: "base",
    color: "ui.typography.heading",
    display: "flex",
    fontSize:
      labelFontSize === "desktop.caption" ? "desktop.caption" : finalFontSize,
    fontWeight: "500",
    py: "inset.extranarrow",
    paddingInlineEnd: "inset.default",
    paddingInlineStart: ".75rem",
    width: "fit-content",
    _dark: {
      backgroundColor: "dark.ui.bg.default",
      borderColor: "dark.ui.border.default",
      color: "dark.ui.typography.heading",
    },
  };
});
// Type variants
export const neutral = defineStyle({
  borderColor: "ui.gray.dark",
  _dark: {
    borderColor: "dark.ui.gray.semi-dark",
  },
});
export const informative = defineStyle({
  bgColor: "ui.link.primary-10",
  borderColor: "ui.link.primary",
  _dark: {
    bgColor: "dark.ui.link.primary-10",
    borderColor: "dark.ui.link.primary",
  },
});
export const positive = defineStyle({
  bgColor: "ui.success.primary-10",
  borderColor: "ui.success.primary",
  _dark: {
    bgColor: "dark.ui.success.primary-10",
    borderColor: "dark.ui.success.primary",
  },
});
export const negative = defineStyle({
  bgColor: "ui.error.primary-10",
  borderColor: "ui.error.primary",
  _dark: {
    bgColor: "dark.ui.error.primary-10",
    borderColor: "dark.ui.error.primary",
  },
});
export const warning = defineStyle({
  bgColor: "ui.warning.primary-10",
  borderColor: "ui.warning.tertiary",
  _dark: {
    bgColor: "dark.ui.warning.primary-10",
    borderColor: "dark.ui.warning.primary",
  },
});
export const recommendation = defineStyle({
  bgColor: "ui.link.tertiary-10",
  borderColor: "ui.link.tertiary",
  _dark: {
    bgColor: "dark.ui.link.tertiary-10",
    borderColor: "dark.ui.link.tertiary",
  },
});

const StatusBadge = defineStyleConfig({
  baseStyle,
  variants: {
    neutral,
    informative,
    positive,
    negative,
    warning,
    recommendation,
  },
});

export default StatusBadge;
