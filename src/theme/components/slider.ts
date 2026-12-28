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

// This function creates a set of function that helps us
// create multipart component styles.
const { defineMultiStyleConfig, definePartsStyle } =
  createMultiStyleConfigHelpers([
    // Parts based on the Chakra Slider component.
    "container",
    "track",
    "thumb",
    "filledTrack",
    // Custom Parts
    "leftValue",
    "rightValue",
    "textInput",
    "sliderContainer",
  ]);

interface CustomSliderBaseStyle extends StyleFunctionProps {
  isDarkMode: boolean;
  isDisabled: boolean;
  isInvalid: boolean;
  showBoxes: boolean;
  showValues: boolean;
}

// Margins around the static display values.
const staticValues = {
  marginTop: "xs",
  marginBottom: "xs",
  marginEnd: "s",
  marginStart: "0",
};

const CustomSlider = defineMultiStyleConfig({
  baseStyle: definePartsStyle(
    ({
      isDisabled,
      isInvalid,
      showBoxes,
      showValues,
    }: CustomSliderBaseStyle) => {
      const baseColorLight = isDisabled
        ? "ui.disable.primary"
        : isInvalid
        ? "ui.error.primary"
        : "ui.link.primary";

      const baseColorDark = isDisabled
        ? "dark.ui.disable.primary"
        : isInvalid
        ? "dark.ui.error.primary"
        : "dark.ui.link.primary";

      return {
        // Override the default Chakra Slider parts styles.
        container: {
          display: "flex",
          alignItems: "center",
        },
        label: { marginBottom: "label.default" },
        track: {
          bgColor: "ui.bg.hover",
          _disabled: {
            bgColor: "ui.disabled.primary",
          },
          _dark: {
            bgColor: "dark.ui.bg.active",
            _disabled: {
              bgColor: "dark.ui.disabled.primary",
            },
          },
        },
        thumb: {
          border: "2px solid",
          // Thumb doesn't have an _invalid state...
          // so we manually do it through the props.
          borderColor: baseColorLight,
          boxShadow: "none",
          _active: {
            transform: "translateY(-50%) scale(1.0)",
          },
          _disabled: {
            bgColor: "ui.disabled.secondary",
            borderColor: "ui.disabled.primary",
          },
          _dark: {
            bgColor: "dark.ui.bg.default",
            borderColor: baseColorDark,
            _disabled: {
              bgColor: "dark.ui.disabled.secondary",
              borderColor: "dark.ui.disabled.primary",
            },
          },
        },
        // Filled track doesn't have a _disabled or _invalid state...
        // so we manually do it through the props.
        filledTrack: {
          bgColor: baseColorLight,
          _dark: {
            bgColor: baseColorDark,
          },
        },
        // Custom parts styles
        leftValue: {
          ...staticValues,
          color: isDisabled ? "ui.disabled.primary" : null,
          _dark: { color: isDisabled ? "dark.ui.disabled.primary" : null },
        },
        rightValue: {
          ...staticValues,
          marginStart: "s",
          // If the text input boxes are shown, then there already is
          // a margin, so we can set this static value to "0".
          marginEnd: showBoxes ? "0" : "s",
          color: isDisabled ? "ui.disabled.primary" : null,
          _dark: { color: isDisabled ? "dark.ui.disabled.primary" : null },
        },
        textInput: {
          // Allows for three or more digits present in the
          // min or max value text input.
          minWidth: "65px",
        },
        // This is added to the container so that the slider thumbs don't
        // overflow past the container when the value boxes or min/max values
        // are not shown.
        sliderContainer: {
          marginStart: !showValues ? "xs" : null,
          marginEnd: !showBoxes && !showValues ? "xs" : null,
        },
      };
    }
  ),
});

export default CustomSlider;
