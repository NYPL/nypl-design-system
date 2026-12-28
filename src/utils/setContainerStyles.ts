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

import breakpoints from "../theme/foundations/breakpoints";

/**
 * Generates container query styles based on the provided breakpoint and styles.
 *
 * @param {string} props.breakpoint - The breakpoint at which the container query should apply. It can be "base" or a key from the breakpoints object.
 * @param {object} props.styles - The styles to apply within the container query.
 * @returns {object} An object containing the container query styles.
 */
export const setContainerStyles = (props: {
  breakpoint: string;
  styles: object;
}): object => {
  const { breakpoint, styles } = props;
  const minWidth = breakpoint === "base" ? "0px" : breakpoints[breakpoint];
  return {
    [`@container (min-width: ${minWidth})`]: styles,
  };
};
