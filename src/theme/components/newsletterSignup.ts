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
import { StyleFunctionProps } from "@chakra-ui/system";
import { HighlightColorTypes } from "../../components/NewsletterSignup/NewsletterSignup";

interface NewsLetterStyleProps extends StyleFunctionProps {
  highlightColor: HighlightColorTypes;
}

const { defineMultiStyleConfig, definePartsStyle } =
  createMultiStyleConfigHelpers(["pitch", "privacy", "action"]);

const NewsletterSignup = defineMultiStyleConfig({
  baseStyle: definePartsStyle(({ highlightColor }: NewsLetterStyleProps) => ({
    borderWidth: { base: "0px 1px 1px 1px", md: "1px 1px 1px 0px" },
    width: "100%",
    pitch: {
      bg: "ui.bg.default",
      borderLeftColor: {
        md: highlightColor,
      },
      borderTopColor: {
        base: highlightColor,
        md: "ui.border.default",
      },
      borderWidth: { base: ".5rem 0px 0px 0px", md: "0px 0px 0px .5rem" },
      gap: "xs",
      justifyContent: "center",
      width: { base: "100%", md: "50%" }, // It's a two-column layout >md
      _dark: {
        bg: "dark.ui.bg.default",
        borderTopColor: { md: "dark.ui.border.default" },
        borderLeftColor: {
          md: `dark.${highlightColor}`,
        },
      },
      padding: {
        base: "var(--nypl-space-s) var(--nypl-space-l) var(--nypl-space-l) var(--nypl-space-l)",
        md: "l",
        lg: "var(--nypl-space-l) var(--nypl-space-xxl) var(--nypl-space-l) var(--nypl-space-xl)",
      },
    },
    privacy: {
      fontSize: "desktop.caption",
      fontWeight: "caption",
    },
    action: {
      justifyContent: "center",
      padding: { base: "l", lg: "var(--nypl-space-l) var(--nypl-space-xxl)" },
      width: { base: "100%", md: "50%" }, // It's a two-column layout >md
    },
    form: {
      width: "100%",
    },
    // Alter the styles of the underlying Form component
    ".ds-newslettersignup-form > div": {
      // The button is 78px wide and must sit to the right of the input field >lg.
      gridTemplateColumns: { base: null, lg: "1fr 78px" },
      gap: { base: "s", lg: "xs" },
    },
    button: {
      // Align Button with Input field
      marginTop: { base: null, lg: "25px" },
      height: "40px",
    },
  })),
});

export default NewsletterSignup;
