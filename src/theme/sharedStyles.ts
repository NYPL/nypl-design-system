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

export const iconSizeStyles: Record<
  string,
  { height?: string; width?: string }
> = {
  // 96 px
  xxxxxlarge: {
    height: "var(--nypl-space-xxxl)",
    width: "var(--nypl-space-xxxl)",
  },
  "5xlarge": {
    height: "var(--nypl-space-xxxl)",
    width: "var(--nypl-space-xxxl)",
  },
  // 80px
  xxxxlarge: {
    height: "5rem",
    width: "5rem",
  },
  "4xlarge": {
    height: "5rem",
    width: "5rem",
  },
  // 64px
  xxxlarge: {
    height: "var(--nypl-space-xxl)",
    width: "var(--nypl-space-xxl)",
  },
  "3xlarge": {
    height: "var(--nypl-space-xxl)",
    width: "var(--nypl-space-xxl)",
  },
  // 48px
  xxlarge: {
    height: "var(--nypl-space-xl)",
    width: "var(--nypl-space-xl)",
  },
  "2xlarge": {
    height: "var(--nypl-space-xl)",
    width: "var(--nypl-space-xl)",
  },
  // 32px
  xlarge: {
    height: "var(--nypl-space-l)",
    width: "var(--nypl-space-l)",
  },
  // 24px
  large: {
    height: "var(--nypl-space-m)",
    width: "var(--nypl-space-m)",
  },
  // 100%
  default: {
    width: "100%",
  },
  // 18px
  medium: {
    height: "1.125rem",
    width: "1.125rem",
  },
  // 14px
  small: {
    height: "0.875rem",
    width: "0.875rem",
  },
  // 10px
  xsmall: {
    height: "0.65rem",
    width: "0.65rem",
  },
};
