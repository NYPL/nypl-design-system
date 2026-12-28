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

import { NotificationVariants } from "../../components/Notification/Notification";
import { createMultiStyleConfigHelpers } from "@chakra-ui/styled-system";
import { StyleFunctionProps } from "@chakra-ui/system";

interface NotificationContentBaseStyle extends StyleFunctionProps {
  alignText: boolean;
  isCentered: boolean;
  notificationHeading: string;
  variant: NotificationVariants;
  showIcon: boolean;
}

const { defineMultiStyleConfig, definePartsStyle } =
  createMultiStyleConfigHelpers(["content"]);

const baseStyle = definePartsStyle(
  ({
    isCentered,
    notificationHeading,
    variant,
    showIcon,
  }: NotificationContentBaseStyle) => {
    return {
      display: "flex",
      justifyContent: "center",
      content: {
        color: variant === "warning" ? "ui.error.primary" : "currentColor",
        paddingStart:
          !isCentered && showIcon ? (notificationHeading ? "l" : "xs") : "0",
        pt: !isCentered ? "xxs" : "0",
        w: "100%",
        _dark: {
          borderLeftColor:
            variant === "standard"
              ? "ui.status.primary"
              : variant === "announcement"
              ? "dark.ui.success.primary"
              : "dark.ui.error.primary",
          borderLeftStyle: !isCentered ? "solid" : "none",
          borderLeftWidth: "2px",
          marginTop: "0",
          paddingStart: !isCentered ? "xs" : "0",
          color: "dark.ui.typography.body",
          ml:
            !isCentered && showIcon ? (notificationHeading ? "l" : "xs") : "0",
        },
        // Links should always be underlined, and always be black if the
        // color mode is light.
        a: {
          color: "ui.black",
          textDecoration: "underline",
          _dark: {
            color: "dark.ui.link.primary",
            _hover: {
              color: "dark.ui.link.secondary",
            },
          },
        },
      },
    };
  }
);

const NotificationContent = defineMultiStyleConfig({
  baseStyle,
});

export default NotificationContent;
