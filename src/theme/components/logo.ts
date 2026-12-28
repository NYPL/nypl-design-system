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

const svgBase = (sizeBasedOn: "height" | "width") => {
  return {
    display: "inline-block",
    height: sizeBasedOn === "width" ? "auto" : "100%",
    width: sizeBasedOn === "width" ? "100%" : "auto",
  };
};

const size = {
  default: {
    maxWidth: "100%",
  },
  xxsmall: {
    maxWidth: "64px",
  },
  xsmall: {
    maxWidth: "96px",
  },
  small: {
    maxWidth: "165px",
  },
  medium: {
    maxWidth: "225px",
  },
  large: {
    maxWidth: "360px",
  },
  xlarge: {
    maxWidth: "360px",
  },
  xxlarge: {
    height: "var(--nypl-space-xl)",
    width: "var(--nypl-space-xl)",
  },
  xxxlarge: {
    height: "var(--nypl-space-xxl)",
    width: "var(--nypl-space-xxl)",
  },
};
const sizeBasedOnHeight = {
  default: {
    maxHeight: "100%",
  },
  xxsmall: {
    maxHeight: "64px",
  },
  xsmall: {
    maxHeight: "96px",
  },
  small: {
    maxHeight: "165px",
  },
  medium: {
    maxHeight: "225px",
  },
  large: {
    maxHeight: "360px",
  },
  xlarge: {
    maxHeight: "360px",
  },
  xxlarge: {
    height: "var(--nypl-space-xl)",
    width: "var(--nypl-space-xl)",
  },
  xxxlarge: {
    height: "var(--nypl-space-xxl)",
    width: "var(--nypl-space-xxl)",
  },
};

interface LogoBaseStyle extends StyleFunctionProps {
  size: keyof typeof size | keyof typeof sizeBasedOnHeight;
  sizeBasedOn: "height" | "width";
}

const Logo = defineStyleConfig({
  baseStyle: defineStyle((props: LogoBaseStyle) => {
    const allStyles = {
      ...svgBase(props.sizeBasedOn),
      ...(props.sizeBasedOn === "width"
        ? size[props.size]
        : sizeBasedOnHeight[props.size]),
    };
    return {
      ...allStyles,
      // We still want to style any custom SVG element that was
      // passed to the `Logo` component.
      svg: {
        ...allStyles,
      },
    };
  }),
});

export default Logo;
